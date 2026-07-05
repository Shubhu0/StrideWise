import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login: React.FC = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || data.error || 'Login failed')
      if (data.token) localStorage.setItem('stridewise-token', data.token)
      const userName = data.user?.name || data.user?.firstName
      if (userName) localStorage.setItem('stridewise-user-name', userName)
      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-shell">
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 26, marginBottom: 10 }}>
          <span style={{ width: 9, height: 14, background: 'var(--accent)', transform: 'skewX(-18deg)' }} />
          <span style={{ width: 9, height: 20, background: 'var(--accent)', transform: 'skewX(-18deg)' }} />
          <span style={{ width: 9, height: 26, background: 'var(--ink)', transform: 'skewX(-18deg)' }} />
        </div>
        <h1 className="display" style={{ margin: '0 0 24px 0', fontSize: 34, lineHeight: 1 }}>
          Welcome
          <br />
          <span style={{ color: 'var(--accent)' }}>back.</span>
        </h1>

        <form className="auth-card" onSubmit={submit}>
          <label className="field-label" htmlFor="login-email">
            Email
          </label>
          <input
            id="login-email"
            className="text-input"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ marginBottom: 16 }}
          />
          <label className="field-label" htmlFor="login-password">
            Password
          </label>
          <input
            id="login-password"
            className="text-input"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ marginBottom: 20 }}
          />
          {error && (
            <div className="mono" style={{ fontSize: 12, color: 'var(--accent)', marginBottom: 14 }}>
              {error}
            </div>
          )}
          <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
          <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', marginTop: 16, textAlign: 'center' }}>
            New here?{' '}
            <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              Create an account
            </Link>{' '}
            · <Link to="/" style={{ color: 'var(--muted)' }}>skip for now</Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
