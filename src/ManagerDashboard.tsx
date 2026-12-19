import { useState, useEffect } from 'react'
import { useAuth } from './context/AuthContext'
import { useTheme } from './context/ThemeContext'
import SearchBar from './components/SearchBar'
import BulkActions from './components/BulkActions'
import { branchService, staffService } from './firebase/firestore'
import type { Branch, Staff } from './firebase/types'

const icons = {
  branch: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  users: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zm7 4a4 4 0 11-8 0 4 4 0 018 0z',
  box: 'M12 22 3 17V7l9-5 9 5v10l-9 5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  chart: 'M3 3v18h18M18 17V9M13 17V5M8 17v-3',
  settings: 'M4 7h16M4 17h16M8 5v4m8 6v4',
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

const StatCard = ({ title, value, icon }: { title: string; value: string | number; icon: keyof typeof icons }) => (
  <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-quiet">{title}</p>
        <p className="mt-2 text-[32px] leading-none font-extrabold tracking-tight text-pine">{value}</p>
      </div>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-action">
        <Icon name={icon} size={24} />
      </div>
    </div>
  </div>
)

export default function ManagerDashboard() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [branches, setBranches] = useState<Branch[]>([])
  const [staff, setStaff] = useState<Staff[]>([])
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null)
  const [selectedStaff, setSelectedStaff] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [branchesData, staffData] = await Promise.all([
          branchService.getAll(),
          staffService.getAll()
        ])
        setBranches(branchesData)
        setStaff(staffData)
        if (branchesData.length > 0) {
          setSelectedBranch(branchesData[0])
        }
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
            {sidebarOpen && <span className="font-semibold">Manager Portal</span>}
          </div>
          <nav className="p-4 space-y-1">
            <button className="flex w-full items-center gap-3 rounded-xl bg-mint px-3 py-2.5 font-semibold text-action">
              <Icon name="chart" size={20} />
              {sidebarOpen && <span>Dashboard</span>}
            </button>
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 font-semibold text-quiet hover:bg-desk">
              <Icon name="branch" size={20} />
              {sidebarOpen && <span>Branches</span>}
            </button>
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 font-semibold text-quiet hover:bg-desk">
              <Icon name="users" size={20} />
              {sidebarOpen && <span>Staff</span>}
            </button>
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 font-semibold text-quiet hover:bg-desk">
              <Icon name="box" size={20} />
              {sidebarOpen && <span>Parcels</span>}
            </button>
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 font-semibold text-quiet hover:bg-desk">
              <Icon name="settings" size={20} />
              {sidebarOpen && <span>Settings</span>}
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
              <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-desk" aria-label="Toggle theme">
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
              <span className="font-semibold">{user?.name || 'Manager'}</span>
              <div className="h-9 w-9 rounded-full bg-pine text-lime flex items-center justify-center font-bold">{user?.name?.charAt(0).toUpperCase() || 'M'}</div>
            </div>
          </header>

          {/* Dashboard Content */}
          <main className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-[34px] leading-[1.13] font-extrabold tracking-[-.055em]">Branch Management</h1>
                <p className="mt-2 text-quiet">Overview of branch operations and staff assignments</p>
              </div>
              <SearchBar placeholder="Search staff or branches..." onSearch={setSearchQuery} className="w-64" />
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
              <StatCard title="Total Branches" value={branches.length} icon="branch" />
              <StatCard title="Total Staff" value={staff.length} icon="users" />
              <StatCard title="Parcels Today" value={319} icon="box" />
              <StatCard title="Active Staff" value={staff.filter(s => s.status === 'active').length} icon="users" />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Branches */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
                <h2 className="text-lg font-extrabold mb-4">Branch Locations</h2>
                <div className="space-y-3">
                  {branches.map((branch) => (
                    <button
                      key={branch.id}
                      onClick={() => setSelectedBranch(branch)}
                      className={`w-full flex items-center justify-between rounded-xl px-4 py-3 text-left transition-all ${selectedBranch.id === branch.id ? 'bg-mint border-2 border-action' : 'bg-desk hover:bg-mint'}`}
                    >
                      <div>
                        <p className="font-semibold">{branch.name}</p>
                        <p className="text-sm text-quiet">{branch.address}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-pine">{branch.parcelsToday}</p>
                        <p className="text-xs text-quiet">parcels today</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Staff */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
                <h2 className="text-lg font-extrabold mb-4">Staff Members - {selectedBranch.name}</h2>
                <div className="space-y-3">
                  {staff.filter(s => s.branch === selectedBranch.name && (s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.role.toLowerCase().includes(searchQuery.toLowerCase()))).map((person) => (
                    <div key={person.id} className="flex items-center justify-between rounded-xl bg-desk px-4 py-3">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedStaff.includes(person.id.toString())}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedStaff([...selectedStaff, person.id.toString()])
                            } else {
                              setSelectedStaff(selectedStaff.filter(id => id !== person.id.toString()))
                            }
                          }}
                          className="w-4 h-4 accent-action"
                        />
                        <div className="h-10 w-10 rounded-full bg-pine text-lime flex items-center justify-center font-bold">
                          {person.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-semibold">{person.name}</p>
                          <p className="text-sm text-quiet">{person.role}</p>
                        </div>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${person.status === 'active' ? 'bg-mint text-action' : 'bg-hold text-hold-ink'}`}>
                        {person.status}
                      </span>
                    </div>
                  ))}
                  {staff.filter(s => s.branch === selectedBranch.name).length === 0 && (
                    <p className="text-center text-quiet py-4">No staff assigned to this branch</p>
                  )}
                </div>
              </div>

              <BulkActions
                selectedItems={selectedStaff}
                onAction={(action, items) => {
                  if (action === 'clear') setSelectedStaff([])
                  else console.log('Bulk action:', action, items)
                }}
                availableActions={[
                  { id: 'assign-role', label: 'Assign Role', icon: '👤' },
                  { id: 'change-branch', label: 'Change Branch', icon: '📍' },
                ]}
              />
            </div>

            {/* Role Assignment Section */}
            <div className="mt-6 rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
              <h2 className="text-lg font-extrabold mb-4">Assign Role & Location</h2>
              <form className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-semibold mb-1.5">Staff Member</label>
                  <select className="min-h-12 w-full rounded-xl border border-[#bacbbe] bg-white px-3 text-base">
                    <option>Select staff...</option>
                    {staff.map(s => <option key={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1.5">Role</label>
                  <select className="min-h-12 w-full rounded-xl border border-[#bacbbe] bg-white px-3 text-base">
                    <option>Counter Officer</option>
                    <option>Branch Manager</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1.5">Branch Location</label>
                  <select className="min-h-12 w-full rounded-xl border border-[#bacbbe] bg-white px-3 text-base">
                    {branches.map(b => <option key={b.id}>{b.name}</option>)}
                  </select>
                </div>
              </form>
              <button className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-action px-4 font-bold text-white hover:bg-pine">
                Update Assignment
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
