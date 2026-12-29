import { useEffect, useState } from 'react'
import { BRAND_VIEWBOX, BrandTagText, BrandWordText, TS_ICON_PATH } from './BrandLogo'

export default function IntroOverlay() {
  const [visible, setVisible] = useState(() => document.documentElement.classList.contains('intro'))

  useEffect(() => {
    const R = document.documentElement
    if (!R.classList.contains('intro')) {
      setVisible(false)
      return
    }

    const box = document.getElementById('intro')
    const show = document.getElementById('about-intro')
    if (!box || !show) {
      R.classList.remove('intro', 'landed')
      setVisible(false)
      return
    }

    window.go = 1
    const inner = show.firstElementChild
    const lid = document.getElementById('scroll-laptop')?.firstElementChild
    const A = []
    const timers = []
    let done = 0
    let cleanedUp = false

    const an = (el, k, o) => {
      if (!el || done || cleanedUp) return
      A.push(
        el.animate(k, {
          duration: 1000,
          fill: 'both',
          easing: 'cubic-bezier(.16,1,.3,1)',
          ...o,
        })
      )
    }

    const wait = (m) =>
      new Promise((r) => {
        if (done || cleanedUp) return
        const id = setTimeout(() => {
          if (!done && !cleanedUp) r()
        }, m)
        timers.push(id)
      })

    const clearTimers = () => {
      while (timers.length) clearTimeout(timers.pop())
    }

    const cancelAnimations = () => {
      while (A.length) A.pop().cancel()
    }

    const end = () => {
      if (done) return
      done = 1
      clearTimers()
      R.classList.remove('intro', 'landed')
      cancelAnimations()
      show.removeAttribute('style')
      if (inner) inner.style.width = ''
      setVisible(false)
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') end()
    }
    window.addEventListener('keydown', onKeyDown)

    ;(async () => {
      try {
        const lock = document.getElementById('lock')
        const ic = document.getElementById('lock-icon')
        const word = document.getElementById('lock-word')
        const tag = document.getElementById('lock-tag')
        const caret = document.getElementById('caret')
        const brand = document.getElementById('brand')
        const header = document.querySelector('header')
        const heroSection = document.getElementById('hero-section')

        if (!lock || !ic || !word || !tag || !caret || !brand || !header || !heroSection) {
          if (!cleanedUp) end()
          return
        }

        // Ensure clean initial visual state in case the effect re-runs under React StrictMode
        box.style.display = ''
        caret.style.opacity = '0'
        caret.style.left = ''
        word.style.clipPath = 'inset(0 100% 0 0)'
        tag.style.clipPath = 'inset(0 100% 0 0)'

        show.setAttribute('data-scroll-reveal', 'visible')
        await wait(80)
        if (done || cleanedUp) return

        ic.style.transformOrigin = '10% 50%'
        an(ic, [
          { opacity: 0, scale: 0.3 },
          { opacity: 1, scale: 1 },
        ])
        await wait(900)
        if (done || cleanedUp) return

        caret.style.opacity = 1
        for (const x of [198, 246, 298, 350, 405, 461, 520, 566, 623, 672]) {
          word.style.clipPath = `inset(0 ${(672 - x) / 6.72}% 21% 20.5%)`
          caret.style.left = x / 6.72 + '%'
          await wait(120)
          if (done || cleanedUp) return
        }
        caret.style.opacity = 0
        an(
          tag,
          [{ clipPath: 'inset(79% 79.5% 0 20.5%)' }, { clipPath: 'inset(79% 0 0 20.5%)' }],
          { duration: 900, easing: 'linear' }
        )
        await wait(2000)
        if (done || cleanedUp) return

        window.scrollTo(0, 0)
        const H = heroSection.offsetHeight
        const up = `translateY(${-H}px)`
        const ease = 'cubic-bezier(.7,0,.2,1)'
        show.style.cssText = `min-height:${window.innerHeight - header.offsetHeight}px;display:flex;align-items:center`
        if (inner) inner.style.width = '100%'
        an(show, [{ transform: up }, { transform: up }], { duration: 1 })
        const a = lock.getBoundingClientRect()
        const b = brand.getBoundingClientRect()
        an(
          lock,
          [
            { transform: 'none' },
            {
              transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width})`,
            },
          ],
          { duration: 1300, easing: ease }
        )
        an(
          box,
          [{ backgroundColor: '#060911' }, { backgroundColor: '#06091100' }],
          { duration: 1000, delay: 250 }
        )
        await wait(1300)
        if (done || cleanedUp) return

        R.classList.add('landed')
        box.style.display = 'none'
        if (inner?.firstElementChild) {
          ;[...inner.firstElementChild.children].forEach((el, i) =>
            an(
              el,
              [
                { opacity: 0, transform: 'translateX(-100px)' },
                { opacity: 1, transform: 'none' },
              ],
              { delay: i * 220 }
            )
          )
        }
        an(
          document.getElementById('scroll-laptop'),
          [
            { opacity: 0, transform: 'translateX(60vw)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 1200 }
        )
        if (lid) {
          lid.style.transformOrigin = 'bottom'
          an(
            lid,
            [
              { transform: 'perspective(1400px) rotateX(-88deg)' },
              { transform: 'perspective(1400px) rotateX(0deg)' },
            ],
            { duration: 1200, delay: 800 }
          )
        }
        an(
          document.getElementById('phone'),
          [
            { opacity: 0, translate: '0 60vh' },
            { opacity: 1, translate: '0 0' },
          ],
          { delay: 1500 }
        )
        await wait(3900)
        if (done || cleanedUp) return

        an(
          show,
          [{ transform: up }, { transform: `translateY(${window.innerHeight - H}px)` }],
          { duration: 1500, easing: ease }
        )
        document.querySelectorAll('#hero-stage>div>div>*').forEach((el, i) =>
          an(
            el,
            [
              { opacity: 0, transform: 'translateY(40px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 1100, delay: 700 + i * 400 }
          )
        )
        await wait(3900)
        if (!cleanedUp) end()
      } catch (err) {
        console.error(err)
        if (!cleanedUp) end()
      }
    })()

    return () => {
      // Only abort this effect run (timers/animations/listeners) without removing
      // `html.intro`, so React 18 StrictMode's remount plays the full starting animation.
      cleanedUp = true
      clearTimers()
      cancelAnimations()
      window.removeEventListener('keydown', onKeyDown)
      show.removeAttribute('style')
      if (inner) inner.style.width = ''
      R.classList.remove('landed')
    }
  }, [])

  if (!visible) return null

  return (
    <div id="intro">
      <div id="lock">
        <svg
          id="lock-icon"
          viewBox={BRAND_VIEWBOX}
          xmlns="http://www.w3.org/2000/svg"
          aria-label="TechSapana"
        >
          <path
            fill="#FFFFFF"
            fillRule="evenodd"
            clipRule="evenodd"
            d={TS_ICON_PATH}
          />
        </svg>
        <svg
          id="lock-word"
          viewBox={BRAND_VIEWBOX}
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <BrandWordText />
        </svg>
        <svg
          id="lock-tag"
          viewBox={BRAND_VIEWBOX}
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <BrandTagText />
        </svg>
        <i id="caret"></i>
      </div>
    </div>
  )
}
