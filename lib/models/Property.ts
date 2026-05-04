import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IProperty extends Document {
  title: string
  slug: string
  type: 'plot' | 'flat' | 'villa' | 'commercial'
  status: 'available' | 'sold' | 'under-construction'
  price: number
  priceUnit: 'lakh' | 'crore'
  area: number
  areaUnit: 'sqft' | 'sqyd' | 'acre'
  bedrooms?: number
  bathrooms?: number
  location: string
  address: string
  city: string
  description: string
  features: string[]
  images: string[]
  featured: boolean
  views: number
  rera?: string
  possession?: string
  builder?: string
  amenities: string[]
  createdAt: Date
  updatedAt: Date
}

const PropertySchema = new Schema<IProperty>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    type: {
      type: String,
      enum: ['plot', 'flat', 'villa', 'commercial'],
      required: true,
    },
    status: {
      type: String,
      enum: ['available', 'sold', 'under-construction'],
      default: 'available',
    },
    price: { type: Number, required: true },
    priceUnit: { type: String, enum: ['lakh', 'crore'], default: 'lakh' },
    area: { type: Number, required: true },
    areaUnit: {
      type: String,
      enum: ['sqft', 'sqyd', 'acre'],
      default: 'sqft',
    },
    bedrooms: { type: Number },
    bathrooms: { type: Number },
    location: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, default: 'Raipur' },
    description: { type: String, required: true },
    features: [{ type: String }],
    images: [{ type: String }],
    featured: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
    rera: { type: String },
    possession: { type: String },
    builder: { type: String },
    amenities: [{ type: String }],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
)

PropertySchema.index({ type: 1, status: 1, price: 1 })
PropertySchema.index({ featured: -1, createdAt: -1 })
PropertySchema.index({ slug: 1 }, { unique: true })

const Property: Model<IProperty> =
  mongoose.models.Property ||
  mongoose.model<IProperty>('Property', PropertySchema)

export default Property
