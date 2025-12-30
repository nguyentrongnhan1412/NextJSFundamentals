import jwt from 'jsonwebtoken'
import { serialize, parse } from 'cookie'

const TOKEN_NAME = 'token'
const MAX_AGE = 60 * 60 * 24 * 7 // 7 days

export function signToken(payload) {
  let secret = process.env.JWT_SECRET
  if (!secret) {
    // fallback for local development - DO NOT use in production
    secret = 'dev_secret'
    console.warn('JWT_SECRET not set; using insecure dev fallback')
  }
  return jwt.sign(payload, secret, { expiresIn: `${MAX_AGE}s` })
}

export function verifyToken(token) {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error('JWT_SECRET not set')
  try {
    return jwt.verify(token, secret)
  } catch (err) {
    return null
  }
}

export function setTokenCookie(res, token) {
  const cookie = serialize(TOKEN_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE,
  })
  res.setHeader('Set-Cookie', cookie)
}

export function removeTokenCookie(res) {
  const cookie = serialize(TOKEN_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(0),
  })
  res.setHeader('Set-Cookie', cookie)
}

export function getTokenFromReq(req) {
  const cookies = req.headers.cookie ? parse(req.headers.cookie) : {}
  return cookies[TOKEN_NAME]
}

export function validateCredentials(username, password) {
  // Minimal: read admin credentials from env vars
  const adminUser = process.env.ADMIN_USER
  const adminPass = process.env.ADMIN_PASS
  if (adminUser && adminPass) {
    return username === adminUser && password === adminPass
  }
  // fallback for local development convenience
  if (process.env.NODE_ENV !== 'production') {
    return username === 'admin' && password === 'changeme'
  }
  return false
}
