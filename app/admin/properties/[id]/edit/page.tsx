'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import Link from 'next/link'
import { toast } from 'react-toastify'
import { FiArrowLeft, FiSave, FiPlus, FiX, FiLoader } from 'react-icons/fi'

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

export default function EditPropertyPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [features, setFeatures] = useState<string[]>([])
  const [amenities, setAmenities] = useState<string[]>([])
  const [newFeature, setNewFeature] = useState('')
  const [newAmenity, setNewAmenity] = useState('')

  const { register, handleSubmit, reset, formState: { errors } } = useForm<PropertyForm>()

  useEffect(() => {
    fetch(`/api/properties/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.property) {
          const p = data.property
          reset({
            title: p.title,
            type: p.type,
            status: p.status,
            price: p.price,
            priceUnit: p.priceUnit,
            area: p.area,
            areaUnit: p.areaUnit,
            bedrooms: p.bedrooms,
            bathrooms: p.bathrooms,
            location: p.location,
            address: p.address,
            description: p.description,
            rera: p.rera,
            possession: p.possession,
            builder: p.builder,
            featured: p.featured,
            imageUrls: p.images?.join('\n') || '',
          })
          setFeatures(p.features || [])
          setAmenities(p.amenities || [])
        }
      })
      .catch(() => toast.error('Failed to load property'))
      .finally(() => setLoading(false))
  }, [id, reset])

  const addItem = (value: string, setter: (v: string) => void, list: string[], setList: (l: string[]) => void) => {
    if (value.trim() && !list.includes(value.trim())) {
      setList([...list, value.trim()])
      setter('')
    }
  }

  const onSubmit = async (data: PropertyForm) => {
    setSaving(true)
    const images = data.imageUrls ? data.imageUrls.split('\n').map((u) => u.trim()).filter(Boolean) : []
    try {
      const res = await fetch(`/api/properties/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          price: Number(data.price),
          area: Number(data.area),
          bedrooms: data.bedrooms ? Number(data.bedrooms) : undefined,
          bathrooms: data.bathrooms ? Number(data.bathrooms) : undefined,
          features,
          amenities,
          images,
        }),
      })
      if (res.ok) {
        toast.success('Property updated!')
        router.push('/admin')
      } else {
        toast.error('Failed to update')
      }
    } catch {
      toast.error('Network error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <FiLoader className="w-8 h-8 text-gold animate-spin" />
      </div>
    )
  }

  const inputCls = 'input-luxury w-full'
  const labelCls = 'block text-xs text-gold uppercase tracking-wider mb-2'

  return (
    <div className="min-h-screen bg-dark">
      <header className="sticky top-0 z-10 bg-dark-card border-b border-dark-border px-6 py-4 flex items-center gap-4">
        <Link href="/admin" className="w-9 h-9 flex items-center justify-center rounded-lg border border-dark-border text-gray-400 hover:text-white transition-all">
          <FiArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="font-heading text-lg font-bold text-white">Edit Property</h1>
          <p className="text-xs text-gray-400">Update property details</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
            <h2 className="font-heading text-lg font-bold text-white mb-5">Basic Information</h2>
            <div className="grid gap-5">
              <div>
                <label className={labelCls}>Title *</label>
                <input {...register('title', { required: true })} className={inputCls} />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls}>Type *</label>
                  <select {...register('type', { required: true })} className={inputCls}>
                    <option value="plot">Plot</option>
                    <option value="flat">Flat / Apartment</option>
                    <option value="villa">Villa / Bungalow</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Status</label>
                  <select {...register('status')} className={inputCls}>
                    <option value="available">Available</option>
                    <option value="under-construction">Under Construction</option>
                    <option value="sold">Sold</option>
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-5">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Price *</label>
                  <input {...register('price', { required: true })} type="number" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Unit</label>
                  <select {...register('priceUnit')} className={inputCls}>
                    <option value="lakh">Lakh (₹)</option>
                    <option value="crore">Crore (₹)</option>
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-5">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Area *</label>
                  <input {...register('area', { required: true })} type="number" className={inputCls} />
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
              <div>
                <label className={labelCls}>Location *</label>
                <input {...register('location', { required: true })} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Address</label>
                <input {...register('address')} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Description</label>
                <textarea {...register('description')} rows={5} className={`${inputCls} resize-none`} />
              </div>
              <div>
                <label className={labelCls}>Image URLs (one per line)</label>
                <textarea {...register('imageUrls')} rows={3} className={`${inputCls} resize-none font-mono text-sm`} />
              </div>
              <div className="flex items-center gap-2">
                <input {...register('featured')} type="checkbox" className="w-4 h-4 accent-gold" />
                <label className="text-gray-300 text-sm">Mark as Featured</label>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
            <h2 className="font-heading text-lg font-bold text-white mb-5">Features</h2>
            <div className="flex gap-2 mb-3">
              <input
                value={newFeature}
                onChange={(e) => setNewFeature(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addItem(newFeature, setNewFeature, features, setFeatures) } }}
                placeholder="Add feature..."
                className="input-luxury flex-1 text-sm"
              />
              <button type="button" onClick={() => addItem(newFeature, setNewFeature, features, setFeatures)} className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-lg text-gold flex items-center justify-center">
                <FiPlus className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {features.map((f, i) => (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/8 border border-gold/15 text-gold text-xs rounded-full">
                  {f}
                  <button type="button" onClick={() => setFeatures(features.filter((_, j) => j !== i))}><FiX className="w-3 h-3" /></button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={saving} className="flex-1 flex items-center justify-center gap-2 py-4 bg-gold hover:bg-gold-light disabled:opacity-70 text-dark font-bold rounded-xl transition-all shadow-gold">
              {saving ? <span className="w-5 h-5 border-2 border-dark/30 border-t-dark rounded-full animate-spin" /> : <><FiSave className="w-4 h-4" /> Save Changes</>}
            </button>
            <Link href="/admin" className="px-8 py-4 border border-dark-border text-gray-400 hover:text-white rounded-xl transition-all font-semibold">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
