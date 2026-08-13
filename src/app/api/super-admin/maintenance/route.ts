import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { supabaseServer } from '@/lib/supabase/server'

// Vérifie que l'utilisateur connecté possède bien le rôle super_admin
// dans la table profiles (Supabase). Retourne null si non autorisé.
async function getSuperAdminUser(): Promise<{ email: string } | null> {
  const accessToken = (await cookies()).get('shopera-admin-access-token')?.value
  if (!accessToken) return null

  const { data, error } = await supabaseServer.auth.getUser(accessToken)
  if (error || !data.user?.email) return null

  const { data: profile } = await supabaseServer
    .from('profiles')
    .select('role')
    .eq('email', data.user.email)
    .maybeSingle()

  if ((profile as { role?: string } | null)?.role !== 'super_admin') return null

  return { email: data.user.email }
}

export async function GET() {
  const user = await getSuperAdminUser()
  if (!user) {
    return NextResponse.json({ error: 'Accès réservé au Super Admin.' }, { status: 403 })
  }

  const { data, error } = await supabaseServer
    .from('store_settings')
    .select('is_maintenance')
    .eq('id', 1)
    .single()

  if (error) {
    return NextResponse.json({ error: error.message ?? 'Impossible de lire les paramètres.' }, { status: 500 })
  }

  return NextResponse.json({
    is_maintenance: Boolean((data as { is_maintenance?: boolean } | null)?.is_maintenance),
  })
}

export async function POST(request: Request) {
  const user = await getSuperAdminUser()
  if (!user) {
    return NextResponse.json({ error: 'Accès réservé au Super Admin.' }, { status: 403 })
  }

  const body = await request.json().catch(() => null)
  const isMaintenance = Boolean(body?.is_maintenance)

  const { error } = await supabaseServer
    .from('store_settings')
    .upsert({
      id: 1,
      is_maintenance: isMaintenance,
      updated_at: new Date().toISOString(),
    })

  if (error) {
    return NextResponse.json({ error: error.message ?? 'Impossible de modifier les paramètres.' }, { status: 500 })
  }

  return NextResponse.json({ is_maintenance: isMaintenance })
}
