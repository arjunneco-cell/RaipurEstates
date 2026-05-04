import { NextRequest, NextResponse } from 'next/server'
import { signToken, setAuthCookie } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json()

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password required' }, { status: 400 })
    }

    const validUsername = process.env.ADMIN_USERNAME || 'admin'
    const validPassword = process.env.ADMIN_PASSWORD || 'raipur@2024'

    if (username !== validUsername || password !== validPassword) {
      // Simulate slight delay to prevent brute-force
      await new Promise((r) => setTimeout(r, 500))
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    const token = await signToken({
      username,
      role: 'admin',
      loginAt: new Date().toISOString(),
    })

    const cookieHeader = setAuthCookie(token)

    return new NextResponse(
      JSON.stringify({ message: 'Login successful' }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Set-Cookie': cookieHeader,
        },
      }
    )
  } catch {
    return NextResponse.json({ error: 'Login failed' }, { status: 500 })
  }
}
