import { Link } from 'react-router'

const icons = {
  admin: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  manager: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  vendor: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z',
  counter: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10h.01',
}

function Icon({ name, size = 24 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]}/></svg>
}

function Mark() {
  return <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-pine text-lime">
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 4v16m13-16v16M5.5 8.5h7l-2-2m2 2-2 2m8 5h-7l2-2m-2 2 2 2"/></svg>
  </span>
}

function Brand() {
  return <span className="flex items-center gap-2"><Mark/><span className="font-display text-[32px] leading-none font-extrabold tracking-[-.065em]">H2H</span></span>
}

const roles = [
  { to: '/admin', title: 'Admin', description: 'Analytics dashboard - Desktop only', icon: 'admin', desktop: true },
  { to: '/manager', title: 'Manager', description: 'Branch management - Desktop only', icon: 'manager', desktop: true },
  { to: '/vendor', title: 'Vendor', description: 'Subscription & pricing - Mobile first', icon: 'vendor', desktop: false },
  { to: '/counter', title: 'Store Counter', description: 'Parcel pickup desk - Mobile first', icon: 'counter', desktop: false },
] as const

export default function Landing() {
  return (
    <div className="min-h-dvh bg-[#e8ede6] text-sm text-ink">
      <div className="mx-auto min-h-dvh w-full max-w-6xl bg-desk">
        <header className="border-b border-line bg-white px-6 py-4">
          <div className="flex items-center justify-between">
            <Brand />
            <nav className="flex items-center gap-6">
              <Link to="/about" className="font-semibold text-quiet hover:text-action">About</Link>
              <Link to="/contact" className="font-semibold text-quiet hover:text-action">Contact</Link>
            </nav>
          </div>
        </header>
        
        <main className="px-6 py-12">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-[48px] leading-[1.1] font-extrabold tracking-tight text-pine">
              Hub-to-Hub Logistics
            </h1>
            <p className="mt-4 text-xl text-quiet">
              Secure parcel management across multiple branches with role-based access control.
            </p>
          </div>

          <section className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role) => (
              <Link
                key={role.to}
                to={role.to}
                className="group relative overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908] transition-all hover:shadow-lg hover:border-action"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-mint text-action group-hover:bg-pine group-hover:text-lime">
                  <Icon name={role.icon} size={28} />
                </div>
                <h2 className="text-xl font-extrabold">{role.title}</h2>
                <p className="mt-2 text-quiet">{role.description}</p>
                {role.desktop && (
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-desk px-2.5 py-1 text-xs font-semibold text-quiet">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>
                    Desktop
                  </span>
                )}
              </Link>
            ))}
          </section>

          <footer className="mt-16 border-t border-line pt-8 text-center text-quiet">
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/about" className="hover:text-action">About</Link>
              <Link to="/terms" className="hover:text-action">Terms of Service</Link>
              <Link to="/privacy" className="hover:text-action">Privacy Policy</Link>
              <Link to="/contact" className="hover:text-action">Contact Us</Link>
            </div>
            <p className="mt-4 text-xs">© 2026 H2H Logistics. All rights reserved.</p>
          </footer>
        </main>
      </div>
    </div>
  )
}
