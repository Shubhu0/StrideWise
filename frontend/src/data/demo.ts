// Demo content from the StrideWise v2 design. Shown until the user
// connects Strava and real data takes over.

export interface DemoRun {
  id: string
  type: string
  date: string
  week: string
  distance: string
  time: string
  pace: string
  hr: string
  effort: string
  note: string
  splits: number[] // seconds per km
}

export const demoRuns: DemoRun[] = [
  { id: 'r1', type: 'Intervals 6×800m', date: 'Thu, Jul 3', week: 'Week 6', distance: '7.2 km', time: '38:12', pace: '5:18 /km', hr: '162 bpm', effort: 'Hard', note: 'All 6 reps inside target — interval-pace confidence up 6 pts.', splits: [318, 252, 316, 250, 320, 254, 322] },
  { id: 'r2', type: 'Easy Run', date: 'Tue, Jul 1', week: 'Week 6', distance: '5.1 km', time: '29:40', pace: '5:49 /km', hr: '141 bpm', effort: 'Easy', note: 'Low heart-rate drift — aerobic base still improving.', splits: [352, 349, 347, 350, 346] },
  { id: 'r3', type: 'Long Run', date: 'Sun, Jun 29', week: 'Week 5', distance: '12.0 km', time: '1:09:10', pace: '5:46 /km', hr: '149 bpm', effort: 'Steady', note: 'Longest run yet. Only 3% HR drift in the final third — next long run extended to 13 km.', splits: [356, 352, 348, 346, 345, 344, 346, 343, 342, 344, 341, 339] },
  { id: 'r4', type: 'Tempo Run', date: 'Fri, Jun 27', week: 'Week 5', distance: '8.0 km', time: '42:30', pace: '5:19 /km', hr: '158 bpm', effort: 'Hard', note: 'Held 4:58 /km through the 3 km tempo block — threshold pace confirmed.', splits: [345, 340, 298, 296, 300, 338, 342, 340] },
  { id: 'r5', type: 'Recovery Run', date: 'Thu, Jun 26', week: 'Week 5', distance: '4.0 km', time: '24:50', pace: '6:12 /km', hr: '128 bpm', effort: 'Very easy', note: 'Perfect recovery discipline — HR stayed in zone 1 throughout.', splits: [374, 372, 370, 373] },
  { id: 'r6', type: 'Intervals 5×1000m', date: 'Wed, Jun 25', week: 'Week 5', distance: '8.5 km', time: '46:20', pace: '5:27 /km', hr: '160 bpm', effort: 'Hard', note: 'Reps 4 and 5 faded 6 s — interval volume held steady for next week.', splits: [330, 262, 328, 265, 332, 268, 335, 275, 340] },
  { id: 'r7', type: 'Easy Run', date: 'Mon, Jun 23', week: 'Week 5', distance: '5.0 km', time: '29:15', pace: '5:51 /km', hr: '143 bpm', effort: 'Easy', note: 'Cadence dipped in the last km — first sign of the late-run fatigue pattern.', splits: [354, 350, 349, 352, 355] },
  { id: 'r8', type: 'Long Run', date: 'Sun, Jun 22', week: 'Week 4', distance: '11.0 km', time: '1:04:30', pace: '5:52 /km', hr: '151 bpm', effort: 'Steady', note: 'Even pacing throughout — long-run confidence up 5 pts.', splits: [358, 355, 352, 351, 350, 353, 351, 349, 352, 350, 348] },
  { id: 'r9', type: 'Tempo Test 5K', date: 'Fri, Jun 20', week: 'Week 4', distance: '5.0 km', time: '24:32', pace: '4:54 /km', hr: '171 bpm', effort: 'Max', note: 'New 5K personal best — 24:32. Race projection updated to 49:20.', splits: [298, 295, 294, 293, 288] },
  { id: 'r10', type: 'Easy Run', date: 'Wed, Jun 18', week: 'Week 4', distance: '6.0 km', time: '35:20', pace: '5:53 /km', hr: '144 bpm', effort: 'Easy', note: 'Steady aerobic work. Nothing flagged.', splits: [356, 353, 352, 354, 351, 350] },
]

export const demoWeekStats = [
  { label: 'This week', value: '24.3 km', sub: 'of 30 planned' },
  { label: 'Runs done', value: '4 / 5', sub: '96% adherence' },
  { label: 'Time moving', value: '2:17', sub: 'hours' },
  { label: 'Avg pace', value: '5:38', sub: '/km · ▼ faster' },
]

export interface CoachInsight {
  tag: string
  color: string // CSS color value
  time: string
  title: string
  body: string
}

export const demoInsights: CoachInsight[] = [
  { tag: 'Adaptation', color: 'var(--blue)', time: 'Today 06:04', title: 'Long run extended to 13 km', body: 'Your Sunday 12 km showed only 3% heart-rate drift in the final third — your aerobic base can absorb more volume. I bumped this week’s long run by a full kilometre instead of the usual half.' },
  { tag: 'Analysis', color: 'var(--accent)', time: 'Thu 19:41', title: 'Interval session: all targets met', body: '6×800 m averaged 4:12 /km against a 4:15–4:20 target, with even splits. Recovery jogs stayed honest. Tomorrow’s tempo range was tightened as a result.' },
  { tag: 'Injury watch', color: 'var(--gold)', time: 'Wed', title: 'Late-run cadence dropping', body: 'Cadence fell 6–8 spm in the final 2 km of your last three runs — an early fatigue signal. Saturday is now strides + easy running, and Friday stays a full rest day.' },
  { tag: 'Milestone', color: 'var(--green)', time: 'Sun', title: '5K projection: 24:10', body: 'Your projected 5K moved from 24:45 to 24:10 over four weeks. The sub-50 10K goal is now rated “likely” — projected 49:20 on race day.' },
]

export const demoLearnings = [
  { label: 'Pacing discipline', pct: 88, note: 'Even splits in 9 of your last 10 runs' },
  { label: 'Aerobic base', pct: 82, note: 'HR drift down 5 weeks straight' },
  { label: 'Recovery habits', pct: 71, note: 'Rest days respected; sleep data would sharpen this' },
  { label: 'Speed endurance', pct: 64, note: '2 more interval sessions to be sure' },
]

export const demoProgressStats = [
  { label: 'Total runs', value: '42', change: '+5 this month' },
  { label: 'Distance', value: '187 km', change: '+23 km this month' },
  { label: 'Avg pace', value: '5:38', change: '−27 s since wk 1' },
  { label: '5K best', value: '24:32', change: 'proj. 24:10' },
]

export const demoMilestones = [
  { title: 'Longest run ever — 12 km', desc: 'Sunday long run', date: '5d ago' },
  { title: '4-week consistency streak', desc: 'Every planned run done', date: '1w ago' },
  { title: '100 km in one month', desc: 'First time', date: '2w ago' },
  { title: '5K personal best — 24:32', desc: 'Tempo test', date: '3w ago' },
]

export interface DemoDay {
  name: string
  num: string
  type: string
  detail: string
  done?: boolean
  today?: boolean
  adapted?: boolean
  reason?: string
}

export const demoWeek: DemoDay[] = [
  { name: 'Mon', num: '30', type: 'Rest', detail: 'Full rest day', done: true },
  { name: 'Tue', num: '01', type: 'Easy', detail: '5 km · 5:45–6:00 /km', done: true },
  { name: 'Wed', num: '02', type: 'Intervals', detail: '6×800 m @ 4:15 /km · 400 m recovery jogs', done: true },
  { name: 'Thu', num: '03', type: 'Recovery', detail: '4 km · very easy, conversational', done: true },
  { name: 'Fri', num: '04', type: 'Tempo', detail: '40 min · 3 km @ 4:55–5:05 /km', today: true, reason: 'Threshold pace improved 8 s/km — this consolidates the gain.' },
  { name: 'Sat', num: '05', type: 'Strides', detail: '3 km easy + 6×20 s strides', adapted: true, reason: 'Cadence dropped late in your last 3 runs — form work instead of volume.' },
  { name: 'Sun', num: '06', type: 'Long run', detail: '13 km · conversational pace', adapted: true, reason: 'Low HR drift last Sunday — extended from 12 km.' },
]

export const workoutTypeColors: Record<string, string> = {
  Rest: 'var(--muted)',
  Easy: 'var(--green)',
  Tempo: 'var(--accent)',
  Recovery: 'var(--blue)',
  Strides: 'var(--purple)',
  'Long run': 'var(--gold)',
  Intervals: 'var(--accent)',
  'Walk-run': 'var(--blue)',
  Fartlek: 'var(--purple)',
  Steady: 'var(--green)',
  Hill: 'var(--gold)',
  Progression: 'var(--accent)',
  'Run-walk': 'var(--blue)',
  Long: 'var(--gold)',
  Walk: 'var(--blue)',
}

export function typeColor(type: string): string {
  return workoutTypeColors[type.split(' ')[0]] ?? workoutTypeColors[type] ?? 'var(--ink)'
}
