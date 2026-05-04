import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Lead from '@/lib/models/Lead'

export async function GET(req: NextRequest) {
  try {
    await connectDB()
    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')
    const limit = parseInt(searchParams.get('limit') || '50')

    const query: Record<string, any> = {}
    if (status) query.status = status

    const leads = await Lead.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean()

    return NextResponse.json({ leads, total: leads.length })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()
    const body = await req.json()

    if (!body.name || !body.phone) {
      return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 })
    }

    // Sanitize phone number
    const phone = body.phone.replace(/\D/g, '').slice(-10)
    if (phone.length !== 10) {
      return NextResponse.json({ error: 'Invalid phone number' }, { status: 400 })
    }

    const lead = await Lead.create({
      name: body.name.trim(),
      phone,
      email: body.email?.trim()?.toLowerCase() || undefined,
      message: body.message?.trim(),
      propertyId: body.propertyId,
      propertyTitle: body.propertyTitle,
      source: body.source || 'contact-form',
      interest: body.interest,
      status: 'new',
    })

    // In production, send email notification here
    // await sendLeadNotificationEmail(lead)

    return NextResponse.json({ lead, message: 'Inquiry submitted successfully' }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await connectDB()
    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')

    if (!id) return NextResponse.json({ error: 'Lead ID required' }, { status: 400 })

    const body = await req.json()
    const lead = await Lead.findByIdAndUpdate(id, body, { new: true })

    if (!lead) return NextResponse.json({ error: 'Lead not found' }, { status: 404 })

    return NextResponse.json({ lead })
  } catch {
    return NextResponse.json({ error: 'Failed to update lead' }, { status: 500 })
  }
}
