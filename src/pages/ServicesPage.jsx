import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SubPageHeader } from '../components/Header'
import { SubPageFooter } from '../components/Footer'
import LiveDemosSection from '../components/LiveDemosSection'
import { useScrollReveal } from '../hooks/useScrollReveal'

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Work' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

const SERVICES = [
  {
    id: 'web',
    num: '01',
    icon: 'language',
    title: 'Web Development',
    desc: 'Corporate websites, travel & trekking portals, headless e-commerce storefronts, and custom web applications engineered for speed, SEO, and conversions.',
    features: [
      'Responsive React & Next.js sites',
      'E-commerce & online booking flows',
      'Admin dashboards & CMS setup',
      'Core Web Vitals optimization',
    ],
    tags: ['React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'software',
    num: '02',
    icon: 'terminal',
    title: 'Software & SaaS Development',
    desc: 'Custom business software, ERP systems, secure APIs, and management portals built to simplify complex operations and scale with your team.',
    features: [
      'Custom ERP & management portals',
      'REST / cloud-native APIs',
      'Database architecture & backups',
      'Enterprise security & role access',
    ],
    tags: ['Node.js', 'Python', 'PostgreSQL'],
  },
  {
    id: 'marketing',
    num: '03',
    icon: 'campaign',
    title: 'Digital Marketing & SEO',
    desc: 'Data-driven marketing ecosystems combining technical SEO, paid media, creative content, and conversion rate optimization to turn attention into revenue.',
    features: [
      'Technical & on-page SEO',
      'Meta & Google Ads (PPC)',
      'Social media growth & creatives',
      'GA4, GTM & conversion tracking',
    ],
    tags: ['SEO', 'Google Ads', 'CRO'],
  },
  {
    id: 'ai',
    num: '04',
    icon: 'auto_awesome',
    title: 'AI & Workflow Automation',
    desc: 'Practical AI solutions that eliminate repetitive work—from automated lead scoping and smart assistants to integrated internal knowledge workflows.',
    features: [
      'Automated lead qualification',
      'Custom AI assistants & chatbots',
      'Business workflow automation',
      'API & CRM integrations',
    ],
    tags: ['AI Agents', 'Automation', 'APIs'],
  },
]

const PROCESS = [
  { step: '01', title: 'Discovery & Strategy', desc: 'We map your goals, users, technical scope, and measurable KPIs.' },
  { step: '02', title: 'UI/UX & Architecture', desc: 'Clear wireframes, design systems, and scalable backend planning.' },
  { step: '03', title: 'Build & Iterate', desc: 'Agile sprints with transparent demos, testing, and security checks.' },
  { step: '04', title: 'Launch & Growth', desc: 'Deployment, analytics setup, SEO tuning, and ongoing support.' },
]

export default function ServicesPage() {
  useScrollReveal()

  useEffect(() => {
    document.title = 'Services — TechSapana Digital Agency'
  }, [])

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip">
      <SubPageHeader />

      <main className="flex-1">
        {/* HERO */}
        <section className="hero-gradient-mesh border-b border-outline-variant py-10 sm:py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container/90 border border-outline-variant font-label text-label-md text-accent-soft uppercase">
              <span className="w-2 h-2 rounded-full bg-accent-soft"></span>
              OUR SERVICES
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface max-w-4xl text-balance">
              Web, Software, AI &amp;{' '}
              <span className="text-accent-soft">Digital Growth Solutions.</span>
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              End-to-end engineering and digital marketing capabilities built to elevate your brand,
              automate operations, and drive measurable revenue.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#live-demos"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary hover:bg-accent text-on-primary font-label text-label-lg transition-colors shadow-lg shadow-primary/25"
              >
                <span>View Live Demos</span>
                <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
              </a>
              <Link
                to="/contact#contact-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-surface-container hover:bg-surface-container-high border border-outline text-on-surface font-label text-label-lg transition-colors"
              >
                <span>Request a Quote</span>
              </Link>
            </div>
          </div>
        </section>

        {/* DETAILED SERVICES */}
        <section className="py-12 sm:py-16 lg:py-20 bg-surface border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SERVICES.map((svc) => (
              <article
                id={svc.id}
                key={svc.id}
                className="group relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-surface-container border border-outline-variant hover:border-primary/60 transition-all duration-300 flex flex-col gap-5"
              >
                <div className="flex items-start justify-between">
                  <span className="font-headline text-5xl font-bold text-accent-soft/80">
                    {svc.num}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-accent-soft group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <span className="material-symbols-outlined text-[26px]">{svc.icon}</span>
                  </div>
                </div>

                <div>
                  <h2 className="font-headline text-headline-md text-on-surface">{svc.title}</h2>
                  <p className="mt-3 font-body text-body-md text-on-surface-variant leading-relaxed">
                    {svc.desc}
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {svc.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant"
                    >
                      <span className="material-symbols-outlined text-accent-soft text-[16px]">
                        check_circle
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-outline-variant">
                  {svc.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent-soft text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* LIVE DEMOS OF PROJECTS MADE BY TECHSAPANA */}
        <LiveDemosSection
          id="live-demos"
          eyebrow="LIVE DEMOS"
          title="Projects Made by TechSapana"
          subtitle="Explore live websites and custom platforms engineered for real clients across tourism, e-commerce, printing, and healthcare."
        />

        {/* PROCESS */}
        <section className="py-12 sm:py-16 lg:py-20 bg-surface border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-12">
            <div className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto">
              <span className="font-label text-label-md text-accent-soft uppercase">
                HOW WE WORK
              </span>
              <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
                From Idea to <span className="text-accent-soft">Production Launch</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS.map((p) => (
                <div
                  key={p.step}
                  className="p-7 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-3"
                >
                  <span className="font-headline text-3xl font-bold text-accent-soft">{p.step}</span>
                  <h3 className="font-title text-title-lg text-on-surface">{p.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 sm:py-16 lg:py-20 bg-surface-container-low">
          <div className="max-w-5xl mx-auto px-page-margin text-center flex flex-col items-center gap-5">
            <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
              Ready to Build Something Great?
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
              Share your project goals with our Kathmandu engineering &amp; growth team and receive
              a clear scoping plan within 24 hours.
            </p>
            <Link
              to="/contact#contact-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary hover:bg-accent text-on-primary font-label text-label-lg transition-colors shadow-lg shadow-primary/30"
            >
              <span>Start Your Project</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link>
          </div>
        </section>
      </main>

      <SubPageFooter links={FOOTER_LINKS} />
    </div>
  )
}
