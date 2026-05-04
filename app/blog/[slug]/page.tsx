import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { FiCalendar, FiClock, FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { FaWhatsapp, FaFacebookF, FaTwitter } from 'react-icons/fa'

const POSTS: Record<string, any> = {
  'best-areas-to-buy-property-raipur-2024': {
    title: 'Top 5 Areas to Buy Property in Raipur in 2024',
    excerpt: 'Raipur is one of India\'s fastest-growing cities. Here are the best neighborhoods to invest in for maximum returns.',
    coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=90',
    category: 'Investment',
    readTime: 5,
    createdAt: '2024-10-15',
    author: 'Arjun',
    content: `
## Why Raipur Real Estate is Booming

Raipur, the capital of Chhattisgarh, is witnessing unprecedented growth. As a Smart City under India's urban development mission, infrastructure investments are pouring in, making now the perfect time to invest in Raipur real estate.

## 1. VIP Road — The Prime Address

VIP Road remains Raipur's most coveted real estate address. With excellent connectivity, premium restaurants, hospitals, and schools, plots here command a premium. Prices range from ₹60-90 lakh for a 100 sqyd plot.

**Why invest:** High liquidity, great rental income, and consistent appreciation (18-22% annual).

## 2. Shankar Nagar — Residential Paradise

Shankar Nagar offers a perfect blend of residential comfort and commercial access. Known for wide roads, green spaces, and excellent social infrastructure, it's ideal for families.

**Why invest:** Stable community, high demand for rental properties, appreciation at 15-18% annually.

## 3. Ring Road No. 1 — The Future Growth Corridor

The Ring Road area is where smart investors are putting their money. Large land parcels, upcoming commercial developments, and excellent connectivity make this Raipur's fastest-appreciating zone.

**Why invest:** Lower current prices, highest potential for appreciation (25-30% over 3 years).

## 4. Telibandha — Commercial Hub

Telibandha is Raipur's commercial heartbeat. Office spaces, retail shops, and mixed-use developments are in high demand here.

**Why invest:** Strong rental yields (5-6%), consistent demand from businesses.

## 5. Avanti Vihar — Affordable with Great Future

Avanti Vihar is an up-and-coming residential area with excellent infrastructure and affordable entry prices. Perfect for first-time buyers.

**Why invest:** Entry-level pricing, improving infrastructure, 20-25% appreciation expected in 3 years.

## Making the Right Choice

The best area for you depends on your budget, investment horizon, and goals. Our expert consultants at Raipur Estates can help you identify the perfect opportunity.

**Contact us for a free consultation: +91 9993053058**
    `,
  },
  'first-time-homebuyer-guide-raipur': {
    title: 'First-Time Homebuyer\'s Complete Guide to Raipur Real Estate',
    excerpt: 'Everything you need to know about buying your first home in Raipur.',
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=90',
    category: 'Guide',
    readTime: 8,
    createdAt: '2024-11-02',
    author: 'Arjun',
    content: `
## Getting Started: Your First Home in Raipur

Buying your first home is one of life's most significant decisions. This guide will walk you through every step of the process in Raipur.

## Step 1: Define Your Budget

Before looking at properties, determine your budget clearly:
- **Down payment:** Typically 20% of property value
- **Loan eligibility:** Banks offer 75-80% of property value
- **Registration charges:** 6-7% in Chhattisgarh
- **Additional costs:** Stamp duty, legal fees, interior work

## Step 2: Choose the Right Location

Consider proximity to your workplace, schools, hospitals, and market. Popular areas for first-time buyers include Avanti Vihar, Pachpedi Naka, and Devendra Nagar for budget options.

## Step 3: Verify RERA Registration

Always check if the project is registered with RERA Chhattisgarh. This protects you from project delays and fraud. Visit rera.cgstate.gov.in to verify.

## Step 4: Legal Due Diligence

Essential checks before buying:
- Title certificate (at least 30 years back)
- Encumbrance certificate
- NOC from housing society/developer
- Building plan approvals
- RERA registration number

## Step 5: Home Loan Process

Top banks offering home loans in Raipur: SBI, HDFC, ICICI, Bank of Baroda. Documents needed:
- Income proof (salary slips/ITR for 2 years)
- Bank statements (6 months)
- ID and address proof
- Property documents

## Step 6: Registration

After final payment, register the property at the Sub-Registrar office. Bring both buyer and seller with 2 witnesses. Cost: 6% stamp duty + 1% registration fee in Chhattisgarh.

## Common Mistakes to Avoid

- Not doing title verification
- Ignoring RERA status
- Skipping legal opinion
- Not having a written agreement
- Paying in cash (always pay via cheque/NEFT)

**Need help? Call Raipur Estates: +91 9993053058**
    `,
  },
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = POSTS[slug]
  if (!post) return { title: 'Blog Post | Raipur Estates' }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = POSTS[slug]

  if (!post) {
    return (
      <main className="min-h-screen bg-dark">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <p className="text-6xl mb-4">📄</p>
            <h1 className="font-heading text-2xl text-white mb-2">Post Not Found</h1>
            <Link href="/blog" className="text-gold hover:text-gold-light">← Back to Blog</Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://raipurestates.com'
  const postUrl = `${siteUrl}/blog/${slug}`

  const contentHtml = post.content
    .replace(/^## (.+)/gm, '<h2 class="font-heading text-2xl font-bold text-white mt-8 mb-4">$1</h2>')
    .replace(/^### (.+)/gm, '<h3 class="font-heading text-xl font-semibold text-white mt-6 mb-3">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-gold font-semibold">$1</strong>')
    .replace(/^- (.+)/gm, '<li class="flex items-start gap-2 text-gray-300 mb-2"><span class="text-gold mt-1.5">•</span><span>$1</span></li>')
    .replace(/\n\n/g, '</p><p class="text-gray-300 leading-relaxed mb-4">')
    .replace(/^(?!<[h2h3li])/m, '<p class="text-gray-300 leading-relaxed mb-4">')

  return (
    <main className="min-h-screen bg-dark">
      <Navbar />

      <article className="pt-24 pb-16">
        {/* Hero */}
        <div className="relative h-72 md:h-96 mb-0">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-dark/20" />
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/blog" className="hover:text-gold transition-colors flex items-center gap-1.5">
              <FiArrowLeft className="w-4 h-4" />
              Blog
            </Link>
            <span>/</span>
            <span className="text-gray-500">{post.category}</span>
          </div>

          {/* Category + Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="px-3 py-1.5 bg-gold/10 border border-gold/20 text-gold text-xs font-semibold rounded-full">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-400">
              <FiCalendar className="w-3.5 h-3.5" />
              {new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-400">
              <FiClock className="w-3.5 h-3.5" />
              {post.readTime} min read
            </span>
            <span className="text-xs text-gray-400">By {post.author}</span>
          </div>

          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed border-l-2 border-gold/40 pl-4 mb-8 italic">
            {post.excerpt}
          </p>

          {/* Content */}
          <div
            className="prose-luxury"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          {/* Share */}
          <div className="mt-12 pt-8 border-t border-dark-border">
            <p className="text-sm text-gray-400 mb-4">Share this article:</p>
            <div className="flex gap-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${post.title} - ${postUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] rounded-xl text-sm hover:bg-[#25D366]/20 transition-all"
              >
                <FaWhatsapp className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 bg-[#1877F2]/10 border border-[#1877F2]/30 text-[#1877F2] rounded-xl text-sm hover:bg-[#1877F2]/20 transition-all"
              >
                <FaFacebookF className="w-4 h-4" />
                Facebook
              </a>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 p-6 rounded-2xl bg-dark-card border border-gold/20">
            <h3 className="font-heading text-xl font-bold text-white mb-2">
              Looking for Properties in Raipur?
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Get free expert guidance from Raipur Estates. 10+ years of experience, 500+ happy clients.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/properties"
                className="flex items-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-light text-dark font-semibold rounded-xl text-sm transition-all"
              >
                Browse Properties <FiArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/919993053058"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/10 rounded-xl text-sm transition-all"
              >
                <FaWhatsapp className="w-4 h-4" />
                Free Consultation
              </a>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}

export function generateStaticParams() {
  return Object.keys(POSTS).map((slug) => ({ slug }))
}
