import React, { useEffect, useState } from 'react'
import { fetchActivities, fmtActivityDate, fmtKm, fmtPaceSecPerKm, fmtTime, isStravaConnected, StravaActivity } from '../api'
import { demoRuns, DemoRun } from '../data/demo'

// Map 4:00–7:00 /km onto bar width: faster = longer bar.
const paceBarPct = (secPerKm: number) => Math.max(12, Math.min(100, Math.round(((420 - secPerKm) / (420 - 240)) * 100)))

const History: React.FC = () => {
  const [runs, setRuns] = useState<DemoRun[]>(demoRuns)
  const [live, setLive] = useState(false)
  const [selected, setSelected] = useState<string | null>(demoRuns[0].id)

  useEffect(() => {
    let cancelled = false
    if (!isStravaConnected()) return
    fetchActivities().then((activities) => {
      if (cancelled) return
      const runsOnly = (activities ?? []).filter((a: StravaActivity) => a.type === 'Run')
      if (runsOnly.length === 0) return
      setLive(true)
      const mapped = runsOnly.map((a) => {
        const secPerKm = a.distance > 0 ? a.moving_time / (a.distance / 1000) : 0
        return {
          id: String(a.id),
          type: a.name,
          date: fmtActivityDate(a.start_date),
          week: new Date(a.start_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
          distance: fmtKm(a.distance),
          time: fmtTime(a.moving_time),
          pace: secPerKm ? `${fmtPaceSecPerKm(secPerKm)} /km` : '—',
          hr: a.average_heartrate ? `${Math.round(a.average_heartrate)} bpm` : '—',
          effort: '—',
          note: '',
          splits: [],
        }
      })
      setRuns(mapped)
      setSelected(mapped[0]?.id ?? null)
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section>
      <header className="page-header">
        <div className="kicker">
          {runs.length} runs {live ? 'synced from Strava' : 'of demo data — connect Strava in Profile'} · click any run to expand
        </div>
        <h1 className="page-title">
          Run <span className="accent">history</span>
        </h1>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {runs.map((run) => {
          const expanded = selected === run.id
          return (
            <div
              key={run.id}
              className="card card-hover"
              style={expanded ? { boxShadow: '6px 6px 0 var(--accent)' } : undefined}
              onClick={() => setSelected(expanded ? null : run.id)}
            >
              {/* Collapsed row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '18px 22px' }}>
                <div style={{ width: 96, flexShrink: 0 }}>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase' }}>
                    {run.date}
                  </div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--faint)', textTransform: 'uppercase', marginTop: 2 }}>
                    {run.week}
                  </div>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: 15.5, textTransform: 'uppercase', letterSpacing: 0.3 }}>{run.type}</div>
                </div>
                <div style={{ display: 'flex', gap: 28, flexShrink: 0, textAlign: 'right' }}>
                  {[
                    { v: run.distance, l: 'dist' },
                    { v: run.time, l: 'time' },
                    { v: run.pace, l: 'pace', accent: true },
                  ].map((c) => (
                    <div key={c.l}>
                      <div className="display" style={{ fontSize: 17, color: c.accent ? 'var(--accent)' : undefined }}>
                        {c.v}
                      </div>
                      <div className="mono" style={{ fontSize: 10.5, color: 'var(--faint)', textTransform: 'uppercase' }}>
                        {c.l}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', flexShrink: 0, width: 16, textAlign: 'center' }}>
                  {expanded ? '▲' : '▼'}
                </div>
              </div>

              {/* Expanded detail */}
              {expanded && (
                <div style={{ borderTop: '2px solid var(--ink)', display: 'grid', gridTemplateColumns: '1.3fr 1fr', background: 'var(--subcard)' }}>
                  <div style={{ padding: '20px 24px', borderRight: '2px solid var(--ink)' }}>
                    <div className="label" style={{ marginBottom: 12 }}>
                      Splits · min/km
                    </div>
                    {run.splits.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                        {run.splits.map((s, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <span className="mono" style={{ fontSize: 10.5, color: 'var(--faint)', width: 42, flexShrink: 0 }}>
                              KM {i + 1}
                            </span>
                            <div style={{ flex: 1, background: 'var(--line)', height: 10 }}>
                              <div style={{ width: `${paceBarPct(s)}%`, height: 10, background: 'var(--accent)' }} />
                            </div>
                            <span className="mono" style={{ fontSize: 11, fontWeight: 600, width: 38, textAlign: 'right', flexShrink: 0 }}>
                              {fmtPaceSecPerKm(s)}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="mono" style={{ fontSize: 12, color: 'var(--faint)' }}>
                        Per-km splits coming with the next sync.
                      </div>
                    )}
                  </div>
                  <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                      <div>
                        <div className="label" style={{ color: 'var(--faint)' }}>
                          Avg HR
                        </div>
                        <div className="display" style={{ fontSize: 22 }}>
                          {run.hr}
                        </div>
                      </div>
                      <div>
                        <div className="label" style={{ color: 'var(--faint)' }}>
                          Effort
                        </div>
                        <div className="display" style={{ fontSize: 22 }}>
                          {run.effort}
                        </div>
                      </div>
                    </div>
                    {run.note && (
                      <div className="coach-note">
                        <div
                          className="mono"
                          style={{ fontSize: 10.5, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600, marginBottom: 4 }}
                        >
                          What the coach learned
                        </div>
                        <p style={{ margin: 0, fontSize: 13.5, color: 'var(--body)', lineHeight: 1.55 }}>{run.note}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default History
