import { Link } from 'react-router-dom'
import { CONTACT_INFO } from '../data/siteData'

const REGIONS = [
  {
    code: 'NP',
    title: 'Nepal — HQ Studio',
    meta: 'Kathmandu · GMT+5:45',
    detail: 'Core engineering, UI/UX, AI & strategy hub',
    badge: 'Headquarters',
  },
  {
    code: 'US',
    title: 'United States',
    meta: 'Async & Overlap Sprints',
    detail: 'Custom web platforms, SaaS & ongoing support',
    badge: 'Active Clients',
  },
  {
    code: 'AU',
    title: 'Australia',
    meta: 'AEST / AEDT Friendly',
    detail: 'E-commerce, SEO & full-stack delivery',
    badge: 'Active Clients',
  },
]

const DELIVERY_STATS = [
  { value: '50+', label: 'Projects Shipped' },
  { value: '5.0 ★', label: 'Google Rating' },
  { value: '< 24h', label: 'Avg. Response' },
]

export default function GlobalDeliverySection() {
  return (
    <section
      id="global-delivery"
      data-scroll-reveal="hidden"
      className="py-12 sm:py-16 lg:py-24 bg-surface border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Left Mission Copy */}
        <div data-scroll-reveal="hidden" className="flex flex-col items-start gap-5 sm:gap-6">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant font-label text-label-md text-accent-soft uppercase">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-accent-soft"></span>
            OUR MISSION
          </span>
          <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
            Built in Nepal.
            <br />
            <span className="text-accent-soft">Thinking Globally.</span>
          </h2>
          <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
            TechSapana combines human-centered UI/UX design with robust software engineering to
            transform commercial concepts into reliable, high-performance digital products.
          </p>
          <p className="font-body text-body-md text-on-surface-variant max-w-xl">
            From our Kathmandu office, we deliver international standards to teams across Nepal, the
            USA, Australia, and worldwide.
          </p>
          <Link
            to="/contact#contact-form"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary hover:bg-accent text-on-primary font-label text-label-lg transition-colors shadow-lg shadow-primary/25"
          >
            <span>Let&apos;s discuss your project</span>
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
              arrow_forward
            </span>
          </Link>
        </div>

        {/* Right Global Delivery Hub Card (replaces heavy map iframe on Home) */}
        <div
          data-scroll-reveal="hidden"
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B101B] p-6 sm:p-8 shadow-2xl shadow-surface/50 flex flex-col gap-6"
        >
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-blue-600/15 blur-3xl pointer-events-none"
          ></div>

          {/* Card Header */}
          <div className="relative flex items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold tracking-widest text-[#60A5FA] uppercase">
                Global Delivery Network
              </span>
              <h3 className="font-title text-lg sm:text-xl font-semibold text-white">
                3 Regions · One Engineering Team
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-medium shrink-0">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"
              ></span>
              Available
            </span>
          </div>

          {/* Active Regions List */}
          <div className="relative flex flex-col gap-3">
            {REGIONS.map((region) => (
              <div
                key={region.code}
                className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#070A11]/85 border border-white/10 hover:border-blue-500/40 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center font-label text-xs font-bold text-[#60A5FA] shrink-0">
                    {region.code}
                  </div>
                  <div className="min-w-0">
                    <div className="font-title text-sm sm:text-base font-semibold text-white truncate">
                      {region.title}
                    </div>
                    <div className="text-xs text-slate-400 truncate">{region.detail}</div>
                  </div>
                </div>
                <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-slate-300 whitespace-nowrap shrink-0">
                  {region.meta}
                </span>
              </div>
            ))}
          </div>

          {/* Mini Delivery Metrics */}
          <div className="relative grid grid-cols-3 gap-3 pt-4 border-t border-white/10 text-center">
            {DELIVERY_STATS.map((s) => (
              <div key={s.label} className="flex flex-col gap-0.5">
                <span className="font-display text-lg sm:text-xl font-bold text-white tabular-nums">
                  {s.value}
                </span>
                <span className="text-[11px] text-slate-400">{s.label}</span>
              </div>
            ))}
          </div>

          {/* Compact Location & Contact Links */}
          <div className="relative pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <a
              href={CONTACT_INFO.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#60A5FA] transition-colors"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-[#60A5FA]">
                location_on
              </span>
              <span>Kathmandu, Nepal</span>
              <span aria-hidden="true" className="material-symbols-outlined text-[15px]">
                open_in_new
              </span>
            </a>

            <a
              href={CONTACT_INFO.phoneHref}
              className="text-[#60A5FA] hover:text-white font-medium transition-colors whitespace-nowrap"
            >
              +977&nbsp;9768785693
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
