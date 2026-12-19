export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'manager' | 'vendor' | 'counter'
  branch?: string
  createdAt: number
  lastLogin?: number
  fcmToken?: string
  subscription?: {
    plan: 'starter' | 'professional' | 'enterprise'
    status: 'active' | 'inactive' | 'pending'
    expiresAt?: number
  }
}

export interface Parcel {
  id: string
  code: string
  recipient: string
  shelf: string
  branch: string
  fee: number
  paid: boolean
  received: number
  collected?: number
  operator?: string
  status: 'pending' | 'ready' | 'collected'
  vendorId?: string
}

export interface Branch {
  id: string
  name: string
  address: string
  staff: number
  parcelsToday: number
  status: 'active' | 'inactive'
}

export interface Staff {
  id: string
  name: string
  role: 'counter' | 'manager'
  branch: string
  status: 'active' | 'on-leave' | 'inactive'
  userId: string
}

export interface ActivityLog {
  id: string
  parcelId: string
  title: string
  actor: string
  time: number
  icon: string
  branch: string
}

export interface AuditLog {
  id: string
  timestamp: number
  userId: string
  userName: string
  action: string
  details: string
  ipAddress?: string
  userAgent?: string
  category: 'auth' | 'parcel' | 'user' | 'system' | 'payment'
}

export interface Subscription {
  id: string
  userId: string
  plan: 'starter' | 'professional' | 'enterprise'
  status: 'active' | 'inactive' | 'pending'
  startDate: number
  endDate: number
  amount: number
}
