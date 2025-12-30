import { useState, useEffect } from 'react'
import supabase from '../lib/supabaseClient'

export default function AdminClient() {
  const [clientUser, setClientUser] = useState(null)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const { data } = await supabase.auth.getSession()
        if (mounted) setClientUser(data?.session?.user || null)
      } catch (e) {
        console.warn('failed to get client session', e)
      }
    })()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setClientUser(session?.user || null)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function logout() {
    await supabase.auth.signOut()
    await fetch('/api/auth/signout', { method: 'POST' })
    window.location.href = '/login'
  }

  return (
    <section>
      <h2>Client session</h2>
      <p><strong>Client session:</strong> {clientUser?.email || '—'}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={logout}>Log out (client)</button>
        <button onClick={async () => { try { await supabase.auth.getSession(); alert('Client session refreshed'); } catch (e) { alert('Failed to refresh session') } }}>Refresh session</button>
      </div>
    </section>
  )
}
