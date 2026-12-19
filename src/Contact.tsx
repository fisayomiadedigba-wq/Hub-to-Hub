import { useState } from 'react'
import { Link } from 'react-router'

function Mark() {
  return <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-pine text-lime">
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 4v16m13-16v16M5.5 8.5h7l-2-2m2 2-2 2m8 5h-7l2-2m-2 2 2 2"/></svg>
  </span>
}

function Brand() {
  return <span className="flex items-center gap-2"><Mark/><span className="font-display text-xl font-extrabold tracking-[-.065em]">H2H</span></span>
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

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
          <h1 className="text-[40px] leading-[1.1] font-extrabold tracking-tight text-pine mb-6">Contact Us</h1>
          
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold mb-4">Get in Touch</h2>
              <p className="text-quiet mb-6">
                Have questions, feedback, or need support? Fill out the form and our team will get back to you within 24 hours.
              </p>

              <div className="space-y-4">
                <div className="rounded-xl border border-line bg-white p-5">
                  <h3 className="font-bold mb-1">Email</h3>
                  <p className="text-quiet">support@h2hlogistics.com</p>
                </div>
                <div className="rounded-xl border border-line bg-white p-5">
                  <h3 className="font-bold mb-1">Phone</h3>
                  <p className="text-quiet">+234 (0) 800 H2H HELP</p>
                </div>
                <div className="rounded-xl border border-line bg-white p-5">
                  <h3 className="font-bold mb-1">Office Address</h3>
                  <p className="text-quiet">
                    18 Allen Avenue, Ikeja<br />
                    Lagos, Nigeria
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-white p-5">
                  <h3 className="font-bold mb-1">Business Hours</h3>
                  <p className="text-quiet">
                    Monday - Friday: 8:00 AM - 6:00 PM<br />
                    Saturday: 9:00 AM - 2:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            <div>
              {submitted ? (
                <div className="rounded-2xl border-2 border-action bg-mint p-8 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="grid h-16 w-16 place-items-center rounded-full bg-action text-white">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-2xl font-extrabold text-pine mb-2">Message Sent!</h2>
                  <p className="text-quiet mb-6">
                    Thank you for contacting us. Our team will review your message and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-action px-4 font-bold text-white hover:bg-pine"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_#132d1908]">
                  <h2 className="text-xl font-extrabold mb-4">Send us a Message</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block font-semibold mb-1.5">Full Name</label>
                      <input
                        type="text"
                        required
                        className="min-h-12 w-full rounded-xl border border-[#bacbbe] bg-white px-3 text-base"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1.5">Email Address</label>
                      <input
                        type="email"
                        required
                        className="min-h-12 w-full rounded-xl border border-[#bacbbe] bg-white px-3 text-base"
                        placeholder="Enter your email"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1.5">Subject</label>
                      <select className="min-h-12 w-full rounded-xl border border-[#bacbbe] bg-white px-3 text-base">
                        <option value="">Select a topic</option>
                        <option value="general">General Inquiry</option>
                        <option value="support">Technical Support</option>
                        <option value="billing">Billing & Subscription</option>
                        <option value="partnership">Partnership</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1.5">Role</label>
                      <select className="min-h-12 w-full rounded-xl border border-[#bacbbe] bg-white px-3 text-base">
                        <option value="">Select your role</option>
                        <option value="admin">Admin</option>
                        <option value="manager">Manager</option>
                        <option value="vendor">Vendor</option>
                        <option value="counter">Store Counter</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1.5">Message</label>
                      <textarea
                        required
                        rows={5}
                        className="min-h-12 w-full rounded-xl border border-[#bacbbe] bg-white px-3 py-2 text-base resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-action px-4 font-bold text-white hover:bg-pine"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </main>

        <footer className="border-t border-line bg-white px-6 py-8 text-center text-quiet">
          <div className="flex flex-wrap justify-center gap-6 mb-4">
            <Link to="/about" className="hover:text-action">About</Link>
            <Link to="/terms" className="hover:text-action">Terms of Service</Link>
            <Link to="/privacy" className="hover:text-action">Privacy Policy</Link>
          </div>
          <p className="text-xs">© 2026 H2H Logistics. All rights reserved.</p>
        </footer>
      </div>
    </div>
  )
}
