import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { SubPageHeader } from '../components/Header'
import { SubPageFooter } from '../components/Footer'
import { CONTACT_INFO } from '../data/siteData'

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.title = 'Contact — TechSapana Digital Agency'
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip">
      <SubPageHeader />

      <main className="flex-1">
        {/* HERO */}
        <section className="hero-gradient-mesh border-b border-outline-variant py-10 sm:py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container/90 border border-outline-variant font-label text-label-md text-accent-soft uppercase">
              <span className="w-2 h-2 rounded-full bg-accent-soft"></span>
              START YOUR PROJECT
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface max-w-3xl">
              Let&apos;s Build <span className="text-accent-soft">Together.</span>
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
              Tell us about your website, custom software, AI workflow, or digital marketing goals.
              Our Kathmandu engineering &amp; growth team responds within 24 hours.
            </p>
          </div>
        </section>

        {/* CONTACT FORM + DETAILS */}
        <section className="py-12 sm:py-16 lg:py-20 bg-surface-container-low border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* LEFT: CONTACT INFO & SOCIALS */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="p-7 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-6">
                <div>
                  <span className="font-label text-label-sm text-accent-soft uppercase tracking-wider">
                    DIRECT CONTACT
                  </span>
                  <h2 className="mt-1 font-headline text-headline-md text-on-surface">
                    Reach Out Anytime
                  </h2>
                </div>

                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-accent-soft shrink-0">
                      <span className="material-symbols-outlined text-[22px]">location_on</span>
                    </div>
                    <div>
                      <div className="font-label text-xs uppercase text-on-surface-variant">
                        HQ Office
                      </div>
                      <p className="font-body text-body-md text-on-surface">{CONTACT_INFO.hq}</p>
                    </div>
                  </div>

                  <a href={CONTACT_INFO.phoneHref} className="flex items-start gap-4 group">
                    <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-accent-soft shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[22px]">call</span>
                    </div>
                    <div>
                      <div className="font-label text-xs uppercase text-on-surface-variant">
                        Phone
                      </div>
                      <p className="font-body text-body-md text-on-surface group-hover:text-accent-soft transition-colors">
                        {CONTACT_INFO.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-accent-soft shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[22px]">mail</span>
                    </div>
                    <div>
                      <div className="font-label text-xs uppercase text-on-surface-variant">
                        Email
                      </div>
                      <p className="font-body text-body-md text-on-surface group-hover:text-accent-soft transition-colors">
                        {CONTACT_INFO.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-accent-soft shrink-0">
                      <span className="material-symbols-outlined text-[22px]">schedule</span>
                    </div>
                    <div>
                      <div className="font-label text-xs uppercase text-on-surface-variant">
                        Operating Hours
                      </div>
                      <p className="font-body text-body-md text-on-surface">{CONTACT_INFO.hours}</p>
                    </div>
                  </div>
                </div>

                {/* SOCIAL MEDIA */}
                <div className="pt-5 border-t border-outline-variant flex flex-col gap-3">
                  <span className="font-label text-xs uppercase text-on-surface-variant tracking-wider">
                    Connect on Social Media
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={CONTACT_INFO.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-outline-variant hover:border-[#1877F2] text-on-surface text-sm font-medium transition-colors"
                    >
                      <i className="bi bi-facebook text-[#1877F2] text-lg"></i>
                      <span>Facebook</span>
                    </a>
                    <a
                      href={CONTACT_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-outline-variant hover:border-[#E4405F] text-on-surface text-sm font-medium transition-colors"
                    >
                      <i className="bi bi-instagram text-[#E4405F] text-lg"></i>
                      <span>Instagram</span>
                    </a>
                    <a
                      href={CONTACT_INFO.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-outline-variant hover:border-[#25D366] text-on-surface text-sm font-medium transition-colors"
                    >
                      <i className="bi bi-whatsapp text-[#25D366] text-lg"></i>
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* QUICK NAVIGATION */}
              <div className="p-7 rounded-2xl bg-surface-container border border-outline-variant flex flex-col gap-4">
                <span className="font-label text-label-sm text-accent-soft uppercase tracking-wider">
                  QUICK NAVIGATION
                </span>
                <div className="grid grid-cols-2 gap-2.5 text-sm">
                  <Link
                    to="/"
                    className="px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-accent-soft transition-colors flex items-center justify-between"
                  >
                    <span>Home</span>
                    <span>↗</span>
                  </Link>
                  <Link
                    to="/about"
                    className="px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-accent-soft transition-colors flex items-center justify-between"
                  >
                    <span>About Us</span>
                    <span>↗</span>
                  </Link>
                  <Link
                    to="/services"
                    className="px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-accent-soft transition-colors flex items-center justify-between"
                  >
                    <span>Services</span>
                    <span>↗</span>
                  </Link>
                  <Link
                    to="/work"
                    className="px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-accent-soft transition-colors flex items-center justify-between"
                  >
                    <span>Our Work</span>
                    <span>↗</span>
                  </Link>
                  <Link
                    to="/blog"
                    className="px-3.5 py-2.5 rounded-xl bg-surface border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-accent-soft transition-colors flex items-center justify-between col-span-2"
                  >
                    <span>Blog &amp; Insights</span>
                    <span>↗</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT: INQUIRY FORM */}
            <div className="lg:col-span-7">
              <form
                id="contact-form"
                hidden={submitted}
                onSubmit={handleSubmit}
                className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-surface-container border border-outline-variant flex flex-col gap-6"
              >
                <div>
                  <span className="font-label text-label-sm text-accent-soft uppercase tracking-wider">
                    SEND A MESSAGE
                  </span>
                  <h2 className="mt-1 font-headline text-headline-md text-on-surface">
                    Tell Us About Your Project
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface-variant uppercase">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="rounded-lg bg-surface border-outline-variant text-on-surface focus:border-accent focus:ring-accent"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface-variant uppercase">
                      Email Address
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="rounded-lg bg-surface border-outline-variant text-on-surface focus:border-accent focus:ring-accent"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface-variant uppercase">
                      Phone / WhatsApp
                    </span>
                    <input
                      type="tel"
                      placeholder="+977 98..."
                      className="rounded-lg bg-surface border-outline-variant text-on-surface focus:border-accent focus:ring-accent"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface-variant uppercase">
                      Service Needed
                    </span>
                    <select className="rounded-lg bg-surface border-outline-variant text-on-surface focus:border-accent focus:ring-accent">
                      <option>Web Development</option>
                      <option>Software &amp; SaaS Development</option>
                      <option>Digital Marketing &amp; SEO</option>
                      <option>AI &amp; Workflow Automation</option>
                      <option>Full Digital Transformation</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md text-on-surface-variant uppercase">
                    Project Details
                  </span>
                  <textarea
                    rows="5"
                    required
                    placeholder="Tell us about your timeline, features, and goals..."
                    className="rounded-lg bg-surface border-outline-variant text-on-surface focus:border-accent focus:ring-accent"
                  ></textarea>
                </label>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary hover:bg-accent text-on-primary font-label text-label-lg transition-colors shadow-lg shadow-primary/30"
                  >
                    <span>Send Inquiry</span>
                    <span className="material-symbols-outlined text-[20px]">send</span>
                  </button>
                  <a
                    href={CONTACT_INFO.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface border border-outline hover:border-[#25D366] text-on-surface font-label text-label-lg transition-colors"
                  >
                    <i className="bi bi-whatsapp text-[#25D366]"></i>
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </form>

              <div
                id="contact-success"
                hidden={!submitted}
                className="p-10 rounded-3xl bg-surface-container border border-success/40 text-center flex flex-col items-center gap-4"
              >
                <span className="material-symbols-outlined text-success text-[48px]">
                  check_circle
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Inquiry Received
                </h2>
                <p className="font-body text-body-md text-on-surface-variant max-w-md">
                  Thank you for reaching out. Our Kathmandu engineering &amp; growth team will get
                  back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-6 py-2.5 rounded-full bg-surface-container-high border border-outline text-on-surface font-label text-label-md hover:border-accent-soft transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* EMBEDDED GOOGLE MAP */}
        <section className="py-12 sm:py-16 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-page-margin">
            <div className="rounded-3xl overflow-hidden border border-outline-variant bg-surface-container shadow-2xl">
              <div className="px-6 sm:px-8 py-5 border-b border-outline-variant flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-label text-label-md text-accent-soft uppercase">
                    FIND US
                  </span>
                  <h2 className="font-title text-title-lg text-on-surface">
                    TechSapana HQ — {CONTACT_INFO.shortHq}
                  </h2>
                </div>
                <a
                  href={CONTACT_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/15 border border-primary/30 text-accent-soft hover:bg-primary hover:text-on-primary font-label text-label-md transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                </a>
              </div>
              <iframe
                title="TechSapana HQ Location Map"
                src={CONTACT_INFO.mapsEmbed}
                className="block w-full h-[240px] sm:h-[340px] lg:h-[420px]"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>
      </main>

      <SubPageFooter links={FOOTER_LINKS} />
    </div>
  )
}
