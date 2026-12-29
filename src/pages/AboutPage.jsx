import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SubPageHeader } from '../components/Header'
import { SubPageFooter } from '../components/Footer'
import { useScrollReveal } from '../hooks/useScrollReveal'

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

const VALUES = [
  {
    icon: 'architecture',
    title: 'Engineering Rigor',
    desc: 'Every platform is architected for security, performance, clean code, and long-term maintainability from day one.',
  },
  {
    icon: 'palette',
    title: 'Human-Centered Design',
    desc: 'Interfaces crafted for clarity and conversion—so real customers enjoy using the products we ship.',
  },
  {
    icon: 'rocket_launch',
    title: 'Growth-Focused Delivery',
    desc: 'We tie every technical and marketing decision back to measurable business outcomes and revenue growth.',
  },
  {
    icon: 'handshake',
    title: 'Transparent Partnership',
    desc: 'Clear milestones, honest communication, and dedicated support across Kathmandu, the USA, and Australia.',
  },
]

const TEAM_MEMBERS = [
  {
    id: 'ceo-krish',
    name: 'Krish Jung Thapa',
    role: 'CEO & Founder',
    bio: 'Leading product vision, architecture, and global growth at TechSapana.',
    photo: '/assets/images/ceo-krish.jpg',
  },
  {
    id: 'member-2',
    name: 'Engineering Lead',
    role: 'Full-Stack & Cloud Architecture',
    bio: 'Architecting scalable web applications, APIs, and secure cloud infrastructure.',
    photo: '',
  },
  {
    id: 'member-3',
    name: 'UI/UX & Product Designer',
    role: 'Design Systems & Conversion UX',
    bio: 'Crafting intuitive interfaces, responsive layouts, and cohesive brand experiences.',
    photo: '',
  },
  {
    id: 'member-4',
    name: 'Digital Growth Lead',
    role: 'SEO, Content & Performance Ads',
    bio: 'Driving organic visibility, high-intent traffic, and measurable campaign ROI.',
    photo: '',
  },
]

export default function AboutPage() {
  useScrollReveal()

  useEffect(() => {
    document.title = 'About — TechSapana Digital Agency'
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
              ABOUT TECHSAPANA
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface max-w-4xl text-balance">
              Engineering &amp; Digital Craft Studio{' '}
              <span className="text-accent-soft">Built in Nepal.</span>
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Headquartered in Kathmandu with global delivery across Nepal, the USA, and Australia,
              TechSapana partners with ambitious founders and enterprises to build resilient
              software, modern websites, and AI solutions engineered for real growth.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#founder"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary hover:bg-accent text-on-primary font-label text-label-lg transition-colors shadow-lg shadow-primary/25"
              >
                <span>Message from CEO</span>
                <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
              </a>
              <a
                href="#team"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-surface-container hover:bg-surface-container-high border border-outline text-on-surface font-label text-label-lg transition-colors"
              >
                <span>Meet Our Team</span>
              </a>
            </div>
          </div>
        </section>

        {/* STORY & STATS */}
        <section
          data-scroll-reveal="visible"
          className="py-12 sm:py-16 lg:py-20 bg-surface-container-low border-b border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="p-3 rounded-2xl bg-surface-container border border-outline-variant shadow-2xl">
                <img
                  src="/assets/images/image_3.png"
                  alt="TechSapana engineering team"
                  className="w-full h-80 sm:h-96 object-cover rounded-xl"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="font-label text-label-md text-accent-soft uppercase">OUR STORY</span>
              <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
                Built on Engineering Rigor &amp; Creative Clarity
              </h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                TechSapana brings product strategy, human-centered UI/UX design, full-stack
                engineering, and performance marketing under one roof. From custom ERP portals and
                AI workflows to high-converting travel and e-commerce platforms, every project is
                built to solve real business problems.
              </p>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Operating from Kathmandu, our team works closely with businesses across Nepal, the
                United States, and Australia with transparent communication and international
                delivery standards.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-outline-variant">
                <div>
                  <div className="font-display text-headline-md text-on-surface">50+</div>
                  <div className="font-body text-body-sm text-on-surface-variant">
                    Projects Engineered
                  </div>
                </div>
                <div>
                  <div className="font-display text-headline-md text-accent-soft">5.0 ★</div>
                  <div className="font-body text-body-sm text-on-surface-variant">
                    Google Rating
                  </div>
                </div>
                <div>
                  <div className="font-display text-headline-md text-on-surface">3</div>
                  <div className="font-body text-body-sm text-on-surface-variant">
                    Global Regions
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MESSAGE BY THE FOUNDER / CEO */}
        <section
          id="founder"
          className="py-12 sm:py-16 lg:py-20 bg-surface border-b border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="rounded-3xl overflow-hidden border border-primary/35 bg-surface-container-low shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-[520px] bg-surface-container">
                <img
                  src="/assets/images/ceo-krish.jpg"
                  alt="Krish Jung Thapa — CEO & Founder, TechSapana"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-surface-container-low/80 pointer-events-none"></div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-center gap-5 sm:gap-6">
                <span className="inline-flex w-fit items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/40 font-label text-label-md text-accent-soft uppercase tracking-wider">
                  LEADERSHIP VISION
                </span>

                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-on-surface">
                  AS LONG AS YOU DON&apos;T START...
                  <br />
                  <span className="text-accent-soft">JUST START.</span>
                </h2>

                <blockquote className="font-body text-body-lg lg:text-xl italic text-on-surface-variant leading-relaxed">
                  &ldquo;A great digital product isn&apos;t simply about writing code. It begins
                  with understanding the problem. Whether you need a high-converting website, custom
                  software, or an AI workflow, our job is to turn that idea into something people
                  can actually use.&rdquo;
                </blockquote>

                <div className="pt-6 mt-2 border-t border-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                  <div>
                    <div className="font-display text-xl font-bold tracking-wide text-on-surface">
                      KRISH JUNG THAPA
                    </div>
                    <div className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest mt-1">
                      CEO &amp; FOUNDER | TECHSAPANA
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex w-fit items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-on-surface hover:bg-white text-surface font-label text-label-lg font-semibold transition-colors shadow-lg"
                  >
                    Talk to Our Team
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="py-12 sm:py-16 lg:py-20 bg-surface-container-low border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
            <div className="flex flex-col items-start gap-3 max-w-2xl">
              <span className="font-label text-label-md text-accent-soft uppercase">
                HOW WE THINK
              </span>
              <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
                Principles That Guide <span className="text-accent-soft">Every Build</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((v) => (
                <article
                  key={v.title}
                  className="p-7 rounded-2xl bg-surface-container border border-outline-variant hover:border-primary/60 transition-colors flex flex-col gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-accent-soft">
                    <span className="material-symbols-outlined text-[24px]">{v.icon}</span>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">{v.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                    {v.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* OUR TEAM SECTION */}
        <section id="team" className="py-12 sm:py-16 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
            <div className="flex flex-col items-start gap-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant font-label text-label-md text-accent-soft uppercase">
                <span className="w-2 h-2 rounded-full bg-accent-soft"></span>
                OUR TEAM
              </span>
              <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
                The People Behind <span className="text-accent-soft">TechSapana</span>
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Meet the engineers, designers, and growth specialists turning ideas into dependable
                digital products.
              </p>
            </div>

            <div
              className="grid grid-flow-col auto-cols-[78%] sm:auto-cols-[46%] lg:grid-flow-row lg:grid-cols-4 lg:auto-cols-auto gap-4 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-2 lg:pb-0"
              style={{ scrollbarWidth: 'none' }}
            >
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.id}
                  className="snap-start group rounded-2xl overflow-hidden bg-surface-container border border-outline-variant hover:border-primary/60 transition-colors flex flex-col"
                >
                  <div className="relative aspect-[4/4] bg-surface-container-low overflow-hidden flex items-center justify-center">
                    {member.photo ? (
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-on-surface-variant">
                        <span className="material-symbols-outlined text-[52px] text-accent-soft/60">
                          account_circle
                        </span>
                        <span className="font-label text-xs uppercase tracking-wider">
                          Team Member
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col gap-2 flex-1">
                    <h3 className="font-title text-title-lg text-on-surface">{member.name}</h3>
                    <p className="font-label text-xs text-accent-soft uppercase tracking-wider">
                      {member.role}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant mt-1 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SubPageFooter links={FOOTER_LINKS} />
    </div>
  )
}
