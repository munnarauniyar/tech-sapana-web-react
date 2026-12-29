import { useEffect, useRef, useState } from 'react'

const LAPTOP_SLIDES = [
  {
    img: '/assets/images/image_1.png',
    alt: 'TechSapana Engineering and AI Innovation Lab',
    badge: 'TECHSAPANA HQ',
    title: 'Engineering & AI Innovation Lab',
    subtitle: 'High-Performance Dedicated Teams',
  },
  {
    img: '/assets/images/image_2.png',
    alt: 'TechSapana client software engineering team',
    badge: 'LIVE SYSTEMS',
    title: 'Client Software & Web Engineering',
    subtitle: 'Kathmandu Development Studio',
  },
  {
    img: '/assets/images/image_3.png',
    alt: 'TechSapana architecture and UX strategy session',
    badge: 'CLIENT PARTNERS',
    title: 'Architecture & UX Strategy Sessions',
    subtitle: 'Serving Nepal, USA & Australia',
  },
]

export default function AboutIntroSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const laptopRef = useRef(null)
  const lidRef = useRef(null)
  const phoneRef = useRef(null)
  const dragStartX = useRef(null)

  const showSlide = (index) => {
    setActiveSlide(((index % LAPTOP_SLIDES.length) + LAPTOP_SLIDES.length) % LAPTOP_SLIDES.length)
  }

  // IntersectionObserver auto-play for laptop carousel
  useEffect(() => {
    const laptop = laptopRef.current
    if (!laptop) return

    let timer = null
    const start = () => {
      if (timer) return
      timer = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % LAPTOP_SLIDES.length)
      }, 4500)
    }
    const stop = () => {
      if (timer) clearInterval(timer)
      timer = null
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) start()
          else stop()
        },
        { threshold: 0.35 }
      )
      obs.observe(laptop)
      return () => {
        stop()
        obs.disconnect()
      }
    } else {
      start()
      return stop
    }
  }, [])

  // Phone auto-scroll
  useEffect(() => {
    const ph = phoneRef.current
    if (!ph) return
    const timer = setInterval(() => {
      if (!ph.matches(':hover') && ph.clientHeight > 0) {
        const nextTop = ((Math.round(ph.scrollTop / ph.clientHeight) + 1) % 3) * ph.clientHeight
        ph.scrollTo({ top: nextTop, behavior: 'smooth' })
      }
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  const onPointerDown = (e) => {
    dragStartX.current = e.clientX
  }
  const onPointerUp = (e) => {
    if (dragStartX.current === null) return
    const d = e.clientX - dragStartX.current
    dragStartX.current = null
    if (Math.abs(d) > 40) {
      showSlide(d < 0 ? activeSlide + 1 : activeSlide - 1)
    }
  }

  return (
    <section
      id="about-intro"
      data-scroll-reveal="hidden"
      className="py-12 sm:py-16 lg:py-24 bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col items-center text-center gap-6">
          <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface text-balance">
            We transform bold ideas into innovative{' '}
            <span className="text-accent-soft">Digital Experiences</span> through creative design
            and modern technology.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Building meaningful solutions that inspire, engage, and make a lasting impact across web
            engineering, custom software, and performance marketing.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-2 border-t border-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="font-display text-headline-md text-on-surface tabular-nums">25+</span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Growing Businesses
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-headline-md text-accent-soft tabular-nums">
                5.0
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">Google Rating</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-headline-md text-on-surface tabular-nums">3</span>
              <span className="font-body text-body-sm text-on-surface-variant">Global Regions</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div id="scroll-laptop" ref={laptopRef} className="scroll-laptop w-full max-w-2xl mx-auto">
            <div
              ref={lidRef}
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onDragStart={(e) => e.preventDefault()}
              className="relative rounded-t-xl bg-on-primary border-2 border-on-surface p-2.5 sm:p-3 shadow-2xl"
            >
              <div className="flex justify-center pb-2" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-surface-container-high"></span>
              </div>
              <div className="relative rounded-lg overflow-hidden bg-surface border border-outline">
                <div className="relative aspect-[16/10] w-full overflow-hidden" aria-live="polite">
                  {LAPTOP_SLIDES.map((slide, idx) => {
                    const active = idx === activeSlide
                    return (
                      <article
                        key={slide.badge}
                        data-slide={idx}
                        className={`laptop-slide absolute inset-0 ${
                          active
                            ? 'opacity-100 translate-x-0'
                            : 'opacity-0 translate-x-6 pointer-events-none'
                        }`}
                      >
                        <img
                          src={slide.img}
                          alt={slide.alt}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/55 to-transparent"></div>
                        <div className="absolute top-3 right-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/90 border border-outline">
                          <span className="w-2 h-2 rounded-full bg-success"></span>
                          <span className="font-body text-body-sm text-on-surface">
                            Web &amp; Software Engineers
                          </span>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <span className="inline-flex px-3 py-1 rounded-full bg-primary text-on-primary font-label text-label-sm uppercase">
                            {slide.badge}
                          </span>
                          <h3 className="mt-2 font-headline text-title-lg text-on-surface">
                            {slide.title}
                          </h3>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {slide.subtitle}
                          </p>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            </div>
            <div
              className="relative mx-auto w-[106%] -ml-[3%] h-5 rounded-b-xl bg-on-surface border-x border-b border-on-surface-variant/40 flex items-center justify-center shadow-xl"
              aria-hidden="true"
            >
              <div className="w-24 h-1.5 rounded-full bg-on-surface-variant/50"></div>
            </div>
            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                type="button"
                data-laptop-prev
                aria-label="Previous laptop slide"
                onClick={() => showSlide(activeSlide - 1)}
                className="p-2 rounded-full border border-outline text-on-surface hover:bg-surface-container-high"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_left</span>
              </button>
              <div className="flex gap-2" aria-label="Laptop slide position">
                {LAPTOP_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    data-laptop-dot={idx}
                    aria-label={`Show slide ${idx + 1}`}
                    onClick={() => showSlide(idx)}
                    className={`w-8 h-1 rounded-full ${
                      idx === activeSlide ? 'bg-primary' : 'bg-outline'
                    }`}
                  ></button>
                ))}
              </div>
              <button
                type="button"
                data-laptop-next
                aria-label="Next laptop slide"
                onClick={() => showSlide(activeSlide + 1)}
                className="p-2 rounded-full border border-outline text-on-surface hover:bg-surface-container-high"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_right</span>
              </button>
            </div>
            <div id="phone">
              <div id="ph" ref={phoneRef}>
                <div>
                  <img src="/assets/images/image_3.png" alt="" />
                  <p>
                    <b>Web Development</b>Fast sites that convert
                  </p>
                </div>
                <div>
                  <img src="/assets/images/image_1.png" alt="" />
                  <p>
                    <b>Software Development</b>Custom systems and APIs
                  </p>
                </div>
                <div>
                  <img src="/assets/images/image_2.png" alt="" />
                  <p>
                    <b>Digital Marketing</b>SEO and paid campaigns
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
