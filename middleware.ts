import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'raipur-estates-secret-key-change-in-production'
)

const PROTECTED_PATHS = ['/admin']
const PUBLIC_ADMIN_PATHS = ['/admin/login']

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isProtected = PROTECTED_PATHS.some(
    (path) => pathname.startsWith(path) && !PUBLIC_ADMIN_PATHS.includes(pathname)
  )

  if (!isProtected) return NextResponse.next()

  const token = request.cookies.get('re_admin_token')?.value

  if (!token) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }

  try {
    await jwtVerify(token, JWT_SECRET)
    return NextResponse.next()
  } catch {
    const response = NextResponse.redirect(new URL('/admin/login', request.url))
    response.cookies.delete('re_admin_token')
    return response
  }
}

export const config = {
  matcher: ['/admin/:path*'],
}
