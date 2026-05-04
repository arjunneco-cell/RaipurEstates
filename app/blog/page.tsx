import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { FiCalendar, FiClock, FiArrowRight, FiTag } from 'react-icons/fi'

export const metadata: Metadata = {
  title: 'Blog | Real Estate Tips & Market Updates — Raipur Estates',
  description:
    'Read the latest real estate news, investment tips, legal guides, and market analysis for Raipur. Expert insights from Raipur Estates.',
  keywords: [
    'raipur real estate blog',
    'property investment tips raipur',
    'raipur property market',
    'buy flat raipur guide',
    'rera chhattisgarh',
  ],
}

const POSTS = [
  {
    slug: 'best-areas-to-buy-property-raipur-2024',
    title: 'Top 5 Areas to Buy Property in Raipur in 2024',
    excerpt: 'Raipur is one of India\'s fastest growing cities. Here are the best localities to invest in for maximum returns in 2024.',
    coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    category: 'Investment',
    readTime: 5,
    createdAt: '2024-10-15',
    author: 'Arjun',
  },
  {
    slug: 'first-time-homebuyer-guide-raipur',
    title: 'First-Time Homebuyer\'s Complete Guide to Raipur Real Estate',
    excerpt: 'Everything you need to know about buying your first home in Raipur — home loans, RERA registration, legal checks, and more.',
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    category: 'Guide',
    readTime: 8,
    createdAt: '2024-11-02',
    author: 'Arjun',
  },
  {
    slug: 'raipur-real-estate-market-trends-2024',
    title: 'Raipur Real Estate Market: Trends & Forecast for 2025',
    excerpt: 'Property prices in Raipur are on the rise. Here\'s what experts predict for 2025 and the best areas to invest.',
    coverImage: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
    category: 'Market Analysis',
    readTime: 6,
    createdAt: '2024-11-20',
    author: 'Arjun',
  },
  {
    slug: 'rera-chhattisgarh-guide',
    title: 'RERA Chhattisgarh: What Homebuyers Need to Know',
    excerpt: 'Understanding RERA (Real Estate Regulatory Authority) in Chhattisgarh and how it protects homebuyers\' rights.',
    coverImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80',
    category: 'Legal',
    readTime: 7,
    createdAt: '2024-10-28',
    author: 'Arjun',
  },
  {
    slug: 'plot-vs-flat-raipur-investment',
    title: 'Plot vs Flat — Which is a Better Investment in Raipur?',
    excerpt: 'Confused between buying a plot or a flat in Raipur? We break down the pros, cons, and returns of each investment type.',
    coverImage: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=800&q=80',
    category: 'Investment',
    readTime: 5,
    createdAt: '2024-09-15',
    author: 'Arjun',
  },
  {
    slug: 'home-loan-guide-raipur',
    title: 'Home Loan Guide for Raipur Buyers — 2024 Update',
    excerpt: 'How to get the best home loan interest rates, documents required, eligibility criteria, and EMI tips.',
    coverImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    category: 'Finance',
    readTime: 6,
    createdAt: '2024-09-30',
    author: 'Arjun',
  },
]

const categoryColors: Record<string, string> = {
  Investment: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  Guide: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  'Market Analysis': 'text-green-400 bg-green-400/10 border-green-400/20',
  Legal: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  Finance: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
}

const categories = ['All', ...Array.from(new Set(POSTS.map((p) => p.category)))]

export default function BlogPage() {
  const featured = POSTS[0]
  const rest = POSTS.slice(1)

  return (
    <main className="min-h-screen bg-dark">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 bg-dark-card relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold uppercase border border-gold/30 rounded-full mb-4">
            Knowledge Hub
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Real Estate <span className="text-gold-gradient">Insights</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Tips, guides, market analysis, and expert advice for property buyers and investors in Raipur.
          </p>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <span
                key={cat}
                className={`filter-chip cursor-pointer text-sm ${cat === 'All' ? 'active' : ''}`}
              >
                <FiTag className="w-3.5 h-3.5 inline mr-1.5" />
                {cat}
              </span>
            ))}
          </div>

          {/* Featured Post */}
          <div className="mb-12">
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid lg:grid-cols-2 gap-8 p-6 rounded-3xl bg-dark-card border border-dark-border hover:border-gold/20 transition-all duration-500 hover:shadow-luxury"
            >
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
                <Image
                  src={featured.coverImage}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/50 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-semibold border bg-dark/70 backdrop-blur-sm text-gold border-gold/30">
                  ✦ FEATURED
                </span>
              </div>

              <div className="flex flex-col justify-center">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border w-fit mb-4 ${categoryColors[featured.category] || ''}`}>
                  {featured.category}
                </span>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-white group-hover:text-gold transition-colors mb-3 leading-snug">
                  {featured.title}
                </h2>
                <p className="text-gray-400 leading-relaxed mb-5">{featured.excerpt}</p>
                <div className="flex items-center gap-5 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <FiCalendar className="w-3.5 h-3.5" />
                    {new Date(featured.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FiClock className="w-3.5 h-3.5" />
                    {featured.readTime} min read
                  </span>
                  <span>By {featured.author}</span>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-gold font-medium text-sm">
                  Read Full Article <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>

          {/* Rest of Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <article
                key={post.slug}
                className="group rounded-2xl overflow-hidden bg-dark-card border border-dark-border hover:border-gold/20 transition-all duration-500 hover:shadow-luxury"
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
                    <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold border ${categoryColors[post.category] || ''}`}>
                      {post.category}
                    </span>
                  </div>
                </Link>

                <div className="p-5">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1.5">
                      <FiCalendar className="w-3 h-3" />
                      {new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiClock className="w-3 h-3" />
                      {post.readTime} min
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="font-heading text-lg font-semibold text-white group-hover:text-gold transition-colors line-clamp-2 mb-3 leading-snug">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-1.5 text-gold text-sm font-medium hover:gap-3 transition-all"
                  >
                    Read More <FiArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* SEO Keywords Section */}
          <div className="mt-16 p-8 rounded-2xl bg-dark-card border border-dark-border">
            <h2 className="font-heading text-xl font-bold text-white mb-4">
              Topics We Cover
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                'Real Estate Raipur', 'Property Investment', 'Plots in Raipur', 'Flats in Raipur',
                'RERA Chhattisgarh', 'Home Loans', 'Villa Projects', 'Commercial Property',
                'VIP Road Properties', 'Shankar Nagar Real Estate', 'New Projects Raipur',
                'Property Registration', 'Real Estate Tips', 'Market Trends',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-gold/5 border border-gold/15 text-gray-400 hover:text-gold hover:border-gold/30 rounded-full text-xs cursor-pointer transition-all"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
