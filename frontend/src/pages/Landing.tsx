import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchStravaAuthUrl } from '../api'
import { useTheme } from '../theme'

export const ONBOARDED_KEY = 'stridewise-onboarded'

const features = [
  { num: '01', title: 'A coach that learns', body: 'Every synced run teaches it — pacing, endurance, recovery. Plans adapt after every sync, not every season.' },
  { num: '02', title: 'Plans for any goal', body: 'First 5K or marathon PB. Pick a goal, your level, and how often you run — week one is ready in seconds.' },
  { num: '03', title: 'Honest analytics', body: 'Per-km splits, pace trends, and plain-language notes on what your last run actually meant.' },
]

const Landing: React.FC = () => {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const [connecting, setConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const enter = () => {
    localStorage.setItem(ONBOARDED_KEY, 'true')
    navigate('/')
  }

  const connectStrava = async () => {
    setConnecting(true)
    setError(null)
    localStorage.setItem(ONBOARDED_KEY, 'true')
    const url = await fetchStravaAuthUrl()
    if (url) {
      window.location.href = url
    } else {
      setError('Could not reach the backend — you can connect later from Profile.')
      setConnecting(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--ink)', display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '22px 44px',
          borderBottom: '2px solid var(--ink)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="sidebar-logo-mark">
            <span style={{ height: 14, background: 'var(--accent)' }} />
            <span style={{ height: 20, background: 'var(--accent)' }} />
            <span style={{ height: 26, background: 'var(--ink)' }} />
          </div>
          <span className="display" style={{ fontSize: 18, letterSpacing: 0.5 }}>
            StrideWise
          </span>
        </div>
        <button className="theme-toggle" style={{ marginBottom: 0 }} onClick={toggleTheme}>
          {theme === 'dark' ? '◐ Light mode' : '◑ Dark mode'}
        </button>
      </header>

      {/* Hero */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '56px 44px', maxWidth: 1040, width: '100%', margin: '0 auto' }}>
        <div className="kicker" style={{ marginBottom: 16 }}>
          AI running coach · powered by your Strava
        </div>
        <h1 className="page-title landing-title">
          Every run
          <br />
          teaches the <span className="accent">coach.</span>
        </h1>
        <p style={{ margin: '0 0 32px 0', fontSize: 16.5, lineHeight: 1.6, color: 'var(--body)', maxWidth: 560 }}>
          Link your Strava and StrideWise turns your real runs into a training plan that adapts week by week — paces, volume, and
          recovery tuned to what you actually did, not what a template guessed.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', marginBottom: 12 }}>
          <button
            className="btn btn-primary"
            style={{ fontSize: 15, padding: '16px 32px', background: 'var(--accent)', borderColor: 'var(--accent)' }}
            onClick={connectStrava}
            disabled={connecting}
          >
            {connecting ? 'Opening Strava…' : 'Connect Strava →'}
          </button>
          <button className="btn" onClick={enter}>
            Explore with demo data
          </button>
        </div>
        <div className="mono" style={{ fontSize: 11.5, color: 'var(--faint)', marginBottom: 48 }}>
          {error ?? 'Read-only access to your activities. Disconnect anytime from Profile.'}
        </div>

        {/* Feature strip */}
        <div className="card landing-features">
          {features.map((f) => (
            <div key={f.num} className="landing-feature">
              <div className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)', marginBottom: 8 }}>
                {f.num}
              </div>
              <div className="display" style={{ fontSize: 16, marginBottom: 6 }}>
                {f.title}
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--body)', lineHeight: 1.55 }}>{f.body}</p>
            </div>
          ))}
        </div>
      </main>

      <footer style={{ padding: '18px 44px', borderTop: '2px solid var(--ink)' }}>
        <span className="mono" style={{ fontSize: 11, color: 'var(--faint)', textTransform: 'uppercase', letterSpacing: 1 }}>
          StrideWise · run wiser, not just harder
        </span>
      </footer>
    </div>
  )
}

export default Landing
