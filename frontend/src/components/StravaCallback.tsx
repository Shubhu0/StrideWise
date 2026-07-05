import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

// Handles the OAuth redirect from Strava: exchanges the code with the
// backend, flags the connection locally, then returns to the dashboard.
const StravaCallback: React.FC = () => {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const code = searchParams.get('code')
        const stateFromUrl = searchParams.get('state')
        const errorParam = searchParams.get('error')

        let userId = stateFromUrl
        if (!userId) {
          userId = localStorage.getItem('stridewise-user-id')
          if (!userId) {
            userId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
            localStorage.setItem('stridewise-user-id', userId)
          }
        }

        if (errorParam) throw new Error(`Strava authorization error: ${errorParam}`)
        if (!code) throw new Error('No authorization code received from Strava')

        const response = await fetch('/api/strava/callback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code, state: userId }),
        })
        const data = await response.json()

        if (!response.ok) throw new Error(data.error || `HTTP ${response.status}: Failed to process callback`)
        if (!data.success) throw new Error(data.error || 'Failed to connect Strava account')

        localStorage.setItem('strava-connected-' + userId, 'true')
        setStatus('success')
        setTimeout(() => navigate('/', { replace: true }), 2000)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error occurred')
        setStatus('error')
      }
    }

    handleCallback()
  }, [searchParams, navigate])

  return (
    <section style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <div className="card" style={{ maxWidth: 480, width: '100%', padding: '34px 36px', textAlign: 'center' }}>
        {status === 'loading' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <span className="pulse-dot" style={{ width: 12, height: 12 }} />
            </div>
            <h2 className="display" style={{ margin: '0 0 8px 0', fontSize: 24 }}>
              Connecting Strava…
            </h2>
            <p className="mono" style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>
              Exchanging tokens with your Strava account.
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <h2 className="display" style={{ margin: '0 0 8px 0', fontSize: 24, color: 'var(--green)' }}>
              ✓ Connected
            </h2>
            <p className="mono" style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>
              Every run now teaches the coach. Taking you to the dashboard…
            </p>
          </>
        )}

        {status === 'error' && (
          <>
            <h2 className="display" style={{ margin: '0 0 8px 0', fontSize: 24, color: 'var(--accent)' }}>
              Connection failed
            </h2>
            <p className="mono" style={{ margin: '0 0 20px 0', fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
              {error}
            </p>
            <button className="btn" onClick={() => navigate('/profile')}>
              Back to profile
            </button>
          </>
        )}
      </div>
    </section>
  )
}

export default StravaCallback
