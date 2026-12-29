import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    const revealSections = document.querySelectorAll('[data-scroll-reveal]')
    const reduceMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (revealSections.length && 'IntersectionObserver' in window && !reduceMotion) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          for (let i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              entries[i].target.setAttribute('data-scroll-reveal', 'visible')
              revealObserver.unobserve(entries[i].target)
            }
          }
        },
        { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
      )

      for (let r = 0; r < revealSections.length; r++) {
        revealObserver.observe(revealSections[r])
      }

      return () => revealObserver.disconnect()
    }
  }, [])
}
