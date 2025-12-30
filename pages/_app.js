import Head from 'next/head'
import Script from 'next/script'
import '../styles/globals.css'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { createBrowserClient } from '@supabase/auth-helpers-react'
import { SessionContextProvider } from '@supabase/auth-helpers-react'

export default function App({ Component, pageProps }) {
  const router = useRouter()
  // create a browser supabase client for reactive client-side auth ONLY on the client
  const [supabaseClient, setSupabaseClient] = useState(null)
  useEffect(() => {
    // create client only after mount (safe for SSR)
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    // debug presence of env vars in browser console (do not log secrets)
    try {
      console.log('SUPABASE URL:', url ? 'present' : 'missing')
      console.log('SUPABASE KEY:', key ? 'present' : 'missing')
    } catch (e) { /* ignore in non-browser env */ }

    if (!url || !key) {
      console.error('@supabase: missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Supabase client not initialized.')
    } else {
      try {
        const client = createBrowserClient({ supabaseUrl: url, supabaseKey: key })
        setSupabaseClient(client)
      } catch (err) {
        console.error('@supabase: createBrowserClient failed', err)
      }
    }

    const reinit = () => {
      if (typeof window !== 'undefined') {
        // Prefer explicit reinit if available (registered by main.js), otherwise fallback to events
        if (typeof window.ABSTRACT_reinit === 'function') {
          // small delay to allow DOM updates on route change
          setTimeout(() => window.ABSTRACT_reinit(), 50)
        } else {
          window.dispatchEvent(new Event('resize'))
          window.dispatchEvent(new Event('load'))
        }
      }
    }

    // run on first mount
    reinit()

    // run on route change complete
    router.events.on('routeChangeComplete', reinit)
    return () => router.events.off('routeChangeComplete', reinit)
  }, [router.events])

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {supabaseClient ? (
        <SessionContextProvider supabaseClient={supabaseClient} initialSession={pageProps.initialSession}>
          <Component {...pageProps} />
        </SessionContextProvider>
      ) : (
        <Component {...pageProps} />
      )}

      {/* Load JS files from public/js */}
      <Script src="/js/modernizr.js" strategy="beforeInteractive" />
      <Script src="/js/pace.min.js" strategy="beforeInteractive" />

      <Script src="/js/jquery-2.1.3.min.js" strategy="beforeInteractive" />
      <Script src="/js/plugins.js" strategy="beforeInteractive" />
      <Script src="/js/jquery.appear.js" strategy="afterInteractive" />
      <Script src="/js/main.js" strategy="afterInteractive" />
    </>
  )
}