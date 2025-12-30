import { signToken, setTokenCookie, validateCredentials } from '../../lib/auth'

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { username, password } = req.body || {}
  if (!username || !password) return res.status(400).json({ error: 'Missing credentials' })

  const ok = validateCredentials(username, password)
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' })

  const token = signToken({ username })
  setTokenCookie(res, token)
  return res.json({ ok: true })
}
