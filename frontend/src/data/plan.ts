// Client-side plan builder logic from the v2 design. A built plan lives in
// localStorage and drives the Training page until the coach personalizes it
// from synced runs.

export type GoalKey = '5k' | '10k' | 'half' | 'full' | 'fitness' | 'comeback' | 'habit' | 'anything'
export type LevelKey = 'new' | 'casual' | 'regular' | 'seasoned'

export interface ActivePlan {
  goal: GoalKey
  goalLabel: string
  level: LevelKey
  days: number
  weeks: number
  custom: string
  startedAt: number
}

export const goalDefs: { key: GoalKey; label: string; sub: string }[] = [
  { key: '5k', label: 'Race a 5K', sub: 'Speed & sharpness' },
  { key: '10k', label: 'Race a 10K', sub: 'Speed meets endurance' },
  { key: 'half', label: 'Half marathon', sub: 'Endurance build' },
  { key: 'full', label: 'Marathon', sub: 'The long game' },
  { key: 'fitness', label: 'Get fitter', sub: 'No race, just better' },
  { key: 'comeback', label: 'Comeback', sub: 'Return after a break or injury' },
  { key: 'habit', label: 'Build the habit', sub: 'From zero to consistent' },
  { key: 'anything', label: 'Anything else', sub: 'Describe it, coach adapts' },
]

export const levelDefs: { key: LevelKey; label: string; sub: string }[] = [
  { key: 'new', label: 'New runner', sub: '< 6 months' },
  { key: 'casual', label: 'Casual', sub: 'Run sometimes' },
  { key: 'regular', label: 'Regular', sub: '2–4 runs / week' },
  { key: 'seasoned', label: 'Seasoned', sub: 'Raced before' },
]

export const levelHints: Record<LevelKey, string> = {
  new: 'Keep it conversational — effort over pace',
  casual: 'Comfortable effort · walk breaks are fine',
  regular: 'Steady effort · hold your usual easy pace',
  seasoned: 'Execute to feel · coach sets paces after 3 syncs',
}

export function goalLabelFor(key: GoalKey | null): string {
  return goalDefs.find((g) => g.key === key)?.label ?? 'Custom goal'
}

const workoutMenus: Record<GoalKey, string[]> = {
  '5k': ['Intervals 8×400 m', 'Tempo 20 min', 'Easy run', 'Long run 8 km', 'Strides + easy', 'Hill repeats'],
  '10k': ['Intervals 6×800 m', 'Tempo 30 min', 'Easy run', 'Long run 12 km', 'Strides + easy', 'Progression run'],
  half: ['Tempo 40 min', 'Easy run', 'Long run 16 km', 'Steady run', 'Intervals 5×1000 m', 'Recovery run'],
  full: ['Steady run', 'Easy run', 'Long run 24 km', 'Marathon-pace blocks', 'Recovery run', 'Medium-long run'],
  fitness: ['Easy run', 'Fartlek 30 min', 'Long-ish run', 'Recovery run', 'Strides + easy', 'Steady run'],
  comeback: ['Walk-run 25 min', 'Easy run short', 'Rest & mobility', 'Easy run', 'Walk-run 30 min', 'Gentle long walk-run'],
  habit: ['Run-walk 20 min', 'Easy run 15 min', 'Rest', 'Run-walk 25 min', 'Easy run 20 min', 'Fun run, no watch'],
  anything: ['Easy run', 'Quality session', 'Recovery run', 'Long run', 'Strides + easy', 'Coach’s choice'],
}

export interface PlanDay {
  name: string
  isRun: boolean
  label: string
}

export function genWeek(goal: GoalKey | null, days: number): PlanDay[] {
  const menu = workoutMenus[goal ?? 'anything'] ?? workoutMenus.anything
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const runDayIdx: Record<number, number[]> = {
    3: [1, 3, 6],
    4: [1, 2, 4, 6],
    5: [0, 1, 3, 4, 6],
    6: [0, 1, 2, 3, 4, 6],
  }
  const runDays = runDayIdx[days] ?? runDayIdx[4]
  let mi = 0
  return dayNames.map((name, i) => {
    const isRun = runDays.includes(i)
    return { name, isRun, label: isRun ? menu[mi++ % menu.length] : 'Rest' }
  })
}

const PLAN_KEY = 'stridewise_activePlan'

export function loadActivePlan(): ActivePlan | null {
  try {
    const raw = localStorage.getItem(PLAN_KEY)
    return raw ? (JSON.parse(raw) as ActivePlan) : null
  } catch {
    return null
  }
}

export function saveActivePlan(plan: ActivePlan): void {
  try {
    localStorage.setItem(PLAN_KEY, JSON.stringify(plan))
  } catch {
    /* ignore */
  }
}
