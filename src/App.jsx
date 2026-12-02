import { useEffect, useState } from 'react'
import logo from './assets/Vyaporahub.png'
import './App.css'

// Change this to your real launch date
const LAUNCH_DATE = new Date('2027-03-01T00:00:00')
const WAITLIST_KEY = 'vyaporahub_waitlist'

const features = [
  {
    title: 'Launch your store in minutes',
    body: 'Pick a theme, add products and go live on your own domain. No code needed.',
    icon: (
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    ),
  },
  {
    title: 'Inventory & orders in one place',
    body: 'Track stock across channels, manage fulfilment and handle returns from a single dashboard.',
    icon: (
      <>
        <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
        <path d="m3 8 9 5 9-5M12 13v8" />
      </>
    ),
  },
  {
    title: 'Payments built in',
    body: 'Accept UPI, cards, wallets and cash on delivery, with fast settlements to your bank.',
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20M6 15h4" />
      </>
    ),
  },
  {
    title: 'Shipping that runs itself',
    body: 'Compare courier rates, print labels and send live tracking updates to customers.',
    icon: (
      <>
        <path d="M1 4h14v12H1zM15 9h4l4 4v3h-8" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
  },
  {
    title: 'Analytics that make sense',
    body: 'See revenue, best sellers and customer trends at a glance, and act on them.',
    icon: <path d="M3 3v18h18M7 15l4-4 3 3 6-6" />,
  },
  {
    title: 'Marketing tools included',
    body: 'Discount codes, abandoned-cart reminders and WhatsApp & email campaigns, out of the box.',
    icon: (
      <>
        <path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1Z" />
        <path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14" />
      </>
    ),
  },
]

const steps = [
  { n: '01', title: 'Join the waitlist', body: 'Reserve your spot and tell us about your business.' },
  { n: '02', title: 'Get early access', body: 'Waitlist members are invited first, in batches, before public launch.' },
  { n: '03', title: 'Start selling', body: 'Set up your store with founding-member pricing locked in.' },
]

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, target.getTime() - now)
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
      {children}
    </svg>
  )
}

function Logo({ className = '' }) {
  return (
    <span className={`logo-crop ${className}`}>
      <img src={logo} alt="Vyaporahub" />
    </span>
  )
}

function WaitlistForm({ variant = 'light', id }) {
  const [email, setEmail] = useState('')
  const [business, setBusiness] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [message, setMessage] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    const value = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus('error')
      setMessage('Please enter a valid email address.')
      return
    }
    setStatus('loading')

    // TODO: replace with a real API call, e.g.
    // await fetch('/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: value, business }) })
    await new Promise((r) => setTimeout(r, 700))
    const list = JSON.parse(localStorage.getItem(WAITLIST_KEY) || '[]')
    if (list.some((entry) => entry.email === value)) {
      setStatus('success')
      setMessage("You're already on the list. We'll be in touch soon!")
      return
    }
    list.push({ email: value, business, joinedAt: new Date().toISOString() })
    localStorage.setItem(WAITLIST_KEY, JSON.stringify(list))
    setStatus('success')
    setMessage("You're on the list! We'll email you when early access opens.")
    setEmail('')
    setBusiness('')
  }

  const dark = variant === 'dark'

  if (status === 'success') {
    return (
      <div className={`flex items-start gap-3 rounded-2xl border p-5 text-left ${dark ? 'border-white/15 bg-white/10 text-white' : 'border-emerald-200 bg-emerald-50 text-emerald-900'}`} role="status">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3"><path d="m5 12 5 5L20 7" /></svg>
        </span>
        <div>
          <p className="font-semibold">Thank you!</p>
          <p className={`text-sm ${dark ? 'text-white/75' : 'text-emerald-800'}`}>{message}</p>
        </div>
      </div>
    )
  }

  const input = dark
    ? 'border-white/15 bg-white/10 text-white placeholder:text-white/50 focus:border-amber-400 focus:ring-amber-400/30'
    : 'border-slate-200 bg-white text-navy placeholder:text-slate-400 focus:border-brand-orange focus:ring-brand-orange/20'

  return (
    <form onSubmit={onSubmit} noValidate className="w-full" id={id}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor={`${id}-email`}>Work email</label>
        <input
          id={`${id}-email`}
          type="email"
          required
          autoComplete="email"
          placeholder="you@business.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle') }}
          className={`h-12 w-full min-w-0 rounded-xl sm:flex-1 border px-4 text-[15px] outline-none transition focus:ring-4 ${input}`}
        />
        <label className="sr-only" htmlFor={`${id}-business`}>Business type</label>
        <select
          id={`${id}-business`}
          value={business}
          onChange={(e) => setBusiness(e.target.value)}
          className={`h-12 rounded-xl border px-3 text-[15px] outline-none transition focus:ring-4 sm:w-44 ${input} ${business ? '' : dark ? 'text-white/50' : 'text-slate-400'}`}
        >
          <option value="">Business type</option>
          <option>Fashion & apparel</option>
          <option>Electronics</option>
          <option>Grocery & FMCG</option>
          <option>Beauty & wellness</option>
          <option>Home & decor</option>
          <option>Handmade & crafts</option>
          <option>Other</option>
        </select>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-brand h-12 whitespace-nowrap rounded-xl px-6 font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:shadow-orange-500/40 disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'loading' ? 'Joining…' : 'Join the waitlist'}
        </button>
      </div>
      <p className={`mt-3 text-sm ${status === 'error' ? 'text-red-500' : dark ? 'text-white/60' : 'text-slate-500'}`} aria-live="polite">
        {status === 'error' ? message : 'Free to join. No spam — just a launch invite and early-bird pricing.'}
      </p>
    </form>
  )
}

function Countdown() {
  const t = useCountdown(LAUNCH_DATE)
  const units = [
    ['Days', t.days],
    ['Hours', t.hours],
    ['Minutes', t.minutes],
    ['Seconds', t.seconds],
  ]
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {units.map(([label, value]) => (
        <div key={label} className="rounded-2xl border border-slate-200/80 bg-white/80 px-2 py-3 text-center shadow-sm backdrop-blur sm:px-4">
          <div className="text-2xl font-bold tabular-nums text-navy sm:text-3xl">{String(value).padStart(2, '0')}</div>
          <div className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">{label}</div>
        </div>
      ))}
    </div>
  )
}

function DashboardPreview() {
  const bars = [38, 52, 44, 66, 58, 74, 88]
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-amber-300/30 via-orange-400/20 to-violet-500/25 blur-2xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
        <div className="flex items-center gap-1.5 border-b border-slate-100 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="ml-3 rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-500">dashboard.vyaporahub.com</span>
        </div>
        <div className="grid gap-4 p-5">
          <div className="grid grid-cols-3 gap-3">
            {[
              ['Revenue', '₹4.82L', '+18%'],
              ['Orders', '1,264', '+12%'],
              ['Visitors', '23.9K', '+26%'],
            ].map(([k, v, d]) => (
              <div key={k} className="rounded-xl border border-slate-100 bg-slate-50/60 p-3">
                <div className="text-xs text-slate-500">{k}</div>
                <div className="mt-1 text-lg font-bold text-navy">{v}</div>
                <div className="text-xs font-medium text-emerald-600">{d}</div>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-slate-100 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-navy">Sales this week</span>
              <span className="text-xs text-slate-400">Preview</span>
            </div>
            <div className="flex h-28 items-end gap-2">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-orange-500 to-amber-400" style={{ height: `${h}%`, opacity: 0.55 + i * 0.065 }} />
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-slate-100">
            {[
              ['#VH-1042', 'Cotton Kurta Set', 'Shipped', 'bg-violet-100 text-violet-700'],
              ['#VH-1041', 'Wireless Earbuds', 'Paid', 'bg-emerald-100 text-emerald-700'],
              ['#VH-1040', 'Ceramic Mug (x2)', 'Packing', 'bg-amber-100 text-amber-700'],
            ].map(([id, item, s, c]) => (
              <div key={id} className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5 text-sm last:border-0">
                <span className="font-medium text-slate-400">{id}</span>
                <span className="flex-1 px-3 text-navy">{item}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${c}`}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white font-sans text-slate-600 antialiased">
      {/* Nav */}
      <header className={`sticky top-0 z-40 transition ${scrolled ? 'border-b border-slate-200/70 bg-white/85 backdrop-blur-lg' : 'bg-transparent'}`}>
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-20">
          <a href="#top" aria-label="Vyaporahub home"><Logo className="h-9 w-[180px] sm:h-11 sm:w-[220px]" /></a>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-navy">Features</a>
            <a href="#how" className="hover:text-navy">How it works</a>
            <a href="#faq" className="hover:text-navy">FAQ</a>
          </div>
          <a href="#waitlist" className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy/90">
            Join waitlist
          </a>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative -mt-16 overflow-hidden pt-16 sm:-mt-20 sm:pt-20">
          <div className="hero-bg pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-700">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
                </span>
                Coming soon
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.6rem]">
                Everything you need to <span className="text-gradient">sell online</span>, in one hub.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                Vyaporahub is the all-in-one commerce platform for growing businesses. Build your store, take payments, ship orders and grow your sales — without juggling ten different tools.
              </p>

              <div className="mt-8 max-w-xl" id="waitlist">
                <WaitlistForm id="hero-waitlist" />
              </div>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex -space-x-2">
                  {['bg-amber-400', 'bg-orange-500', 'bg-violet-600', 'bg-navy'].map((c, i) => (
                    <span key={c} className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white ${c}`}>
                      {['RS', 'AK', 'PM', 'NJ'][i]}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-slate-600">
                  <span className="font-semibold text-navy">Sellers are already signing up</span> — be one of the first in line.
                </p>
              </div>
            </div>

            <DashboardPreview />
          </div>
        </section>

        {/* Countdown strip */}
        <section className="border-y border-slate-100 bg-slate-50/70">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">Launching soon</p>
              <h2 className="mt-1 text-2xl font-bold text-navy">Early access opens in</h2>
            </div>
            <div className="w-full max-w-md"><Countdown /></div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">What's coming</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">One platform to run your entire store</h2>
            <p className="mt-4 text-lg text-slate-600">From your first product to your thousandth order, Vyaporahub grows with you.</p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-500/5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-50 to-orange-100 text-orange-600 ring-1 ring-orange-200/60 transition group-hover:from-amber-400 group-hover:to-orange-500 group-hover:text-white">
                  <Icon>{f.icon}</Icon>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy">{f.title}</h3>
                <p className="mt-2 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-24 bg-navy">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">How early access works</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Get in before everyone else</h2>
            </div>
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.n} className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                  <span className="text-gradient text-4xl font-extrabold">{s.n}</span>
                  <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/65">{s.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 grid gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-violet-600/20 via-orange-500/10 to-amber-400/20 p-6 text-white sm:grid-cols-3">
              {[
                ['Founding-member pricing', 'Locked in for life'],
                ['Priority onboarding', '1:1 setup help'],
                ['Shape the roadmap', 'Direct line to our team'],
              ].map(([a, b]) => (
                <div key={a} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400 text-navy">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3"><path d="m5 12 5 5L20 7" /></svg>
                  </span>
                  <div>
                    <p className="font-semibold">{a}</p>
                    <p className="text-sm text-white/60">{b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-5 py-24">
          <h2 className="text-center text-3xl font-bold tracking-tight text-navy sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {[
              ['When will Vyaporahub launch?', 'We are onboarding waitlist members in batches ahead of our public launch. Join the waitlist and you will be among the first to get an invite.'],
              ['Does it cost anything to join the waitlist?', 'No. Joining is completely free and there is no obligation. Waitlist members also get exclusive early-bird pricing.'],
              ['Who is Vyaporahub for?', 'Small and growing businesses, D2C brands and offline retailers moving online — anyone who wants a professional store without the technical hassle.'],
              ['Can I move my existing store?', 'Yes. We are building import tools to bring your products, customers and orders over from other platforms.'],
            ].map(([q, a]) => (
              <details key={q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                  {q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-45 group-open:bg-orange-100 group-open:text-orange-600">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-5 pb-24">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-navy px-6 py-16 text-center sm:px-16">
            <div className="cta-glow pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Be first in line when we launch</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">Join the Vyaporahub waitlist for early access and founding-member pricing.</p>
              <div className="mx-auto mt-8 max-w-2xl text-left">
                <WaitlistForm variant="dark" id="footer-waitlist" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
          <Logo className="h-8 w-[160px]" />
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} Vyaporahub. All rights reserved.</p>
          <div className="flex gap-5 text-sm text-slate-500">
            <a href="#" className="hover:text-navy">Privacy</a>
            <a href="#" className="hover:text-navy">Terms</a>
            <a href="mailto:hello@vyaporahub.com" className="hover:text-navy">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
