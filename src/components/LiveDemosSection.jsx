import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { LIVE_PROJECTS, PROJECT_FILTERS } from '../data/siteData'

function DemoShot({ project }) {
  const shotRef = useRef(null)
  const url = `https://${project.domain}/`

  useEffect(() => {
    const s = shotRef.current
    if (!s) return

    let cancelled = false
    let retryTimer = null
    const i = new Image()
    i.alt = project.name
    let n = 0
    let local = 1

    const remote = () => {
      i.src = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1200&h=750&r=${n}`
    }

    i.onerror = () => {
      if (cancelled) return
      if (local) {
        local = 0
        remote()
      }
    }

    i.onload = () => {
      if (cancelled) return
      if (!local && i.naturalWidth === 400 && n < 8) {
        n++
        retryTimer = setTimeout(remote, 5000)
      } else {
        s.append(i)
      }
    }

    i.src = `/assets/images/works/${project.key}.jpg`

    return () => {
      cancelled = true
      if (retryTimer) clearTimeout(retryTimer)
      i.remove()
    }
  }, [project.key, project.name, url])

  return (
    <div ref={shotRef} className="demo-shot">
      <span>{project.name}</span>
    </div>
  )
}

export default function LiveDemosSection({
  id = 'live-demos',
  eyebrow = 'LIVE DEMOS',
  title = 'Projects Built by TechSapana',
  subtitle = 'Click any project card below to open the live production website built by our engineering team.',
  showSummary = true,
  mobileScroll = false,
}) {
  const { search } = useLocation()
  const [activeFilter, setActiveFilter] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(search)
    const category = params.get('category')
    if (category !== null) {
      setActiveFilter(category)
    }
  }, [search])

  return (
    <section
      id={id}
      className="py-12 sm:py-16 lg:py-20 bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col items-center text-center gap-10">
        <div className="flex flex-col items-center gap-4 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant font-label text-label-md text-accent-soft uppercase">
            <span className="w-2 h-2 rounded-full bg-accent-soft"></span>
            {eyebrow}
          </span>
          <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
            {title}
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f.label}
              type="button"
              onClick={() => setActiveFilter(f.value)}
              className={`demo-filter px-5 py-2.5 rounded-full bg-surface-container border border-outline text-on-surface font-label text-label-lg transition-colors ${
                activeFilter === f.value ? 'on' : 'hover:border-accent-soft'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div
          className={
            mobileScroll
              ? 'w-full grid grid-flow-col auto-cols-[84%] sm:auto-cols-[48%] lg:flex lg:flex-wrap lg:justify-center lg:auto-cols-auto gap-5 lg:gap-7 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-2 lg:pb-0 text-center'
              : 'demo-grid'
          }
          style={mobileScroll ? { scrollbarWidth: 'none' } : undefined}
        >
          {LIVE_PROJECTS.map((project) => {
            const isHidden = Boolean(activeFilter) && project.category !== activeFilter
            return (
              <article
                key={project.key}
                className={`demo-card ${mobileScroll ? 'snap-start w-full lg:w-[350px]' : ''}`}
                hidden={isHidden}
              >
                <a
                  href={`https://${project.domain}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <DemoShot project={project} />
                  <div className="p-6 flex flex-col flex-1 gap-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-success"></span>
                      <span className="font-label text-xs text-accent-soft uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-on-surface">
                      {project.name} <span className="text-accent-soft">↗</span>
                    </h3>
                    {showSummary && (
                      <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                        {project.summary}
                      </p>
                    )}
                    <div className="flex flex-wrap justify-center gap-2 pt-1 mt-auto">
                      {project.tech.map((t) => (
                        <span key={t} className="demo-pill">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="pt-3 mt-2 border-t border-outline-variant flex items-center justify-center gap-2 text-accent-soft font-label text-label-sm">
                      <span>Open Live Demo</span>
                      <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                    </div>
                  </div>
                </a>
              </article>
            )
          })}
        </div>

        {mobileScroll && (
          <div className="flex lg:hidden items-center justify-center gap-2 -mt-4 text-on-surface-variant">
            <span className="material-symbols-outlined text-base">swipe</span>
            <span className="font-label text-label-md">Swipe to explore live demos</span>
          </div>
        )}
      </div>
    </section>
  )
}
