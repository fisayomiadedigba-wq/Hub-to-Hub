import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { useAuth } from './context/AuthContext'
import { useTheme } from './context/ThemeContext'
import SearchBar from './components/SearchBar'
import ParcelTimeline from './components/ParcelTimeline'
import QRScanner from './components/QRScanner'
import { parcelService, subscriptionService } from './firebase/firestore'
import type { Parcel } from './firebase/types'

const icons = {
  box: 'M12 22 3 17V7l9-5 9 5v10l-9 5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  wallet: 'M20 8V5H5a2 2 0 0 0 0 4h16v12H5a2 2 0 0 1-2-2V7m18 6h-5v4h5',
  credit: 'M21 12V7H5a2 2 0 0 1 0-4h14v4M3 5v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z',
  settings: 'M4 7h16M4 17h16M8 5v4m8 6v4',
  logout: 'M11 4H4v16h7m-1-8h11m-4-4 4 4-4 4',
  menu: 'M3 12h18M3 6h18M3 18h18',
  home: 'M3 10l9-7 9 7v10H3zm6 10v-7h6v7',
  check: 'm5 12 4 4L19 6',
}

function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]}/></svg>
}

function Mark() {
  return <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-pine text-lime">
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 4v16m13-16v16M5.5 8.5h7l-2-2m2 2-2 2m8 5h-7l2-2m-2 2 2 2"/></svg>
  </span>
}

function Brand() {
  return <span className="flex items-center gap-2"><Mark/><span className="font-display text-lg font-extrabold tracking-[-.065em]">H2H</span></span>
}

const money = (value: number) => `₦${value.toLocaleString('en-NG')}`

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 15000,
    period: 'month',
    features: ['Up to 100 parcels/month', 'Basic analytics', 'Email support', '1 branch access'],
    popular: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 45000,
    period: 'month',
    features: ['Up to 500 parcels/month', 'Advanced analytics', 'Priority support', '3 branch access', 'API access'],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 120000,
    period: 'month',
    features: ['Unlimited parcels', 'Custom analytics', '24/7 support', 'Unlimited branches', 'White-label option', 'Dedicated manager'],
    popular: false,
  },
]

export default function VendorDashboard() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [activeTab, setActiveTab] = useState<'home' | 'pricing' | 'parcels' | 'settings'>('home')
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [showScanner, setShowScanner] = useState(false)
  const [myParcels, setMyParcels] = useState<Parcel[]>([])
  const [currentSubscription, setCurrentSubscription] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      if (!user) return
      
      try {
        const [parcelsData, subscriptionData] = await Promise.all([
          parcelService.getByVendor(user.id),
          subscriptionService.getActiveByUserId(user.id)
        ])
        setMyParcels(parcelsData)
        setCurrentSubscription(subscriptionData)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [user])

  return (
    <div className="min-h-dvh bg-[#e8ede6] text-sm text-ink">
      <div className="mx-auto min-h-dvh w-full max-w-[440px] bg-desk shadow-[0_0_44px_#203a2218]">
        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-line bg-white pt-[env(safe-area-inset-top)]">
          <div className="flex min-h-16 items-center justify-between gap-2 px-4">
            <Link to="/" aria-label="H2H Home" className="flex min-h-11 items-center rounded-xl">
              <Brand />
            </Link>
            <div className="flex items-center gap-2">
              <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-desk" aria-label="Toggle theme">
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>
              <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-action">Vendor</span>
              <div className="h-9 w-9 rounded-full bg-pine text-lime flex items-center justify-center font-bold">{user?.name?.charAt(0).toUpperCase() || 'V'}</div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="space-y-4 px-4 pt-5 pb-[calc(5.75rem+env(safe-area-inset-bottom))]">
          {activeTab === 'home' && (
            <>
              <div className="relative isolate overflow-hidden rounded-[20px] bg-pine px-4 py-4.5 text-white">
                <h2 className="text-[23px] leading-tight font-extrabold tracking-tight">Welcome, Vendor!</h2>
                <p className="mt-1.5 text-[#e0eee3]">Manage your parcels and subscription.</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_1px_2px_#132d1908]">
                  <p className="text-quiet">Active Plan</p>
                  <p className="mt-2 text-[28px] leading-none font-extrabold text-pine">Pro</p>
                  <p className="mt-1 text-sm text-quiet">{money(45000)}/month</p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_1px_2px_#132d1908]">
                  <p className="text-quiet">Parcels This Month</p>
                  <p className="mt-2 text-[28px] leading-none font-extrabold text-pine">247</p>
                  <p className="mt-1 text-sm text-quiet">of 500 included</p>
                </div>
              </div>

              <section>
                <h2 className="mb-3 text-lg font-extrabold tracking-tight">Quick Actions</h2>
                <div className="space-y-2">
                  <button onClick={() => setActiveTab('parcels')} className="flex min-h-14 w-full items-center gap-3 rounded-xl border border-line bg-white px-4 font-semibold hover:bg-mint">
                    <Icon name="box" size={20} />
                    <span className="flex-1 text-left">My Parcels</span>
                    <Icon name="menu" size={16} />
                  </button>
                  <button onClick={() => setActiveTab('pricing')} className="flex min-h-14 w-full items-center gap-3 rounded-xl border border-line bg-white px-4 font-semibold hover:bg-mint">
                    <Icon name="credit" size={20} />
                    <span className="flex-1 text-left">Subscription Plans</span>
                    <Icon name="menu" size={16} />
                  </button>
                  <button onClick={() => setActiveTab('settings')} className="flex min-h-14 w-full items-center gap-3 rounded-xl border border-line bg-white px-4 font-semibold hover:bg-mint">
                    <Icon name="settings" size={20} />
                    <span className="flex-1 text-left">Settings</span>
                    <Icon name="menu" size={16} />
                  </button>
                </div>
              </section>
            </>
          )}

          {activeTab === 'pricing' && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-[28px] leading-tight font-extrabold">Subscription Plans</h2>
              </div>
              <p className="text-quiet">Choose the plan that fits your business needs.</p>

              <div className="space-y-4">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`relative rounded-2xl border-2 p-5 shadow-[0_1px_2px_#132d1908] ${plan.popular ? 'border-action bg-mint' : 'border-line bg-white'} ${selectedPlan === plan.id ? 'ring-2 ring-action ring-offset-2' : ''}`}
                  >
                    {plan.popular && (
                      <span className="absolute -top-3 left-4 rounded-full bg-action px-3 py-1 text-xs font-bold text-white">Most Popular</span>
                    )}
                    <div className="flex items-baseline gap-1">
                      <span className="text-[36px] leading-none font-extrabold text-pine">{money(plan.price)}</span>
                      <span className="text-quiet">/{plan.period}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold">{plan.name}</h3>
                    <ul className="mt-4 space-y-2">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Icon name="check" size={16} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => setSelectedPlan(plan.id)}
                      className={`mt-4 w-full rounded-xl py-3 font-bold ${plan.popular ? 'bg-action text-white hover:bg-pine' : 'border-2 border-action text-action hover:bg-mint'}`}
                    >
                      {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                    </button>
                  </div>
                ))}
              </div>

              {selectedPlan && (
                <div className="rounded-2xl bg-pine p-4 text-white">
                  <h3 className="font-bold">Ready to subscribe?</h3>
                  <p className="mt-1 text-[#e0eee3]">You've selected the {plans.find(p => p.id === selectedPlan)?.name} plan.</p>
                  <button className="mt-3 w-full rounded-xl bg-lime py-3 font-bold text-pine">
                    Proceed to Payment
                  </button>
                </div>
              )}
            </>
          )}

          {activeTab === 'parcels' && (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-[28px] leading-tight font-extrabold">My Parcels</h2>
                <button onClick={() => setShowScanner(true)} className="p-2 rounded-lg bg-mint text-action">
                  📷
                </button>
              </div>

              <SearchBar placeholder="Search parcels..." onSearch={setSearchQuery} />

              <div className="space-y-3">
                {myParcels.filter(p => p.id.toLowerCase().includes(searchQuery.toLowerCase()) || p.recipient.toLowerCase().includes(searchQuery.toLowerCase())).map((parcel) => (
                  <div key={parcel.id} className="rounded-2xl border border-line bg-white p-4 shadow-[0_1px_2px_#132d1908]">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-lg">{parcel.id}</p>
                        <p className="text-quiet">{parcel.recipient}</p>
                        <p className="mt-1 text-sm text-quiet">{parcel.date}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        parcel.status === 'delivered' ? 'bg-mint text-action' :
                        parcel.status === 'in-transit' ? 'bg-[#fff7ed] text-[#ea580c]' :
                        'bg-hold text-hold-ink'
                      }`}>
                        {parcel.status}
                      </span>
                    </div>
                    <ParcelTimeline events={[
                      { id: '1', type: 'received', title: 'Parcel Received', description: `Received at Ikeja Hub`, timestamp: Date.now() - 86400000, actor: 'Counter Staff', location: 'Ikeja Hub' },
                      ...(parcel.status !== 'pending' ? [{ id: '2', type: 'paid', title: 'Payment Confirmed', description: 'Pickup fee paid', timestamp: Date.now() - 72000000, actor: 'System' }] : []),
                      ...(parcel.status === 'in-transit' ? [{ id: '3', type: 'transferred', title: 'In Transit', description: 'Parcel in transit to destination', timestamp: Date.now() - 36000000, actor: 'Logistics' }] : []),
                      ...(parcel.status === 'delivered' ? [{ id: '4', type: 'collected', title: 'Delivered', description: 'Parcel successfully delivered', timestamp: Date.now(), actor: 'Recipient' }] : []),
                    ]} />
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'settings' && (
            <>
              <h2 className="text-[28px] leading-tight font-extrabold">Settings</h2>

              <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_1px_2px_#132d1908]">
                <h3 className="font-bold mb-3">Account</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-pine text-lime flex items-center justify-center font-bold text-lg">V</div>
                    <div>
                      <p className="font-semibold">Vendor Account</p>
                      <p className="text-sm text-quiet">vendor@h2h.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_1px_2px_#132d1908]">
                <h3 className="font-bold mb-3">Subscription</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Professional Plan</p>
                    <p className="text-sm text-quiet">Renews on Jan 19, 2027</p>
                  </div>
                  <button onClick={() => setActiveTab('pricing')} className="rounded-xl bg-mint px-3 py-2 font-semibold text-action text-sm">
                    Change Plan
                  </button>
                </div>
              </div>

              <Link to="/profile" className="flex min-h-14 w-full items-center gap-3 rounded-xl border border-line bg-white px-4 font-semibold text-action hover:bg-mint">
                <Icon name="settings" size={20} />
                <span>Profile Settings</span>
              </Link>
              <Link to="/help" className="flex min-h-14 w-full items-center gap-3 rounded-xl border border-line bg-white px-4 font-semibold text-action hover:bg-mint">
                <Icon name="info" size={20} />
                <span>Help & Support</span>
              </Link>
              <button onClick={logout} className="flex min-h-14 w-full items-center gap-3 rounded-xl border border-line bg-white px-4 font-semibold text-action hover:bg-mint">
                <Icon name="logout" size={20} />
                <span>Sign Out</span>
              </button>
            </>
          )}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto grid w-full max-w-[440px] grid-cols-4 border-t border-line bg-white px-2 pt-1.5 pb-[calc(.35rem+env(safe-area-inset-bottom))] shadow-[0_-4px_14px_#152d160b]">
          <button onClick={() => setActiveTab('home')} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl font-semibold ${activeTab === 'home' ? 'text-action' : 'text-quiet hover:bg-desk'}`}>
            <span className={`grid h-7 w-11 place-items-center rounded-lg ${activeTab === 'home' ? 'bg-mint' : ''}`}>
              <Icon name="home" size={20} />
            </span>
            Home
          </button>
          <button onClick={() => setActiveTab('parcels')} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl font-semibold ${activeTab === 'parcels' ? 'text-action' : 'text-quiet hover:bg-desk'}`}>
            <span className={`grid h-7 w-11 place-items-center rounded-lg ${activeTab === 'parcels' ? 'bg-mint' : ''}`}>
              <Icon name="box" size={20} />
            </span>
            Parcels
          </button>
          <button onClick={() => setActiveTab('pricing')} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl font-semibold ${activeTab === 'pricing' ? 'text-action' : 'text-quiet hover:bg-desk'}`}>
            <span className={`grid h-7 w-11 place-items-center rounded-lg ${activeTab === 'pricing' ? 'bg-mint' : ''}`}>
              <Icon name="credit" size={20} />
            </span>
            Plans
          </button>
          <button onClick={() => setActiveTab('settings')} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl font-semibold ${activeTab === 'settings' ? 'text-action' : 'text-quiet hover:bg-desk'}`}>
            <span className={`grid h-7 w-11 place-items-center rounded-lg ${activeTab === 'settings' ? 'bg-mint' : ''}`}>
              <Icon name="settings" size={20} />
            </span>
            Settings
          </button>
        </nav>
        {showScanner && <QRScanner onScan={(code) => console.log('Scanned:', code)} onClose={() => setShowScanner(false)} />}
      </div>
    </div>
  )
}
