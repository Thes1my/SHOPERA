import { supabaseServer } from './server'

export async function getUserFromAccessToken(accessToken: string) {
  const { data, error } = await supabaseServer.auth.getUser(accessToken)
  if (error) {
    console.error('Supabase auth token validation failed', error)
    return null
  }
  return data.user ?? null
}
