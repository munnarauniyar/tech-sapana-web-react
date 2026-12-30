import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const T = 'Trekking & Tourism'
const S = 'Online Stores'

const WORKS = [
  { key: 'brotherholidays', name: 'Brothers Holidays', category: T, domain: 'brotherholidays.com', tech: ['Trek & tour booking'] },
  { key: 'timexnepal', name: 'TIME-X Nepal', category: S, domain: 'www.timexnepal.com', tech: ['Online watch store'] },
  { key: 'happypets', name: 'Happypets', category: S, domain: 'www.happypets.com.np', tech: ['Next.js', 'React'] },
  { key: 'iprintrush', name: 'iPrintRush', category: 'Printing', domain: 'www.iprintrush.com', tech: ['Next.js', 'React'] },
  { key: 'nepalfrontiertreks', name: 'Nepal Frontier Treks', category: T, domain: 'nepalfrontiertreks.com', tech: ['Next.js', 'React'] },
  { key: 'gonepaltravels', name: 'Go Nepal Expedition', category: T, domain: 'gonepaltravels.com', tech: ['Tours & vehicle rental'] },
]

const FILTERS = [
  { label: 'All', value: '' },
  { label: 'Trekking & Tourism', value: 'Trekking & Tourism' },
  { label: 'Online Stores', value: 'Online Stores' },
  { label: 'Printing', value: 'Printing' },
]

function WorkShot({ work }) {
  const shotRef = useRef(null)
  const url = `https://${work.domain}/`

  useEffect(() => {
    const s = shotRef.current
    if (!s) return

    let cancelled = false
    let retryTimer = null
    const i = new Image()
    i.alt = ''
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

    i.src = `/assets/images/works/${work.key}.jpg`

    return () => {
      cancelled = true
      if (retryTimer) clearTimeout(retryTimer)
      i.remove()
    }
  }, [work.key, url])

  return (
    <div ref={shotRef} className="shot" data-k={work.key} data-u={url} data-l="">
      <span>
        {work.name}
        {/claude/.test(window.location.hostname)
          ? ' · screenshot loads in your downloaded copy'
          : ''}
      </span>
    </div>
  )
}

export default function RecentWorkSection() {
  const [activeFilter, setActiveFilter] = useState('')

  return (
    <section
      id="recent-work"
      className="py-12 sm:py-16 lg:py-24 bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col items-center text-center gap-12">
        <div className="flex flex-col items-center gap-4">
          <span className="font-label text-label-md text-accent-soft uppercase">RECENT WORKS</span>
          <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
            Built for Real-World Results
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {FILTERS.map((f) => (
            <button
              key={f.label}
              type="button"
              data-f={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`f px-5 py-2.5 rounded-full bg-surface-container border border-outline text-on-surface font-label text-label-lg ${
                activeFilter === f.value ? 'on' : ''
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="wg" id="wg">
          {WORKS.map((w) => (
            <article
              key={w.key}
              className="wk gb"
              data-c={w.category}
              hidden={Boolean(activeFilter) && w.category !== activeFilter}
            >
              <a href={`https://${w.domain}/`} target="_blank" rel="noopener">
                <WorkShot work={w} />
                <div className="p-5">
                  <h3 className="font-title text-title-lg text-on-surface">{w.name} ↗</h3>
                  <div className="flex flex-wrap justify-center gap-2 pt-3">
                    {w.tech.map((x) => (
                      <span key={x} className="pill">
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-accent text-on-primary font-label text-label-lg"
        >
          View All Projects <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Link>
      </div>
    </section>
  )
}
