import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error(
    'Missing Supabase admin env vars. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to .env.local.'
  )
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    persistSession: false,
    detectSessionInUrl: false,
  },
})

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .select('id, email, full_name, role, created_at')
      .order('created_at', { ascending: false })

    if (error) {
      return NextResponse.json(
        { error: error.message ?? 'Impossible de récupérer les utilisateurs.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ users: data ?? [] })
  } catch (error) {
    console.error('[admin/users] GET Erreur inattendue :', (error as Error)?.message || error)
    return NextResponse.json({ error: 'Erreur interne du serveur.' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { email, password, name, role } = await request.json()

    if (!email || !password || !name || !role) {
      return NextResponse.json(
        { error: 'Email, mot de passe, nom et rôle sont obligatoires.' },
        { status: 400 }
      )
    }

    // super_admin ne peut jamais être attribué depuis le site : seuls les rôles
    // visibles dans l'interface sont acceptés à la création.
    if (!['admin', 'commercial'].includes(role)) {
      return NextResponse.json(
        { error: 'Rôle invalide. Seuls les rôles admin et commercial sont attribuables.' },
        { status: 400 }
      )
    }

    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    })

    if (error || !data.user) {
      return NextResponse.json(
        { error: error?.message ?? 'Impossible de créer l’utilisateur Supabase.' },
        { status: 500 }
      )
    }

    const userId = data.user.id

    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .insert([
        {
          id: userId,
          email,
          full_name: name,
          role,
        },
      ])

    if (profileError) {
      return NextResponse.json(
        { error: profileError.message ?? 'Impossible de créer le profil utilisateur.' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      user: {
        id: userId,
        email,
        name,
        role,
      },
    })
  } catch (error) {
    console.error('[admin/users] POST Erreur inattendue :', (error as Error)?.message || error)
    return NextResponse.json({ error: 'Erreur interne du serveur.' }, { status: 500 })
  }
}
