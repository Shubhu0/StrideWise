import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  fetchActivities,
  fetchStats,
  fmtActivityDate,
  fmtKm,
  fmtPaceSecPerKm,
  fmtTime,
  isStravaConnected,
  paceOf,
  StravaActivity,
} from '../api'
import { demoRuns, demoWeekStats } from '../data/demo'
import { loadActivePlan } from '../data/plan'

interface RunRow {
  id: string
  type: string
  date: string
  distance: string
  stats: string
  note?: string
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate()
  const [started, setStarted] = useState(false)
  const [runs, setRuns] = useState<RunRow[]>([])
  const [stats, setStats] = useState(demoWeekStats)
  const [live, setLive] = useState(false)

  useEffect(() => {
    let cancelled = false

    setRuns(
      demoRuns.slice(0, 3).map((r) => ({
        id: r.id,
        type: r.type,
        date: r.date.split(', ')[1] ?? r.date,
        distance: r.distance,
        stats: `${r.time} · ${r.pace.replace(' /km', '/km')}`,
        note: r.note,
      }))
    )

    if (!isStravaConnected()) return

    Promise.all([fetchActivities(), fetchStats()]).then(([activities]) => {
      if (cancelled) return
      const runsOnly = (activities ?? []).filter((a: StravaActivity) => a.type === 'Run')
      if (runsOnly.length === 0) return
      setLive(true)
      setRuns(
        runsOnly.slice(0, 3).map((a) => ({
          id: String(a.id),
          type: a.name,
          date: fmtActivityDate(a.start_date),
          distance: fmtKm(a.distance),
          stats: `${fmtTime(a.moving_time)} · ${paceOf(a)}`,
        }))
      )
      const km = runsOnly.reduce((sum, a) => sum + a.distance, 0) / 1000
      const time = runsOnly.reduce((sum, a) => sum + a.moving_time, 0)
      const avgPace = km > 0 ? time / km : 0
      setStats([
        { label: 'Last 4 weeks', value: `${km.toFixed(1)} km`, sub: 'from Strava' },
        { label: 'Runs done', value: String(runsOnly.length), sub: 'synced' },
        { label: 'Time moving', value: fmtTime(time), sub: 'total' },
        { label: 'Avg pace', value: avgPace ? fmtPaceSecPerKm(avgPace) : '—', sub: '/km' },
      ])
    })

    return () => {
      cancelled = true
    }
  }, [])

  const plan = loadActivePlan()
  const userName = localStorage.getItem('stridewise-user-name') || 'Runner'
  const today = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: '2-digit' })
  const kicker = plan ? `${today} · ${plan.goalLabel} · ${plan.weeks}-week plan` : `${today} · 51 days to Pune 10K`

  return (
    <section>
      <header className="page-header">
        <div className="kicker">{kicker}</div>
        <h1 className="page-title">
          Tempo day,
          <br />
          <span className="accent">{userName}.</span>
        </h1>
      </header>

      {/* Today hero */}
      <div className="card" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', marginBottom: 24 }}>
        <div style={{ padding: '26px 28px', borderRight: '2px solid var(--ink)' }}>
          <div
            className="mono"
            style={{ fontSize: 11, letterSpacing: 1.2, textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600, marginBottom: 10 }}
          >
            Today's session
          </div>
          <h2 className="display" style={{ margin: '0 0 8px 0', fontSize: 32 }}>
            Tempo · 40 min
          </h2>
          <p style={{ margin: '0 0 16px 0', fontSize: 15, lineHeight: 1.55, color: 'var(--body)' }}>
            10 min warm-up → 3 km @ <strong>4:55–5:05 /km</strong> → 10 min cool-down
          </p>
          <p className="coach-note" style={{ margin: '0 0 20px 0', fontSize: 13.5, lineHeight: 1.6, color: 'var(--muted)' }}>
            <strong style={{ color: 'var(--ink)' }}>Why:</strong> your threshold pace improved 8 s/km over 3 weeks. This locks it in before
            Sunday's long run, which I extended to 13 km.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => setStarted(!started)}>
              {started ? '✓ Started' : 'Start workout'}
            </button>
            <button className="btn" onClick={() => navigate('/ai-coach')}>
              Ask coach
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              flex: 1,
              padding: '20px 24px',
              borderBottom: '2px solid var(--ink)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div className="label" style={{ marginBottom: 4 }}>
              Coach confidence
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span className="display" style={{ fontSize: 44, color: 'var(--accent)' }}>
                87
              </span>
              <span className="mono" style={{ fontSize: 12, color: 'var(--green)', fontWeight: 600 }}>
                ▲ 4 after last sync
              </span>
            </div>
          </div>
          <div
            style={{
              flex: 1,
              padding: '20px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              background: 'var(--ink)',
              color: 'var(--bg)',
            }}
          >
            <div className="label" style={{ color: 'var(--faint)', marginBottom: 4 }}>
              Sub-50 goal
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span className="display" style={{ fontSize: 30 }}>
                49:20
              </span>
              <span className="mono" style={{ fontSize: 12, color: 'var(--green2)' }}>
                projected · likely
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Week stats strip */}
      <div className="stat-strip">
        {stats.map((st) => (
          <div key={st.label} className="stat-cell">
            <div className="label">{st.label}</div>
            <div className="stat-value">{st.value}</div>
            <div className="stat-sub">{st.sub}</div>
          </div>
        ))}
      </div>

      {/* Recent runs */}
      <h3 className="section-title">
        Recent runs
        {!live && (
          <span className="mono" style={{ fontWeight: 400, color: 'var(--faint)', fontSize: 11, textTransform: 'none', marginLeft: 10 }}>
            demo data — connect Strava in Profile
          </span>
        )}
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {runs.map((act) => (
          <div
            key={act.id}
            className="card card-hover accent-hover"
            style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '18px 22px' }}
            onClick={() => navigate('/history')}
          >
            <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', width: 72, flexShrink: 0, textTransform: 'uppercase' }}>
              {act.date}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: 15.5, textTransform: 'uppercase', letterSpacing: 0.3 }}>{act.type}</div>
              {act.note && (
                <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 3, lineHeight: 1.45 }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700 }}>Coach:</span> {act.note}
                </div>
              )}
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div className="display" style={{ fontSize: 18 }}>
                {act.distance}
              </div>
              <div className="mono" style={{ fontSize: 11.5, color: 'var(--muted)' }}>
                {act.stats}
              </div>
            </div>
            <div className="mono" style={{ fontSize: 13, color: 'var(--accent)', flexShrink: 0 }}>
              →
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Dashboard
