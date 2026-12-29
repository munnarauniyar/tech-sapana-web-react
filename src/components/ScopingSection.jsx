import { Link } from 'react-router-dom'

export default function ScopingSection() {
  return (
    <section id="scoping" data-scroll-reveal="hidden" className="py-12 sm:py-16 lg:py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-page-margin">
        <div className="scoping-card relative overflow-hidden rounded-2xl sm:rounded-3xl border border-primary/40 grid grid-cols-[1.35fr_.65fr] sm:grid-cols-[1.2fr_.8fr] lg:grid-cols-[1.12fr_.88fr] gap-3 sm:gap-8 lg:gap-12 p-5 sm:p-10 lg:p-14 items-center">
          <div
            data-scroll-reveal="hidden"
            className="relative z-10 flex flex-col items-start justify-center gap-3 sm:gap-5 lg:gap-6 min-w-0"
          >
            <span className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-surface-container/80 border border-outline-variant font-label text-[9px] sm:text-label-md text-accent-soft uppercase">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent-soft"></span>
              TECH ADVISORY
            </span>
            <h2 className="font-headline text-lg sm:text-headline-xl-mobile lg:text-headline-xl text-on-surface leading-tight">
              Have a Complex Software Requirement?
            </h2>
            <p className="font-body text-xs sm:text-body-md lg:text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
              Let&apos;s discuss your technical scope, database architecture, and project timeline
              with our engineering leads.
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3 pt-1 sm:pt-2">
              <Link
                to="/contact#contact-form"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-3 lg:px-6 lg:py-3.5 rounded-lg sm:rounded-xl bg-primary hover:bg-accent text-on-primary font-label text-[11px] sm:text-sm lg:text-label-lg transition-colors shadow-lg shadow-primary/25 whitespace-nowrap"
              >
                <span>Request Software Scoping</span>
                <span className="material-symbols-outlined text-[15px] sm:text-[18px] lg:text-[20px]">
                  arrow_forward
                </span>
              </Link>
              <a
                href="https://wa.me/9779768785693?text=Hello%20TechSapana%2C%20I%20would%20like%20to%20discuss%20a%20software%20project."
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-3 lg:px-6 lg:py-3.5 rounded-lg sm:rounded-xl bg-surface-container/80 border border-outline-variant text-on-surface hover:bg-surface-container-high font-label text-[11px] sm:text-sm lg:text-label-lg transition-colors whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[15px] sm:text-[18px] lg:text-[20px]">
                  chat
                </span>
                <span>Talk via WhatsApp</span>
              </a>
            </div>
          </div>

          <div
            data-scroll-reveal="hidden"
            className="relative z-10 min-h-0 flex flex-col items-center justify-center rounded-2xl"
          >
            <div className="scoping-bot-aura relative w-full max-w-[135px] sm:max-w-[240px] lg:max-w-[390px] aspect-square flex items-center justify-center">
              <img
                src="/assets/images/bot.png"
                alt="TechSapana software inquiry bot illustration"
                className="relative z-10 w-[94%] lg:w-[82%] h-auto object-contain drop-shadow-[0_24px_36px_rgba(34,211,238,.24)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
