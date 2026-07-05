import React from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Training from './pages/Training'
import Progress from './pages/Progress'
import History from './pages/History'
import PlanBuilder from './pages/PlanBuilder'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import AICoach from './pages/AICoach'
import Landing, { ONBOARDED_KEY } from './pages/Landing'
import StravaCallback from './components/StravaCallback'
import { isStravaConnected } from './api'

// Landing and auth screens render full-bleed without the sidebar shell.
const bareRoutes = ['/welcome', '/login', '/register']

const App: React.FC = () => {
  const { pathname } = useLocation()

  // First visit: send to the landing page until the user connects
  // Strava or chooses to explore with demo data.
  const onboarded = localStorage.getItem(ONBOARDED_KEY) === 'true' || isStravaConnected()
  if (!onboarded && !bareRoutes.includes(pathname) && pathname !== '/strava/callback') {
    return <Navigate to="/welcome" replace />
  }

  if (bareRoutes.includes(pathname)) {
    return (
      <Routes>
        <Route path="/welcome" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    )
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ai-coach" element={<AICoach />} />
          <Route path="/training" element={<Training />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/history" element={<History />} />
          <Route path="/plan" element={<PlanBuilder />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/strava/callback" element={<StravaCallback />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
