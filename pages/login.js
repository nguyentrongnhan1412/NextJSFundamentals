import { useState, useRef } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import supabase from '../lib/supabaseClient'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [resetLoading, setResetLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const emailRef = useRef(null)

  function validateEmail(e) {
    return /\S+@\S+\.\S+/.test(e)
  }

  async function submit(e) {
    e.preventDefault()
    setError('')
    setMessage('')

    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true)

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    const session = data?.session
    if (!session) {
      setError('Login succeeded but no session returned')
      return
    }

    // let server set httpOnly cookies for SSR checks (use auth-helpers)
    const res = await fetch('/api/supabase/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session })
    })

    if (!res.ok) {
      const j = await res.json().catch(() => ({}))
      setError(j.error || 'Failed to establish session')
      return
    }

    router.push('/admin')
  }

  async function resetPassword(e) {
    e?.preventDefault?.()
    setError('')
    setMessage('')

    if (!email) {
      setError('Enter your email to receive a password reset link.')
      emailRef.current?.focus()
      return
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }

    try {
      setResetLoading(true)
      const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/login`
      })
      setResetLoading(false)
      if (error) {
        setError(error.message)
      } else {
        setMessage('If your email exists, a reset link has been sent.')
      }
    } catch (err) {
      setResetLoading(false)
      setError('Unable to send reset email. Try again later.')
    }
  }

  return (
    <div className="row">
      <Head>
        <title>Login - Admin</title>
      </Head>

      <main className="col-twelve">
        <div className="login-card" style={{ maxWidth: 420, margin: '0 auto' }}>
          <h1>Admin Login</h1>

          <form onSubmit={submit} style={{ display: 'grid', gap: 12 }}>
            {message && <p style={{ color: 'green' }}>{message}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <label>
              Email
              <input
                ref={emailRef}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                style={{ width: '100%' }}
              />
            </label>

            <label>
              Password
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                  autoComplete="current-password"
                  required
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button type="submit" disabled={loading} style={{ padding: '8px 16px' }}>
                {loading ? 'Signing in…' : 'Sign in'}
              </button>

              <button type="button" onClick={resetPassword} disabled={resetLoading} style={{ background: 'none', border: 'none', color: '#0070f3', cursor: 'pointer' }}>
                {resetLoading ? 'Sending…' : 'Forgot password?'}
              </button>
            </div>

            <div style={{ marginTop: 8 }}>
              <a href="/">← Back to home</a>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
