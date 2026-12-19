import { getMessaging, getToken, onMessage, Messaging } from 'firebase/messaging'
import { getFirebaseMessaging } from './config'

const VAPID_KEY = 'BGZT8oDlFrPNaYew--rYwZ9Idx5NfeWpboy_rnWhaIMwvJ2xYW8FrnsW4UbBtGvj5zki2C-tRrlddlZytSyndIE'

export async function requestNotificationPermission(): Promise<string | null> {
  if (!('Notification' in window)) {
    console.warn('This browser does not support notifications')
    return null
  }

  const messaging = getFirebaseMessaging()
  if (!messaging) {
    console.warn('Firebase Messaging is not available')
    return null
  }

  try {
    const permission = await Notification.requestPermission()
    
    if (permission === 'granted') {
      const token = await getToken(messaging, { vapidKey: VAPID_KEY })
      
      if (token) {
        console.log('FCM Token obtained:', token)
        return token
      } else {
        console.warn('No FCM token available')
        return null
      }
    } else {
     (console.warn('Notification permission denied'))
      return null
    }
  } catch (error) {
    console.error('Error getting FCM token:', error)
    return null
  }
}

export function onForegroundMessage(callback: (payload: any) => void): () => void {
  const messaging = getFirebaseMessaging()
  if (!messaging) {
    console.warn('Firebase Messaging is not available')
    return () => {}
  }

  return onMessage(messaging, callback)
}

export function deleteToken(): Promise<boolean> {
  const messaging = getFirebaseMessaging()
  if (!messaging) {
    return Promise.resolve(false)
  }

  return getToken(messaging, { vapidKey: VAPID_KEY })
    .then((token) => {
      if (token) {
        return messaging.deleteToken(token)
      }
      return false
    })
    .catch((error) => {
      console.error('Error deleting FCM token:', error)
      return false
    })
}
