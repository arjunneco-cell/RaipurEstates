'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, Controller } from 'react-hook-form'
import Link from 'next/link'
import { toast } from 'react-toastify'
import { FiArrowLeft, FiPlus, FiX, FiUpload } from 'react-icons/fi'

interface PropertyForm {
  title: string
  type: string
  status: string
  price: number
  priceUnit: string
  area: number
  areaUnit: string
  bedrooms?: number
  bathrooms?: number
  location: string
  address: string
  description: string
  rera?: string
  possession?: string
  builder?: string
  featured: boolean
  imageUrls: string
}

export default function NewPropertyPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [features, setFeatures] = useState<string[]>([])
  const [amenities, setAmenities] = useState<string[]>([])
  const [newFeature, setNewFeature] = useState('')
  const [newAmenity, setNewAmenity] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<PropertyForm>()

  const addItem = (type: 'feature' | 'amenity', value: string, setter: (v: string) => void, list: string[], setList: (l: string[]) => void) => {
    if (value.trim() && !list.includes(value.trim())) {
      setList([...list, value.trim()])
      setter('')
    }
  }

  const removeItem = (index: number, list: string[], setList: (l: string[]) => void) => {
    setList(list.filter((_, i) => i !== index))
  }

  const onSubmit = async (data: PropertyForm) => {
    setLoading(true)

    const slug = data.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .substring(0, 80)

    const images = data.imageUrls
      ? data.imageUrls.split('\n').map((u) => u.trim()).filter(Boolean)
      : []

    const payload = {
      ...data,
      slug,
      price: Number(data.price),
      area: Number(data.area),
      bedrooms: data.bedrooms ? Number(data.bedrooms) : undefined,
      bathrooms: data.bathrooms ? Number(data.bathrooms) : undefined,
      features,
      amenities,
      images,
    }

    try {
      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        toast.success('Property added successfully!')
        router.push('/admin')
      } else {
        const err = await res.json()
        toast.error(err.error || 'Failed to add property')
      }
    } catch {
      toast.error('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputCls = 'input-luxury w-full'
  const labelCls = 'block text-xs text-gold uppercase tracking-wider mb-2'

  return (
    <div className="min-h-screen bg-dark">
      <header className="sticky top-0 z-10 bg-dark-card border-b border-dark-border px-6 py-4 flex items-center gap-4">
        <Link
          href="/admin"
          className="w-9 h-9 flex items-center justify-center rounded-lg border border-dark-border text-gray-400 hover:text-white hover:border-gold/30 transition-all"
        >
          <FiArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="font-heading text-lg font-bold text-white">Add New Property</h1>
          <p className="text-xs text-gray-400">Fill in the details below</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Basic Info */}
          <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
            <h2 className="font-heading text-lg font-bold text-white mb-5">Basic Information</h2>
            <div className="grid gap-5">
              <div>
                <label className={labelCls}>Property Title *</label>
                <input
                  {...register('title', { required: 'Title required' })}
                  placeholder="e.g., Luxurious 3 BHK Villa in Shankar Nagar"
                  className={inputCls}
                />
                {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls}>Property Type *</label>
                  <select {...register('type', { required: true })} className={inputCls}>
                    <option value="">Select Type</option>
                    <option value="plot">Plot</option>
                    <option value="flat">Flat / Apartment</option>
                    <option value="villa">Villa / Bungalow</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Status *</label>
                  <select {...register('status', { required: true })} className={inputCls}>
                    <option value="available">Available</option>
                    <option value="under-construction">Under Construction</option>
                    <option value="sold">Sold</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-4 gap-5">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Price *</label>
                  <input
                    {...register('price', { required: true })}
                    type="number"
                    placeholder="Enter price"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Unit *</label>
                  <select {...register('priceUnit')} className={inputCls}>
                    <option value="lakh">Lakh (₹)</option>
                    <option value="crore">Crore (₹)</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Featured</label>
                  <div className="flex items-center h-12">
                    <input
                      {...register('featured')}
                      type="checkbox"
                      className="w-5 h-5 rounded accent-gold"
                    />
                    <span className="text-gray-400 text-sm ml-2">Mark as featured</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
            <h2 className="font-heading text-lg font-bold text-white mb-5">Property Details</h2>
            <div className="grid gap-5">
              <div className="grid sm:grid-cols-3 gap-5">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Area *</label>
                  <input
                    {...register('area', { required: true })}
                    type="number"
                    placeholder="Area size"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Area Unit</label>
                  <select {...register('areaUnit')} className={inputCls}>
                    <option value="sqft">Sq.ft</option>
                    <option value="sqyd">Sq.yd</option>
                    <option value="acre">Acre</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls}>Bedrooms</label>
                  <select {...register('bedrooms')} className={inputCls}>
                    <option value="">N/A (Plot/Commercial)</option>
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4 BHK</option>
                    <option value="5">5+ BHK</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Bathrooms</label>
                  <select {...register('bathrooms')} className={inputCls}>
                    <option value="">N/A</option>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls}>RERA Number</label>
                  <input {...register('rera')} placeholder="CG/RERA/..." className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Possession</label>
                  <input {...register('possession')} placeholder="e.g., Ready to Move / Dec 2025" className={inputCls} />
                </div>
              </div>

              <div>
                <label className={labelCls}>Builder / Developer</label>
                <input {...register('builder')} placeholder="Builder name" className={inputCls} />
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
            <h2 className="font-heading text-lg font-bold text-white mb-5">Location</h2>
            <div className="grid gap-5">
              <div>
                <label className={labelCls}>Location / Area *</label>
                <input
                  {...register('location', { required: true })}
                  placeholder="e.g., Shankar Nagar, Raipur"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Full Address</label>
                <input
                  {...register('address')}
                  placeholder="Full address including plot no, sector, etc."
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
            <h2 className="font-heading text-lg font-bold text-white mb-5">Description</h2>
            <textarea
              {...register('description', { required: true })}
              rows={6}
              placeholder="Detailed description of the property..."
              className={`${inputCls} resize-none`}
            />
          </div>

          {/* Images */}
          <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
            <h2 className="font-heading text-lg font-bold text-white mb-2">Images</h2>
            <p className="text-gray-400 text-xs mb-4">Enter image URLs (one per line) — use Cloudinary or Unsplash links</p>
            <textarea
              {...register('imageUrls')}
              rows={4}
              placeholder="https://res.cloudinary.com/...&#10;https://images.unsplash.com/..."
              className={`${inputCls} resize-none font-mono text-sm`}
            />
          </div>

          {/* Features */}
          <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
            <h2 className="font-heading text-lg font-bold text-white mb-5">Features & Amenities</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className={labelCls}>Features</label>
                <div className="flex gap-2 mb-3">
                  <input
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        addItem('feature', newFeature, setNewFeature, features, setFeatures)
                      }
                    }}
                    placeholder="e.g., Covered Parking"
                    className="input-luxury flex-1 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => addItem('feature', newFeature, setNewFeature, features, setFeatures)}
                    className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-lg text-gold flex items-center justify-center hover:bg-gold/20 transition-all"
                  >
                    <FiPlus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {features.map((f, i) => (
                    <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/8 border border-gold/15 text-gold text-xs rounded-full">
                      {f}
                      <button type="button" onClick={() => removeItem(i, features, setFeatures)} className="hover:text-red-400">
                        <FiX className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className={labelCls}>Amenities</label>
                <div className="flex gap-2 mb-3">
                  <input
                    value={newAmenity}
                    onChange={(e) => setNewAmenity(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        addItem('amenity', newAmenity, setNewAmenity, amenities, setAmenities)
                      }
                    }}
                    placeholder="e.g., Swimming Pool"
                    className="input-luxury flex-1 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => addItem('amenity', newAmenity, setNewAmenity, amenities, setAmenities)}
                    className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-lg text-gold flex items-center justify-center hover:bg-gold/20 transition-all"
                  >
                    <FiPlus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {amenities.map((a, i) => (
                    <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/8 border border-blue-500/15 text-blue-400 text-xs rounded-full">
                      {a}
                      <button type="button" onClick={() => removeItem(i, amenities, setAmenities)} className="hover:text-red-400">
                        <FiX className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-gold hover:bg-gold-light disabled:opacity-70 text-dark font-bold rounded-xl transition-all shadow-gold"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />
              ) : (
                <>
                  <FiPlus className="w-4 h-4" />
                  Add Property
                </>
              )}
            </button>
            <Link
              href="/admin"
              className="px-8 py-4 border border-dark-border text-gray-400 hover:text-white hover:border-white/20 rounded-xl transition-all font-semibold"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
