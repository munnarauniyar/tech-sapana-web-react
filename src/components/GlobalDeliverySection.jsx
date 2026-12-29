import { Link } from 'react-router-dom'

export default function GlobalDeliverySection() {
  return (
    <section
      id="global-delivery"
      data-scroll-reveal="hidden"
      className="py-12 sm:py-16 lg:py-24 bg-surface border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div data-scroll-reveal="hidden" className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant font-label text-label-md text-accent-soft uppercase">
            <span className="w-2 h-2 rounded-full bg-accent-soft"></span>
            OUR MISSION
          </span>
          <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
            Built in Nepal.
            <br />
            <span className="text-accent-soft">Thinking Globally.</span>
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-xl">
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
            Let&apos;s discuss your project
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </Link>
        </div>

        <div
          data-scroll-reveal="hidden"
          className="rounded-3xl overflow-hidden border border-outline-variant bg-surface-container shadow-2xl shadow-surface/40"
        >
          <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between gap-4">
            <div>
              <span className="font-label text-label-md text-accent-soft uppercase">
                Kathmandu HQ
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                Kathmandu, Bagmati Province Nepal
              </h3>
            </div>
            <a
              href="https://maps.app.goo.gl/LxVK7p1oeHMwQcYD7"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-accent-soft hover:text-on-surface shrink-0"
            >
              Open map
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
            </a>
          </div>
          <iframe
            title="TechSapana HQ Kathmandu Map"
            src="https://maps.google.com/maps?q=27.6953431,85.2912204+(Techsapana)&t=&z=16&ie=UTF8&iwloc=B&output=embed"
            className="block w-full h-[220px] sm:h-[300px] lg:h-[350px]"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          <div className="px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-body-sm text-on-surface-variant">
            <span>Kathmandu, Bagmati Province 44600, Nepal</span>
            <a href="tel:+9779768785693" className="text-accent-soft hover:text-on-surface">
              +977&nbsp;9768785693
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
