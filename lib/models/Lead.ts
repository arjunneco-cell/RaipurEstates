import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ILead extends Document {
  name: string
  phone: string
  email?: string
  message?: string
  propertyId?: string
  propertyTitle?: string
  source: 'contact-form' | 'property-inquiry' | 'whatsapp' | 'callback'
  status: 'new' | 'contacted' | 'converted' | 'closed'
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const LeadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    message: { type: String },
    propertyId: { type: String },
    propertyTitle: { type: String },
    source: {
      type: String,
      enum: ['contact-form', 'property-inquiry', 'whatsapp', 'callback'],
      default: 'contact-form',
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'converted', 'closed'],
      default: 'new',
    },
    notes: { type: String },
  },
  { timestamps: true }
)

LeadSchema.index({ status: 1, createdAt: -1 })
LeadSchema.index({ phone: 1 })

const Lead: Model<ILead> =
  mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema)

export default Lead
