'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FiArrowRight, FiSearch } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=85'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="Luxury property in Raipur"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Warm cream gradient overlay — strong on left, light on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/88 to-cream/25" />
        {/* Bottom fade into cream */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-cream to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            {/* Premium badge */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/25 text-sm">
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                <span className="text-gold font-medium">Premium Real Estate in Raipur</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6"
            >
              Find Your{' '}
              <span className="text-gold-gradient">Dream Property</span>
              <br />
              <span className="text-navy">in Raipur</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-navy-muted text-lg sm:text-xl leading-relaxed mb-8 max-w-xl"
            >
              Trusted Real Estate Experts — Connecting families with premium plots,
              flats, villas, and commercial spaces across Raipur.
            </motion.p>

            {/* Search Bar */}
            <motion.div variants={itemVariants} className="mb-8">
              <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <div className="flex-1 relative">
                  <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-faint w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search by location, type..."
                    className="w-full pl-12 pr-4 py-4 rounded-xl text-navy placeholder-navy-faint bg-white border border-warm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all text-sm shadow-sm"
                  />
                </div>
                <Link
                  href="/properties"
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-gold hover:bg-gold-light text-dark font-semibold rounded-xl transition-all duration-300 shadow-gold whitespace-nowrap"
                >
                  <FiSearch className="w-4 h-4" />
                  Explore
                </Link>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                href="/properties"
                className="group flex items-center gap-2 px-8 py-4 bg-navy hover:bg-navy-light text-white font-semibold rounded-xl transition-all duration-300 shadow-card text-sm sm:text-base"
              >
                Explore Properties
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="https://wa.me/919993053058?text=Hi, I need a free property consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-8 py-4 bg-white border border-warm hover:border-gold/40 hover:text-gold text-navy font-semibold rounded-xl transition-all duration-300 shadow-sm text-sm sm:text-base"
              >
                <FaWhatsapp className="w-5 h-5 text-[#25D366]" />
                Free Consultation
              </a>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-warm"
            >
              {[
                { value: '100+', label: 'Properties' },
                { value: '500+', label: 'Happy Clients' },
                { value: '10+', label: 'Years Experience' },
                { value: '50+', label: 'Locations' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-heading text-2xl font-bold text-gold leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs text-navy-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-navy-muted tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold/60 to-transparent animate-float" />
      </motion.div>
    </section>
  )
}
