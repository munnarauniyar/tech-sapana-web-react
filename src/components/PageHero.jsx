import { useRef, useState } from 'react'

export default function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  children,
  botLabel = 'Online · Ready',
  botHoverLabel = 'Hey! 👋',
  botBadgeTop = 'AI Powered',
  botBadgeBottom = '5.0 ★ Rated',
}) {
  const sectionRef = useRef(null)
  const [look, setLook] = useState({ x: 0, y: 0, tilt: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e) => {
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width
    const relY = (e.clientY - rect.top) / rect.height

    el.style.setProperty('--hx', `${(relX * 100).toFixed(1)}%`)
    el.style.setProperty('--hy', `${(relY * 100).toFixed(1)}%`)

    // Smooth bounded eye/head tracking toward cursor
    const dx = Math.max(-1, Math.min(1, (relX - 0.72) * 2.2))
    const dy = Math.max(-1, Math.min(1, (relY - 0.5) * 2.2))
    setLook({ x: dx * 7, y: dy * 5, tilt: dx * 8 })
  }

  const handleMouseLeave = () => {
    setLook({ x: 0, y: 0, tilt: 0 })
    setHovered(false)
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden hero-gradient-mesh border-b border-outline-variant py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle grain + pointer-following spotlight */}
      <div aria-hidden="true" className="absolute inset-0 texture-grain pointer-events-none"></div>
      <div
        aria-hidden="true"
        className="page-hero-spotlight absolute inset-0 pointer-events-none"
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
          <span className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container/90 border border-outline-variant font-label text-label-md text-accent-soft uppercase backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-accent-soft animate-pulse"
            ></span>
            {eyebrow}
          </span>

          <h1 className="font-display text-display-lg-mobile sm:text-5xl lg:text-display-lg text-on-surface text-balance leading-[1.1]">
            {title}{' '}
            {highlight && <span className="text-accent-soft">{highlight}</span>}
          </h1>

          <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            {subtitle}
          </p>

          {children && <div className="flex flex-wrap gap-3 pt-1">{children}</div>}
        </div>

        {/* Right Interactive Alive Companion Bot */}
        <div
          aria-hidden="true"
          className="hidden sm:flex lg:col-span-5 items-center justify-center relative select-none"
        >
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative w-[290px] h-[270px] lg:w-[330px] lg:h-[290px] flex items-center justify-center cursor-pointer"
          >
            {/* Ambient radial glow behind bot */}
            <div
              className={`absolute inset-6 rounded-full bg-blue-500/20 blur-3xl transition-all duration-500 ${
                hovered ? 'scale-110 bg-cyan-400/25' : 'scale-100'
              }`}
            ></div>

            {/* Orbital dashed rings */}
            <div className="hero-bot-orbit absolute inset-4 rounded-full border border-dashed border-blue-400/25">
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]"></span>
            </div>
            <div className="hero-bot-orbit-reverse absolute inset-10 rounded-full border border-blue-500/20">
              <span className="absolute -bottom-1 right-8 w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa]"></span>
            </div>

            {/* Floating status speech pill */}
            <div
              className={`hero-bot-chip absolute top-2 right-0 lg:-right-2 z-20 px-3.5 py-1.5 rounded-full border backdrop-blur-md text-xs font-medium shadow-lg transition-all duration-300 ${
                hovered
                  ? 'bg-cyan-500/20 border-cyan-400/60 text-white scale-105'
                  : 'bg-[#0B101B]/90 border-white/15 text-slate-200'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                {hovered ? botHoverLabel : botLabel}
              </span>
            </div>

            {/* Floating badge chips */}
            <div className="hero-bot-chip-delayed absolute bottom-6 -left-2 z-20 px-3 py-1 rounded-full bg-[#0B101B]/90 border border-blue-500/30 text-[11px] font-medium text-[#60A5FA] backdrop-blur-md shadow-lg">
              {botBadgeTop}
            </div>
            <div className="hero-bot-chip absolute bottom-2 right-4 z-20 px-3 py-1 rounded-full bg-[#0B101B]/90 border border-white/15 text-[11px] font-medium text-slate-200 backdrop-blur-md shadow-lg">
              {botBadgeBottom}
            </div>

            {/* Continuously floating SVG Bot tracking mouse cursor */}
            <div
              className="hero-bot-float relative z-10 transition-transform duration-200 ease-out"
              style={{
                transform: `translate(${(look.x * 0.6).toFixed(1)}px, ${(look.y * 0.6).toFixed(
                  1
                )}px) rotate(${look.tilt.toFixed(1)}deg) scale(${hovered ? 1.07 : 1})`,
              }}
            >
              <svg
                viewBox="0 0 220 210"
                className="w-[190px] h-[180px] lg:w-[215px] lg:h-[205px] drop-shadow-[0_22px_38px_rgba(2,76,181,0.45)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="botShell" x1="40" y1="45" x2="180" y2="175" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F8FAFC" />
                    <stop offset="65%" stopColor="#DCE8FF" />
                    <stop offset="100%" stopColor="#94B4F8" />
                  </linearGradient>
                  <linearGradient id="botBand" x1="45" y1="30" x2="175" y2="130" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="50%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                  <linearGradient id="botVisor" x1="56" y1="76" x2="164" y2="152" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#050814" />
                    <stop offset="100%" stopColor="#0F172A" />
                  </linearGradient>
                  <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#A5F3FC" />
                    <stop offset="60%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Antenna */}
                <line x1="110" y1="24" x2="110" y2="48" stroke="#60A5FA" strokeWidth="5" strokeLinecap="round" />
                <circle className="hero-bot-antenna" cx="110" cy="20" r="8" fill="#22D3EE" />

                {/* Headset Arch */}
                <path
                  d="M42 108 C42 62, 72 42, 110 42 C148 42, 178 62, 178 108"
                  stroke="url(#botBand)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />

                {/* Ear Cups */}
                <rect x="28" y="96" width="22" height="44" rx="11" fill="url(#botBand)" />
                <rect x="170" y="96" width="22" height="44" rx="11" fill="url(#botBand)" />
                <rect x="33" y="106" width="6" height="24" rx="3" fill="#A5F3FC" opacity="0.8" />
                <rect x="181" y="106" width="6" height="24" rx="3" fill="#A5F3FC" opacity="0.8" />

                {/* Head Body */}
                <rect
                  x="44"
                  y="60"
                  width="132"
                  height="108"
                  rx="42"
                  fill="url(#botShell)"
                  stroke="#FFFFFF"
                  strokeOpacity="0.6"
                  strokeWidth="2"
                />

                {/* Glass Visor */}
                <rect
                  x="58"
                  y="78"
                  width="104"
                  height="72"
                  rx="26"
                  fill="url(#botVisor)"
                  stroke="#38BDF8"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                />

                {/* Visor reflection */}
                <path
                  d="M72 90 Q110 82 146 90"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Tracking Eyes & Smile Group */}
                <g
                  style={{
                    transform: `translate(${look.x.toFixed(1)}px, ${look.y.toFixed(1)}px)`,
                    transition: 'transform 120ms ease-out',
                  }}
                >
                  {hovered ? (
                    <>
                      {/* Happy curved eyes on hover */}
                      <path
                        d="M78 112 Q88 100 98 112"
                        stroke="#22D3EE"
                        strokeWidth="6"
                        strokeLinecap="round"
                        style={{ filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.85))' }}
                      />
                      <path
                        d="M122 112 Q132 100 142 112"
                        stroke="#22D3EE"
                        strokeWidth="6"
                        strokeLinecap="round"
                        style={{ filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.85))' }}
                      />
                      {/* Wider joyful smile */}
                      <path
                        d="M92 128 Q110 142 128 128"
                        stroke="#22D3EE"
                        strokeWidth="5"
                        strokeLinecap="round"
                        style={{ filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.85))' }}
                      />
                    </>
                  ) : (
                    <>
                      {/* Ambient glowing eyes with blink */}
                      <g className="hero-bot-eye">
                        <circle cx="88" cy="110" r="14" fill="url(#eyeGlow)" opacity="0.55" />
                        <circle cx="88" cy="110" r="8.5" fill="#22D3EE" />
                        <circle cx="85" cy="107" r="2.5" fill="#ECFEFF" />
                      </g>
                      <g className="hero-bot-eye">
                        <circle cx="132" cy="110" r="14" fill="url(#eyeGlow)" opacity="0.55" />
                        <circle cx="132" cy="110" r="8.5" fill="#22D3EE" />
                        <circle cx="129" cy="107" r="2.5" fill="#ECFEFF" />
                      </g>
                      {/* Gentle smile */}
                      <path
                        d="M97 129 Q110 138 123 129"
                        stroke="#22D3EE"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        style={{ filter: 'drop-shadow(0 0 6px rgba(34,211,238,0.7))' }}
                      />
                    </>
                  )}
                </g>

                {/* Mic Boom */}
                <path
                  d="M174 128 C174 152, 152 158, 134 156"
                  stroke="#3B82F6"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx="132" cy="156" r="5" fill="#FBBF24" />

                {/* Floating Shadow Base */}
                <ellipse cx="110" cy="192" rx="46" ry="8" fill="#024CB5" opacity="0.32" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
