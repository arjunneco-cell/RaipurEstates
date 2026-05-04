'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiArrowRight, FiCalendar, FiClock } from 'react-icons/fi'
import { format } from 'date-fns'

const SAMPLE_POSTS = [
  {
    _id: '1',
    slug: 'best-areas-to-buy-property-raipur-2024',
    title: 'Top 5 Areas to Buy Property in Raipur in 2024',
    excerpt:
      "Raipur is one of India's fastest-growing cities. Here are the best neighborhoods to invest in for maximum returns.",
    coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
    category: 'Investment',
    readTime: 5,
    createdAt: new Date('2024-10-15').toISOString(),
  },
  {
    _id: '2',
    slug: 'first-time-homebuyer-guide-raipur',
    title: "First-Time Homebuyer's Complete Guide to Raipur Real Estate",
    excerpt:
      'Everything you need to know about buying your first home in Raipur — loans, documentation, RERA, and more.',
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
    category: 'Guide',
    readTime: 8,
    createdAt: new Date('2024-11-02').toISOString(),
  },
  {
    _id: '3',
    slug: 'raipur-real-estate-market-trends-2024',
    title: 'Raipur Real Estate Market: Trends & Forecast for 2025',
    excerpt:
      "Property prices in Raipur are surging. Here's what market experts predict for the coming year and where to invest.",
    coverImage: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80',
    category: 'Market Analysis',
    readTime: 6,
    createdAt: new Date('2024-11-20').toISOString(),
  },
]

const categoryColors: Record<string, string> = {
  Investment: 'text-amber-700 bg-amber-50 border-amber-200',
  Guide: 'text-blue-700 bg-blue-50 border-blue-200',
  'Market Analysis': 'text-green-700 bg-green-50 border-green-200',
  Legal: 'text-purple-700 bg-purple-50 border-purple-200',
}

export default function BlogPreview() {
  const [posts, setPosts] = useState(SAMPLE_POSTS)
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  useEffect(() => {
    fetch('/api/blog?limit=3&published=true')
      .then((r) => r.json())
      .then((data) => {
        if (data.posts?.length > 0) setPosts(data.posts)
      })
      .catch(() => {})
  }, [])

  return (
    <section ref={ref} className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-20 w-72 h-72 bg-gold/4 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-dark uppercase border border-gold/25 rounded-full mb-4 bg-gold/5">
              Knowledge Hub
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-3">
              Real Estate <span className="text-gold-gradient">Insights</span>
            </h2>
            <p className="text-navy-muted">
              Stay informed with the latest news, guides, and market trends.
            </p>
          </div>
          <Link
            href="/blog"
            className="group flex items-center gap-2 text-gold hover:text-gold-dark font-medium transition-colors whitespace-nowrap"
          >
            View All Articles
            <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post._id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-cream border border-warm hover:border-gold/25 transition-all duration-500 hover:shadow-card-hover"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold border ${
                      categoryColors[post.category] || 'text-gold-dark bg-gold/8 border-gold/20'
                    }`}
                  >
                    {post.category}
                  </span>
                </div>
              </Link>

              <div className="p-5">
                <div className="flex items-center gap-4 text-xs text-navy-faint mb-3">
                  <span className="flex items-center gap-1.5">
                    <FiCalendar className="w-3.5 h-3.5" />
                    {format(new Date(post.createdAt), 'MMM d, yyyy')}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FiClock className="w-3.5 h-3.5" />
                    {post.readTime} min read
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h3 className="font-heading text-lg font-semibold text-navy group-hover:text-gold transition-colors line-clamp-2 mb-3 leading-snug">
                    {post.title}
                  </h3>
                </Link>
                <p className="text-navy-muted text-sm line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 flex items-center gap-1.5 text-gold text-sm font-medium hover:gap-3 transition-all"
                >
                  Read More <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
