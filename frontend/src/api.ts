// Thin API layer over the StrideWise backend. Every call degrades
// gracefully: pages fall back to demo data when Strava isn't connected.

export interface StravaActivity {
  id: number
  name: string
  type: string
  distance: number // metres
  moving_time: number // seconds
  average_heartrate?: number
  start_date: string
}

export interface StravaStats {
  totalRuns: number
  totalDistance: number // miles (backend converts)
  totalTime: number // seconds
  averagePace: number // seconds per mile
  totalElevation: number
  period: string
}

export function getUserId(): string {
  const stored = localStorage.getItem('stridewise-user-id')
  if (stored) return stored
  const newId = 'user_' + Math.random().toString(36).substring(2, 11)
  localStorage.setItem('stridewise-user-id', newId)
  return newId
}

export function isStravaConnected(): boolean {
  return localStorage.getItem('strava-connected-' + getUserId()) === 'true'
}

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    const json = await res.json()
    return (json.data ?? json) as T
  } catch {
    return null
  }
}

export function fetchActivities(): Promise<StravaActivity[] | null> {
  return getJson<StravaActivity[]>(`/api/strava/activities/${getUserId()}`)
}

export function fetchStats(period = '4weeks'): Promise<StravaStats | null> {
  return getJson<StravaStats>(`/api/strava/stats/${getUserId()}?period=${period}`)
}

export async function fetchStravaAuthUrl(): Promise<string | null> {
  const data = await getJson<{ authUrl?: string; url?: string } | string>(
    `/api/strava/auth-url?userId=${getUserId()}`
  )
  if (!data) return null
  if (typeof data === 'string') return data
  return data.authUrl ?? data.url ?? null
}

export async function syncStrava(): Promise<boolean> {
  try {
    const res = await fetch(`/api/strava/sync/${getUserId()}`, { method: 'POST' })
    return res.ok
  } catch {
    return false
  }
}

// ---- formatting helpers (metric, matching the v2 design) ----

export function fmtKm(metres: number): string {
  return `${(metres / 1000).toFixed(1)} km`
}

export function fmtTime(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.round(seconds % 60)
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    : `${m}:${String(s).padStart(2, '0')}`
}

export function fmtPaceSecPerKm(secPerKm: number): string {
  const m = Math.floor(secPerKm / 60)
  const s = Math.round(secPerKm % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export function paceOf(activity: StravaActivity): string {
  if (!activity.distance) return '—'
  return fmtPaceSecPerKm(activity.moving_time / (activity.distance / 1000)) + ' /km'
}

export function fmtActivityDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}
