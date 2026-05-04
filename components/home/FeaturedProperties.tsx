'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiArrowRight } from 'react-icons/fi'
import PropertyCard from '@/components/properties/PropertyCard'

const SAMPLE_PROPERTIES = [
  {
    id: '1',
    title: 'Luxurious 3 BHK Villa in Shankar Nagar',
    slug: 'luxurious-3bhk-villa-shankar-nagar',
    type: 'villa',
    status: 'available',
    price: 1.8,
    priceUnit: 'crore',
    area: 2400,
    areaUnit: 'sqft',
    bedrooms: 3,
    bathrooms: 3,
    location: 'Shankar Nagar, Raipur',
    images: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80'],
    featured: true,
  },
  {
    id: '2',
    title: 'Premium Plot on VIP Road — 200 Sqyd',
    slug: 'premium-plot-vip-road',
    type: 'plot',
    status: 'available',
    price: 85,
    priceUnit: 'lakh',
    area: 200,
    areaUnit: 'sqyd',
    location: 'VIP Road, Raipur',
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80'],
    featured: true,
  },
  {
    id: '3',
    title: 'Modern 2 BHK Flat — Avanti Vihar',
    slug: 'modern-2bhk-flat-avanti-vihar',
    type: 'flat',
    status: 'available',
    price: 55,
    priceUnit: 'lakh',
    area: 1100,
    areaUnit: 'sqft',
    bedrooms: 2,
    bathrooms: 2,
    location: 'Avanti Vihar, Raipur',
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80'],
    featured: false,
  },
  {
    id: '4',
    title: 'Prime Commercial Space — Telibandha',
    slug: 'prime-commercial-space-telibandha',
    type: 'commercial',
    status: 'available',
    price: 1.2,
    priceUnit: 'crore',
    area: 1800,
    areaUnit: 'sqft',
    location: 'Telibandha, Raipur',
    images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80'],
    featured: true,
  },
  {
    id: '5',
    title: 'Spacious 4 BHK Villa with Pool',
    slug: 'spacious-4bhk-villa-with-pool',
    type: 'villa',
    status: 'under-construction',
    price: 2.5,
    priceUnit: 'crore',
    area: 3200,
    areaUnit: 'sqft',
    bedrooms: 4,
    bathrooms: 4,
    location: 'Ring Road No.1, Raipur',
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80'],
    featured: true,
  },
  {
    id: '6',
    title: 'Affordable Plot — Pachpedi Naka',
    slug: 'affordable-plot-pachpedi-naka',
    type: 'plot',
    status: 'available',
    price: 32,
    priceUnit: 'lakh',
    area: 100,
    areaUnit: 'sqyd',
    location: 'Pachpedi Naka, Raipur',
    images: ['https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80'],
    featured: false,
  },
]

export default function FeaturedProperties() {
  const [properties, setProperties] = useState(SAMPLE_PROPERTIES)
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  useEffect(() => {
    fetch('/api/properties?featured=true&limit=6')
      .then((r) => r.json())
      .then((data) => {
        if (data.properties?.length > 0) setProperties(data.properties)
      })
      .catch(() => {})
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section ref={ref} className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-dark uppercase border border-gold/25 rounded-full mb-4 bg-gold/5">
            Handpicked For You
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-4">
            Featured <span className="text-gold-gradient">Properties</span>
          </h2>
          <p className="text-navy-muted text-lg max-w-2xl mx-auto">
            Explore our hand-picked premium properties across Raipur. From luxury villas
            to affordable plots — we have it all.
          </p>
          <div className="gold-divider mx-auto mt-6" />
        </motion.div>

        {/* Property Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {properties.map((property) => (
            <motion.div key={property.id} variants={cardVariants}>
              <PropertyCard {...(property as any)} />
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            href="/properties"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-navy hover:bg-navy-light text-white font-semibold rounded-xl transition-all duration-300 shadow-card"
          >
            View All Properties
            <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
