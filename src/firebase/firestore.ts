import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  QueryConstraint
} from 'firebase/firestore'
import { getFirebaseFirestore, COLLECTIONS } from './config'
import type { Parcel, Branch, Staff, ActivityLog, AuditLog, Subscription } from './types'

const db = getFirebaseFirestore()

// Parcel operations
export const parcelService = {
  async create(parcel: Omit<Parcel, 'id'>): Promise<Parcel> {
    const id = doc(collection(db, COLLECTIONS.PARCELS)).id
    const newParcel: Parcel = { ...parcel, id }
    await setDoc(doc(db, COLLECTIONS.PARCELS, id), newParcel)
    return newParcel
  },

  async getById(id: string): Promise<Parcel | null> {
    const docSnap = await getDoc(doc(db, COLLECTIONS.PARCELS, id))
    if (docSnap.exists()) {
      return docSnap.data() as Parcel
    }
    return null
  },

  async getByCode(code: string): Promise<Parcel | null> {
    const q = query(collection(db, COLLECTIONS.PARCELS), where('code', '==', code))
    const querySnapshot = await getDocs(q)
    if (!querySnapshot.empty) {
      return querySnapshot.docs[0].data() as Parcel
    }
    return null
  },

  async getByBranch(branch: string): Promise<Parcel[]> {
    const q = query(
      collection(db, COLLECTIONS.PARCELS),
      where('branch', '==', branch),
      orderBy('received', 'desc')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as Parcel)
  },

  async getByVendor(vendorId: string): Promise<Parcel[]> {
    const q = query(
      collection(db, COLLECTIONS.PARCELS),
      where('vendorId', '==', vendorId),
      orderBy('received', 'desc')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as Parcel)
  },

  async update(id: string, data: Partial<Parcel>): Promise<void> {
    await updateDoc(doc(db, COLLECTIONS.PARCELS, id), data)
  },

  subscribeToBranch(branch: string, callback: (parcels: Parcel[]) => void) {
    const q = query(
      collection(db, COLLECTIONS.PARCELS),
      where('branch', '==', branch),
      orderBy('received', 'desc')
    )
    return onSnapshot(q, (snapshot) => {
      const parcels = snapshot.docs.map(doc => doc.data() as Parcel)
      callback(parcels)
    })
  }
}

// Branch operations
export const branchService = {
  async getAll(): Promise<Branch[]> {
    const q = query(collection(db, COLLECTIONS.BRANCHES))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as Branch)
  },

  async getById(id: string): Promise<Branch | null> {
    const docSnap = await getDoc(doc(db, COLLECTIONS.BRANCHES, id))
    if (docSnap.exists()) {
      return docSnap.data() as Branch
    }
    return null
  },

  async create(branch: Omit<Branch, 'id'>): Promise<Branch> {
    const id = doc(collection(db, COLLECTIONS.BRANCHES)).id
    const newBranch: Branch = { ...branch, id }
    await setDoc(doc(db, COLLECTIONS.BRANCHES, id), newBranch)
    return newBranch
  },

  async update(id: string, data: Partial<Branch>): Promise<void> {
    await updateDoc(doc(db, COLLECTIONS.BRANCHES, id), data)
  }
}

// Staff operations
export const staffService = {
  async getAll(): Promise<Staff[]> {
    const q = query(collection(db, COLLECTIONS.USERS))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs
      .map(doc => doc.data() as Staff)
      .filter(user => user.role === 'counter' || user.role === 'manager')
  },

  async getByBranch(branch: string): Promise<Staff[]> {
    const q = query(
      collection(db, COLLECTIONS.USERS),
      where('branch', '==', branch)
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs
      .map(doc => doc.data() as Staff)
      .filter(user => user.role === 'counter' || user.role === 'manager')
  },

  async update(id: string, data: Partial<Staff>): Promise<void> {
    await updateDoc(doc(db, COLLECTIONS.USERS, id), data)
  }
}

// Activity Log operations
export const activityService = {
  async create(activity: Omit<ActivityLog, 'id'>): Promise<ActivityLog> {
    const id = doc(collection(db, COLLECTIONS.ACTIVITY_LOGS)).id
    const newActivity: ActivityLog = { ...activity, id }
    await setDoc(doc(db, COLLECTIONS.ACTIVITY_LOGS, id), newActivity)
    return newActivity
  },

  async getByBranch(branch: string, limitCount = 50): Promise<ActivityLog[]> {
    const q = query(
      collection(db, COLLECTIONS.ACTIVITY_LOGS),
      where('branch', '==', branch),
      orderBy('time', 'desc'),
      limit(limitCount)
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as ActivityLog)
  },

  async getByParcel(parcelId: string): Promise<ActivityLog[]> {
    const q = query(
      collection(db, COLLECTIONS.ACTIVITY_LOGS),
      where('parcelId', '==', parcelId),
      orderBy('time', 'desc')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as ActivityLog)
  }
}

// Audit Log operations
export const auditService = {
  async create(audit: Omit<AuditLog, 'id'>): Promise<AuditLog> {
    const id = doc(collection(db, COLLECTIONS.AUDIT_LOGS)).id
    const newAudit: AuditLog = { ...audit, id }
    await setDoc(doc(db, COLLECTIONS.AUDIT_LOGS, id), newAudit)
    return newAudit
  },

  async getAll(constraints: QueryConstraint[] = [], limitCount = 100): Promise<AuditLog[]> {
    const q = query(
      collection(db, COLLECTIONS.AUDIT_LOGS),
      orderBy('timestamp', 'desc'),
      ...constraints,
      limit(limitCount)
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as AuditLog)
  },

  async getByCategory(category: AuditLog['category']): Promise<AuditLog[]> {
    const q = query(
      collection(db, COLLECTIONS.AUDIT_LOGS),
      where('category', '==', category),
      orderBy('timestamp', 'desc'),
      limit(100)
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as AuditLog)
  },

  async getByUserId(userId: string): Promise<AuditLog[]> {
    const q = query(
      collection(db, COLLECTIONS.AUDIT_LOGS),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc'),
      limit(100)
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as AuditLog)
  }
}

// Subscription operations
export const subscriptionService = {
  async create(subscription: Omit<Subscription, 'id'>): Promise<Subscription> {
    const id = doc(collection(db, COLLECTIONS.SUBSCRIPTIONS)).id
    const newSubscription: Subscription = { ...subscription, id }
    await setDoc(doc(db, COLLECTIONS.SUBSCRIPTIONS, id), newSubscription)
    return newSubscription
  },

  async getByUserId(userId: string): Promise<Subscription[]> {
    const q = query(
      collection(db, COLLECTIONS.SUBSCRIPTIONS),
      where('userId', '==', userId),
      orderBy('startDate', 'desc')
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => doc.data() as Subscription)
  },

  async getActiveByUserId(userId: string): Promise<Subscription | null> {
    const q = query(
      collection(db, COLLECTIONS.SUBSCRIPTIONS),
      where('userId', '==', userId),
      where('status', '==', 'active'),
      orderBy('startDate', 'desc'),
      limit(1)
    )
    const querySnapshot = await getDocs(q)
    if (!querySnapshot.empty) {
      return querySnapshot.docs[0].data() as Subscription
    }
    return null
  },

  async update(id: string, data: Partial<Subscription>): Promise<void> {
    await updateDoc(doc(db, COLLECTIONS.SUBSCRIPTIONS, id), data)
  }
}
