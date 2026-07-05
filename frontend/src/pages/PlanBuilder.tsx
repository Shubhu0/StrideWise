import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ActivePlan,
  GoalKey,
  LevelKey,
  genWeek,
  goalDefs,
  goalLabelFor,
  levelDefs,
  loadActivePlan,
  saveActivePlan,
} from '../data/plan'

const StepHeading: React.FC<{ num: string; title: string }> = ({ num, title }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 14 }}>
    <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>
      {num}
    </span>
    <h3 className="display" style={{ margin: 0, fontSize: 18 }}>
      {title}
    </h3>
  </div>
)

const PlanBuilder: React.FC = () => {
  const navigate = useNavigate()
  const [goal, setGoal] = useState<GoalKey | null>(null)
  const [level, setLevel] = useState<LevelKey | null>(null)
  const [days, setDays] = useState(4)
  const [weeks, setWeeks] = useState(10)
  const [custom, setCustom] = useState('')
  const [built, setBuilt] = useState(false)
  const [activePlan, setActivePlan] = useState<ActivePlan | null>(() => loadActivePlan())

  const ready = !!(goal && level)
  const previewWeek = genWeek(goal, days)

  const buildPlan = () => {
    if (!ready || !goal || !level) return
    const newPlan: ActivePlan = {
      goal,
      goalLabel: goalLabelFor(goal),
      level,
      days,
      weeks,
      custom: goal === 'anything' ? custom : '',
      startedAt: Date.now(),
    }
    saveActivePlan(newPlan)
    setActivePlan(newPlan)
    setBuilt(true)
  }

  const reset = (fn: () => void) => {
    fn()
    setBuilt(false)
  }

  return (
    <section>
      <header className="page-header">
        <div className="kicker">Anything to everything — the coach adapts it after every run</div>
        <h1 className="page-title">
          Build your <span className="accent">plan</span>
        </h1>
      </header>

      {activePlan && !built && (
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 22px', marginBottom: 30 }}>
          <span className="pulse-dot" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--green)', fontWeight: 600 }}>
              Plan in progress
            </div>
            <div style={{ fontWeight: 700, fontSize: 14.5, marginTop: 2 }}>
              {activePlan.goalLabel} · {activePlan.days} runs/week · {activePlan.weeks} weeks — building a new one replaces it.
            </div>
          </div>
          <button className="btn" style={{ fontSize: 13, padding: '11px 18px', flexShrink: 0 }} onClick={() => navigate('/training')}>
            Pick up where I left off →
          </button>
        </div>
      )}

      {/* 01 Goal */}
      <div style={{ marginBottom: 30 }}>
        <StepHeading num="01" title="What are you chasing?" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {goalDefs.map((g) => (
            <button key={g.key} className={'opt-btn' + (goal === g.key ? ' selected' : '')} onClick={() => reset(() => setGoal(g.key))}>
              <div>{g.label}</div>
              <div className="opt-sub">{g.sub}</div>
            </button>
          ))}
        </div>
        {goal === 'anything' && (
          <div style={{ marginTop: 12 }}>
            <input
              className="text-input"
              value={custom}
              onChange={(e) => reset(() => setCustom(e.target.value))}
              placeholder="e.g. run my first trail ultra, pace my kid's school race, survive a stag-do 10K…"
            />
          </div>
        )}
      </div>

      {/* 02 Level */}
      <div style={{ marginBottom: 30 }}>
        <StepHeading num="02" title="Where are you now?" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {levelDefs.map((l) => (
            <button key={l.key} className={'opt-btn' + (level === l.key ? ' selected' : '')} onClick={() => reset(() => setLevel(l.key))}>
              <div>{l.label}</div>
              <div className="opt-sub">{l.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 03 + 04 Commitment */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 30 }}>
        <div>
          <StepHeading num="03" title="Runs per week" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            {[3, 4, 5, 6].map((n) => (
              <button key={n} className={'opt-btn' + (days === n ? ' selected' : '')} onClick={() => reset(() => setDays(n))}>
                {n}
              </button>
            ))}
          </div>
        </div>
        <div>
          <StepHeading num="04" title="Plan length · weeks" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
            {[6, 8, 10, 12, 16].map((n) => (
              <button key={n} className={'opt-btn' + (weeks === n ? ' selected' : '')} onClick={() => reset(() => setWeeks(n))}>
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Preview */}
      {ready && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 22px',
              borderBottom: '2px solid var(--ink)',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <div className="mono" style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--muted)' }}>
              Week 1 preview — the coach reshapes it as your runs sync in
            </div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--ink)', fontWeight: 600 }}>
              {goalLabelFor(goal)} · {levelDefs.find((l) => l.key === level)?.label ?? '—'} · {days} days / week · {weeks} weeks
            </div>
          </div>
          <div style={{ display: 'flex' }}>
            {previewWeek.map((day, i) => (
              <div
                key={day.name}
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: '14px 10px',
                  borderRight: i === previewWeek.length - 1 ? 'none' : '2px solid var(--ink)',
                  textAlign: 'center',
                  background: day.isRun ? 'var(--card)' : 'var(--bg)',
                }}
              >
                <div className="mono" style={{ fontSize: 10.5, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--faint)' }}>
                  {day.name}
                </div>
                <div
                  className="display"
                  style={{ fontSize: 12.5, lineHeight: 1.25, color: day.isRun ? 'var(--accent)' : 'var(--faint)', marginTop: 6 }}
                >
                  {day.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
        <button
          className="btn btn-primary"
          style={{
            fontSize: 15,
            padding: '16px 32px',
            ...(built ? { background: 'var(--green)', borderColor: 'var(--green)' } : {}),
          }}
          disabled={!ready}
          onClick={buildPlan}
        >
          {built ? '✓ Plan created — syncing with Strava' : activePlan ? 'Replace with this plan' : 'Build my plan'}
        </button>
        {!ready && (
          <span className="mono" style={{ fontSize: 12, color: 'var(--faint)' }}>
            Pick a goal and your level to preview the plan
          </span>
        )}
        {built && (
          <>
            <span className="mono" style={{ fontSize: 12, color: 'var(--green)', fontWeight: 600 }}>
              Your first week is live. It adapts after every sync.
            </span>
            <button className="btn btn-green" onClick={() => navigate('/training')}>
              Open training →
            </button>
          </>
        )}
      </div>
    </section>
  )
}

export default PlanBuilder
