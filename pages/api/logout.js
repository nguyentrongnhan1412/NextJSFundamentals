import cookie from 'cookie'
import { removeTokenCookie } from '../../lib/auth'

export default function handler(req, res) {
  // remove legacy JWT cookie if present
  removeTokenCookie(res)

  // clear Supabase session cookie
  res.setHeader('Set-Cookie', cookie.serialize('sb_access_token', '', { httpOnly: true, path: '/', expires: new Date(0) }))
  res.json({ ok: true })
}
