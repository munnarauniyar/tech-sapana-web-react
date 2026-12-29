import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import BrandLogo from './BrandLogo'

// Persists across route remounts so clicking a nav link keeps its dropdown closed
// even while the cursor stays over the button on the newly mounted page.
let suppressedMenu = null

function isActivePath(pathname, target) {
  if (target === '/') {
    return pathname === '/' || pathname === '/index.html'
  }
  return pathname === target || pathname === `${target}.html`
}

function SharedMegaNav({ variant = 'home' }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const { pathname } = useLocation()
  const isHome = variant === 'home'

  const handleEnter = (menuKey) => {
    if (suppressedMenu === menuKey) return
    suppressedMenu = null
    setOpenMenu(menuKey)
  }

  const handleLeave = (menuKey) => {
    if (suppressedMenu === menuKey) {
      suppressedMenu = null
    }
    setOpenMenu((prev) => (prev === menuKey ? null : prev))
  }

  const closeDropdown = (menuKey) => {
    suppressedMenu = menuKey || null
    setOpenMenu(null)
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
  }

  const dropdownWrapperClass = (menuKey) =>
    `nav-dropdown mega-host ${openMenu === menuKey ? 'is-open' : ''}`

  const navLinkClass = (target) =>
    `nav-link px-4 py-1.5 rounded-full font-label text-label-lg transition-colors duration-state-change ${
      isActivePath(pathname, target)
        ? 'bg-surface-container-high text-on-surface'
        : 'text-on-surface-variant hover:text-on-surface'
    }`

  const dropdownLinkClass = (target) =>
    `nav-link inline-flex items-center gap-1 px-4 py-1.5 rounded-full font-label text-label-lg transition-colors duration-state-change ${
      isActivePath(pathname, target)
        ? 'bg-surface-container-high text-on-surface'
        : 'text-on-surface-variant hover:text-on-surface'
    }`

  const mobileLinkClass = (target) =>
    `nav-link px-4 py-2.5 rounded-md font-label text-label-lg ${
      isActivePath(pathname, target)
        ? 'bg-surface-container-high text-on-surface'
        : 'text-on-surface-variant hover:text-on-surface'
    }`

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/90 border-b border-outline-variant backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-page-margin py-2.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => closeDropdown(null)}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft rounded-md"
          aria-label="TechSapana Home"
        >
          <BrandLogo
            id={isHome ? 'brand' : undefined}
            className="h-10 sm:h-12 w-auto shrink-0"
          />
        </Link>

        {/* Desktop Pill Navigation with Full-Width Half-Screen Mega Dropdowns */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant"
        >
          <Link to="/" className={navLinkClass('/')} onClick={() => closeDropdown(null)}>
            Home
          </Link>

          {/* ABOUT MEGA DROPDOWN */}
          <div
            className={dropdownWrapperClass('about')}
            onMouseEnter={() => handleEnter('about')}
            onMouseLeave={() => handleLeave('about')}
          >
            <Link
              to="/about"
              className={dropdownLinkClass('/about')}
              onClick={() => closeDropdown('about')}
            >
              <span>About</span>
              <span className="material-symbols-outlined text-[16px]">expand_more</span>
            </Link>
            <div className="nav-dropdown-menu mega z-50">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-md text-accent-soft uppercase tracking-widest">
                  WHO WE ARE
                </span>
                <h2 className="font-headline text-headline-xl text-on-surface">About Us</h2>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  Meet the engineering and creative team turning bold ideas into scalable digital
                  products across Nepal, the USA, and Australia.
                </p>
              </div>
              <div>
                <Link className="l" to="/about" onClick={() => closeDropdown('about')}>
                  Our Story<span>↗</span>
                </Link>
                <Link className="l" to="/about#founder" onClick={() => closeDropdown('about')}>
                  Message from the CEO<span>↗</span>
                </Link>
                <Link className="l" to="/about#team" onClick={() => closeDropdown('about')}>
                  Our Team<span>↗</span>
                </Link>
                <Link className="l" to="/work#demos" onClick={() => closeDropdown('about')}>
                  Recent Work<span>↗</span>
                </Link>
                <Link
                  className="l"
                  to="/contact#contact-form"
                  onClick={() => closeDropdown('about')}
                >
                  Contact Us<span>↗</span>
                </Link>
              </div>
              <Link className="p" to="/about#founder" onClick={() => closeDropdown('about')}>
                <span className="font-title text-title-lg text-on-surface">
                  Leadership vision from our founder &amp; CEO, Krish Jung Thapa.
                </span>
                <img src="/assets/images/ceo-krish.jpg" alt="Krish Jung Thapa, CEO" />
                <u className="text-accent-soft font-label text-label-md">Read CEO Message</u>
              </Link>
              <Link className="p" to="/about#team" onClick={() => closeDropdown('about')}>
                <span className="font-title text-title-lg text-on-surface">
                  People behind the work. Good ideas grow with the right team.
                </span>
                <img src="/assets/images/image_1.png" alt="TechSapana engineering lab" />
                <u className="text-accent-soft font-label text-label-md">Meet the team</u>
              </Link>
            </div>
          </div>

          {/* OUR WORK MEGA DROPDOWN */}
          <div
            className={dropdownWrapperClass('work')}
            onMouseEnter={() => handleEnter('work')}
            onMouseLeave={() => handleLeave('work')}
          >
            <Link
              to="/work"
              className={dropdownLinkClass('/work')}
              onClick={() => closeDropdown('work')}
            >
              <span>Our Work</span>
              <span className="material-symbols-outlined text-[16px]">expand_more</span>
            </Link>
            <div className="nav-dropdown-menu mega z-50">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-md text-accent-soft uppercase tracking-widest">
                  PORTFOLIO &amp; LIVE DEMOS
                </span>
                <h2 className="font-headline text-headline-xl text-on-surface">Our Work</h2>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  Explore live client websites, custom software portals, e-commerce stores, and
                  high-converting platforms built by TechSapana.
                </p>
              </div>
              <div>
                <Link className="l" to="/work#demos" onClick={() => closeDropdown('work')}>
                  All Projects &amp; Demos<span>↗</span>
                </Link>
                <Link
                  className="l"
                  to="/work?category=Trekking%20%26%20Tourism#demos"
                  onClick={() => closeDropdown('work')}
                >
                  Trekking &amp; Tourism<span>↗</span>
                </Link>
                <Link
                  className="l"
                  to="/work?category=Online%20Stores#demos"
                  onClick={() => closeDropdown('work')}
                >
                  Online Stores &amp; Retail<span>↗</span>
                </Link>
                <Link className="l" to="/work#case-studies" onClick={() => closeDropdown('work')}>
                  Custom ERP &amp; Software<span>↗</span>
                </Link>
                <Link
                  className="l"
                  to="/contact#contact-form"
                  onClick={() => closeDropdown('work')}
                >
                  Start Your Project<span>↗</span>
                </Link>
              </div>
              <Link className="p" to="/work#demos" onClick={() => closeDropdown('work')}>
                <span className="font-title text-title-lg text-on-surface">
                  Live websites built for real-world bookings, retail &amp; speed.
                </span>
                <img src="/assets/images/image_2.png" alt="TechSapana live projects" />
                <u className="text-accent-soft font-label text-label-md">Browse Live Demos</u>
              </Link>
              <Link className="p" to="/work#case-studies" onClick={() => closeDropdown('work')}>
                <span className="font-title text-title-lg text-on-surface">
                  See how our engineering &amp; SEO turn traffic into revenue.
                </span>
                <img src="/assets/images/image_3.png" alt="Strategy and UX sessions" />
                <u className="text-accent-soft font-label text-label-md">Explore Case Studies</u>
              </Link>
            </div>
          </div>

          {/* SERVICES MEGA DROPDOWN */}
          <div
            className={dropdownWrapperClass('services')}
            onMouseEnter={() => handleEnter('services')}
            onMouseLeave={() => handleLeave('services')}
          >
            <Link
              to="/services"
              className={dropdownLinkClass('/services')}
              onClick={() => closeDropdown('services')}
            >
              <span>Services</span>
              <span className="material-symbols-outlined text-[16px]">expand_more</span>
            </Link>
            <div className="nav-dropdown-menu mega z-50">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-md text-accent-soft uppercase tracking-widest">
                  WHAT WE OFFER
                </span>
                <h2 className="font-headline text-headline-xl text-on-surface">Our Services</h2>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  End-to-end web engineering, custom business software, AI automation, and
                  performance digital marketing built for growth.
                </p>
              </div>
              <div>
                <Link className="l" to="/services#web" onClick={() => closeDropdown('services')}>
                  Web Development<span>↗</span>
                </Link>
                <Link
                  className="l"
                  to="/services#software"
                  onClick={() => closeDropdown('services')}
                >
                  Software &amp; SaaS<span>↗</span>
                </Link>
                <Link
                  className="l"
                  to="/services#marketing"
                  onClick={() => closeDropdown('services')}
                >
                  Digital Marketing &amp; SEO<span>↗</span>
                </Link>
                <Link className="l" to="/services#ai" onClick={() => closeDropdown('services')}>
                  AI &amp; Workflow Automation<span>↗</span>
                </Link>
                <Link
                  className="l"
                  to="/services#live-demos"
                  onClick={() => closeDropdown('services')}
                >
                  Live Project Demos<span>↗</span>
                </Link>
              </div>
              <Link
                className="p"
                to="/services#live-demos"
                onClick={() => closeDropdown('services')}
              >
                <span className="font-title text-title-lg text-on-surface">
                  Inspect live demos of platforms engineered by TechSapana.
                </span>
                <img src="/assets/images/blog-web-architecture.jpg" alt="Web architecture" />
                <u className="text-accent-soft font-label text-label-md">View Live Demos</u>
              </Link>
              <Link
                className="p"
                to="/contact#contact-form"
                onClick={() => closeDropdown('services')}
              >
                <span className="font-title text-title-lg text-on-surface">
                  Need a custom quote or technical scoping call? Let&apos;s talk.
                </span>
                <img src="/assets/images/blog-ai-automation.jpg" alt="AI solutions" />
                <u className="text-accent-soft font-label text-label-md">Book Free Scoping</u>
              </Link>
            </div>
          </div>

          <Link to="/blog" className={navLinkClass('/blog')} onClick={() => closeDropdown(null)}>
            Blog
          </Link>
          <Link
            to="/contact"
            className={navLinkClass('/contact')}
            onClick={() => closeDropdown(null)}
          >
            Contact
          </Link>
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact#contact-form"
            onClick={() => closeDropdown(null)}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary hover:bg-accent text-on-primary font-label text-label-lg transition-colors duration-state-change shadow-md shadow-primary/25"
          >
            <span>Start Project</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
            className="lg:hidden p-2 rounded-md bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        id="mobile-nav-drawer"
        hidden={!mobileOpen}
        className="lg:hidden bg-surface-container border-t border-outline-variant px-page-margin py-4"
      >
        <nav className="flex flex-col gap-2">
          <Link to="/" className={mobileLinkClass('/')} onClick={() => setMobileOpen(false)}>
            Home
          </Link>
          <Link
            to="/about"
            className={mobileLinkClass('/about')}
            onClick={() => setMobileOpen(false)}
          >
            About
          </Link>
          <Link
            to="/work"
            className={mobileLinkClass('/work')}
            onClick={() => setMobileOpen(false)}
          >
            Our Work
          </Link>
          <Link
            to="/services"
            className={mobileLinkClass('/services')}
            onClick={() => setMobileOpen(false)}
          >
            Services
          </Link>
          <Link
            to="/blog"
            className={mobileLinkClass('/blog')}
            onClick={() => setMobileOpen(false)}
          >
            Blog
          </Link>
          <Link
            to="/contact"
            className={mobileLinkClass('/contact')}
            onClick={() => setMobileOpen(false)}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}

export function HomeHeader() {
  return <SharedMegaNav variant="home" />
}

export function SubPageHeader() {
  return <SharedMegaNav variant="sub" />
}
