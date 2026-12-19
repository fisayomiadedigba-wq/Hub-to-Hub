import { Link } from 'react-router'

function Mark() {
  return <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-pine text-lime">
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 4v16m13-16v16M5.5 8.5h7l-2-2m2 2-2 2m8 5h-7l2-2m-2 2 2 2"/></svg>
  </span>
}

function Brand() {
  return <span className="flex items-center gap-2"><Mark/><span className="font-display text-xl font-extrabold tracking-[-.065em]">H2H</span></span>
}

export default function About() {
  return (
    <div className="min-h-dvh bg-[#e8ede6] text-sm text-ink">
      <div className="mx-auto min-h-dvh w-full max-w-4xl bg-desk">
        <header className="border-b border-line bg-white px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 font-semibold text-action hover:underline">
              <Brand />
              <span>Back to Home</span>
            </Link>
          </div>
        </header>
        
        <main className="px-6 py-12">
          <h1 className="text-[40px] leading-[1.1] font-extrabold tracking-tight text-pine mb-6">About H2H Logistics</h1>
          
          <div className="prose max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-extrabold mb-4">Our Mission</h2>
              <p className="text-quiet leading-relaxed">
                H2H Logistics is a cutting-edge parcel management system designed to streamline logistics operations across multiple branches. Our platform provides role-based access control, real-time tracking, and comprehensive analytics to help businesses manage their delivery operations efficiently.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-extrabold mb-4">What We Offer</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
                  <h3 className="font-bold text-lg mb-2">Role-Based Access</h3>
                  <p className="text-quiet">Admin, Manager, Vendor, and Store Counter roles with tailored interfaces for each user type.</p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
                  <h3 className="font-bold text-lg mb-2">Real-Time Tracking</h3>
                  <p className="text-quiet">Track parcels across branches with instant status updates and verification systems.</p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
                  <h3 className="font-bold text-lg mb-2">Analytics Dashboard</h3>
                  <p className="text-quiet">Comprehensive analytics for admins to monitor sign-ups, payments, subscriptions, and revenue.</p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
                  <h3 className="font-bold text-lg mb-2">Branch Management</h3>
                  <p className="text-quiet">Managers can oversee multiple branches, assign staff roles, and monitor operations.</p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
                  <h3 className="font-bold text-lg mb-2">Flexible Subscription</h3>
                  <p className="text-quiet">Vendors can choose from Starter, Professional, or Enterprise plans based on their needs.</p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
                  <h3 className="font-bold text-lg mb-2">Mobile-First Design</h3>
                  <p className="text-quiet">Optimized interfaces for field operations with responsive desktop support for management roles.</p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-extrabold mb-4">User Roles</h2>
              <div className="space-y-4">
                <div className="rounded-xl border border-line bg-white p-5">
                  <h3 className="font-bold text-lg mb-2">Admin</h3>
                  <p className="text-quiet">Platform-wide analytics, user management, revenue tracking, and subscription oversight. Desktop-optimized interface.</p>
                </div>
                <div className="rounded-xl border border-line bg-white p-5">
                  <h3 className="font-bold text-lg mb-2">Manager</h3>
                  <p className="text-quiet">Branch management, staff assignment, location oversight, and operational monitoring. Desktop-optimized interface.</p>
                </div>
                <div className="rounded-xl border border-line bg-white p-5">
                  <h3 className="font-bold text-lg mb-2">Vendor</h3>
                  <p className="text-quiet">Parcel management, subscription plans, and pricing. Mobile-first design for on-the-go access.</p>
                </div>
                <div className="rounded-xl border border-line bg-white p-5">
                  <h3 className="font-bold text-lg mb-2">Store Counter</h3>
                  <p className="text-quiet">Parcel pickup verification, receiving, and handover operations. Mobile-first design for counter staff.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Contact Us</h2>
              <p className="text-quiet mb-4">Have questions or need support? We're here to help.</p>
              <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-action px-4 font-bold text-white hover:bg-pine">
                Get in Touch
              </Link>
            </section>
          </div>
        </main>

        <footer className="border-t border-line bg-white px-6 py-8 text-center text-quiet">
          <div className="flex flex-wrap justify-center gap-6 mb-4">
            <Link to="/terms" className="hover:text-action">Terms of Service</Link>
            <Link to="/privacy" className="hover:text-action">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-action">Contact Us</Link>
          </div>
          <p className="text-xs">© 2026 H2H Logistics. All rights reserved.</p>
        </footer>
      </div>
    </div>
  )
}
