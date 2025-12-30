import { createServerSupabaseClient } from '../../../lib/supabaseServer'

export default async function handler(req, res) {
  const supabase = createServerSupabaseClient(req, res)
  const { error } = await supabase.auth.signOut()
  if (error) return res.status(500).json({ error: error.message })
  res.json({ ok: true })
}