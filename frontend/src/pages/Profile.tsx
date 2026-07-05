import React, { useState } from 'react'
import { fetchStravaAuthUrl, getUserId, isStravaConnected, syncStrava } from '../api'
import { loadActivePlan } from '../data/plan'

const Profile: React.FC = () => {
  const [name, setName] = useState(localStorage.getItem('stridewise-user-name') || '')
  const [saved, setSaved] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const [syncing, setSyncing] = useState(false)
  const [syncMsg, setSyncMsg] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const connected = isStravaConnected()
  const plan = loadActivePlan()

  const saveName = () => {
    localStorage.setItem('stridewise-user-name', name.trim())
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const connectStrava = async () => {
    setConnecting(true)
    setError(null)
    const url = await fetchStravaAuthUrl()
    if (url) {
      window.location.href = url
    } else {
      setError('Could not reach the backend. Is the API running on port 3000?')
      setConnecting(false)
    }
  }

  const doSync = async () => {
    setSyncing(true)
    setSyncMsg(null)
    const ok = await syncStrava()
    setSyncMsg(ok ? 'Sync complete — the coach is reading your runs.' : 'Sync failed. Try again in a minute.')
    setSyncing(false)
  }

  const disconnect = () => {
    localStorage.removeItem('strava-connected-' + getUserId())
    window.location.reload()
  }

  return (
    <section>
      <header className="page-header">
        <div className="kicker">Runner ID · {getUserId()}</div>
        <h1 className="page-title">
          Your <span className="accent">profile</span>
        </h1>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
        {/* Identity */}
        <div className="card" style={{ padding: '24px 26px' }}>
          <h3 className="display" style={{ margin: '0 0 18px 0', fontSize: 17 }}>
            Identity
          </h3>
          <label className="field-label" htmlFor="profile-name">
            Display name
          </label>
          <input
            id="profile-name"
            className="text-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="How should the coach address you?"
            style={{ marginBottom: 14 }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button className="btn btn-primary" style={{ fontSize: 13 }} onClick={saveName}>
              {saved ? '✓ Saved' : 'Save'}
            </button>
            {saved && (
              <span className="mono" style={{ fontSize: 12, color: 'var(--green)' }}>
                The sidebar updates on next page load.
              </span>
            )}
          </div>

          <div style={{ borderTop: '2px solid var(--line)', marginTop: 22, paddingTop: 18 }}>
            <div className="label" style={{ marginBottom: 6 }}>
              Active plan
            </div>
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>
              {plan ? `${plan.goalLabel} · ${plan.days} runs/week · ${plan.weeks} weeks` : 'None yet — build one under New Plan.'}
            </div>
          </div>
        </div>

        {/* Strava */}
        <div className="card" style={{ padding: '24px 26px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <span className={'pulse-dot' + (connected ? '' : ' off')} />
            <h3 className="display" style={{ margin: 0, fontSize: 17 }}>
              Strava
            </h3>
          </div>
          <p style={{ margin: '0 0 18px 0', fontSize: 13.5, color: 'var(--body)', lineHeight: 1.55 }}>
            {connected
              ? 'Connected. Every synced run teaches the coach — pacing, endurance, recovery patterns.'
              : 'Connect your Strava account and the coach starts learning from your real runs instead of demo data.'}
          </p>

          {!connected ? (
            <button className="btn btn-primary" onClick={connectStrava} disabled={connecting}>
              {connecting ? 'Opening Strava…' : 'Connect Strava'}
            </button>
          ) : (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={doSync} disabled={syncing}>
                {syncing ? 'Syncing…' : 'Sync now'}
              </button>
              <button className="btn" onClick={disconnect}>
                Disconnect
              </button>
            </div>
          )}

          {syncMsg && (
            <div className="mono" style={{ fontSize: 12, color: 'var(--green)', marginTop: 12 }}>
              {syncMsg}
            </div>
          )}
          {error && (
            <div className="mono" style={{ fontSize: 12, color: 'var(--accent)', marginTop: 12 }}>
              {error}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Profile
