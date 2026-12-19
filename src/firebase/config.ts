import { initializeApp, getApps, FirebaseApp } from 'firebase/app'
import { getAuth, Auth } from 'firebase/auth'
import { getFirestore, Firestore } from 'firebase/firestore'
import { getStorage, FirebaseStorage } from 'firebase/storage'
import { getMessaging, Messaging } from 'firebase/messaging'
import { getAnalytics, Analytics } from 'firebase/analytics'

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDlS3tzKjyH_snxC-WIJcHuiyNEJ6XV1gk",
  authDomain: "h2h2-607b3.firebaseapp.com",
  projectId: "h2h2-607b3",
  storageBucket: "h2h2-607b3.firebasestorage.app",
  messagingSenderId: "1016659875632",
  appId: "1:1016659875632:web:31508aea546f84e6959af5",
  measurementId: "G-VC7TQX4YBK"
}

let app: FirebaseApp
let auth: Auth
let db: Firestore
let storage: FirebaseStorage
let messaging: Messaging | null = null
let analytics: Analytics | null = null

export function initializeFirebase() {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig)
    auth = getAuth(app)
    db = getFirestore(app)
    storage = getStorage(app)
    
    // Initialize Analytics only in browser environment
    if (typeof window !== 'undefined') {
      try {
        analytics = getAnalytics(app)
      } catch (error) {
        console.warn('Firebase Analytics not available:', error)
      }
    }
    
    // Initialize Messaging only in browser environment
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      try {
        messaging = getMessaging(app)
      } catch (error) {
        console.warn('Firebase Messaging not available:', error)
      }
    }
  } else {
    app = getApps()[0]
    auth = getAuth(app)
    db = getFirestore(app)
    storage = getStorage(app)
  }
}

export function getFirebaseApp(): FirebaseApp {
  if (!app) initializeFirebase()
  return app!
}

export function getFirebaseAuth(): Auth {
  if (!auth) initializeFirebase()
  return auth!
}

export function getFirebaseFirestore(): Firestore {
  if (!db) initializeFirebase()
  return db!
}

export function getFirebaseStorage(): FirebaseStorage {
  if (!storage) initializeFirebase()
  return storage!
}

export function getFirebaseMessaging(): Messaging | null {
  if (!messaging) initializeFirebase()
  return messaging
}

// Firestore collection names
export const COLLECTIONS = {
  USERS: 'users',
  PARCELS: 'parcels',
  BRANCHES: 'branches',
  ACTIVITY_LOGS: 'activityLogs',
  AUDIT_LOGS: 'auditLogs',
  SUBSCRIPTIONS: 'subscriptions',
  NOTIFICATIONS: 'notifications',
} as const
