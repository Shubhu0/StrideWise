import React from 'react'
import { demoWeek, DemoDay, typeColor } from '../data/demo'
import { genWeek, levelHints, loadActivePlan } from '../data/plan'

const Training: React.FC = () => {
  const plan = loadActivePlan()

  let week: DemoDay[]
  let kicker: string
  let weekNum: string
  let weekTotal: string
  let rightTop: string
  let rightBottom: string
  let phaseNowIdx: number

  if (plan) {
    const start = new Date(plan.startedAt || Date.now())
    const wkNum = Math.min(plan.weeks, Math.floor((Date.now() - start.getTime()) / (7 * 864e5)) + 1)
    const todayIdx = (new Date().getDay() + 6) % 7 // Mon = 0
    week = genWeek(plan.goal, plan.days).map((d, i) => ({
      name: d.name,
      num: String(i + 1).padStart(2, '0'),
      type: d.isRun ? d.label : 'Rest',
      detail: d.isRun ? levelHints[plan.level] ?? 'Coach sets targets after your first synced runs' : 'Full rest day',
      done: i < todayIdx,
      today: i === todayIdx,
      reason: i === todayIdx ? 'Baseline week — the coach personalizes targets after your first few synced runs.' : undefined,
    }))
    kicker = `${plan.goalLabel}${plan.custom ? ' · ' + plan.custom : ''} · ${plan.days} runs/week`
    weekNum = String(wkNum).padStart(2, '0')
    weekTotal = String(plan.weeks)
    rightTop = wkNum <= Math.ceil(plan.weeks * 0.4) ? 'Base phase' : 'Build phase'
    rightBottom = 'New plan · targets personalize as runs sync'
    phaseNowIdx = wkNum <= Math.ceil(plan.weeks * 0.4) ? 0 : 1
  } else {
    week = demoWeek
    kicker = '10K Intermediate · Pune 10K · Aug 23'
    weekNum = '06'
    weekTotal = '12'
    rightTop = 'Build phase'
    rightBottom = 'Goal sub-50:00 · projected 49:20'
    phaseNowIdx = 1
  }

  const phases = ['Base', 'Build', 'Peak', 'Taper', plan ? 'Goal' : 'Race']

  return (
    <section>
      <header className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24 }}>
        <div>
          <div className="kicker">{kicker}</div>
          <h1 className="page-title">
            Week <span className="accent">{weekNum}</span> / {weekTotal}
          </h1>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div className="mono" style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--muted)' }}>
            {rightTop}
          </div>
          <div style={{ fontWeight: 800, fontSize: 15, marginTop: 2 }}>{rightBottom}</div>
        </div>
      </header>

      {/* Day list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 28 }}>
        {week.map((day) => (
          <div
            key={day.name}
            className="card card-hover"
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '20px 24px',
              background: day.today ? 'var(--tint)' : 'var(--card)',
              boxShadow: day.today ? '4px 4px 0 var(--accent)' : undefined,
              opacity: day.done ? 0.65 : 1,
              cursor: 'default',
            }}
          >
            <div style={{ width: 84, flexShrink: 0, borderRight: '2px solid var(--ink)', paddingRight: 18, marginRight: 22 }}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--muted)' }}>
                {day.name}
              </div>
              <div className="display" style={{ fontSize: 26, marginTop: 2 }}>
                {day.num}
              </div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                <span className="display" style={{ fontSize: 19, color: typeColor(day.type) }}>
                  {day.type}
                </span>
                {day.adapted && <span className="tag-adapted">⟳ Adapted</span>}
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)' }}>{day.detail}</div>
              {day.reason && (
                <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 5, lineHeight: 1.5 }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700 }}>Why:</span> {day.reason}
                </div>
              )}
            </div>
            <div style={{ flexShrink: 0, textAlign: 'right', marginLeft: 20 }}>
              {day.done && (
                <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--green)' }}>
                  ✓ DONE
                </span>
              )}
              {day.today && (
                <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>
                  ● TODAY
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Phase bar */}
      <div className="card" style={{ padding: '6px 0', display: 'flex' }}>
        {phases.map((label, i) => {
          const state = i < phaseNowIdx ? 'past' : i === phaseNowIdx ? 'now' : 'next'
          return (
            <div
              key={label}
              className="mono"
              style={{
                flex: 1,
                textAlign: 'center',
                fontSize: 11,
                letterSpacing: 0.8,
                textTransform: 'uppercase',
                padding: '10px 6px',
                fontWeight: state === 'now' ? 700 : 400,
                background: state === 'now' ? 'var(--accent)' : 'transparent',
                color: state === 'now' ? 'var(--bg)' : state === 'past' ? 'var(--ink)' : 'var(--faint)',
              }}
            >
              {state === 'now' ? `${label} · you are here` : label}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Training
