'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi'
import { FaQuoteLeft } from 'react-icons/fa'
import Image from 'next/image'

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    role: 'Business Owner',
    location: 'Shankar Nagar',
    rating: 5,
    text: 'Raipur Estates helped me find the perfect plot for my dream home. Arjun and his team were transparent throughout the process — no hidden charges, complete documentation support. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&q=80&fit=crop',
    property: 'Plot in VIP Road',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'IT Professional',
    location: 'Avanti Vihar',
    rating: 5,
    text: 'We were searching for a 3 BHK flat for 6 months with no luck. Raipur Estates understood exactly what we wanted and showed us 3 options. We finalized in 2 days! The service is exceptional.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&q=80&fit=crop',
    property: '3 BHK Flat in Telibandha',
  },
  {
    id: 3,
    name: 'Dinesh Agrawal',
    role: 'Doctor',
    location: 'Ring Road',
    rating: 5,
    text: 'I invested in a commercial property through Raipur Estates. Within 18 months, the value went up by 22%. Their market knowledge is unmatched. Trustworthy and professional team.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&q=80&fit=crop',
    property: 'Commercial Space in Telibandha',
  },
  {
    id: 4,
    name: 'Sunita Verma',
    role: 'Homemaker',
    location: 'New Rajendra Nagar',
    rating: 5,
    text: 'As a first-time homebuyer, I was nervous. Arjun explained everything clearly — from loans to registry. Our villa is exactly what we dreamed of. Thank you Raipur Estates!',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&q=80&fit=crop',
    property: 'Villa in Shankar Nagar',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    role: 'Government Officer',
    location: 'Fafadih',
    rating: 5,
    text: "Got the best deal on my plot because of Raipur Estates' network. They negotiated on my behalf and saved me ₹3 lakhs. The paperwork was done flawlessly. 5 stars!",
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&q=80&fit=crop',
    property: 'Plot in Pachpedi Naka',
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <FiStar
          key={i}
          className={`w-4 h-4 ${i < count ? 'fill-gold text-gold' : 'text-warm'}`}
        />
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({ left: dir === 'right' ? 360 : -360, behavior: 'smooth' })
  }

  return (
    <section ref={ref} className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-64 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-64 bg-gold/4 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-dark uppercase border border-gold/25 rounded-full mb-4 bg-gold/5">
            Client Stories
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-4">
            What Our Clients <span className="text-gold-gradient">Say</span>
          </h2>
          <p className="text-navy-muted text-lg max-w-xl mx-auto">
            500+ happy families trust Raipur Estates. Here&apos;s what they have to say about
            their experience.
          </p>
          <div className="gold-divider mx-auto mt-6" />
        </motion.div>

        {/* Scroll Controls */}
        <div className="flex items-center justify-end gap-3 mb-6">
          <button
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded-full border border-warm hover:border-gold/40 text-navy-muted hover:text-gold bg-white hover:bg-gold/5 flex items-center justify-center transition-all shadow-sm"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full border border-warm hover:border-gold/40 text-navy-muted hover:text-gold bg-white hover:bg-gold/5 flex items-center justify-center transition-all shadow-sm"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Cards Container */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="flex-shrink-0 w-80 sm:w-96 p-6 rounded-2xl bg-white border border-warm hover:border-gold/20 transition-all duration-300 hover:shadow-card-hover group"
            >
              <FaQuoteLeft className="w-6 h-6 text-gold/25 mb-4" />
              <StarRating count={t.rating} />

              <p className="text-navy-muted text-sm leading-relaxed mt-4 mb-6 line-clamp-4">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="px-3 py-1.5 bg-gold/6 border border-gold/15 rounded-lg text-xs text-gold-dark mb-5 w-fit">
                {t.property}
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-warm">
                <div className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-gold/20">
                  <Image src={t.image} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-navy font-semibold text-sm">{t.name}</p>
                  <p className="text-navy-faint text-xs">
                    {t.role} · {t.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-12 pt-10 border-t border-warm"
        >
          {[
            { label: 'Google Rating', value: '4.9/5', icon: '⭐' },
            { label: 'Verified Reviews', value: '500+', icon: '✅' },
            { label: 'Properties Sold', value: '100+', icon: '🏠' },
            { label: 'Years of Trust', value: '10+', icon: '🏆' },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white border border-warm shadow-sm"
            >
              <span className="text-2xl">{badge.icon}</span>
              <div>
                <p className="text-gold font-bold text-lg leading-none">{badge.value}</p>
                <p className="text-navy-muted text-xs mt-0.5">{badge.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
