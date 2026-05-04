import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Property from '@/lib/models/Property'

export async function GET(req: NextRequest) {
  try {
    await connectDB()
    const { searchParams } = new URL(req.url)

    const query: Record<string, any> = {}
    const type = searchParams.get('type')
    const status = searchParams.get('status')
    const featured = searchParams.get('featured')
    const location = searchParams.get('location')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const bedrooms = searchParams.get('bedrooms')
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '9')
    const sortBy = searchParams.get('sortBy') || 'newest'

    if (type) query.type = type
    if (status) query.status = status
    if (featured === 'true') query.featured = true
    if (location) query.location = { $regex: location, $options: 'i' }
    if (bedrooms && bedrooms !== '5+') query.bedrooms = parseInt(bedrooms)
    if (bedrooms === '5+') query.bedrooms = { $gte: 5 }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ]
    }
    if (minPrice || maxPrice) {
      query.price = {}
      if (minPrice) query.price.$gte = parseFloat(minPrice)
      if (maxPrice) query.price.$lte = parseFloat(maxPrice)
    }

    const sortMap: Record<string, any> = {
      newest: { createdAt: -1 },
      'price-asc': { price: 1 },
      'price-desc': { price: -1 },
      popular: { views: -1 },
    }

    const total = await Property.countDocuments(query)
    const properties = await Property.find(query)
      .sort(sortMap[sortBy] || { createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean()

    return NextResponse.json({
      properties,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      hasMore: page * limit < total,
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch properties' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()
    const body = await req.json()

    if (!body.title || !body.type || !body.price || !body.location) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Ensure unique slug
    let slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').substring(0, 80)
    const existing = await Property.findOne({ slug })
    if (existing) {
      slug = `${slug}-${Date.now()}`
    }

    const property = await Property.create({ ...body, slug })
    return NextResponse.json({ property }, { status: 201 })
  } catch (error: any) {
    if (error.code === 11000) {
      return NextResponse.json({ error: 'A property with this slug already exists' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Failed to create property' }, { status: 500 })
  }
}
