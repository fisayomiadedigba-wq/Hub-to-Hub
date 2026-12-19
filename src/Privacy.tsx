import { Link } from 'react-router'

function Mark() {
  return <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-pine text-lime">
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 4v16m13-16v16M5.5 8.5h7l-2-2m2 2-2 2m8 5h-7l2-2m-2 2 2 2"/></svg>
  </span>
}

function Brand() {
  return <span className="flex items-center gap-2"><Mark/><span className="font-display text-xl font-extrabold tracking-[-.065em]">H2H</span></span>
}

export default function Privacy() {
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
          <h1 className="text-[40px] leading-[1.1] font-extrabold tracking-tight text-pine mb-6">Privacy Policy</h1>
          
          <div className="prose max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-extrabold mb-3">1. Information We Collect</h2>
              <p className="text-quiet leading-relaxed mb-3">
                H2H Logistics collects the following types of information:
              </p>
              <ul className="list-disc pl-5 text-quiet space-y-2">
                <li><strong>Account Information:</strong> Name, email address, phone number, and role assignment</li>
                <li><strong>Operational Data:</strong> Parcel details, branch locations, transaction history</li>
                <li><strong>Usage Data:</strong> Login times, pages visited, features used</li>
                <li><strong>Device Information:</strong> IP address, browser type, device identifier</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">2. How We Use Your Information</h2>
              <p className="text-quiet leading-relaxed mb-3">
                We use your information to:
              </p>
              <ul className="list-disc pl-5 text-quiet space-y-2">
                <li>Provide and maintain our services</li>
                <li>Process transactions and manage subscriptions</li>
                <li>Send important notifications about your account</li>
                <li>Analyze usage patterns to improve our services</li>
                <li>Ensure security and prevent fraud</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">3. Data Sharing</h2>
              <p className="text-quiet leading-relaxed mb-3">
                We do not sell your personal information. We may share your data only in the following circumstances:
              </p>
              <ul className="list-disc pl-5 text-quiet space-y-2">
                <li><strong>With Your Consent:</strong> When you explicitly authorize sharing</li>
                <li><strong>Service Providers:</strong> With trusted third parties who assist in operating our service</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">4. Data Security</h2>
              <p className="text-quiet leading-relaxed">
                We implement industry-standard security measures to protect your information, including encryption, secure servers, and access controls. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">5. Data Retention</h2>
              <p className="text-quiet leading-relaxed">
                We retain your information for as long as necessary to provide our services and fulfill the purposes outlined in this policy. Account data may be retained for a reasonable period after account closure for legal and operational purposes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">6. Your Rights</h2>
              <p className="text-quiet leading-relaxed mb-3">
                You have the right to:
              </p>
              <ul className="list-disc pl-5 text-quiet space-y-2">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Opt out of marketing communications</li>
                <li>Export your data</li>
                <li>Withdraw consent where applicable</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">7. Cookies and Tracking</h2>
              <p className="text-quiet leading-relaxed">
                We use cookies and similar technologies to improve user experience, analyze usage patterns, and maintain session state. You can manage cookie preferences through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">8. Third-Party Services</h2>
              <p className="text-quiet leading-relaxed">
                Our service may contain links to third-party websites or integrate with third-party services. These third parties have their own privacy policies, and we are not responsible for their practices.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">9. Children's Privacy</h2>
              <p className="text-quiet leading-relaxed">
                Our service is not intended for children under 18. We do not knowingly collect personal information from minors. If we become aware of such collection, we will take steps to delete it.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">10. International Data Transfers</h2>
              <p className="text-quiet leading-relaxed">
                Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your data in accordance with this privacy policy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">11. Changes to This Policy</h2>
              <p className="text-quiet leading-relaxed">
                We may update this privacy policy from time to time. We will notify users of significant changes via email or through our service. Continued use after changes constitutes acceptance of the new policy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-extrabold mb-3">12. Contact Us</h2>
              <p className="text-quiet leading-relaxed">
                For questions about this Privacy Policy or to exercise your rights, please contact us through our <Link to="/contact" className="text-action hover:underline">contact page</Link>.
              </p>
            </section>
          </div>
        </main>

        <footer className="border-t border-line bg-white px-6 py-8 text-center text-quiet">
          <div className="flex flex-wrap justify-center gap-6 mb-4">
            <Link to="/about" className="hover:text-action">About</Link>
            <Link to="/terms" className="hover:text-action">Terms of Service</Link>
            <Link to="/contact" className="hover:text-action">Contact Us</Link>
          </div>
          <p className="text-xs">© 2026 H2H Logistics. All rights reserved.</p>
        </footer>
      </div>
    </div>
  )
}
