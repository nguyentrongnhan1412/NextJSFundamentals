import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import supabase from '../lib/supabaseClient'

export default function UserMenu() {
  const [user, setUser] = useState(null)
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    // get initial session
    let mounted = true
    ;(async () => {
      try {
        const { data } = await supabase.auth.getSession()
        if (mounted) setUser(data?.session?.user || null)
      } catch (e) {
        console.warn('failed to get session', e)
      }
    })()

    // subscribe to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!user) setOpen(false)
  }, [user])

  useEffect(() => {
    function onDocClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    if (open) {
      document.addEventListener('click', onDocClick)
      return () => document.removeEventListener('click', onDocClick)
    }
  }, [open])

  async function logout() {
    // sign out client-side to clear local state
    await supabase.auth.signOut()
    // also sign out server-side (clear cookies)
    await fetch('/api/auth/signout', { method: 'POST' })
    window.location.href = '/login'
  }

  if (!user) return (<li><Link href="/login">Login</Link></li>)

  return (
    <li className="user-menu" ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen((s) => !s)}
        aria-haspopup="true"
        aria-expanded={open}
        style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
      >
        {user.email} ▾
      </button>

      {open && (
        <ul style={{ position: 'absolute', right: 0, top: '100%', background: '#222', padding: 8, listStyle: 'none', margin: 0, borderRadius: 4, minWidth: 140 }}>
          <li style={{ padding: '6px 8px' }}>
            <Link href="/admin">Admin</Link>
          </li>
          <li style={{ padding: '6px 8px' }}>
            <button onClick={logout} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>Logout</button>
          </li>
        </ul>
      )}
    </li>
  )
}
