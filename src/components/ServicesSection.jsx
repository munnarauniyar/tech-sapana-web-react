import { Link } from 'react-router-dom'

export default function ServicesSection() {
  return (
    <section
      id="services-section"
      data-scroll-reveal="hidden"
      className="relative overflow-hidden py-12 sm:py-16 lg:py-24 bg-surface border-b border-outline-variant"
    >
      {/* Subtle background glow */}
      <div className="absolute -top-32 right-0 w-80 h-80 rounded-full bg-primary/10 blur-[110px] pointer-events-none"></div>
      <div className="absolute bottom-0 -left-32 w-80 h-80 rounded-full bg-accent-soft/5 blur-[100px] pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-page-margin">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-14">
          <div className="flex flex-col items-start gap-4 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant font-label text-label-md text-accent-soft uppercase">
              <span className="w-2 h-2 rounded-full bg-accent-soft"></span>
              OUR CAPABILITIES
            </span>

            <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
              What We Do. <span className="text-accent-soft">How We Move You Forward.</span>
            </h2>
          </div>

          <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant max-w-md leading-relaxed">
            We combine technology, creativity and strategy to build digital solutions that help
            businesses grow.
          </p>
        </div>

        {/* Horizontal mobile cards / 3-column desktop grid */}
        <div
          className="grid grid-flow-col auto-cols-[86%] sm:auto-cols-[48%] lg:grid-flow-row lg:grid-cols-3 lg:auto-cols-auto gap-4 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0"
          style={{ scrollbarWidth: 'none' }}
        >
          {/* SERVICE 01 */}
          <article className="group relative isolate overflow-hidden snap-start flex flex-col min-h-[350px] lg:min-h-[370px] p-6 lg:p-7 rounded-2xl lg:rounded-3xl bg-surface-container border border-outline-variant hover:border-primary/60 transition-all duration-300">
            <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-primary/10 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

            <div className="relative flex items-start justify-between mb-8">
              <span className="font-headline text-5xl lg:text-6xl font-bold tracking-tight text-accent-soft/80">
                01
              </span>

              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-accent-soft group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
                <span className="material-symbols-outlined text-[25px]">language</span>
              </div>
            </div>

            <div className="relative flex-1">
              <div className="w-8 h-0.5 bg-accent-soft mb-4"></div>

              <h3 className="font-title text-title-lg text-on-surface mb-3">Web Development</h3>

              <p className="font-body text-body-md text-on-surface-variant leading-7">
                High-performance websites, e-commerce platforms and custom web applications built
                for speed, usability and growth.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-5 mb-6">
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent-soft text-xs">
                React
              </span>
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent-soft text-xs">
                Next.js
              </span>
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent-soft text-xs">
                Tailwind CSS
              </span>
            </div>

            <Link
              to="/services"
              className="relative flex items-center justify-between pt-4 border-t border-outline-variant font-label text-label-lg text-accent-soft hover:text-on-surface transition-colors"
            >
              <span>Explore service</span>
              <span className="material-symbols-outlined text-[19px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </article>

          {/* SERVICE 02 */}
          <article className="group relative isolate overflow-hidden snap-start flex flex-col min-h-[350px] lg:min-h-[370px] p-6 lg:p-7 rounded-2xl lg:rounded-3xl bg-surface-container border border-outline-variant hover:border-primary/60 transition-all duration-300">
            <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-primary/10 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

            <div className="relative flex items-start justify-between mb-8">
              <span className="font-headline text-5xl lg:text-6xl font-bold tracking-tight text-accent-soft/80">
                02
              </span>

              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-accent-soft group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
                <span className="material-symbols-outlined text-[25px]">terminal</span>
              </div>
            </div>

            <div className="relative flex-1">
              <div className="w-8 h-0.5 bg-accent-soft mb-4"></div>

              <h3 className="font-title text-title-lg text-on-surface mb-3">
                Software Development
              </h3>

              <p className="font-body text-body-md text-on-surface-variant leading-7">
                Custom business systems, APIs and intelligent software solutions designed to
                simplify operations and solve real challenges.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-5 mb-6">
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent-soft text-xs">
                Node.js
              </span>
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent-soft text-xs">
                APIs
              </span>
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent-soft text-xs">
                Automation
              </span>
            </div>

            <Link
              to="/services"
              className="relative flex items-center justify-between pt-4 border-t border-outline-variant font-label text-label-lg text-accent-soft hover:text-on-surface transition-colors"
            >
              <span>Explore service</span>
              <span className="material-symbols-outlined text-[19px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </article>

          {/* SERVICE 03 */}
          <article className="group relative isolate overflow-hidden snap-start flex flex-col min-h-[350px] lg:min-h-[370px] p-6 lg:p-7 rounded-2xl lg:rounded-3xl bg-surface-container border border-outline-variant hover:border-primary/60 transition-all duration-300">
            <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-primary/10 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

            <div className="relative flex items-start justify-between mb-8">
              <span className="font-headline text-5xl lg:text-6xl font-bold tracking-tight text-accent-soft/80">
                03
              </span>

              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-accent-soft group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
                <span className="material-symbols-outlined text-[25px]">campaign</span>
              </div>
            </div>

            <div className="relative flex-1">
              <div className="w-8 h-0.5 bg-accent-soft mb-4"></div>

              <h3 className="font-title text-title-lg text-on-surface mb-3">Digital Marketing</h3>

              <p className="font-body text-body-md text-on-surface-variant leading-7">
                Strategic campaigns, search optimization and creative marketing that strengthen your
                brand and reach the right audience.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-5 mb-6">
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent-soft text-xs">
                SEO
              </span>
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent-soft text-xs">
                Social Media
              </span>
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent-soft text-xs">
                Paid Ads
              </span>
            </div>

            <Link
              to="/services"
              className="relative flex items-center justify-between pt-4 border-t border-outline-variant font-label text-label-lg text-accent-soft hover:text-on-surface transition-colors"
            >
              <span>Explore service</span>
              <span className="material-symbols-outlined text-[19px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </article>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 lg:mt-14 pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="font-body text-body-md text-on-surface-variant text-center sm:text-left">
            Have a project in mind? Let&apos;s build something meaningful.
          </p>

          <Link
            to="/contact#contact-form"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary hover:bg-accent text-on-primary font-label text-label-lg transition-colors shadow-lg shadow-primary/25"
          >
            Start a Project
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
