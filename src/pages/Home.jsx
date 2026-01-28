import Navbar from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import aboutImage from '@/assets/about-visual.svg'
import { ClipboardList, ShoppingBasket, Stethoscope } from 'lucide-react'
import Footer from '@/components/ui/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white from-blue-50 via-white to-emerald-50 text-gray-900 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100">
      <Navbar />
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 right-[-10%] h-80 w-80 rounded-full bg-blue-200/40 blur-3xl dark:bg-blue-900/30" />
        <div className="pointer-events-none absolute top-32 left-[-15%] h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-900/30" />
        <main id="home" className="mx-auto max-w-6xl px-6 pb-20 pt-14">
          <section className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 text-XL font-semibold text-blue-900 dark:border-blue-500/40 dark:bg-slate-900 dark:text-blue-200">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Enjoy our system & Use easly
              </div>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 dark:text-slate-100 sm:text-5xl">
                One dashboard for inventory, prescriptions, and sales.
              </h1>
              <p className="mt-4 text-lg text-gray-600 dark:text-slate-300">
                Keep your pharmacy running fast with real-time stock, patient-ready scripts,
                and simple checkout in a clean blue-green interface.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button asChild className="h-12 px-6 text-base bg-gradient-to-r from-blue-600 to-emerald-600 text-white hover:from-blue-700 hover:to-emerald-700">
                  <Link to="/register">Get Started</Link>
                </Button>
                <Button asChild variant="outline" className="h-12 px-6 text-base border-blue-200 text-blue-700 hover:bg-blue-50">
                  <Link to="/login">Login</Link>
                </Button>
                <Footer />
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6 text-sm text-gray-600 dark:text-slate-300">
                <div>
                  <p className="text-2xl font-bold text-blue-700">98%</p>
                  <p>Stock accuracy</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-emerald-600">24/7</p>
                  <p>Operational insight</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-700">2m</p>
                  <p>Average setup</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl border border-blue-100 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900/70">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=1200&q=80"
                    alt="Pharmacy shelves with medicine"
                    className="h-[420px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-900 via-slate-900/20 to-emerald-900/40" />
                  <div className="absolute bottom-6 bg-white left-6 right-6 rounded-2xl bg- border border-blue-500 white p-4 text-gray-900 backdrop-blur dark:bg-slate-950/80 dark:text-slate-100">
                    <p className="text-sm font-semibold">Fast, clean workflows</p>
                    <p className="mt-1 text-sm text-gray-600 dark:text-slate-300">
                      Everything your pharmacy needs in a single, modern view.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <section id="about" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-300">About</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-slate-100">Built for busy pharmacies</h2>
            <p className="mt-4 text-gray-600 dark:text-slate-300">
              Pharma blends inventory, sales, and prescription workflows into one simple view.
              Keep your shelves stocked, your team synced, and your customers happy.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">Reliable inventory</p>
                <p className="mt-2 text-sm text-gray-600 dark:text-slate-300">
                  Track low stock, expiry dates, and reorder points in seconds.
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">Fast checkout</p>
                <p className="mt-2 text-sm text-gray-600 dark:text-slate-300">
                  Sell items and record payments with clear profit insight.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-blue-100 bg-white p-4 shadow-lg dark:border-slate-800 dark:bg-slate-900/70">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={aboutImage}
                alt="Pharmacy team and customer"
                className="h-[360px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 via-transparent to-emerald-900/40" />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 p-4 text- backdrop-blur dark:bg-slate-950/80 dark:text-slate-100">
                <p className="text-sm font-semibold">People-first workflow</p>
                <p className="mt-1 text-sm text-gray-600 dark:text-slate-300">
                  Serve patients faster with a clean, focused layout.
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-3 rounded-2xl border border-emerald-100 bg-blue-500 p-4 text-sm text-emerald-800 dark:border-emerald-500/30 dark:bg-blue-500/8 dark:text-white">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                Smart insights to prevent stockouts.
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                Fast checkout flows with clear profit tracking.
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                Secure local data for smaller clinics.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-blue-500 dark:bg-blue-950/90">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-xl font-semibold text-white dark:text-white">Services</p>
          <h2 className="mt-2 text-3xl font-bold text-white dark:text-slate-100">Everything you need, nothing extra</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Inventory Control',
                description: 'Track batches, expiry, and reorder levels in one view.',
                icon: ShoppingBasket
              },
              {
                title: 'Prescription Flow',
                description: 'Quickly record and dispense prescriptions with confidence.',
                icon: Stethoscope
              },
              {
                title: 'Sales Analytics',
                description: 'See daily profit trends and top-performing items.',
                icon: ClipboardList
              }
            ].map((service) => {
              const Icon = service.icon
              return (
                <div key={service.title} className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-600 text-white shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100">{service.title}</h3>
                  </div>
                  <p className="mt-3 text-sm text-gray-600 dark:text-slate-300">{service.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-emerald-100 bg-gradient-to-r from-blue-600 to-emerald-600 p-8 text-white">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-white/80">Contact</p>
              <h2 className="mt-2 text-3xl font-bold">Talk to the Pharma team</h2>
              <p className="mt-3 text-white/90">
                Ready to modernize your pharmacy? We are here to help you onboard fast.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <p className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-white" />
                  support@pharma.app
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-white" />
                  +1 (555) 010-2026
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-white" />
                  Mogadishu and remote support
                </p>
              </div>
            </div>
            <form className="rounded-2xl bg-white/95 p-5 text-gray-900 shadow-lg backdrop-blur">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Full name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-md border border-blue-100 bg-white px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-md border border-blue-100 bg-white px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <label className="text-sm font-medium text-gray-700">Message</label>
                <textarea
                  rows="4"
                  placeholder="Tell us about your pharmacy..."
                  className="w-full rounded-md border border-blue-100 bg-white px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <Button className="mt-5 w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white hover:from-blue-700 hover:to-emerald-700">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
