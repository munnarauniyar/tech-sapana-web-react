export const LIVE_PROJECTS = [
  {
    key: 'brotherholidays',
    name: 'Brothers Holidays',
    category: 'Trekking & Tourism',
    domain: 'brotherholidays.com',
    tech: ['Trek & tour booking', 'SEO Optimized', 'Responsive'],
    summary:
      'High-converting adventure travel platform featuring structured day-by-day trekking itineraries, instant inquiry funnels, and fast mobile navigation.',
    impact: 'Global bookings across Nepal & abroad',
  },
  {
    key: 'nepalfrontiertreks',
    name: 'Nepal Frontier Treks',
    category: 'Trekking & Tourism',
    domain: 'nepalfrontiertreks.com',
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    summary:
      'Modern trekking portal engineered for Core Web Vitals, international SEO visibility, and seamless expedition discovery.',
    impact: 'Lightning-fast itinerary exploration',
  },
  {
    key: 'gonepaltravels',
    name: 'Go Nepal Expedition',
    category: 'Trekking & Tourism',
    domain: 'gonepaltravels.com',
    tech: ['Tours & vehicle rental', 'Booking UX'],
    summary:
      'Complete tourism and vehicle rental platform designed to simplify tour package browsing and direct customer inquiries.',
    impact: 'Streamlined travel & fleet booking',
  },
  {
    key: 'timexnepal',
    name: 'TIME-X Nepal',
    category: 'Online Stores',
    domain: 'www.timexnepal.com',
    tech: ['Online watch store', 'E-Commerce'],
    summary:
      'Sleek retail storefront for authentic timepieces with clean product discovery, mobile-first shopping, and high-trust checkout UX.',
    impact: 'Frictionless online watch retail',
  },
  {
    key: 'happypets',
    name: 'Happypets',
    category: 'Online Stores',
    domain: 'www.happypets.com.np',
    tech: ['Next.js', 'React', 'VMS / ERP'],
    summary:
      'Integrated pet care e-commerce storefront paired with a custom Veterinary Management System for appointments, medical records, and client databases.',
    impact: 'Public store + clinic management suite',
  },
  {
    key: 'iprintrush',
    name: 'iPrintRush',
    category: 'Printing',
    domain: 'www.iprintrush.com',
    tech: ['Next.js', 'React', 'Custom Workflow'],
    summary:
      'Custom digital printing platform enabling fast service discovery, streamlined order scoping, and reliable turnaround communication.',
    impact: 'Automated print order experience',
  },
]

export const PROJECT_FILTERS = [
  { label: 'All', value: '' },
  { label: 'Trekking & Tourism', value: 'Trekking & Tourism' },
  { label: 'Online Stores', value: 'Online Stores' },
  { label: 'Printing', value: 'Printing' },
]

export const BLOG_POSTS = [
  {
    id: 'resilient-multi-region-apis',
    category: 'ARCHITECTURE',
    date: 'December 2026',
    readTime: '6 min read',
    title: 'Designing Resilient Multi-Region APIs',
    excerpt:
      'How we structure low-latency cloud backends serving clients across Nepal, the US, and Australia without sacrificing reliability or security.',
    image: '/assets/images/blog-web-architecture.jpg',
    author: 'Krish Jung Thapa',
    role: 'CEO & Founder, TechSapana',
    content: [
      'When your users sit across Kathmandu, Sydney, and San Francisco, latency stops being an abstract benchmark—it directly shapes conversion rates, checkout confidence, and daily productivity. At TechSapana, we design backend architectures that feel instant everywhere.',
      'We start by separating read-heavy catalog and marketing workloads from transactional business logic. Static and cacheable responses are pushed to the edge using CDN caching and incremental revalidation, while sensitive writes—bookings, orders, and patient records—flow through validated, rate-limited API gateways.',
      'Security is never bolted on at the end. Every production system we ship includes parameterized SQL queries, encrypted backups, strict role-based access control, structured audit logging, and automated health checks. That foundation lets growing companies scale from 100 daily visitors to 100,000 without rewriting their core platform.',
    ],
  },
  {
    id: 'ai-workflows-for-growing-businesses',
    category: 'AI & AUTOMATION',
    date: 'December 2026',
    readTime: '5 min read',
    title: 'Practical AI Workflows That Actually Save Teams Time',
    excerpt:
      'Moving past AI hype: how businesses are using automated lead qualification, smart scoping assistants, and internal workflow tools to cut manual work.',
    image: '/assets/images/blog-ai-automation.jpg',
    author: 'TechSapana Engineering',
    role: 'AI & Software Team',
    content: [
      'Most organizations do not need a flashy chatbot sitting in the corner of their homepage. What they actually need is fewer repetitive hours lost to manual follow-ups, spreadsheet syncing, and slow inquiry triage.',
      'The highest-ROI AI projects we build combine structured data pipelines with targeted automation: qualifying inbound software and travel leads automatically, summarizing client briefs for sales teams, routing support tickets accurately, and drafting consistent documentation.',
      'Our rule is simple: start with the bottleneck that costs your team the most time each week, validate accuracy against real historical examples, and keep humans in the loop for high-stakes decisions. That is how AI becomes a dependable operational advantage.',
    ],
  },
  {
    id: 'technical-seo-modern-web-apps',
    category: 'GROWTH & SEO',
    date: 'November 2026',
    readTime: '7 min read',
    title: 'Technical SEO for Modern React & Next.js Web Apps',
    excerpt:
      'Practical patterns for Core Web Vitals, clean URL structures, structured data, and organic conversion growth in competitive markets.',
    image: '/assets/images/blog-digital-growth.jpg',
    author: 'TechSapana Growth Team',
    role: 'SEO & Performance Marketing',
    content: [
      'A visually impressive website that loads slowly or hides key content from search engines will struggle to generate organic leads. Modern digital growth happens where clean engineering and sharp marketing strategy meet.',
      'Every project we launch prioritizes Largest Contentful Paint (LCP), minimal layout shift, semantic heading hierarchy, crisp metadata, and properly compressed responsive images. For tourism, e-commerce, and SaaS sites, clean internal linking and structured data dramatically improve search visibility.',
      'Finally, traffic alone never pays the bills. We pair technical SEO with focused landing pages, clear trust signals, transparent calls to action, and GA4/GTM event tracking so you can tie every organic visit and paid click directly to revenue.',
    ],
  },
  {
    id: 'choose-first-tech-skill',
    category: 'CAREERS & LEARNING',
    date: 'November 2026',
    readTime: '4 min read',
    title: 'How to Choose Your First Tech Skill to Learn (Without Wasting Months)',
    excerpt:
      'A practical framework for beginners deciding between web development, UI/UX design, data analytics, and AI fundamentals.',
    image: '/assets/images/image_1.png',
    author: 'Krish Jung Thapa',
    role: 'CEO & Founder, TechSapana',
    content: [
      'Thousands of aspiring developers lose months hopping from tutorial to tutorial because they chase trends instead of matching a skill to the kind of work they enjoy building.',
      'If you love seeing immediate visual results and shaping user experiences, start with modern HTML, CSS, Tailwind CSS, and React. If you prefer solving logic problems, databases, and automation, backend engineering with Node.js or Python is a natural fit.',
      'Pick one path, commit to building three real-world projects you can actually deploy and share, and focus on problem-solving over memorizing syntax. Consistent shipping beats passive watching every single time.',
    ],
  },
  {
    id: 'high-converting-ecommerce-ux',
    category: 'E-COMMERCE',
    date: 'October 2026',
    readTime: '5 min read',
    title: '5 UX Patterns That Turn E-Commerce Browsers into Buyers',
    excerpt:
      'From mobile navigation speed to trust signals at checkout, small interface refinements can lift online store conversion rates dramatically.',
    image: '/assets/images/image_2.png',
    author: 'TechSapana Design Studio',
    role: 'Product & UI/UX',
    content: [
      'Online shoppers decide whether they trust a brand in seconds. Cluttered product cards, slow category filters, and confusing checkout forms silently drain ad budgets before customers ever finish ordering.',
      'High-performing stores share five fundamentals: crystal-clear product photography, scannable pricing and availability, instant mobile filtering, visible social proof and delivery guarantees, and a distraction-free checkout flow.',
      'When we engineered storefronts like TIME-X Nepal and Happypets, keeping the path from discovery to inquiry or purchase effortless made the biggest measurable difference in engagement.',
    ],
  },
  {
    id: 'zero-to-job-ready-roadmap',
    category: 'CAREERS & LEARNING',
    date: 'October 2026',
    readTime: '6 min read',
    title: 'From Zero to Job-Ready: A Realistic Timeline for Learning Tech Skills',
    excerpt:
      'What the journey actually looks like across your first 3, 6, and 12 months—and the portfolio milestones employers care about most.',
    image: '/assets/images/image_3.png',
    author: 'TechSapana Engineering',
    role: 'Mentorship & Training',
    content: [
      'Becoming job-ready does not happen overnight, but it does not require four years of waiting before you can build real products either. With focused daily practice, clear milestones keep momentum high.',
      'In months 1–2, build strong fundamentals: responsive layouts, version control with Git, and core JavaScript. In months 3–4, move into a real framework like React or Next.js and connect to live APIs. By months 5–6, deploy full-stack projects with authentication, clean UI polish, and clear README documentation.',
      'Employers and clients consistently look for proof that you can ship reliable, readable work and communicate clearly when solving real problems.',
    ],
  },
]

export const CONTACT_INFO = {
  hq: 'Kathmandu, Bagmati Province 44600, Nepal',
  shortHq: 'Kathmandu, Bagmati Province 44600, Nepal',
  email: 'info@techsapana.com',
  phone: '+977 9768785693',
  phoneHref: 'tel:+9779768785693',
  hours: 'Sun – Fri · 9:00 AM – 6:00 PM NPT',
  facebook: 'https://www.facebook.com/profile.php?id=61576089365032',
  instagram: 'https://www.instagram.com/techsapana/',
  whatsapp:
    'https://wa.me/9779768785693?text=Hello%20TechSapana%2C%20I%20would%20like%20to%20discuss%20a%20project.',
  mapsLink: 'https://maps.app.goo.gl/LxVK7p1oeHMwQcYD7',
  mapsEmbed:
    'https://maps.google.com/maps?q=27.6953431,85.2912204+(Techsapana)&t=&z=16&ie=UTF8&iwloc=B&output=embed',
}
