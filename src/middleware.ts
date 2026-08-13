import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { supabaseServer } from '@/lib/supabase/server'

const ADMIN_PATH = '/admin'
const LOGIN_PATH = '/admin/login'
const SUPER_ADMIN_PATH = '/super-admin'
const PUBLIC_FILE = /\.(.*)$/

export function isAdmin(request: NextRequest): boolean {
  return !!request.cookies.get('shopera-admin-access-token')?.value
}

async function checkMaintenanceMode(): Promise<boolean> {
  try {
    const { data } = await supabaseServer
      .from('store_settings')
      .select('is_maintenance')
      .eq('id', 1)
      .single()

    return Boolean((data as { is_maintenance?: boolean } | null)?.is_maintenance)
  } catch {
    return false
  }
}

async function checkIsSuperAdmin(request: NextRequest): Promise<boolean> {
  const accessToken = request.cookies.get('shopera-admin-access-token')?.value
  if (!accessToken) return false

  try {
    const { data, error } = await supabaseServer.auth.getUser(accessToken)
    if (error || !data.user?.email) return false

    const { data: profile } = await supabaseServer
      .from('profiles')
      .select('role')
      .eq('email', data.user.email)
      .maybeSingle()

    return (profile as { role?: string } | null)?.role === 'super_admin'
  } catch {
    return false
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Ignorer les fichiers statiques, API routes et ressources Next.js
  if (pathname.startsWith('/_next') || pathname.startsWith('/api') || PUBLIC_FILE.test(pathname)) {
    return NextResponse.next()
  }

  // --- Mode Maintenance : rediriger vers la page de maintenance ---
  const isMaintenanceMode = await checkMaintenanceMode()
  const isAdminUser = isAdmin(request)

  if (isMaintenanceMode && !isAdminUser && pathname !== '/maintenance') {
    const url = request.nextUrl.clone()
    url.pathname = '/maintenance'
    return NextResponse.redirect(url)
  }

  // --- Protection route Super Admin ---
  if (pathname.startsWith(SUPER_ADMIN_PATH)) {
    const isSuperAdminUser = await checkIsSuperAdmin(request)
    if (!isSuperAdminUser) {
      const url = request.nextUrl.clone()
      url.pathname = LOGIN_PATH
      return NextResponse.redirect(url)
    }
    return NextResponse.next()
  }

  // --- Protection admin ---
  if (!pathname.startsWith(ADMIN_PATH)) {
    return NextResponse.next()
  }

  if (pathname === LOGIN_PATH || pathname.startsWith(`${LOGIN_PATH}/`)) {
    return NextResponse.next()
  }

  const accessToken = request.cookies.get('shopera-admin-access-token')?.value
  if (!accessToken) {
    const url = request.nextUrl.clone()
    url.pathname = LOGIN_PATH
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/:path*',
  ],
}
