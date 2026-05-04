'use client'

import { useState, useEffect, useCallback, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PropertyCard from '@/components/properties/PropertyCard'
import PropertyFilters, { FilterState } from '@/components/properties/PropertyFilters'
import { FiGrid, FiList, FiLoader } from 'react-icons/fi'

const SAMPLE_PROPERTIES = [
  {
    id: '1', title: 'Luxurious 3 BHK Villa in Shankar Nagar', slug: 'luxurious-3bhk-villa-shankar-nagar',
    type: 'villa', status: 'available', price: 1.8, priceUnit: 'crore', area: 2400, areaUnit: 'sqft',
    bedrooms: 3, bathrooms: 3, location: 'Shankar Nagar, Raipur',
    images: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80'], featured: true,
  },
  {
    id: '2', title: 'Premium Plot on VIP Road — 200 Sqyd', slug: 'premium-plot-vip-road',
    type: 'plot', status: 'available', price: 85, priceUnit: 'lakh', area: 200, areaUnit: 'sqyd',
    location: 'VIP Road, Raipur', images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80'], featured: true,
  },
  {
    id: '3', title: 'Modern 2 BHK Flat — Avanti Vihar', slug: 'modern-2bhk-flat-avanti-vihar',
    type: 'flat', status: 'available', price: 55, priceUnit: 'lakh', area: 1100, areaUnit: 'sqft',
    bedrooms: 2, bathrooms: 2, location: 'Avanti Vihar, Raipur',
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80'], featured: false,
  },
  {
    id: '4', title: 'Prime Commercial Space — Telibandha', slug: 'prime-commercial-space-telibandha',
    type: 'commercial', status: 'available', price: 1.2, priceUnit: 'crore', area: 1800, areaUnit: 'sqft',
    location: 'Telibandha, Raipur', images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80'], featured: true,
  },
  {
    id: '5', title: 'Spacious 4 BHK Villa with Pool', slug: 'spacious-4bhk-villa-with-pool',
    type: 'villa', status: 'under-construction', price: 2.5, priceUnit: 'crore', area: 3200, areaUnit: 'sqft',
    bedrooms: 4, bathrooms: 4, location: 'Ring Road No.1, Raipur',
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80'], featured: true,
  },
  {
    id: '6', title: 'Affordable Plot — Pachpedi Naka', slug: 'affordable-plot-pachpedi-naka',
    type: 'plot', status: 'available', price: 32, priceUnit: 'lakh', area: 100, areaUnit: 'sqyd',
    location: 'Pachpedi Naka, Raipur', images: ['https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80'], featured: false,
  },
  {
    id: '7', title: 'Corner Plot in New Rajendra Nagar', slug: 'corner-plot-new-rajendra-nagar',
    type: 'plot', status: 'available', price: 48, priceUnit: 'lakh', area: 150, areaUnit: 'sqyd',
    location: 'New Rajendra Nagar, Raipur', images: ['https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&q=80'], featured: false,
  },
  {
    id: '8', title: '3 BHK Luxury Flat with Club House', slug: '3bhk-luxury-flat-clubhouse',
    type: 'flat', status: 'available', price: 78, priceUnit: 'lakh', area: 1450, areaUnit: 'sqft',
    bedrooms: 3, bathrooms: 2, location: 'Shankar Nagar, Raipur',
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80'], featured: false,
  },
  {
    id: '9', title: 'Fully Furnished 2 BHK — Devendra Nagar', slug: '2bhk-furnished-devendra-nagar',
    type: 'flat', status: 'available', price: 42, priceUnit: 'lakh', area: 950, areaUnit: 'sqft',
    bedrooms: 2, bathrooms: 1, location: 'Devendra Nagar, Raipur',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80'], featured: false,
  },
]

function PropertiesContent() {
  const searchParams = useSearchParams()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [properties, setProperties] = useState(SAMPLE_PROPERTIES)
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)

  const [filters, setFilters] = useState<FilterState>({
    type: searchParams.get('type') || '',
    status: searchParams.get('status') || '',
    location: searchParams.get('location') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    sortBy: 'newest',
    search: searchParams.get('search') || '',
  })

  const fetchProperties = useCallback(async (f: FilterState, p: number = 1) => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (f.type) params.set('type', f.type)
      if (f.status) params.set('status', f.status)
      if (f.location) params.set('location', f.location)
      if (f.minPrice) params.set('minPrice', f.minPrice)
      if (f.maxPrice) params.set('maxPrice', f.maxPrice)
      if (f.bedrooms) params.set('bedrooms', f.bedrooms)
      if (f.search) params.set('search', f.search)
      params.set('sortBy', f.sortBy)
      params.set('page', String(p))
      params.set('limit', '9')

      const res = await fetch(`/api/properties?${params}`)
      const data = await res.json()
      if (data.properties?.length > 0) {
        if (p === 1) setProperties(data.properties)
        else setProperties((prev) => [...prev, ...data.properties])
        setHasMore(data.hasMore || false)
      } else if (p === 1) {
        setProperties(SAMPLE_PROPERTIES)
        setHasMore(false)
      }
    } catch {
      if (p === 1) setProperties(SAMPLE_PROPERTIES)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    setPage(1)
    fetchProperties(filters, 1)
  }, [filters, fetchProperties])

  return (
    <main className="min-h-screen bg-dark">
      <Navbar />

      {/* Page Header */}
      <section className="pt-32 pb-12 bg-dark-card relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold uppercase border border-gold/30 rounded-full mb-4">
              Explore Properties
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Properties in <span className="text-gold-gradient">Raipur</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Browse our exclusive collection of premium plots, flats, villas, and commercial properties.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          <PropertyFilters
            filters={filters}
            onFilterChange={setFilters}
            totalCount={properties.length}
          />

          {/* Property Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <p className="text-gray-400 text-sm">
                Showing{' '}
                <span className="text-white font-medium">{properties.length}</span> properties
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'grid'
                      ? 'bg-gold/10 text-gold border border-gold/20'
                      : 'text-gray-400 hover:text-white border border-transparent'
                  }`}
                >
                  <FiGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'list'
                      ? 'bg-gold/10 text-gold border border-gold/20'
                      : 'text-gray-400 hover:text-white border border-transparent'
                  }`}
                >
                  <FiList className="w-4 h-4" />
                </button>
              </div>
            </div>

            {loading && properties.length === 0 ? (
              <div className="flex items-center justify-center py-20">
                <FiLoader className="w-8 h-8 text-gold animate-spin" />
              </div>
            ) : properties.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-4xl mb-4">🔍</p>
                <h3 className="font-heading text-xl text-white mb-2">No properties found</h3>
                <p className="text-gray-400 text-sm">Try adjusting your filters</p>
              </div>
            ) : (
              <>
                <motion.div
                  layout
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                      : 'flex flex-col gap-4'
                  }
                >
                  {properties.map((property, i) => (
                    <motion.div
                      key={property.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <PropertyCard {...(property as any)} />
                    </motion.div>
                  ))}
                </motion.div>

                {hasMore && (
                  <div className="text-center mt-10">
                    <button
                      onClick={() => {
                        const nextPage = page + 1
                        setPage(nextPage)
                        fetchProperties(filters, nextPage)
                      }}
                      disabled={loading}
                      className="px-8 py-3 border border-gold/30 text-gold hover:bg-gold/10 rounded-xl text-sm font-medium transition-all disabled:opacity-50"
                    >
                      {loading ? 'Loading...' : 'Load More Properties'}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-dark flex items-center justify-center"><FiLoader className="w-8 h-8 text-gold animate-spin" /></div>}>
      <PropertiesContent />
    </Suspense>
  )
}
