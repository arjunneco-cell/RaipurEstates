'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  FiShield,
  FiTrendingUp,
  FiUsers,
  FiAward,
  FiClock,
  FiMapPin,
} from 'react-icons/fi'

const reasons = [
  {
    icon: FiShield,
    title: 'Verified Properties',
    description:
      'Every property listed is legally verified with RERA compliance and clear titles. Zero hidden charges.',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    accent: 'group-hover:border-blue-200',
  },
  {
    icon: FiTrendingUp,
    title: 'Best Investment Returns',
    description:
      'Raipur real estate is booming. Our properties deliver 15–25% annual appreciation backed by market research.',
    iconBg: 'bg-amber-50',
    iconColor: 'text-gold-dark',
    accent: 'group-hover:border-gold/30',
  },
  {
    icon: FiUsers,
    title: 'Expert Consultants',
    description:
      'Our team of 10+ experienced real estate experts guides you from search to possession with personalized service.',
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    accent: 'group-hover:border-purple-200',
  },
  {
    icon: FiAward,
    title: '10+ Years Legacy',
    description:
      'Trusted by 500+ families since 2015. Raipur Estates is the most recommended real estate firm in the city.',
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-500',
    accent: 'group-hover:border-orange-200',
  },
  {
    icon: FiClock,
    title: 'Fast Paperwork',
    description:
      'Our legal team handles all documentation — registry, mutation, NOC — within record time so you can move in faster.',
    iconBg: 'bg-green-50',
    iconColor: 'text-green-600',
    accent: 'group-hover:border-green-200',
  },
  {
    icon: FiMapPin,
    title: 'Prime Locations',
    description:
      "We operate in Raipur's most premium and high-growth areas — VIP Road, Ring Road, Shankar Nagar, and more.",
    iconBg: 'bg-red-50',
    iconColor: 'text-red-500',
    accent: 'group-hover:border-red-200',
  },
]

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section ref={ref} className="py-24 bg-white relative overflow-hidden">
      {/* Subtle background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-60 h-60 bg-blue-100/50 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-dark uppercase border border-gold/25 rounded-full mb-4 bg-gold/5">
            Why Raipur Estates
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-4">
            Why Choose <span className="text-gold-gradient">Us?</span>
          </h2>
          <p className="text-navy-muted text-lg max-w-2xl mx-auto">
            We don&apos;t just sell properties — we build lasting relationships and help you make
            the smartest investment of your life.
          </p>
          <div className="gold-divider mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative p-6 rounded-2xl border border-warm bg-cream hover:bg-white transition-all duration-500 hover:shadow-card-hover cursor-default ${reason.accent}`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl ${reason.iconBg} border border-warm flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <reason.icon className={`w-6 h-6 ${reason.iconColor}`} />
              </div>

              <h3 className="font-heading text-lg font-semibold text-navy mb-3">
                {reason.title}
              </h3>
              <p className="text-navy-muted text-sm leading-relaxed">
                {reason.description}
              </p>

              {/* Bottom gold accent line on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold/30 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
