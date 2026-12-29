import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

export default function HeroSection() {
  const heroRef = useRef(null)
  const stageRef = useRef(null)
  const spotRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const sp = spotRef.current
    const cv = canvasRef.current
    if (!hero || !sp || !cv) return

    const g = cv.getContext('2d')
    const calm = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    let t = null
    let c = { x: window.innerWidth / 2, y: 300 }
    let e = 0
    let W = 0
    let H = 0
    let D = []
    let rafId = 0

    const resizeObserver = new ResizeObserver(() => {
      W = cv.width = cv.clientWidth
      H = cv.height = cv.clientHeight
      D = Array.from({ length: W < 700 ? 70 : 170 }, () => {
        const x = Math.random() * W
        const y = Math.random() * H
        return { x, y, hx: x, hy: y, vx: 0, vy: 0 }
      })
    })
    resizeObserver.observe(cv)

    const onPointerMove = (v) => {
      if (t) {
        e = Math.min(1, e + Math.hypot(v.clientX - t.clientX, v.clientY - t.clientY) / 350)
      }
      t = v
    }
    window.addEventListener('pointermove', onPointerMove)

    function waves(T) {
      g.clearRect(0, 0, W, H)
      g.globalCompositeOperation = 'lighter'
      ;[
        [0.18, '#2563eb', '#22d3ee', '#a855f7', 1],
        [0.84, '#7c3aed', '#ec4899', '#2563eb', -1],
      ].forEach(([b, a1, a2, a3, dir]) => {
        const gr = g.createLinearGradient(0, 0, W, 0)
        gr.addColorStop(0, a1)
        gr.addColorStop(0.5, a2)
        gr.addColorStop(1, a3)
        g.strokeStyle = gr
        for (let j = 0; j < 15; j++) {
          g.globalAlpha = j === 7 ? 0.1 : 0.17
          g.lineWidth = j === 7 ? 80 : 1
          g.beginPath()
          for (let x = -20; x <= W + 20; x += 14) {
            const y =
              b * H +
              Math.sin(x * 0.0045 + T * 0.5 * dir + j * 0.09) * H * 0.11 +
              (j - 7) * (7 + 5 * Math.sin(x * 0.006 + T + dir))
            const dx = x - c.x
            const dy = y - c.y
            const d = Math.hypot(dx, dy)
            const f = Math.exp((-d * d) / 28000)
            g.lineTo(x, y + f * ((dy / (Math.abs(dy) + 30)) * 90 + Math.sin(d * 0.06 - T * 9) * e * 45))
          }
          g.stroke()
        }
      })
      g.fillStyle = '#cfe0ff'
      D.forEach((q, i) => {
        const dx = q.x - c.x
        const dy = q.y - c.y
        const d = Math.hypot(dx, dy) || 1
        if (d < 170) {
          const k = ((170 - d) / 170) * (0.5 + e * 2.5)
          q.vx += (dx / d) * k
          q.vy += (dy / d) * k
        }
        q.vx = (q.vx + (q.hx - q.x) * 0.01) * 0.9
        q.vy = (q.vy + (q.hy - q.y) * 0.01) * 0.9
        q.x += q.vx
        q.y += q.vy
        g.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(T + i))
        g.fillRect(q.x, q.y, 2, 2)
      })
      e *= 0.95
    }

    function tick(n = 0) {
      rafId = requestAnimationFrame(tick)
      const o = Math.max(0, 1 - window.scrollY / (hero.offsetHeight * 0.55))
      sp.style.opacity = o
      if (!o) return
      const r = hero.getBoundingClientRect()
      const gx = t ? t.clientX - r.left : r.width * (0.5 + 0.25 * Math.sin(n / 1800))
      const gy = t ? t.clientY - r.top : r.height * (0.5 + 0.2 * Math.cos(n / 2300))
      c.x += (gx - c.x) * 0.1
      c.y += (gy - c.y) * 0.1
      sp.style.setProperty('--x', c.x + 'px')
      sp.style.setProperty('--y', c.y + 'px')
      waves(calm ? 0 : n / 1000)
      sp.querySelectorAll('i').forEach((b, i) => {
        const dx = c.x - (i ? r.width : 0)
        const dy = c.y + 40
        b.style.width = Math.hypot(dx, dy) + 90 + 'px'
        b.style.rotate = Math.atan2(dy, dx) + 'rad'
      })
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  // Scroll-Driven Hero Disappear (Slow, smooth fade & recede when scrolling below)
  useEffect(() => {
    const heroStage = stageRef.current
    if (!heroStage) return
    let ticking = false

    function updateHeroOnScroll() {
      ticking = false
      const scrollY = window.scrollY || window.pageYOffset || 0
      const fadeDistance = Math.max(520, heroStage.offsetHeight * 0.85)
      const progress = Math.min(1, Math.max(0, scrollY / fadeDistance))
      const opacity = Math.max(0, 1 - progress * 1.1)
      const translateY = -(progress * 48)
      const scale = 1 - progress * 0.05
      heroStage.style.opacity = opacity.toFixed(3)
      heroStage.style.transform = `translateY(${translateY.toFixed(1)}px) scale(${scale.toFixed(3)})`
      heroStage.style.pointerEvents = opacity < 0.1 ? 'none' : 'auto'
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(updateHeroOnScroll)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="hero-section"
      ref={heroRef}
      className="relative lg:sticky lg:top-0 z-10 min-h-[calc(100svh-60px)] lg:min-h-[calc(100svh-72px)] flex items-center hero-gradient-mesh overflow-hidden border-b border-outline-variant"
    >
      {/* Background */}
      <div className="absolute inset-0 texture-grain pointer-events-none"></div>
      <div id="spot" ref={spotRef} aria-hidden="true">
        <canvas id="waves" ref={canvasRef}></canvas>
        <i></i>
        <i></i>
      </div>

      {/* Hero Content */}
      <div
        id="hero-stage"
        ref={stageRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 lg:py-10 w-full"
      >
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-5 sm:gap-6">
          {/* Main Content */}
          <div className="w-full flex flex-col items-center gap-5 sm:gap-7">
            {/* Eyebrow */}
            <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-surface-container/90 border border-outline-variant">
              <span className="font-label text-[9px] sm:text-label-md text-accent-soft uppercase">
                Web
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent-soft animate-pulse"></span>

              <span className="font-label text-[9px] sm:text-label-md text-accent-soft uppercase">
                Software
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent-soft animate-pulse"></span>

              <span className="font-label text-[9px] sm:text-label-md text-accent-soft uppercase">
                AI Solutions
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent-soft animate-pulse"></span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-[clamp(2rem,6vw,4rem)] lg:text-display-lg leading-[1.12] tracking-tight text-on-surface text-balance max-w-5xl">
              We Build Tech That
              <br className="hidden sm:block" />
              <span className="text-accent-soft"> Moves Your Brand Forward.</span>
            </h1>

            {/* Description */}
            <p className="font-body text-sm sm:text-base lg:text-body-lg leading-relaxed text-on-surface-variant max-w-2xl">
              Fast websites, custom software, and AI solutions
              <br className="hidden sm:block" />
              engineered for real revenue growth.
            </p>

            {/* Trust Signals */}
            <div className="w-full max-w-[650px] grid grid-cols-2 sm:flex sm:flex-row sm:items-center sm:justify-center gap-1.5 sm:gap-3 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-2xl sm:rounded-full bg-surface-container/85 border border-outline-variant backdrop-blur-md shadow-lg shadow-surface/20">
              {/* Google Reviews */}
              <a
                href="https://www.google.com/search?q=tech+sapana+google+rating"
                target="_blank"
                rel="noopener"
                className="group min-w-0 flex items-center justify-center gap-1.5 sm:gap-2 text-on-surface"
              >
                <img
                  src="/assets/images/Google__G__logo.svg.webp"
                  alt="Google"
                  className="w-4 h-4 sm:w-6 sm:h-6 object-contain shrink-0"
                />

                <span className="font-label text-[9px] sm:text-sm lg:text-label-m whitespace-nowrap">
                  5.0 <span className="text-warning">★★★★★</span>{' '}
                  <span className="block sm:inline group-hover:underline">Google Reviews</span>
                </span>
              </a>

              {/* Divider */}
              <span
                className="hidden sm:block w-px h-7 bg-outline-variant shrink-0"
                aria-hidden="true"
              ></span>

              {/* Client Trust */}
              <div className="min-w-0 flex items-center justify-center gap-1.5 sm:gap-3 border-l border-outline-variant sm:border-0 pl-2 sm:pl-0">
                <span className="material-symbols-outlined text-accent-soft text-[18px] sm:text-[22px] shrink-0">
                  verified
                </span>

                <span className="flex flex-col items-start leading-tight min-w-0">
                  <span className="font-label text-[7px] sm:text-sm lg:text-label-m font-semibold">
                    Trusted by 25+ growing businesses
                  </span>

                  <span className="font-body text-[8px] sm:text-xs lg:text-body-sm text-on-surface-variant mt-0.5">
                    Across Nepal, USA &amp; Australia
                  </span>
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="w-full flex flex-row items-center justify-center gap-2 sm:gap-4 pt-1">
              <Link
                to="/contact"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-3 sm:py-3.5 rounded-full bg-primary hover:bg-accent text-on-primary font-label text-[11px] sm:text-sm lg:text-label-lg whitespace-nowrap transition-colors duration-state-change shadow-lg shadow-primary/30"
              >
                <span>Start Your Project</span>
                <span className="material-symbols-outlined text-[16px] sm:text-[20px]">
                  arrow_forward
                </span>
              </Link>

              <Link
                to="/about"
                className="flex-1 sm:flex-none inline-flex items-center justify-center px-3 sm:px-6 py-3 sm:py-3.5 rounded-full bg-surface-container hover:bg-surface-container-high border border-outline text-on-surface font-label text-[11px] sm:text-sm lg:text-label-lg whitespace-nowrap transition-colors duration-state-change"
              >
                <span>Learn More About Us</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
