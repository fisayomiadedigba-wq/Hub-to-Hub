import { useState, useEffect } from 'react'
import { useAuth } from './context/AuthContext'
import { useTheme } from './context/ThemeContext'
import { useNotifications } from './context/NotificationContext'
import NotificationPanel from './components/NotificationPanel'
import { exportToCSV } from './utils/export'
import AuditLog from './components/AuditLog'
import { auditService } from './firebase/firestore'
import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore'
import { getFirebaseFirestore, COLLECTIONS } from './firebase/config'

const icons = {
  users: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zm7 4a4 4 0 11-8 0 4 4 0 018 0z',
  wallet: 'M20 8V5H5a2 2 0 0 0 0 4h16v12H5a2 2 0 0 1-2-2V7m18 6h-5v4h5',
  credit: 'M21 12V7H5a2 2 0 0 1 0-4h14v4M3 5v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z',
  chart: 'M3 3v18h18M18 17V9M13 17V5M8 17v-3',
  logout: 'M11 4H4v16h7m-1-8h11m-4-4 4 4-4 4',
  menu: 'M3 12h18M3 6h18M3 18h18',
}

function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]}/></svg>
}

function Mark() {
  return <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-pine text-lime">
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 4v16m13-16v16M5.5 8.5h7l-2-2m2 2-2 2m8 5h-7l2-2m-2 2 2 2"/></svg>
  </span>
}

function Brand() {
  return <span className="flex items-center gap-2"><Mark/><span className="font-display text-xl font-extrabold tracking-[-.065em]">H2H</span></span>
}

const money = (value: number) => `₦${value.toLocaleString('en-NG')}`

const StatCard = ({ title, value, icon, trend }: { title: string; value: string | number; icon: keyof typeof icons; trend?: string }) => (
  <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-quiet">{title}</p>
        <p className="mt-2 text-[32px] leading-none font-extrabold tracking-tight text-pine">{value}</p>
        {trend && <p className="mt-2 text-sm font-semibold text-action">{trend}</p>}
      </div>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-action">
        <Icon name={icon} size={24} />
      </div>
    </div>
  </div>
)

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { addNotification } = useNotifications()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'audit'>('dashboard')
  const [analytics, setAnalytics] = useState({
    totalSignUps: 0,
    totalPaid: 0,
    totalSubscribed: 0,
    totalRevenue: 0,
    activeVendors: 0,
    totalParcels: 0,
    branches: 0,
  })
  const [recentSignUps, setRecentSignUps] = useState<any[]>([])
  const [revenueByMonth, setRevenueByMonth] = useState<any[]>([])
  const [auditLogs, setAuditLogs] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const db = getFirebaseFirestore()
        
        // Fetch analytics
        const usersSnapshot = await getDocs(collection(db, COLLECTIONS.USERS))
        const parcelsSnapshot = await getDocs(collection(db, COLLECTIONS.PARCELS))
        const branchesSnapshot = await getDocs(collection(db, COLLECTIONS.BRANCHES))
        
        setAnalytics({
          totalSignUps: usersSnapshot.size,
          totalPaid: usersSnapshot.size, // TODO: Filter by paid status
          totalSubscribed: usersSnapshot.size, // TODO: Filter by subscription
          totalRevenue: 0, // TODO: Calculate from subscriptions
          activeVendors: usersSnapshot.size, // TODO: Filter by vendor role
          totalParcels: parcelsSnapshot.size,
          branches: branchesSnapshot.size,
        })

        // Fetch recent sign ups
        const recentUsersQuery = query(
          collection(db, COLLECTIONS.USERS),
          orderBy('createdAt', 'desc'),
          limit(5)
        )
        const recentUsersSnapshot = await getDocs(recentUsersQuery)
        setRecentSignUps(recentUsersSnapshot.docs.map(doc => ({
          id: doc.id,
          name: doc.data().name,
          role: doc.data().role,
          date: new Date(doc.data().createdAt).toLocaleDateString(),
          status: 'active'
        })))

        // Fetch audit logs
        const logs = await auditService.getAll()
        setAuditLogs(logs)

        // Revenue data placeholder - would need actual revenue collection
        setRevenueByMonth([
          { month: 'Jul', revenue: 3200000 },
          { month: 'Aug', revenue: 4100000 },
          { month: 'Sep', revenue: 3800000 },
          { month: 'Oct', revenue: 5200000 },
          { month: 'Nov', revenue: 6100000 },
          { month: 'Dec', revenue: 7500000 },
        ])
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="min-h-screen bg-[#e8ede6] text-sm text-ink">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} border-r border-line bg-white transition-all duration-300`}>
          <div className="flex h-16 items-center gap-3 border-b border-line px-4">
            <Brand />
            {sidebarOpen && <span className="font-semibold">Admin Portal</span>}
          </div>
          <nav className="p-4 space-y-1">
            <button onClick={() => setActiveTab('dashboard')} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 font-semibold ${activeTab === 'dashboard' ? 'bg-mint text-action' : 'text-quiet hover:bg-desk'}`}>
              <Icon name="chart" size={20} />
              {sidebarOpen && <span>Dashboard</span>}
            </button>
            <button onClick={() => setActiveTab('audit')} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 font-semibold ${activeTab === 'audit' ? 'bg-mint text-action' : 'text-quiet hover:bg-desk'}`}>
              <Icon name="users" size={20} />
              {sidebarOpen && <span>Audit Logs</span>}
            </button>
          </nav>
          <div className="absolute bottom-4 left-4 right-4">
            <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 font-semibold text-action hover:bg-desk">
              <Icon name="logout" size={20} />
              {sidebarOpen && <span>Sign Out</span>}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}
          <header className="flex h-16 items-center justify-between border-b border-line bg-white px-6">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="rounded-lg p-2 hover:bg-desk">
              <Icon name="menu" size={20} />
            </button>
            <div className="flex items-center gap-4">
              <NotificationPanel />
              <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-desk" aria-label="Toggle theme">
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
              <span className="font-semibold">{user?.name || 'Admin'}</span>
              <div className="h-9 w-9 rounded-full bg-pine text-lime flex items-center justify-center font-bold">{user?.name?.charAt(0).toUpperCase() || 'A'}</div>
            </div>
          </header>

          {/* Dashboard Content */}
          <main className="p-6">
            {activeTab === 'dashboard' ? (
              <>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-[34px] leading-[1.13] font-extrabold tracking-[-.055em]">Analytics Dashboard</h1>
                <p className="mt-2 text-quiet">Overview of platform performance and user metrics</p>
              </div>
              <button
                onClick={() => {
                  exportToCSV({
                    headers: ['Metric', 'Value'],
                    rows: [['Total Sign Ups', analytics.totalSignUps], ['Total Paid Users', analytics.totalPaid], ['Total Subscribed', analytics.totalSubscribed], ['Total Revenue', analytics.totalRevenue]],
                    filename: 'analytics-export'
                  })
                  addNotification({ title: 'Export Successful', message: 'Analytics data exported as CSV', type: 'success' })
                }}
                className="px-4 py-2 bg-action text-white rounded-lg font-semibold hover:bg-pine"
              >
                Export CSV
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
              <StatCard title="Total Sign Ups" value={analytics.totalSignUps} icon="users" trend="+12.5% this month" />
              <StatCard title="Total Paid Users" value={analytics.totalPaid} icon="wallet" trend="+8.3% this month" />
              <StatCard title="Total Subscribed" value={analytics.totalSubscribed} icon="credit" trend="+15.2% this month" />
              <StatCard title="Total Revenue" value={money(analytics.totalRevenue)} icon="chart" trend="+22.1% this month" />
            </div>

            {/* Secondary Stats */}
            <div className="grid gap-6 sm:grid-cols-3 mb-8">
              <StatCard title="Active Vendors" value={analytics.activeVendors} icon="users" />
              <StatCard title="Total Parcels" value={analytics.totalParcels} icon="chart" />
              <StatCard title="Branches" value={analytics.branches} icon="chart" />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Recent Sign Ups */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
                <h2 className="text-lg font-extrabold mb-4">Recent Sign Ups</h2>
                <div className="space-y-3">
                  {recentSignUps.map((user) => (
                    <div key={user.id} className="flex items-center justify-between rounded-xl bg-desk px-4 py-3">
                      <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-sm text-quiet">{user.role} · {user.date}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${user.status === 'active' ? 'bg-mint text-action' : 'bg-hold text-hold-ink'}`}>
                        {user.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Revenue Chart Placeholder */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
                <h2 className="text-lg font-extrabold mb-4">Revenue Trend</h2>
                <div className="flex items-end justify-between gap-2 h-48">
                  {revenueByMonth.map((item) => {
                    const height = (item.revenue / 7500000) * 100
                    return (
                      <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full bg-mint rounded-t-lg transition-all hover:bg-pine" style={{ height: `${height}%` }} />
                        <span className="text-xs text-quiet">{item.month}</span>
                      </div>
                    )
                  })}
                </div>
                <div className="mt-4 text-center">
                  <p className="text-quiet">Total revenue: <strong className="text-pine">{money(analytics.totalRevenue)}</strong></p>
                </div>
              </div>
              </>
            ) : (
              <>
                <div className="mb-6">
                  <h1 className="text-[34px] leading-[1.13] font-extrabold tracking-[-.055em]">Audit Logs</h1>
                  <p className="mt-2 text-quiet">Track all system activities for security and compliance</p>
                </div>
                <AuditLog logs={auditLogs} />
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
