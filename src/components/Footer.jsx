import { Link } from 'react-router-dom'
import { CONTACT_INFO } from '../data/siteData'

function SharedRedesignedFooter({ includeLegacy = false }) {
  return (
    <>
      {includeLegacy && (
        <footer
          id="site-footer"
          hidden
          aria-label="Legacy footer"
          className="relative z-20 hero-gradient-mesh border-t border-outline-variant py-12 overflow-hidden"
        >
          <canvas id="footer-canvas" className="absolute inset-0 w-full h-full pointer-events-none" />
          <div className="relative z-10 max-w-7xl mx-auto px-page-margin flex flex-col items-center text-center gap-6">
            <div className="flex flex-col items-center text-center gap-4">
              <img src="/assets/images/brand-logo.png" alt="TechSapana" className="h-14 w-auto" />
              <span className="text-on-surface-variant text-body-sm">
                © 2026 TechSapana Digital Agency. All rights reserved.
              </span>
            </div>
          </div>
        </footer>
      )}

      {/* REDESIGNED FOOTER (Unified across all pages & compact 2-column on mobile) */}
      <footer
        id="redesigned-footer"
        aria-label="TechSapana footer"
        className="relative z-20 hero-gradient-mesh border-t border-outline-variant pt-8 pb-5 sm:pt-12 sm:pb-6 lg:pt-14 overflow-hidden"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-page-margin">
          {/* Desktop: 4 columns | Mobile: Brand row on top, then Navigation (left) & Contact (right) */}
          <div className="grid grid-cols-2 lg:grid-cols-[1.45fr_.75fr_.75fr_1fr] gap-x-6 gap-y-7 lg:gap-14">
            {/* Brand */}
            <div className="col-span-2 lg:col-span-1 flex flex-col items-start gap-3 sm:gap-4">
              <Link to="/" aria-label="TechSapana Home">
                <img
                  src="/assets/images/footer-logo.png"
                  alt="TechSapana"
                  className="w-[170px] sm:w-[220px] lg:w-[280px] max-w-full h-auto object-contain"
                />
              </Link>
              <p className="font-body text-xs sm:text-body-sm lg:text-body-md text-on-surface-variant max-w-sm leading-relaxed">
                Turning dreams into digital reality through modern websites, custom software, and AI
                solutions engineered for growth.
              </p>
            </div>

            {/* LEFT ON MOBILE: Navigation */}
            <div className="col-span-1 flex flex-col items-start gap-2.5 sm:gap-3.5 lg:gap-4">
              <h2 className="font-title text-sm sm:text-base lg:text-title-lg font-semibold text-on-surface">
                Navigation
              </h2>
              <Link
                to="/"
                className="text-xs sm:text-sm lg:text-base text-on-surface-variant hover:text-accent-soft transition-colors"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-xs sm:text-sm lg:text-base text-on-surface-variant hover:text-accent-soft transition-colors"
              >
                About TechSapana
              </Link>
              <Link
                to="/services"
                className="text-xs sm:text-sm lg:text-base text-on-surface-variant hover:text-accent-soft transition-colors"
              >
                Services
              </Link>
              <Link
                to="/work"
                className="text-xs sm:text-sm lg:text-base text-on-surface-variant hover:text-accent-soft transition-colors"
              >
                Our Work
              </Link>
              <Link
                to="/blog"
                className="text-xs sm:text-sm lg:text-base text-on-surface-variant hover:text-accent-soft transition-colors"
              >
                Blog &amp; Insights
              </Link>
            </div>

            {/* DESKTOP ONLY: Quick Links */}
            <div className="hidden lg:flex flex-col items-start gap-4">
              <h2 className="font-title text-title-lg text-on-surface">Quick Links</h2>
              <Link
                to="/contact#contact-form"
                className="text-on-surface-variant hover:text-accent-soft transition-colors"
              >
                Start a Project
              </Link>
              <Link
                to="/work#demos"
                className="text-on-surface-variant hover:text-accent-soft transition-colors"
              >
                Browse Live Demos
              </Link>
              <Link
                to="/about#founder"
                className="text-on-surface-variant hover:text-accent-soft transition-colors"
              >
                CEO Message
              </Link>
              <Link
                to="/about#team"
                className="text-on-surface-variant hover:text-accent-soft transition-colors"
              >
                Our Team
              </Link>
              <Link
                to="/contact"
                className="text-on-surface-variant hover:text-accent-soft transition-colors"
              >
                Contact Us
              </Link>
            </div>

            {/* RIGHT ON MOBILE: Contact */}
            <div className="col-span-1 flex flex-col items-start gap-2.5 sm:gap-3.5 lg:gap-4">
              <h2 className="font-title text-sm sm:text-base lg:text-title-lg font-semibold text-on-surface">
                Contact
              </h2>
              <a
                href={CONTACT_INFO.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm lg:text-base text-on-surface-variant hover:text-accent-soft transition-colors leading-snug"
              >
                <span className="font-medium text-on-surface block">HQ Office</span>
                Kathmandu, Nepal
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-xs sm:text-sm lg:text-base text-on-surface-variant hover:text-accent-soft transition-colors break-all"
              >
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="text-xs sm:text-sm lg:text-base text-on-surface-variant hover:text-accent-soft transition-colors whitespace-nowrap"
              >
                +977&nbsp;9768785693
              </a>
              <div className="flex items-center gap-2 sm:gap-3 pt-1">
                <a
                  href={CONTACT_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TechSapana on Facebook"
                  className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-[#1877F2] hover:bg-blue-50 hover:scale-110 transition-all duration-300"
                >
                  <i className="bi bi-facebook text-lg sm:text-xl"></i>
                </a>
                <a
                  href={CONTACT_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TechSapana on Instagram"
                  className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-[#E4405F] hover:bg-pink-50 hover:scale-110 transition-all duration-300"
                >
                  <i className="bi bi-instagram text-lg sm:text-xl"></i>
                </a>
                <a
                  href={CONTACT_INFO.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TechSapana on WhatsApp"
                  className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-[#25D366] hover:bg-green-50 hover:scale-110 transition-all duration-300"
                >
                  <i className="bi bi-whatsapp text-lg sm:text-xl"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-7 pt-4 sm:mt-10 sm:pt-5 lg:mt-12 lg:pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-[11px] sm:text-body-sm text-on-surface-variant text-center sm:text-left">
            <span>© 2026 TechSapana Pvt. Ltd. All rights reserved.</span>
            <div className="flex items-center gap-4 sm:gap-5">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export function HomeFooter() {
  return <SharedRedesignedFooter includeLegacy />
}

export function SubPageFooter() {
  return <SharedRedesignedFooter includeLegacy={false} />
}
