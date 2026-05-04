'use client'

import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { motion } from 'framer-motion'

const stats = [
  { value: 100, suffix: '+', label: 'Premium Properties', subtext: 'Across Raipur', icon: '🏠' },
  { value: 500, suffix: '+', label: 'Happy Clients', subtext: 'Satisfied Families', icon: '😊' },
  { value: 10, suffix: '+', label: 'Years Experience', subtext: 'In Real Estate', icon: '🏆' },
  { value: 50, suffix: '+', label: 'Prime Locations', subtext: 'Across the City', icon: '📍' },
  { value: 98, suffix: '%', label: 'Client Satisfaction', subtext: 'Rating', icon: '⭐' },
  { value: 200, suffix: 'Cr+', label: 'Property Value', subtext: 'Transactions Done', icon: '💰' },
]

export default function StatsSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section ref={ref} className="py-20 bg-white relative overflow-hidden">
      {/* Gold glow accent */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-gold/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-dark uppercase border border-gold/25 rounded-full mb-4 bg-gold/5">
            Our Track Record
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-4">
            Numbers That <span className="text-gold-gradient">Speak for Themselves</span>
          </h2>
          <div className="gold-divider mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative group"
            >
              <div className="p-6 rounded-2xl bg-cream border border-warm hover:border-gold/35 transition-all duration-500 text-center h-full flex flex-col items-center justify-center gap-3 hover:shadow-card-hover">
                <div className="absolute inset-0 rounded-2xl bg-gold/4 opacity-0 group-hover:opacity-100 transition-opacity" />

                <span className="text-3xl">{stat.icon}</span>
                <div className="stat-number">
                  {inView ? (
                    <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} separator="," />
                  ) : (
                    <span>0{stat.suffix}</span>
                  )}
                </div>
                <div>
                  <p className="text-navy font-semibold text-sm">{stat.label}</p>
                  <p className="text-navy-faint text-xs mt-1">{stat.subtext}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
