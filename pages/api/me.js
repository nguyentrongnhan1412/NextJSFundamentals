import { getTokenFromReq, verifyToken } from '../../lib/auth'

export default function handler(req, res) {
  const token = getTokenFromReq(req)
  if (!token) return res.status(401).json({ authenticated: false })

  const user = verifyToken(token)
  if (!user) return res.status(401).json({ authenticated: false })

  res.json({ authenticated: true, user })
}
