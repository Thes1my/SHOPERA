import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function POST() {
  const cookieStore = await cookies()
  cookieStore.delete('shopera-admin-access-token')
  cookieStore.delete('shopera-admin-refresh-token')
  return NextResponse.json({ success: true })
}
