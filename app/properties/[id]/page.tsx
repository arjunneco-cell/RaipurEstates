'use client'

import { useState, useEffect } from 'react'
import { useParams, notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import {
  FiMapPin, FiMaximize2, FiPhone, FiShare2,
  FiChevronLeft, FiChevronRight, FiCheckCircle, FiLoader,
} from 'react-icons/fi'
import { FaBed, FaBath } from 'react-icons/fa'
import { FaWhatsapp } from 'react-icons/fa'

const SAMPLE: Record<string, any> = {
  'luxurious-3bhk-villa-shankar-nagar': {
    _id: '1',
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
    address: 'Plot No. 12, Sector B, Shankar Nagar, Raipur, CG 492007',
    description: `This stunning 3 BHK villa in the heart of Shankar Nagar offers the perfect blend of luxury and comfort. Spread across 2400 sq.ft, this meticulously designed property features a spacious living area, modern kitchen, and a beautiful private garden.\n\nThe villa comes with premium imported marble flooring, designer bathrooms, a modular kitchen with built-in appliances, and a private terrace. The property is located in a gated community with 24/7 security.`,
    features: ['Private Garden', 'Covered Parking', 'Modular Kitchen', 'Power Backup', '24/7 Security', 'CCTV'],
    amenities: ['Swimming Pool', 'Club House', 'Gym', 'Children\'s Play Area', 'Garden'],
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=90',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=90',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=90',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=90',
    ],
    rera: 'CG-RERA-2023-0012',
    possession: 'Ready to Move',
    builder: 'Raipur Estates',
    featured: true,
    views: 245,
  },
}

interface InquiryForm {
  name: string
  phone: string
  email?: string
  message?: string
}

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [property, setProperty] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeImg, setActiveImg] = useState(0)
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<InquiryForm>()

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await fetch(`/api/properties/${id}`)
        if (res.ok) {
          const data = await res.json()
          setProperty(data.property)
        } else {
          setProperty(SAMPLE[id] || null)
        }
      } catch {
        setProperty(SAMPLE[id] || null)
      } finally {
        setLoading(false)
      }
    }
    fetchProperty()
  }, [id])

  const onSubmit = async (data: InquiryForm) => {
    setSubmitting(true)
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          propertyId: property?._id,
          propertyTitle: property?.title,
          source: 'property-inquiry',
        }),
      })
      toast.success('Inquiry sent! We\'ll contact you soon.')
      reset()
    } catch {
      toast.error('Please call us directly.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <FiLoader className="w-10 h-10 text-gold animate-spin" />
      </div>
    )
  }

  if (!property) notFound()

  const formattedPrice =
    property.priceUnit === 'crore'
      ? `₹${property.price} Cr`
      : property.price >= 100
      ? `₹${(property.price / 100).toFixed(2)} Cr`
      : `₹${property.price} L`

  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in: ${property.title} (${formattedPrice}). Please share more details.`
  )

  return (
    <main className="min-h-screen bg-dark">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-gold transition-colors">Properties</Link>
            <span>/</span>
            <span className="text-white line-clamp-1">{property.title}</span>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Gallery + Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image Gallery */}
              <div className="relative rounded-2xl overflow-hidden">
                <div className="aspect-[16/9] relative">
                  <Image
                    src={property.images[activeImg] || property.images[0]}
                    alt={property.title}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 66vw"
                  />
                  {/* Overlay with type badge */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1.5 bg-dark/80 backdrop-blur-sm border border-gold/20 text-gold text-xs font-semibold rounded-full capitalize">
                      {property.type}
                    </span>
                    <span className={`px-3 py-1.5 backdrop-blur-sm text-xs font-semibold rounded-full ${
                      property.status === 'available' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                      property.status === 'sold' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                      'bg-gold/20 text-gold border border-gold/30'
                    }`}>
                      {property.status === 'under-construction' ? 'Under Construction' : property.status.charAt(0).toUpperCase() + property.status.slice(1)}
                    </span>
                  </div>

                  {/* Nav arrows */}
                  {property.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setActiveImg((p) => (p - 1 + property.images.length) % property.images.length)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-dark/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-dark/90 transition-all"
                      >
                        <FiChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setActiveImg((p) => (p + 1) % property.images.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-dark/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-dark/90 transition-all"
                      >
                        <FiChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  {/* Share */}
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href)
                      toast.success('Link copied!')
                    }}
                    className="absolute top-4 right-4 w-10 h-10 bg-dark/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-dark/90 transition-all"
                  >
                    <FiShare2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Thumbnails */}
                {property.images.length > 1 && (
                  <div className="flex gap-2 mt-2">
                    {property.images.map((img: string, i: number) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={`relative w-20 h-14 rounded-lg overflow-hidden transition-all ${
                          i === activeImg ? 'ring-2 ring-gold' : 'opacity-60 hover:opacity-100'
                        }`}
                      >
                        <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Title + Price */}
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <h1 className="font-heading text-2xl md:text-3xl font-bold text-white leading-tight max-w-xl">
                    {property.title}
                  </h1>
                  <div className="price-badge px-4 py-2 rounded-xl">
                    <span className="text-gold font-bold text-2xl font-heading">{formattedPrice}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-400 mb-4">
                  <FiMapPin className="w-4 h-4 text-gold" />
                  <span>{property.address || property.location}</span>
                </div>

                {/* Key Specs */}
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 px-4 py-2 bg-dark-card rounded-lg border border-dark-border">
                    <FiMaximize2 className="w-4 h-4 text-gold" />
                    <span className="text-sm text-gray-300">{property.area} {property.areaUnit}</span>
                  </div>
                  {property.bedrooms > 0 && (
                    <div className="flex items-center gap-2 px-4 py-2 bg-dark-card rounded-lg border border-dark-border">
                      <FaBed className="w-4 h-4 text-gold" />
                      <span className="text-sm text-gray-300">{property.bedrooms} Bedrooms</span>
                    </div>
                  )}
                  {property.bathrooms > 0 && (
                    <div className="flex items-center gap-2 px-4 py-2 bg-dark-card rounded-lg border border-dark-border">
                      <FaBath className="w-4 h-4 text-gold" />
                      <span className="text-sm text-gray-300">{property.bathrooms} Bathrooms</span>
                    </div>
                  )}
                  {property.possession && (
                    <div className="flex items-center gap-2 px-4 py-2 bg-dark-card rounded-lg border border-dark-border">
                      <span className="text-sm text-gray-300">📅 {property.possession}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="p-6 bg-dark-card rounded-2xl border border-dark-border">
                <h2 className="font-heading text-xl font-bold text-white mb-4">Description</h2>
                <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                  {property.description}
                </div>
              </div>

              {/* Features */}
              {property.features?.length > 0 && (
                <div className="p-6 bg-dark-card rounded-2xl border border-dark-border">
                  <h2 className="font-heading text-xl font-bold text-white mb-4">Features</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {property.features.map((f: string) => (
                      <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                        <FiCheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Amenities */}
              {property.amenities?.length > 0 && (
                <div className="p-6 bg-dark-card rounded-2xl border border-dark-border">
                  <h2 className="font-heading text-xl font-bold text-white mb-4">Amenities</h2>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map((a: string) => (
                      <span key={a} className="px-3 py-1.5 bg-gold/10 border border-gold/20 text-gold text-xs rounded-full">
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* RERA */}
              {property.rera && (
                <div className="p-4 bg-green-500/5 border border-green-500/20 rounded-xl">
                  <p className="text-green-400 text-sm">
                    <span className="font-semibold">✓ RERA Registered:</span> {property.rera}
                  </p>
                </div>
              )}
            </div>

            {/* Right: Sticky Contact */}
            <div className="space-y-5">
              <div className="sticky top-24">
                {/* Quick Contact */}
                <div className="p-6 bg-dark-card rounded-2xl border border-dark-border mb-5">
                  <h3 className="font-heading text-lg font-bold text-white mb-4">
                    Interested in this property?
                  </h3>
                  <div className="space-y-3 mb-5">
                    <a
                      href="tel:9993053058"
                      className="flex items-center justify-center gap-2 w-full py-3.5 bg-gold hover:bg-gold-light text-dark font-semibold rounded-xl transition-all shadow-gold"
                    >
                      <FiPhone className="w-4 h-4" />
                      Call: +91 9993053058
                    </a>
                    <a
                      href={`https://wa.me/919993053058?text=${whatsappMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#25D366] hover:bg-[#1FB958] text-white font-semibold rounded-xl transition-all"
                    >
                      <FaWhatsapp className="w-5 h-5" />
                      WhatsApp Enquiry
                    </a>
                  </div>

                  {/* Inquiry Form */}
                  <div className="border-t border-dark-border pt-5">
                    <p className="text-sm text-gray-400 mb-4">Or send a quick inquiry:</p>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                      <input
                        {...register('name', { required: true })}
                        placeholder="Your Name *"
                        className="input-luxury w-full text-sm"
                      />
                      <input
                        {...register('phone', { required: true })}
                        placeholder="Phone Number *"
                        type="tel"
                        className="input-luxury w-full text-sm"
                      />
                      <input
                        {...register('email')}
                        placeholder="Email (Optional)"
                        type="email"
                        className="input-luxury w-full text-sm"
                      />
                      <textarea
                        {...register('message')}
                        placeholder="Message (Optional)"
                        rows={3}
                        className="input-luxury w-full text-sm resize-none"
                      />
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3 bg-dark hover:bg-dark-elevated border border-gold/30 text-gold font-semibold rounded-xl text-sm transition-all disabled:opacity-60"
                      >
                        {submitting ? 'Sending...' : 'Send Inquiry'}
                      </button>
                    </form>
                  </div>
                </div>

                {/* Property Summary Card */}
                <div className="p-5 bg-dark-card rounded-2xl border border-dark-border">
                  <h4 className="text-xs font-semibold text-gold uppercase tracking-wider mb-4">Property Summary</h4>
                  {[
                    { label: 'Property ID', value: `RE-${property._id || '001'}` },
                    { label: 'Type', value: property.type?.charAt(0).toUpperCase() + property.type?.slice(1) },
                    { label: 'Status', value: property.status === 'under-construction' ? 'Under Construction' : property.status?.charAt(0).toUpperCase() + property.status?.slice(1) },
                    { label: 'Area', value: `${property.area} ${property.areaUnit}` },
                    ...(property.builder ? [{ label: 'Builder', value: property.builder }] : []),
                    ...(property.rera ? [{ label: 'RERA', value: property.rera }] : []),
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between py-2 border-b border-dark-border last:border-0 text-sm">
                      <span className="text-gray-400">{row.label}</span>
                      <span className="text-white font-medium">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
