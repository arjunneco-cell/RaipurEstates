'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FiMapPin, FiMaximize2, FiHeart, FiShare2, FiPhone } from 'react-icons/fi'
import { FaBed, FaBath, FaWhatsapp } from 'react-icons/fa'
import { toast } from 'react-toastify'

export interface PropertyCardProps {
  id: string
  title: string
  slug: string
  type: string
  status: string
  price: number
  priceUnit: string
  area: number
  areaUnit: string
  bedrooms?: number
  bathrooms?: number
  location: string
  images: string[]
  featured?: boolean
}

const typeColors: Record<string, string> = {
  plot: 'bg-amber-50 text-amber-700 border-amber-200',
  flat: 'bg-blue-50 text-blue-700 border-blue-200',
  villa: 'bg-purple-50 text-purple-700 border-purple-200',
  commercial: 'bg-green-50 text-green-700 border-green-200',
}

const statusColors: Record<string, string> = {
  available: 'badge-available',
  sold: 'badge-sold',
  'under-construction': 'badge-construction',
}

const PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80',
]

export default function PropertyCard({
  id,
  title,
  slug,
  type,
  status,
  price,
  priceUnit,
  area,
  areaUnit,
  bedrooms,
  bathrooms,
  location,
  images,
  featured,
}: PropertyCardProps) {
  const [liked, setLiked] = useState(false)
  const [imgError, setImgError] = useState(false)

  const displayImage =
    !imgError && images?.[0]
      ? images[0]
      : PLACEHOLDER_IMAGES[Math.floor(Math.random() * PLACEHOLDER_IMAGES.length)]

  const formattedPrice =
    priceUnit === 'crore'
      ? `₹${price} Cr`
      : price >= 100
      ? `₹${(price / 100).toFixed(2)} Cr`
      : `₹${price} L`

  const handleShare = async () => {
    const url = `${window.location.origin}/properties/${slug}`
    if (navigator.share) {
      try { await navigator.share({ title, url }) } catch {}
    } else {
      await navigator.clipboard.writeText(url)
      toast.success('Link copied to clipboard!')
    }
  }

  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in the property: ${title} (${formattedPrice}). Please share more details.`
  )

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="property-card group relative"
    >
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-gold text-dark text-xs font-bold rounded-full shadow-gold-sm">
          ✦ FEATURED
        </div>
      )}

      {/* Status Badge */}
      <div
        className={`absolute top-4 right-4 z-20 px-2 py-1 rounded-full text-xs font-semibold border ${
          statusColors[status] || 'badge-available'
        }`}
      >
        {status === 'under-construction'
          ? 'Under Construction'
          : status.charAt(0).toUpperCase() + status.slice(1)}
      </div>

      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <Image
          src={displayImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          onError={() => setImgError(true)}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Light overlay gradient at bottom for type chip readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Type chip */}
        <div
          className={`absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-semibold border capitalize ${
            typeColors[type] || 'bg-white/90 text-navy border-warm'
          }`}
        >
          {type}
        </div>

        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
          <button
            onClick={() => setLiked(!liked)}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm border transition-all ${
              liked
                ? 'bg-red-500/90 border-red-400/60 text-white'
                : 'bg-white/90 border-warm text-navy hover:bg-red-50 hover:text-red-500'
            }`}
          >
            <FiHeart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={handleShare}
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm border border-warm text-navy hover:text-gold hover:border-gold/40 flex items-center justify-center transition-all"
          >
            <FiShare2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Price */}
        <div className="flex items-start justify-between mb-3">
          <div className="price-badge inline-block px-3 py-1 rounded-lg">
            <span className="text-gold font-bold text-xl font-heading">{formattedPrice}</span>
          </div>
        </div>

        {/* Title */}
        <Link href={`/properties/${slug}`}>
          <h3 className="font-heading text-lg font-semibold text-navy hover:text-gold transition-colors line-clamp-2 leading-tight mb-3">
            {title}
          </h3>
        </Link>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-navy-muted text-sm mb-4">
          <FiMapPin className="w-4 h-4 text-gold/70 flex-shrink-0" />
          <span className="line-clamp-1">{location}</span>
        </div>

        {/* Specs */}
        <div className="flex items-center gap-4 text-sm text-navy-muted pb-4 border-b border-warm">
          <div className="flex items-center gap-1.5">
            <FiMaximize2 className="w-4 h-4 text-gold/60" />
            <span>{area} {areaUnit}</span>
          </div>
          {bedrooms !== undefined && bedrooms > 0 && (
            <div className="flex items-center gap-1.5">
              <FaBed className="w-4 h-4 text-gold/60" />
              <span>{bedrooms} BHK</span>
            </div>
          )}
          {bathrooms !== undefined && bathrooms > 0 && (
            <div className="flex items-center gap-1.5">
              <FaBath className="w-4 h-4 text-gold/60" />
              <span>{bathrooms}</span>
            </div>
          )}
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-2 mt-4">
          <Link
            href={`/properties/${slug}`}
            className="flex-1 py-2.5 bg-navy/5 hover:bg-navy hover:text-white border border-warm hover:border-navy text-navy text-sm font-medium rounded-lg text-center transition-all duration-300"
          >
            View Details
          </Link>
          <a
            href={`https://wa.me/919993053058?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center bg-[#25D366]/8 hover:bg-[#25D366]/15 border border-[#25D366]/25 rounded-lg text-[#25D366] transition-all"
          >
            <FaWhatsapp className="w-4 h-4" />
          </a>
          <a
            href="tel:9993053058"
            className="w-10 h-10 flex items-center justify-center bg-gold/8 hover:bg-gold/15 border border-gold/25 rounded-lg text-gold-dark transition-all"
          >
            <FiPhone className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}
