import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { supabaseServer } from '@/lib/supabase/server'

export async function GET() {
  try {
    const accessToken = (await cookies()).get('shopera-admin-access-token')?.value

    if (!accessToken) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })
    }

    const { data, error } = await supabaseServer.auth.getUser(accessToken)
    if (error || !data.user) {
      return NextResponse.json({ error: 'Session invalide' }, { status: 401 })
    }

    const userEmail = data.user.email
    if (!userEmail) {
      return NextResponse.json({ error: 'Email utilisateur manquant' }, { status: 401 })
    }

    const { data: profile, error: profileError } = await supabaseServer
      .from('profiles')
      .select('role, full_name')
      .eq('email', userEmail)
      .maybeSingle()

    if (profileError) {
      return NextResponse.json({ error: 'Erreur lors de la vérification du profil.' }, { status: 500 })
    }

    // super_admin garde un accès admin complet sans jamais être exposé côté UI
    if (!profile || !['admin', 'commercial', 'super_admin'].includes(profile.role)) {
      return NextResponse.json({ error: 'Accès administrateur non autorisé' }, { status: 403 })
    }

    return NextResponse.json({
      user: {
        id: data.user.id,
        email: userEmail,
        name: profile.full_name ?? userEmail,
        role: profile.role,
      },
    })
  } catch (error) {
    console.error('[admin/me] Erreur inattendue :', (error as Error)?.message || error)
    return NextResponse.json({ error: 'Erreur interne du serveur.' }, { status: 500 })
  }
}
