import { useEffect, useRef } from 'react'

const FAQS = [
  {
    q: 'What services does TechSapana provide?',
    a: 'We deliver web development, custom software, SaaS platforms, API and database architecture, AI-assisted workflows, SEO, and performance marketing.',
  },
  {
    q: 'How do you scope a complex software project?',
    a: 'Our engineering leads map your technical scope, data model, integrations, risks, milestones, and delivery timeline before development begins.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. We collaborate with companies in Nepal, the USA, Australia, and worldwide through clear communication, documented decisions, and structured delivery.',
  },
  {
    q: 'What technology stack do you use?',
    a: 'We choose the stack around your requirements, commonly using modern JavaScript, React, Next.js, Node.js, cloud services, SQL/NoSQL databases, and AI integrations.',
  },
  {
    q: 'How long does a software project take?',
    a: 'Timelines depend on scope and integrations. After a technical scoping call, we provide a realistic milestone plan with delivery phases and review points.',
  },
]

export default function FaqSection() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const items = [...container.querySelectorAll('.faq-item')]
    const handlers = items.map((d) => {
      const onToggle = () => {
        if (d.open) {
          items.forEach((x) => {
            if (x !== d) x.open = false
          })
        }
      }
      d.addEventListener('toggle', onToggle)
      return { d, onToggle }
    })
    return () => {
      handlers.forEach(({ d, onToggle }) => d.removeEventListener('toggle', onToggle))
    }
  }, [])

  return (
    <section
      id="faq"
      data-scroll-reveal="hidden"
      className="py-12 sm:py-16 lg:py-24 bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-10">
        <div data-scroll-reveal="hidden" className="flex flex-col items-center text-center gap-4">
          <span className="font-label text-label-md text-accent-soft uppercase">FAQ</span>
          <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-on-surface">
            Frequently Asked <span className="text-accent-soft">Questions</span>
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            A quick overview of our services, technical process, and international delivery
            standards.
          </p>
        </div>

        <div ref={containerRef} className="flex flex-col gap-4">
          {FAQS.map((item) => (
            <details
              key={item.q}
              data-scroll-reveal="hidden"
              className="faq-item rounded-2xl border border-outline-variant bg-surface-container overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-6 px-6 py-5 cursor-pointer font-title text-title-lg text-on-surface">
                {item.q}
                <span className="faq-plus material-symbols-outlined text-accent-soft">add</span>
              </summary>
              <p className="px-6 pb-6 font-body text-body-md text-on-surface-variant">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
