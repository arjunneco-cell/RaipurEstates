import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'raipur-estates-secret-key-change-in-production'
)

const COOKIE_NAME = 're_admin_token'

export async function signToken(payload: Record<string, unknown>): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET)
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload
  } catch {
    return null
  }
}

export async function getAdminSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value

  if (!token) return null

  const payload = await verifyToken(token)
  if (!payload) return null

  return payload as { username: string; role: string }
}

export async function isAuthenticated(): Promise<boolean> {
  const session = await getAdminSession()
  return !!session
}

export function setAuthCookie(token: string): string {
  const isProduction = process.env.NODE_ENV === 'production'
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

  return `${COOKIE_NAME}=${token}; HttpOnly; Path=/; ${
    isProduction ? 'Secure; ' : ''
  }SameSite=Lax; Expires=${expires.toUTCString()}`
}

export function clearAuthCookie(): string {
  return `${COOKIE_NAME}=; HttpOnly; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`
}

export { COOKIE_NAME }
