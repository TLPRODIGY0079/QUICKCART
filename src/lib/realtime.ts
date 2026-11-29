import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import * as sb from '@/lib/sb'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
let client: SupabaseClient | null = null

/** Realtime is shared per browser tab and always uses the current user's JWT. */
export async function getRealtimeClient() {
  if (!url || !key) throw new Error('Supabase is not configured for this site.')
  const token = await sb.getAccessToken()
  if (!token) throw new Error('Sign in to receive live job updates.')
  if (!client) {
    client = createClient(url, key, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
      realtime: { params: { eventsPerSecond: 5 } },
    })
  }
  await client.realtime.setAuth(token)
  return client
}
