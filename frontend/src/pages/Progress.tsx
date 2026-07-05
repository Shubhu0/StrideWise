import React from 'react'
import { demoMilestones, demoProgressStats } from '../data/demo'

const barData = [
  { w: 'W1', y: 58, h: 72, fill: '#D9D4C8' },
  { w: 'W2', y: 46, h: 84, fill: '#C4BEAE' },
  { w: 'W3', y: 54, h: 76, fill: '#A8A390' },
  { w: 'W4', y: 34, h: 96, fill: '#FF8A57' },
  { w: 'W5', y: 26, h: 104, fill: '#FF6B2C' },
  { w: 'W6', y: 33, h: 97, fill: '#FF4D00' },
]

const Progress: React.FC = () => {
  return (
    <section>
      <header className="page-header">
        <div className="kicker">Last 6 weeks · straight from Strava</div>
        <h1 className="page-title">
          You're getting <span className="accent">faster.</span>
        </h1>
      </header>

      <div className="stat-strip">
        {demoProgressStats.map((st) => (
          <div key={st.label} className="stat-cell">
            <div className="label">{st.label}</div>
            <div className="stat-value">{st.value}</div>
            <div className="stat-sub">{st.change}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        <div className="card" style={{ padding: '22px 24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontWeight: 800, fontSize: 15, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Weekly distance{' '}
            <span className="mono" style={{ fontWeight: 400, color: 'var(--faint)', fontSize: 11, textTransform: 'none' }}>
              km
            </span>
          </h3>
          <svg viewBox="0 0 300 130" style={{ width: '100%' }} preserveAspectRatio="none">
            {barData.map((b, i) => (
              <rect key={b.w} x={10 + i * 48} y={b.y} width={30} height={b.h} fill={b.fill} />
            ))}
          </svg>
          <div
            className="mono"
            style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: 'var(--faint)', marginTop: 8, padding: '0 8px' }}
          >
            {barData.map((b) => (
              <span key={b.w}>{b.w}</span>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: '22px 24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontWeight: 800, fontSize: 15, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Pace trend{' '}
            <span className="mono" style={{ fontWeight: 400, color: 'var(--faint)', fontSize: 11, textTransform: 'none' }}>
              min/km · lower = faster
            </span>
          </h3>
          <svg viewBox="0 0 300 130" style={{ width: '100%' }} preserveAspectRatio="none">
            {[32, 65, 98].map((y) => (
              <line key={y} x1={0} y1={y} x2={300} y2={y} stroke="rgba(122,132,148,0.35)" strokeWidth={1.5} />
            ))}
            <polyline
              points="10,38 68,46 126,44 184,62 242,74 290,86"
              fill="none"
              stroke="#7A8494"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={290} cy={86} r={6} fill="#FF4D00" />
          </svg>
          <div
            className="mono"
            style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: 'var(--faint)', marginTop: 8, padding: '0 8px' }}
          >
            <span>6:05</span>
            <span style={{ color: 'var(--accent)', fontWeight: 600 }}>now 5:38 /km</span>
          </div>
        </div>
      </div>

      <h3 className="section-title">Milestones</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
        {demoMilestones.map((m) => (
          <div key={m.title} className="card" style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '16px 18px' }}>
            <span style={{ width: 10, height: 10, background: 'var(--accent)', marginTop: 5, flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 800, fontSize: 14.5, textTransform: 'uppercase', letterSpacing: 0.3 }}>{m.title}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 3 }}>
                {m.desc} · {m.date}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Progress
