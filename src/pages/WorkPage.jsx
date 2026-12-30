import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SubPageHeader } from '../components/Header'
import { SubPageFooter } from '../components/Footer'
import PageHero from '../components/PageHero'
import LiveDemosSection from '../components/LiveDemosSection'
import { useScrollReveal } from '../hooks/useScrollReveal'

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export default function WorkPage() {
  useScrollReveal()

  useEffect(() => {
    document.title = 'Work — TechSapana Digital Agency'
  }, [])

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip">
      <SubPageHeader />

      <main className="flex-1">
        <PageHero
          eyebrow="PORTFOLIO & CASE STUDIES"
          title="Work That"
          highlight="Shows Results."
          subtitle="Selected live websites, custom software platforms, and digital commerce experiences engineered by TechSapana for clients across Nepal, the USA, and Australia."
          botLabel="Live demos ready"
          botHoverLabel="Check our work! ✨"
          botBadgeTop="6+ Live Sites"
          botBadgeBottom="5.0 ★ Rated"
        />

        <LiveDemosSection
          id="demos"
          eyebrow="LIVE PORTFOLIO"
          title="Built for Real-World Results"
          subtitle="Filter by industry and click any card to explore the live production website."
          mobileScroll
        />

        <section id="case-studies" className="py-12 sm:py-16 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="group rounded-2xl overflow-hidden bg-surface-container border border-outline-variant hover:border-primary/60 transition-colors">
              <div className="h-56 overflow-hidden">
                <img
                  src="/assets/images/image_1.png"
                  alt="Himalayan FinTech Portal"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <span className="font-label text-label-md text-accent-soft uppercase">
                  WEB &amp; SOFTWARE
                </span>
                <h2 className="font-title text-title-lg text-on-surface">
                  Himalayan FinTech Portal
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Real-time payment orchestration and merchant analytics dashboard.
                </p>
              </div>
            </article>

            <article className="group rounded-2xl overflow-hidden bg-surface-container border border-outline-variant hover:border-primary/60 transition-colors">
              <div className="h-56 overflow-hidden">
                <img
                  src="/assets/images/image_2.png"
                  alt="Apex Commerce Australia"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <span className="font-label text-label-md text-accent-soft uppercase">
                  E-COMMERCE &amp; SEO
                </span>
                <h2 className="font-title text-title-lg text-on-surface">
                  Apex Commerce Australia
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Headless storefront with 3.4x organic traffic growth in 6 months.
                </p>
              </div>
            </article>

            <article className="group rounded-2xl overflow-hidden bg-surface-container border border-outline-variant hover:border-primary/60 transition-colors">
              <div className="h-56 overflow-hidden">
                <img
                  src="/assets/images/image_3.png"
                  alt="SapanaOps Enterprise Suite"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <span className="font-label text-label-md text-accent-soft uppercase">
                  AI &amp; AUTOMATION
                </span>
                <h2 className="font-title text-title-lg text-on-surface">
                  SapanaOps Enterprise Suite
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Custom operations platform automating multi-region logistics.
                </p>
              </div>
            </article>
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/contact#contact-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary hover:bg-accent text-on-primary font-label text-label-lg transition-colors shadow-lg shadow-primary/25"
            >
              <span>Discuss Your Project</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link>
          </div>
        </section>
      </main>

      <SubPageFooter links={FOOTER_LINKS} />
    </div>
  )
}
