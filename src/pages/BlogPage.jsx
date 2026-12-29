import { useEffect, useState } from 'react'
import { SubPageHeader } from '../components/Header'
import { SubPageFooter } from '../components/Footer'
import { BLOG_POSTS } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

const CATEGORIES = ['ALL', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))]

export default function BlogPage() {
  useScrollReveal()
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [selectedPost, setSelectedPost] = useState(null)

  useEffect(() => {
    document.title = 'Blog — TechSapana Digital Agency'
  }, [])

  const featured = BLOG_POSTS[0]
  const filtered = BLOG_POSTS.filter(
    (p) => activeCategory === 'ALL' || p.category === activeCategory
  )

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip">
      <SubPageHeader />

      <main className="flex-1">
        {/* HERO */}
        <section className="hero-gradient-mesh border-b border-outline-variant py-10 sm:py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container/90 border border-outline-variant font-label text-label-md text-accent-soft uppercase">
              <span className="w-2 h-2 rounded-full bg-accent-soft"></span>
              INSIGHTS &amp; ENGINEERING
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface max-w-3xl">
              TechSapana <span className="text-accent-soft">Journal</span>
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
              Practical articles on software architecture, AI workflows, technical SEO, UI/UX
              design, and building a career in modern technology.
            </p>
          </div>
        </section>

        {/* FEATURED POST */}
        <section className="py-10 sm:py-14 lg:py-16 bg-surface border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-page-margin">
            <article
              onClick={() => setSelectedPost(featured)}
              className="group cursor-pointer rounded-3xl overflow-hidden bg-surface-container border border-outline-variant hover:border-primary/60 transition-all grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-7 relative min-h-[260px] lg:min-h-[380px] overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-center gap-4">
                <div className="flex flex-wrap items-center gap-3 text-xs font-label">
                  <span className="px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-accent-soft uppercase">
                    FEATURED · {featured.category}
                  </span>
                  <span className="text-on-surface-variant">{featured.readTime}</span>
                </div>
                <h2 className="font-headline text-headline-lg text-on-surface group-hover:text-accent-soft transition-colors">
                  {featured.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                  {featured.excerpt}
                </p>
                <div className="pt-3 flex items-center justify-between text-sm text-on-surface-variant border-t border-outline-variant">
                  <span>{featured.author}</span>
                  <span className="inline-flex items-center gap-1 text-accent-soft font-label">
                    Read Article
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* FILTER & ALL ARTICLES */}
        <section className="py-12 sm:py-16 lg:py-20 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full border font-label text-xs uppercase tracking-wider transition-colors ${
                    activeCategory === cat
                      ? 'bg-primary border-primary text-on-primary'
                      : 'bg-surface-container border-outline text-on-surface-variant hover:text-on-surface hover:border-accent-soft'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="group cursor-pointer rounded-2xl overflow-hidden bg-surface-container border border-outline-variant hover:border-primary/60 transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-surface">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <div className="flex items-center justify-between text-xs font-label">
                      <span className="text-accent-soft uppercase">{post.category}</span>
                      <span className="text-on-surface-variant">{post.readTime}</span>
                    </div>
                    <h3 className="font-title text-title-lg text-on-surface group-hover:text-accent-soft transition-colors">
                      {post.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto pt-4 border-t border-outline-variant flex items-center justify-between text-xs text-on-surface-variant">
                      <span>{post.date}</span>
                      <span className="inline-flex items-center gap-1 text-accent-soft font-label">
                        Read more
                        <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ARTICLE READER MODAL */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedPost(null)}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface-container border border-outline-variant shadow-2xl"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface/90 border border-outline text-on-surface flex items-center justify-center hover:bg-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="p-7 sm:p-10 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3 text-xs font-label">
                <span className="px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-accent-soft uppercase">
                  {selectedPost.category}
                </span>
                <span className="text-on-surface-variant">{selectedPost.date}</span>
                <span className="text-on-surface-variant">· {selectedPost.readTime}</span>
              </div>
              <h2 className="font-headline text-headline-lg text-on-surface">
                {selectedPost.title}
              </h2>
              <div className="text-sm text-on-surface-variant border-b border-outline-variant pb-4">
                By <span className="text-on-surface font-medium">{selectedPost.author}</span> —{' '}
                {selectedPost.role}
              </div>
              <div className="flex flex-col gap-4 font-body text-body-md text-on-surface-variant leading-8">
                {selectedPost.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <SubPageFooter links={FOOTER_LINKS} />
    </div>
  )
}
