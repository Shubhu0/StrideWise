import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useTheme } from '../theme'
import { isStravaConnected } from '../api'
import { loadActivePlan } from '../data/plan'

const navDefs = [
  { to: '/', label: 'Dashboard', num: '01' },
  { to: '/ai-coach', label: 'AI Coach', num: '02' },
  { to: '/training', label: 'Training', num: '03' },
  { to: '/progress', label: 'Progress', num: '04' },
  { to: '/history', label: 'History', num: '05' },
  { to: '/plan', label: 'New Plan', num: '06' },
]

const Sidebar: React.FC = () => {
  const { theme, toggleTheme } = useTheme()
  const connected = isStravaConnected()
  const plan = loadActivePlan()

  const userName = localStorage.getItem('stridewise-user-name') || 'Runner'
  const planTag = plan ? `${plan.goalLabel.toUpperCase()} · ${plan.weeks} WKS` : 'No active plan'

  return (
    <nav className="sidebar">
      <Link to="/" className="sidebar-logo">
        <div className="sidebar-logo-mark">
          <span style={{ height: 14, background: 'var(--accent)' }} />
          <span style={{ height: 20, background: 'var(--accent)' }} />
          <span style={{ height: 26, background: 'var(--ink)' }} />
        </div>
        <div className="sidebar-wordmark">
          Stride
          <br />
          Wise
        </div>
      </Link>

      <div className="sidebar-nav">
        {navDefs.map((d) => (
          <NavLink key={d.to} to={d.to} end={d.to === '/'} className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
            <span className="nav-num">{d.num}</span>
            <span>{d.label}</span>
          </NavLink>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === 'dark' ? '◐ Light mode' : '◑ Dark mode'}
      </button>

      <div className="sidebar-strava">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={'pulse-dot' + (connected ? '' : ' off')} />
          <span className="mono" style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>
            {connected ? 'Strava · Live' : 'Strava · Off'}
          </span>
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>
          {connected ? 'Synced. Every run teaches the coach.' : 'Connect in Profile — every run teaches the coach.'}
        </div>
      </div>

      <Link to="/profile" className="sidebar-user">
        <div className="sidebar-avatar">{userName.charAt(0).toUpperCase()}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 13.5, fontWeight: 700 }}>{userName}</span>
          <span className="mono" style={{ fontSize: 10.5, color: 'var(--muted)' }}>
            {planTag}
          </span>
        </div>
      </Link>
    </nav>
  )
}

export default Sidebar
