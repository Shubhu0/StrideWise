import React from 'react'
import { demoInsights, demoLearnings } from '../data/demo'

const AICoach: React.FC = () => {
  return (
    <section>
      <header className="page-header">
        <div className="kicker">Learns from every synced run — automatically</div>
        <h1 className="page-title">
          The <span className="accent">coach's</span> notebook
        </h1>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1.45fr 1fr', gap: 24, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {demoInsights.map((ins) => (
            <article key={ins.title} className="card" style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span className="tag" style={{ color: ins.color }}>
                  {ins.tag}
                </span>
                <span className="mono" style={{ fontSize: 11, color: 'var(--faint)' }}>
                  {ins.time}
                </span>
              </div>
              <h3 style={{ margin: '0 0 6px 0', fontWeight: 800, fontSize: 17, textTransform: 'uppercase', letterSpacing: 0.3 }}>{ins.title}</h3>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--body)', lineHeight: 1.6 }}>{ins.body}</p>
            </article>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ padding: '22px 24px', background: 'var(--ink)', color: 'var(--bg)' }}>
            <h3 className="display" style={{ margin: '0 0 4px 0', fontSize: 17 }}>
              What I know about you
            </h3>
            <p style={{ margin: '0 0 18px 0', fontSize: 12.5, color: 'var(--faint)' }}>Confidence grows with every sync</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {demoLearnings.map((dim) => (
                <div key={dim.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                    <span style={{ fontWeight: 600 }}>{dim.label}</span>
                    <span className="mono" style={{ fontWeight: 600, color: 'var(--accent2)' }}>
                      {dim.pct}%
                    </span>
                  </div>
                  <div style={{ height: 7, background: 'var(--onInkSoft)' }}>
                    <div style={{ width: `${dim.pct}%`, height: 7, background: 'var(--accent)' }} />
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--faint)', marginTop: 5 }}>{dim.note}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ border: '2px solid var(--accent)', padding: '18px 20px', background: 'var(--tint)' }}>
            <div
              className="mono"
              style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600, marginBottom: 6 }}
            >
              Next milestone
            </div>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--body)', lineHeight: 1.55 }}>
              2 more interval sessions and I can set personalized 10K race-pace targets instead of formula-based ones.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AICoach
