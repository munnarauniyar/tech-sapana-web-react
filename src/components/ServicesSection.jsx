import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const API_BARS = [
  { label: 'Auth', height: 78, scale: 0.72, dur: '2.6s', delay: '0s' },
  { label: 'API', height: 94, scale: 0.84, dur: '2.2s', delay: '0.2s' },
  { label: 'Sync', height: 64, scale: 0.68, dur: '2.9s', delay: '0.4s' },
  { label: 'DB', height: 88, scale: 0.78, dur: '2.4s', delay: '0.15s' },
  { label: 'Edge', height: 72, scale: 0.66, dur: '3.1s', delay: '0.35s' },
  { label: 'Hooks', height: 96, scale: 0.86, dur: '2.3s', delay: '0.5s' },
  { label: 'Queue', height: 82, scale: 0.74, dur: '2.7s', delay: '0.1s' },
]

const VITALS = [
  { label: 'Performance', value: '100%', pct: 100, delay: '0ms', color: 'from-blue-600 to-cyan-400' },
  { label: 'SEO', value: '100%', pct: 100, delay: '140ms', color: 'from-blue-500 to-sky-400' },
  { label: 'Accessibility', value: '98%', pct: 98, delay: '280ms', color: 'from-blue-600 to-indigo-400' },
]

const AI_GRAPH_LABELS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7']

const AI_METRICS = [
  { label: 'Manual Ops Reduced', value: '-68%', width: 68 },
  { label: 'Response Speed', value: '+3.4x', width: 88 },
  { label: 'System Uptime', value: '99.9%', width: 99.9 },
]

export default function ServicesSection() {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -24px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="services-section"
      ref={sectionRef}
      data-scroll-reveal="hidden"
      className={`relative overflow-hidden py-14 sm:py-18 lg:py-24 bg-[#070A11] border-b border-white/10 ${
        inView ? 'bento-in-view' : ''
      }`}
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none"
      ></div>
      <div
        aria-hidden="true"
        className="absolute bottom-0 -left-32 w-80 h-80 rounded-full bg-cyan-500/10 blur-[110px] pointer-events-none"
      ></div>

      <div className="relative max-w-7xl mx-auto px-page-margin">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-14">
          <div className="flex flex-col items-start gap-4 max-w-2xl">
            <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B101B] border border-white/10 font-label text-xs font-semibold tracking-widest text-[#60A5FA] uppercase">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse"
              ></span>
              OUR CAPABILITIES
            </p>

            <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-white text-balance">
              Engineering-First Solutions.{' '}
              <span className="text-[#3B82F6]">Built to Scale Your Business.</span>
            </h2>
          </div>

          <p className="font-body text-body-md lg:text-body-lg text-slate-400 max-w-md leading-relaxed">
            We combine modern web engineering, custom software, and practical AI automation to build
            digital products that drive measurable revenue.
          </p>
        </div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* CARD 01 — CUSTOM SOFTWARE (lg:col-span-7) */}
          <article className="bento-card group relative isolate overflow-hidden lg:col-span-7 rounded-3xl border border-white/10 p-6 sm:p-8 flex flex-col gap-6">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            ></div>

            <div className="relative grid grid-cols-1 md:grid-cols-[1.1fr_.9fr] gap-6 items-center flex-1">
              {/* Left Copy */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-label text-xs font-semibold tracking-widest text-[#60A5FA] uppercase">
                    01 / CUSTOM SOFTWARE
                  </span>
                </div>

                <h3 className="font-headline text-2xl sm:text-[28px] font-bold text-white leading-tight">
                  Custom Software &amp; APIs
                </h3>

                <p className="font-body text-body-md text-slate-400 leading-relaxed">
                  Scalable business systems, ERP portals, secure backend architecture, and third-party
                  integrations engineered for reliability and speed.
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {['Node.js', 'TypeScript', 'PostgreSQL', 'REST/GraphQL'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#60A5FA] text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Live API Throughput Widget */}
              <div
                aria-hidden="true"
                className="rounded-2xl bg-[#070A11]/90 border border-white/10 p-4 sm:p-5 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-300 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>API Gateway Status</span>
                  </div>
                  <span className="text-[#60A5FA] font-semibold">14ms avg</span>
                </div>

                <div className="h-28 flex items-end justify-between gap-2 pt-2">
                  {API_BARS.map((bar) => (
                    <div key={bar.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                      <div
                        className="bento-eq-bar w-full rounded-t-md bg-gradient-to-t from-blue-600/80 to-cyan-400 shadow-[0_0_16px_rgba(59,130,246,0.3)]"
                        style={{
                          height: `${bar.height}%`,
                          '--breathe-scale': bar.scale,
                          '--breathe-dur': bar.dur,
                          '--breathe-delay': bar.delay,
                        }}
                      ></div>
                      <span className="text-[10px] text-slate-500">{bar.label}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px] text-slate-400">
                  <span>Throughput</span>
                  <span className="text-white font-semibold">99.98% OK</span>
                </div>
              </div>
            </div>

            <Link
              to="/services/custom-software-development"
              className="relative flex items-center justify-between pt-4 border-t border-white/10 font-label text-sm font-medium text-[#60A5FA] hover:text-white transition-colors"
            >
              <span>Explore Custom Software</span>
              <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </article>

          {/* CARD 02 — WEB DEVELOPMENT (lg:col-span-5) */}
          <article className="bento-card group relative isolate overflow-hidden lg:col-span-5 rounded-3xl border border-white/10 p-6 sm:p-8 flex flex-col gap-6">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            ></div>

            <div className="relative flex flex-col gap-4">
              <span className="font-label text-xs font-semibold tracking-widest text-[#60A5FA] uppercase">
                02 / WEB ENGINEERING
              </span>

              <h3 className="font-headline text-2xl sm:text-[26px] font-bold text-white leading-tight">
                High-Speed Web Development
              </h3>

              <p className="font-body text-body-md text-slate-400 leading-relaxed">
                Conversion-focused websites, SaaS frontends, and e-commerce platforms built for
                Core Web Vitals and organic growth.
              </p>

              <div className="flex flex-wrap gap-2">
                {['React', 'Next.js', 'Tailwind CSS'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#60A5FA] text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Web Vitals Mini Dashboard */}
            <div
              aria-hidden="true"
              className="relative rounded-2xl bg-[#070A11]/90 border border-white/10 p-4 sm:p-5 flex flex-col gap-3.5 mt-auto"
            >
              <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                <span>Core Web Vitals</span>
                <span className="text-emerald-400">Lighthouse Ready</span>
              </div>

              {VITALS.map((v) => (
                <div key={v.label} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">{v.label}</span>
                    <span className="text-white font-semibold tabular-nums">{v.value}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`bento-bar-fill bento-shimmer h-full rounded-full bg-gradient-to-r ${v.color}`}
                      style={{ width: `${v.pct}%`, transitionDelay: v.delay }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/services/web-development"
              className="relative flex items-center justify-between pt-4 border-t border-white/10 font-label text-sm font-medium text-[#60A5FA] hover:text-white transition-colors"
            >
              <span>Explore Web Development</span>
              <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </article>

          {/* CARD 03 — AI SOLUTIONS & AUTOMATION (lg:col-span-12) */}
          <article className="bento-card group relative isolate overflow-hidden lg:col-span-12 rounded-3xl border border-white/10 p-6 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-blue-600/12 blur-[100px] opacity-40 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            ></div>

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 flex flex-col gap-4">
                <span className="font-label text-xs font-semibold tracking-widest text-[#60A5FA] uppercase">
                  03 / AI &amp; AUTOMATION
                </span>

                <h3 className="font-headline text-2xl sm:text-3xl font-bold text-white leading-tight">
                  AI Solutions &amp; Workflow Automation
                </h3>

                <p className="font-body text-body-md text-slate-400 leading-relaxed max-w-xl">
                  Custom AI agents, LLM integrations, smart lead qualification, and automated
                  customer &amp; operations workflows that cut manual hours and accelerate response
                  times.
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {['AI Agents', 'OpenAI / LLMs', 'Python', 'Workflow Automation'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#60A5FA] text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  to="/services/ai-solutions"
                  className="inline-flex w-fit items-center gap-2 pt-3 font-label text-sm font-medium text-[#60A5FA] hover:text-white transition-colors"
                >
                  <span>Explore AI Solutions</span>
                  <span
                    aria-hidden="true"
                    className="group-hover:translate-x-1 transition-transform"
                  >
                    →
                  </span>
                </Link>
              </div>

              {/* Right Efficiency & Automation Impact Visualizer */}
              <div className="lg:col-span-6 rounded-2xl bg-[#070A11]/90 border border-white/10 p-5 sm:p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
                    Efficiency &amp; Automation Impact
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-cyan-400 font-medium">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"
                    ></span>
                    Live Signal
                  </span>
                </div>

                {/* Animated Area / Line Graph */}
                <div aria-hidden="true" className="w-full">
                  <svg
                    viewBox="0 0 420 120"
                    className="w-full h-28 sm:h-32 overflow-visible"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="aiGraphStroke" x1="0" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="55%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#22D3EE" />
                      </linearGradient>
                      <linearGradient id="aiGraphFill" x1="210" y1="8" x2="210" y2="112" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
                        <stop offset="55%" stopColor="#2563EB" stopOpacity="0.12" />
                        <stop offset="100%" stopColor="#070A11" stopOpacity="0" />
                      </linearGradient>
                      <filter id="aiGraphGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3.5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Subtle horizontal grid lines */}
                    <line x1="0" y1="24" x2="420" y2="24" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
                    <line x1="0" y1="56" x2="420" y2="56" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
                    <line x1="0" y1="88" x2="420" y2="88" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />

                    {/* Area gradient fill */}
                    <path
                      className="bento-area-fill"
                      d="M0 98 C35 96, 48 76, 70 74 C98 71, 112 82, 140 66 C168 50, 185 56, 210 42 C238 26, 256 44, 280 34 C308 22, 330 28, 350 18 C374 6, 396 14, 420 12 L420 112 L0 112 Z"
                      fill="url(#aiGraphFill)"
                    />

                    {/* Rising glowing spline line */}
                    <path
                      className="bento-line-path"
                      d="M0 98 C35 96, 48 76, 70 74 C98 71, 112 82, 140 66 C168 50, 185 56, 210 42 C238 26, 256 44, 280 34 C308 22, 330 28, 350 18 C374 6, 396 14, 420 12"
                      stroke="url(#aiGraphStroke)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      filter="url(#aiGraphGlow)"
                    />

                    {/* Data node dots */}
                    <circle cx="70" cy="74" r="3" fill="#3B82F6" opacity="0.85" />
                    <circle cx="140" cy="66" r="3" fill="#3B82F6" opacity="0.9" />
                    <circle cx="210" cy="42" r="3.5" fill="#60A5FA" />
                    <circle cx="280" cy="34" r="3.5" fill="#38BDF8" />
                    <circle cx="350" cy="18" r="3.5" fill="#22D3EE" />

                    {/* Pulsing live endpoint */}
                    <circle className="bento-live-dot" cx="420" cy="12" r="6" fill="#22D3EE" />
                    <circle cx="420" cy="12" r="3.5" fill="#FFFFFF" />
                  </svg>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 px-0.5">
                    {AI_GRAPH_LABELS.map((lbl) => (
                      <span key={lbl}>{lbl}</span>
                    ))}
                  </div>
                </div>

                {/* Impact Metrics */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-3 border-t border-white/10">
                  {AI_METRICS.map((m, idx) => (
                    <div key={m.label} className="flex flex-col gap-1.5">
                      <span className="font-display text-lg sm:text-xl font-bold text-white tabular-nums">
                        {m.value}
                      </span>
                      <span className="text-[11px] text-slate-400 leading-tight">{m.label}</span>
                      <div
                        aria-hidden="true"
                        className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden mt-1"
                      >
                        <div
                          className="bento-bar-fill bento-shimmer h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
                          style={{ width: `${m.width}%`, transitionDelay: `${idx * 140}ms` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
