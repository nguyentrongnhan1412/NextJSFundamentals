import { createClient } from '@supabase/supabase-js'
import { createServerClient } from '@supabase/auth-helpers-nextjs'
import cookie from 'cookie'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

export async function getUserFromToken(token) {
  if (!token) return null
  try {
    const { data, error } = await supabaseAdmin.auth.getUser(token)
    if (error) return null
    return data?.user || null
  } catch (e) {
    return null
  }
}

export function isAdminEmail(email) {
  const list = (process.env.ADMIN_EMAILS || '').split(',').map(s => s.trim()).filter(Boolean)
  return list.includes(email)
}

// Create a server Supabase client configured with cookie helpers for SSR
export function createServerSupabaseClient(req, res) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  // cookie helpers expected by auth-helpers: functions with no args that close over req/res
  const getAll = () => {
    const header = req.headers?.cookie || ''
    if (!header) return []
    // parse cookie header into { name, value } pairs as expected by auth-helpers
    const parsed = cookie.parse(header)
    return Object.keys(parsed).map((name) => ({ name, value: parsed[name] ?? '' }))
  }

  const setAll = (cookies) => {
    // cookies is expected to be an array of { name, value, options }
    const toSet = Array.isArray(cookies) ? cookies : [cookies]
    // serialize each cookie into a Set-Cookie header string
    const serialized = toSet.map((c) => cookie.serialize(c.name, String(c.value ?? ''), c.options || {}))
    const existing = res.getHeader('Set-Cookie')
    let out = serialized
    if (existing) {
      if (Array.isArray(existing)) out = existing.concat(serialized)
      else out = [existing].concat(serialized)
    }
    res.setHeader('Set-Cookie', out)
  }

  return createServerClient(url, key, { req, res, cookies: { getAll, setAll } })
}
