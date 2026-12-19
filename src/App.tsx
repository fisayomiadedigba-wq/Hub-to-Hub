import { createBrowserRouter, RouterProvider } from 'react-router'
import { AuthProvider } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'
import { ThemeProvider } from './context/ThemeContext'
import ErrorBoundary from './components/ErrorBoundary'
import { initializeFirebase } from './firebase/config'
import { onForegroundMessage } from './firebase/messaging'
import Landing from './Landing'
import Login from './Login'
import Signup from './Signup'
import ForgotPassword from './ForgotPassword'
import Profile from './Profile'
import Help from './Help'
import AdminDashboard from './AdminDashboard'
import ManagerDashboard from './ManagerDashboard'
import VendorDashboard from './VendorDashboard'
import StoreCounter from './StoreCounter'
import About from './About'
import Terms from './Terms'
import Privacy from './Privacy'
import Contact from './Contact'

// Initialize Firebase
initializeFirebase()

// Register service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/firebase-messaging-sw.js')
    .then((registration) => {
      console.log('Service Worker registered:', registration)
    })
    .catch((error) => {
      console.error('Service Worker registration failed:', error)
    })
}

// Listen for foreground FCM messages
onForegroundMessage((payload) => {
  console.log('Received foreground message:', payload)
  // Handle foreground notification here
  // You can dispatch to a notification context or show a toast
})

// Keep these paths explicit so Make can index them in the preview toolbar.
const router = createBrowserRouter([
  { path: '/', Component: Landing },
  { path: '/login', Component: Login },
  { path: '/signup', Component: Signup },
  { path: '/forgot-password', Component: ForgotPassword },
  { path: '/profile', Component: Profile },
  { path: '/help', Component: Help },
  { path: '/admin', Component: AdminDashboard },
  { path: '/manager', Component: ManagerDashboard },
  { path: '/vendor', Component: VendorDashboard },
  { path: '/counter', Component: StoreCounter },
  { path: '/about', Component: About },
  { path: '/terms', Component: Terms },
  { path: '/privacy', Component: Privacy },
  { path: '/contact', Component: Contact },
  { path: '*', Component: Landing },
])

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <NotificationProvider>
            <RouterProvider router={router} />
          </NotificationProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
