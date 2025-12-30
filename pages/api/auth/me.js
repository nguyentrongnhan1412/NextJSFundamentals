import { createServerSupabaseClient } from '../../../lib/supabaseServer'

export default async function handler(req, res) {
  const supabase = createServerSupabaseClient(req, res)
  const { data } = await supabase.auth.getSession()
  const user = data?.session?.user || null
  res.json({ user })
}