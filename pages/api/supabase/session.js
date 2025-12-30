import { createServerSupabaseClient } from '../../../lib/supabaseServer'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { session } = req.body || {}
  if (!session) return res.status(400).json({ error: 'missing session' })

  try {
    // create server supabase client which can set auth cookies for SSR
    const supabase = createServerSupabaseClient(req, res)

    // set session so the auth-helpers middleware will set cookies
    const { error } = await supabase.auth.setSession({
      access_token: session.access_token,
      refresh_token: session.refresh_token
    })

    if (error) return res.status(400).json({ error: error.message })

    return res.json({ ok: true })
  } catch (err) {
    console.error('session setup failed', err)
    return res.status(500).json({ error: 'session setup failed' })
  }
}
