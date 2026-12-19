import { Link } from 'react-router'

function Mark() {
  return <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-pine text-lime">
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 4v16m13-16v16M5.5 8.5h7l-2-2m2 2-2 2m8 5h-7l2-2m-2 2 2 2"/></svg>
  </span>
}

function Brand() {
  return <span className="flex items-center gap-2"><Mark/><span className="font-display text-xl font-extrabold tracking-[-.065em]">H2H</span></span>
}

export default function Terms() {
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
          <h1 className="text-[40px] leading-[1.1] font-extrabold tracking-tight text-pine mb-6">Terms of Service</h1>
          
          <div className="prose max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-extrabold mb-3">1. Acceptance of Terms</h2>
              <p className="text-quiet leading-relaxed">
                By accessing and using H2H Logistics, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">2. User Accounts</h2>
              <p className="text-quiet leading-relaxed mb-3">
                Users are responsible for maintaining the confidentiality of their account credentials. You agree to notify us immediately of any unauthorized use of your account.
              </p>
              <ul className="list-disc pl-5 text-quiet space-y-2">
                <li>You must be at least 18 years old to create an account</li>
                <li>You must provide accurate and complete information</li>
                <li>You are responsible for all activities under your account</li>
                <li>You may not share your account credentials with others</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">3. Service Description</h2>
              <p className="text-quiet leading-relaxed mb-3">
                H2H Logistics provides parcel management services including:
              </p>
              <ul className="list-disc pl-5 text-quiet space-y-2">
                <li>Parcel tracking and verification</li>
                <li>Branch management tools</li>
                <li>Analytics and reporting</li>
                <li>Role-based access control</li>
                <li>Subscription-based pricing plans</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">4. Subscription Plans</h2>
              <p className="text-quiet leading-relaxed mb-3">
                We offer various subscription plans with different features and pricing:
              </p>
              <ul className="list-disc pl-5 text-quiet space-y-2">
                <li><strong>Starter:</strong> Up to 100 parcels/month, basic features</li>
                <li><strong>Professional:</strong> Up to 500 parcels/month, advanced features</li>
                <li><strong>Enterprise:</strong> Unlimited parcels, full feature access</li>
              </ul>
              <p className="text-quiet leading-relaxed mt-3">
                Subscriptions are billed monthly and can be cancelled at any time. Refunds are handled on a case-by-case basis.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">5. Acceptable Use Policy</h2>
              <p className="text-quiet leading-relaxed mb-3">
                You agree not to:
              </p>
              <ul className="list-disc pl-5 text-quiet space-y-2">
                <li>Use the service for any illegal purpose</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with the operation of the service</li>
                <li>Use the service to transmit malicious code or viruses</li>
                <li>Violate any applicable laws or regulations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">6. Data and Privacy</h2>
              <p className="text-quiet leading-relaxed">
                Your use of H2H Logistics is also governed by our Privacy Policy. Please review our Privacy Policy to understand how we collect, use, and protect your personal information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">7. Limitation of Liability</h2>
              <p className="text-quiet leading-relaxed">
                H2H Logistics shall not be liable for any indirect, incidental, special, or consequential damages arising from the use or inability to use our service. Our total liability shall not exceed the amount you paid for the service in the preceding twelve months.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">8. Termination</h2>
              <p className="text-quiet leading-relaxed">
                We reserve the right to suspend or terminate your account at any time for violation of these terms or for any other reason at our sole discretion. You may also terminate your account at any time through your account settings.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">9. Changes to Terms</h2>
              <p className="text-quiet leading-relaxed">
                We may update these terms from time to time. Continued use of the service after changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">10. Contact Information</h2>
              <p className="text-quiet leading-relaxed">
                For questions about these Terms of Service, please contact us through our <Link to="/contact" className="text-action hover:underline">contact page</Link>.
              </p>
            </section>
          </div>
        </main>

        <footer className="border-t border-line bg-white px-6 py-8 text-center text-quiet">
          <div className="flex flex-wrap justify-center gap-6 mb-4">
            <Link to="/about" className="hover:text-action">About</Link>
            <Link to="/privacy" className="hover:text-action">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-action">Contact Us</Link>
          </div>
          <p className="text-xs">© 2026 H2H Logistics. All rights reserved.</p>
        </footer>
      </div>
    </div>
  )
}
