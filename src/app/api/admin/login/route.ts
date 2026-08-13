import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { supabaseServer } from '@/lib/supabase/server'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Email et mot de passe obligatoires.' }, { status: 400 })
    }

    const { data, error } = await supabaseServer.auth.signInWithPassword({ email, password })
    if (error || !data.session || !data.user) {
      return NextResponse.json({ error: error?.message ?? 'Échec de l’authentification.' }, { status: 401 })
    }

    const { data: profile, error: profileError } = await supabaseServer
      .from('profiles')
      .select('role, full_name')
      .eq('email', email)
      .maybeSingle()

    if (profileError) {
      return NextResponse.json({ error: 'Erreur lors de la vérification du profil.' }, { status: 500 })
    }

    if (!profile) {
      return NextResponse.json({ error: 'Profil introuvable.' }, { status: 403 })
    }

    // Seuls les rôles admin, commercial et super_admin ont accès à l'espace admin.
    if (!['admin', 'commercial', 'super_admin'].includes(profile.role)) {
      return NextResponse.json({ error: 'Accès administrateur refusé.' }, { status: 403 })
    }

    const accessToken = data.session.access_token
    const refreshToken = data.session.refresh_token

    const cookieStore = await cookies()
    cookieStore.set('shopera-admin-access-token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60,
    })
    cookieStore.set('shopera-admin-refresh-token', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    })

    return NextResponse.json({
      user: {
        id: data.user.id,
        email: data.user.email,
        name: profile.full_name ?? data.user.email,
        role: profile.role,
      },
    })
  } catch (error) {
    console.error('[admin/login] Erreur inattendue :', (error as Error)?.message || error)
    return NextResponse.json({ error: 'Erreur interne du serveur.' }, { status: 500 })
  }
}
