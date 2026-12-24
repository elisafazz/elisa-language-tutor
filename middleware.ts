import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { COOKIE_NAME, verifySession } from '@/lib/auth'
import { canOpen, portalLoginUrl, portalPersonFor } from '@/lib/portal-auth'

export const config = {
  matcher: [
    '/((?!login(?:$|/)|api/auth(?:$|/)|_next/|favicon\\.ico$|manifest\\.webmanifest$|apple-touch-icon\\.png$|robots\\.txt$|sitemap\\.xml$).*)',
  ],
}

export async function middleware(req: NextRequest) {
  const cookie = req.cookies.get(COOKIE_NAME)?.value
  const ok = await verifySession(cookie)
  if (ok) return NextResponse.next()
  const person = await portalPersonFor(req)
  if (canOpen(person, 'language')) return NextResponse.next()
  if (req.nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  const portal = portalLoginUrl(req, !!person)
  if (portal) return NextResponse.redirect(portal)
  const url = req.nextUrl.clone()
  url.pathname = '/login'
  return NextResponse.redirect(url)
}
