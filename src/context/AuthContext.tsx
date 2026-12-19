import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  updateProfile as updateFirebaseProfile,
  User as FirebaseUser,
  onAuthStateChanged
} from 'firebase/auth'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { getFirebaseAuth, getFirebaseFirestore, COLLECTIONS } from '../firebase/config'
import { requestNotificationPermission, deleteToken, onForegroundMessage } from '../firebase/messaging'
import type { User } from '../firebase/types'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string, rememberMe?: boolean) => Promise<void>
  signup: (email: string, password: string, name: string, role: string) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
  resetPassword: (email: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const AUTO_LOGOUT_TIME = 30 * 60 * 1000 // 30 minutes

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [logoutTimer, setLogoutTimer] = useState<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const auth = getFirebaseAuth()
    
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        // Fetch user data from Firestore
        const db = getFirebaseFirestore()
        const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, firebaseUser.uid))
        
        if (userDoc.exists()) {
          const userData = userDoc.data() as User
          setUser(userData)
          
          // Update last login
          await updateDoc(doc(db, COLLECTIONS.USERS, firebaseUser.uid), {
            lastLogin: Date.now()
          })
          
          // Request FCM token and save to user document
          const fcmToken = await requestNotificationPermission()
          if (fcmToken) {
            await updateDoc(doc(db, COLLECTIONS.USERS, firebaseUser.uid), {
              fcmToken
            })
          }
        } else {
          // User exists in Auth but not in Firestore - create basic profile
          const basicUser: User = {
            id: firebaseUser.uid,
            email: firebaseUser.email || '',
            name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || '',
            role: 'vendor', // default role
            createdAt: Date.now()
          }
          await setDoc(doc(db, COLLECTIONS.USERS, firebaseUser.uid), basicUser)
          setUser(basicUser)
          
          // Request FCM token for new user
          const fcmToken = await requestNotificationPermission()
          if (fcmToken) {
            await updateDoc(doc(db, COLLECTIONS.USERS, firebaseUser.uid), {
              fcmToken
            })
          }
        }
        
        setAutoLogout(AUTO_LOGOUT_TIME)
      } else {
        setUser(null)
        if (logoutTimer) clearTimeout(logoutTimer)
      }
      setIsLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const setAutoLogout = (time: number) => {
    if (logoutTimer) clearTimeout(logoutTimer)
    const timer = setTimeout(() => {
      logout()
    }, time)
    setLogoutTimer(timer)
  }

  const login = async (email: string, password: string, rememberMe = false) => {
    setIsLoading(true)
    try {
      const auth = getFirebaseAuth()
      await signInWithEmailAndPassword(auth, email, password)
      
      // Session persistence handled by Firebase Auth
      if (!rememberMe) {
        setAutoLogout(AUTO_LOGOUT_TIME)
      }
    } catch (error: any) {
      throw new Error(error.message || 'Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (email: string, password: string, name: string, role: string) => {
    setIsLoading(true)
    try {
      const auth = getFirebaseAuth()
      const db = getFirebaseFirestore()
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      
      // Update display name
      await updateFirebaseProfile(userCredential.user, { displayName: name })
      
      // Create user document in Firestore
      const newUser: User = {
        id: userCredential.user.uid,
        email,
        name,
        role: role as 'admin' | 'manager' | 'vendor' | 'counter',
        createdAt: Date.now()
      }
      
      await setDoc(doc(db, COLLECTIONS.USERS, userCredential.user.uid), newUser)
      
      setAutoLogout(AUTO_LOGOUT_TIME)
    } catch (error: any) {
      throw new Error(error.message || 'Signup failed')
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      const auth = getFirebaseAuth()
      const db = getFirebaseFirestore()
      
      // Delete FCM token from user document
      if (user) {
        await updateDoc(doc(db, COLLECTIONS.USERS, user.id), {
          fcmToken: null
        })
      }
      
      // Delete FCM token from device
      await deleteToken()
      
      await signOut(auth)
      setUser(null)
      if (logoutTimer) clearTimeout(logoutTimer)
    } catch (error: any) {
      console.error('Logout error:', error)
    }
  }

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return
    
    setIsLoading(true)
    try {
      const db = getFirebaseFirestore()
      const userRef = doc(db, COLLECTIONS.USERS, user.id)
      
      await updateDoc(userRef, data)
      
      setUser({ ...user, ...data })
    } catch (error: any) {
      throw new Error(error.message || 'Profile update failed')
    } finally {
      setIsLoading(false)
    }
  }

  const resetPassword = async (email: string) => {
    try {
      const auth = getFirebaseAuth()
      await sendPasswordResetEmail(auth, email)
    } catch (error: any) {
      throw new Error(error.message || 'Password reset failed')
    }
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout, updateProfile, resetPassword }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
