import Head from 'next/head'
import { createPagesServerClient } from '@supabase/auth-helpers-nextjs'
import { isAdminEmail } from '../lib/supabaseServer'
import dynamic from 'next/dynamic'
import supabase from '../lib/supabaseClient'

const AdminClient = dynamic(() => import('../components/AdminClient'), { ssr: false })

export default function Admin({ user }) {
  async function logout() {
    // sign out client-side to clear local state
    try {
      await supabase.auth.signOut()
    } catch (e) {
      console.warn('client signOut failed', e)
    }

    // sign out server-side to clear cookies
    await fetch('/api/auth/signout', { method: 'POST' })

    // redirect to login
    window.location.href = '/login'
  }

  return (
    <div className="row">
      <Head>
        <title>Admin</title>
      </Head>
      <main className="col-twelve">
        <h1>Admin</h1>

        <section style={{ marginBottom: 20 }}>
          <h2>Session</h2>
          <p><strong>Server session:</strong> {user?.email || '—'}</p>
        </section>

        <section>
          <h2>Client</h2>
          <p>The client session UI loads below (client-only):</p>
          <AdminClient />
        </section>

        <section style={{ marginTop: 20 }}>
          <h2>Actions</h2>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={logout}>Log out (server)</button>
          </div>
        </section>
      </main>
    </div>
  )
}

import { createServerSupabaseClient } from '../lib/supabaseServer'

export async function getServerSideProps({ req, res }) {
  const supabase = createServerSupabaseClient(req, res)
  const { data } = await supabase.auth.getSession()
  const user = data?.session?.user || null

  if (!user || !isAdminEmail(user.email)) {
    return { redirect: { destination: '/login', permanent: false } }
  }

  return { props: { user } }
}
