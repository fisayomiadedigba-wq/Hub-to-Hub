const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();

// Send notification to a specific user
exports.sendNotification = functions.https.onCall(async (data, context) => {
  // Check if user is authenticated
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { userId, title, body, data: notificationData } = data;

  if (!userId || !title || !body) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing required fields');
  }

  try {
    // Get user's FCM token
    const userDoc = await admin.firestore().collection('users').doc(userId).get();
    
    if (!userDoc.exists) {
      throw new functions.https.HttpsError('not-found', 'User not found');
    }

    const fcmToken = userDoc.data().fcmToken;

    if (!fcmToken) {
      console.log(`No FCM token for user ${userId}`);
      return { success: false, reason: 'No FCM token' };
    }

    // Send notification
    const message = {
      notification: { title, body },
      data: notificationData || {},
      token: fcmToken,
    };

    const response = await admin.messaging().send(message);
    console.log('Notification sent successfully:', response);

    return { success: true, messageId: response };
  } catch (error) {
    console.error('Error sending notification:', error);
    throw new functions.https.HttpsError('internal', error.message);
  }
});

// Send notification to multiple users
exports.sendBulkNotification = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { userIds, title, body, data: notificationData } = data;

  if (!userIds || !Array.isArray(userIds) || !title || !body) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing required fields');
  }

  try {
    // Get all users' FCM tokens
    const userDocs = await admin.firestore()
      .collection('users')
      .where(admin.firestore.FieldPath.documentId(), 'in', userIds)
      .get();

    const tokens = [];
    userDocs.forEach(doc => {
      const fcmToken = doc.data().fcmToken;
      if (fcmToken) {
        tokens.push(fcmToken);
      }
    });

    if (tokens.length === 0) {
      return { success: false, reason: 'No FCM tokens found' };
    }

    // Send multicast notification
    const message = {
      notification: { title, body },
      data: notificationData || {},
      tokens: tokens,
    };

    const response = await admin.messaging().sendMulticast(message);
    console.log('Bulk notification sent:', response);

    return { 
      success: true, 
      successCount: response.successCount, 
      failureCount: response.failureCount 
    };
  } catch (error) {
    console.error('Error sending bulk notification:', error);
    throw new functions.https.HttpsError('internal', error.message);
  }
});

// Trigger: Send notification when parcel is created
exports.onParcelCreated = functions.firestore
  .document('parcels/{parcelId}')
  .onCreate(async (snap, context) => {
    const parcel = snap.data();

    // Send notification to branch staff
    const branchStaff = await admin.firestore()
      .collection('users')
      .where('branch', '==', parcel.branch)
      .where('role', 'in', ['counter', 'manager'])
      .get();

    const tokens = [];
    branchStaff.forEach(doc => {
      const fcmToken = doc.data().fcmToken;
      if (fcmToken) {
        tokens.push(fcmToken);
      }
    });

    if (tokens.length > 0) {
      const message = {
        notification: {
          title: 'New Parcel Received',
          body: `${parcel.name} - ${parcel.code} at ${parcel.shelf}`
        },
        data: {
          type: 'parcel_created',
          parcelId: context.params.parcelId,
          parcelCode: parcel.code
        },
        tokens: tokens
      };

      await admin.messaging().sendMulticast(message);
    }
  });

// Trigger: Send notification when parcel status changes
exports.onParcelStatusChange = functions.firestore
  .document('parcels/{parcelId}')
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();

    if (before.status !== after.status) {
      const statusMessages = {
        'ready': 'Your parcel is ready for pickup',
        'collected': 'Your parcel has been collected',
        'hold': 'Payment required for your parcel'
      };

      const message = statusMessages[after.status] || `Parcel status updated to ${after.status}`;

      // If parcel has a vendor, notify them
      if (after.vendorId) {
        const vendorDoc = await admin.firestore().collection('users').doc(after.vendorId).get();
        if (vendorDoc.exists && vendorDoc.data().fcmToken) {
          await admin.messaging().send({
            notification: {
              title: 'Parcel Status Update',
              body: `${after.code} - ${message}`
            },
            data: {
              type: 'parcel_status_change',
              parcelId: context.params.parcelId,
              parcelCode: after.code,
              status: after.status
            },
            token: vendorDoc.data().fcmToken
          });
        }
      }
    }
  });

// Trigger: Send notification when payment is received
exports.onPaymentReceived = functions.firestore
  .document('parcels/{parcelId}')
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();

    if (!before.paid && after.paid) {
      // Notify branch staff that payment is received
      const branchStaff = await admin.firestore()
        .collection('users')
        .where('branch', '==', after.branch)
        .where('role', 'in', ['counter', 'manager'])
        .get();

      const tokens = [];
      branchStaff.forEach(doc => {
        const fcmToken = doc.data().fcmToken;
        if (fcmToken) {
          tokens.push(fcmToken);
        }
      });

      if (tokens.length > 0) {
        await admin.messaging().sendMulticast({
          notification: {
            title: 'Payment Received',
            body: `${after.code} - Payment confirmed, ready for pickup`
          },
          data: {
            type: 'payment_received',
            parcelId: context.params.parcelId,
            parcelCode: after.code
          },
          tokens: tokens
        });
      }
    }
  });

// Trigger: Send notification when new user signs up
exports.onUserCreated = functions.auth.user().onCreate(async (user) => {
  // Notify admins about new user
  const admins = await admin.firestore()
    .collection('users')
    .where('role', '==', 'admin')
    .get();

  const tokens = [];
  admins.forEach(doc => {
    const fcmToken = doc.data().fcmToken;
    if (fcmToken) {
      tokens.push(fcmToken);
    }
  });

  if (tokens.length > 0) {
    await admin.messaging().sendMulticast({
      notification: {
        title: 'New User Registration',
        body: `${user.email || user.displayName} has signed up`
      },
      data: {
        type: 'user_created',
        userId: user.uid
      },
      tokens: tokens
    });
  }
});

// Scheduled: Daily digest of pending parcels
exports.dailyParcelDigest = functions.pubsub.schedule('0 9 * * *').onRun(async (context) => {
  const branches = await admin.firestore().collection('branches').get();

  for (const branchDoc of branches.docs) {
    const branchName = branchDoc.data().name;
    
    // Get pending parcels for this branch
    const pendingParcels = await admin.firestore()
      .collection('parcels')
      .where('branch', '==', branchName)
      .where('status', '==', 'hold')
      .get();

    if (pendingParcels.empty) continue;

    // Notify branch managers
    const managers = await admin.firestore()
      .collection('users')
      .where('branch', '==', branchName)
      .where('role', '==', 'manager')
      .get();

    const tokens = [];
    managers.forEach(doc => {
      const fcmToken = doc.data().fcmToken;
      if (fcmToken) {
        tokens.push(fcmToken);
      }
    });

    if (tokens.length > 0) {
      await admin.messaging().sendMulticast({
        notification: {
          title: 'Daily Parcel Digest',
          body: `${pendingParcels.size} parcels awaiting payment at ${branchName}`
        },
        data: {
          type: 'daily_digest',
          branch: branchName,
          count: pendingParcels.size.toString()
        },
        tokens: tokens
      });
    }
  }

  console.log('Daily parcel digest sent');
  return null;
});
