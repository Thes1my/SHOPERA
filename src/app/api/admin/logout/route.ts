import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function POST() {
  try {
    const cookieStore = await cookies()
    cookieStore.delete('shopera-admin-access-token')
    cookieStore.delete('shopera-admin-refresh-token')
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[admin/logout] Erreur inattendue :', (error as Error)?.message || error)
    return NextResponse.json({ error: 'Erreur interne du serveur.' }, { status: 500 })
  }
}
