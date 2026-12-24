import { NextResponse } from 'next/server'
import { COOKIE_NAME } from '@/lib/auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** Old site password retired 2026-12-23 (her Q3 pick): sign-in happens only at the portal. */
export async function POST() {
  return NextResponse.json({ error: 'Sign in at personal.elisafazzari.com' }, { status: 410 })
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE_NAME, '', { path: '/', maxAge: 0 })
  return res
}
