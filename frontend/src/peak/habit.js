// The habit builder: one habit at a time, built the way the research says habits form.
//
//   - It takes about 66 days of daily repetition, on average, for a behaviour to become automatic,
//     anywhere from 18 to 254, and one missed day does not undo it (Lally et al. 2010). So the
//     builder counts days kept toward 66, never resets a streak to zero, and says so.
//   - A plan of the form "When X, I will Y" roughly doubles follow-through on intentions (d = 0.65
//     across 94 studies: Gollwitzer & Sheeran 2006). So every habit has a cue.
//   - The body clock follows a new sleep time only gradually, at most about an hour a day even with
//     bright morning light (Eastman & Burgess). So a new wake or bed time is reached in 15-minute
//     steps every two days, with daylight first thing, not all at once.
//
// What to build comes from the life map (peak/lifemodel.js): its biggest lever, as a habit, is the
// suggestion, and every habit says which parts of life it feeds. Wake and bed habits mark
// themselves from the sleep log; any other is one tap a day.
//
//   HABIT_PRESETS            the habits on offer, by the map node each one moves
//   suggestHabit()           the map's lever as a habit: {preset, time?, why} | null
//   habitModel(k)            the habit being built, for Home, Coach and its page
//   actStartHabit(opts)      start one; actHabitDay(k, 1 | 0 | null); actStopHabit()
import { state } from './store.js'
import { key, addDays, fromKey, days, clock, dMin } from './util.js'
import { person, setBuild } from './engine/commands.js'
import { lifeGraph, weekFocus } from './domains.js'
import { feedsOf } from './lifemodel.js'

export const AUTOMATIC_DAYS = 66        // Lally 2010: the average; 18 to 254 across people
export const STEP_MIN = 15              // minutes a step moves a wake or bed time
export const STEP_EVERY = 2             // days between steps

export const HABIT_SOURCES = {
  lally2010: {cite: 'Lally et al. 2010, Eur J Social Psychology', url: 'https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit'},
  gollwitzer2006: {cite: 'Gollwitzer & Sheeran 2006, Adv Exp Social Psychology', url: 'https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions'},
  eastman2009: {cite: 'Eastman & Burgess 2009, Sleep Medicine Clinics', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2829880'},
}

// t may hold {time}; kind 'wake' and 'bed' take a clock time; node is the map node it moves
export const HABIT_PRESETS = [
  {id: 'wake', t: 'Wake up at {time}', kind: 'wake', node: 'regular', time: '05:00', cue: 'When my alarm goes, I get up and open the curtains'},
  {id: 'bed', t: 'In bed by {time}', kind: 'bed', node: 'regular', time: '22:30', cue: 'When it is 30 minutes before, the phone goes on charge outside the bedroom'},
  {id: 'phone', t: 'Phone out of the bedroom', kind: 'check', node: 'screens', cue: 'When I brush my teeth, I put the phone on charge in the kitchen'},
  {id: 'out', t: '10 minutes outside before 10 am', kind: 'check', node: 'light', cue: 'After breakfast, I walk around the block'},
  {id: 'walk', t: 'A 10-minute walk after lunch', kind: 'check', node: 'move', cue: 'When I finish lunch, I walk before I sit down again'},
  {id: 'cook', t: 'Cook dinner from whole foods', kind: 'check', node: 'food', cue: 'When I get home, I start dinner before I sit down'},
  {id: 'water', t: 'A glass of water when I wake', kind: 'check', node: 'water', cue: 'When I get up, I drink the glass by my bed'},
  {id: 'caf', t: 'No caffeine after 1 pm', kind: 'check', node: 'caffeine', cue: 'When I want an afternoon coffee, I have water or decaf'},
  {id: 'dry', t: 'No alcohol on weeknights', kind: 'check', node: 'alcohol', cue: 'When I get home on a weeknight, I pour something without alcohol'},
  {id: 'calm', t: '10 minutes switched off', kind: 'check', node: 'unwind', cue: 'After work, I sit for 10 minutes with no screen'},
  {id: 'move', t: '20 push-ups and squats', kind: 'check', node: 'strength', cue: 'When the kettle is on, I do the set'},
  {id: 'read', t: 'Read 20 minutes', kind: 'check', node: 'learn', cue: 'When I get into bed, I read before the light goes off'},
  {id: 'people', t: 'Message or call one person', kind: 'check', node: 'people', cue: 'On my way home, I message someone I have not spoken to this week'},
]

const P = id => HABIT_PRESETS.find(p => p.id === id)
const tclock = t => clock(t, 0).txt
const fill = (t, time) => t.replace('{time}', time ? tclock(time) : '')
// the map node each preset suits best, for the suggestion
const FOR_NODE = {regular: 'bed', sleep: 'bed', screens: 'phone', light: 'out', move: 'walk', food: 'cook', water: 'water', caffeine: 'caf', alcohol: 'dry', unwind: 'calm', strength: 'move', learn: 'read', people: 'people'}

/** The map's biggest lever, as a habit to build: {preset, time?, t, why} | null. */
export function suggestHabit() {
  const f = weekFocus()
  const node = f && f.node, p = P(FOR_NODE[node])
  if (!p) return null
  const time = p.kind === 'bed' ? (state.profile.bed || p.time) : p.kind === 'wake' ? (state.profile.wake || p.time) : undefined
  return {preset: p.id, time, t: fill(p.t, time), why: f.why, node}
}

/** The target on day `d` of a wake or bed habit: from where it started toward the goal, 15
    minutes every two days. → 'HH:MM' */
export function targetOn(b, d) {
  if (!b || b.kind === 'check') return null
  const gap = dMin(b.time, b.from)                       // signed minutes still to move, at the start
  const n = Math.max(0, Math.round((fromKey(d) - fromKey(b.start)) / 864e5))
  const moved = Math.min(Math.abs(gap), Math.floor(n / STEP_EVERY) * STEP_MIN + STEP_MIN)
  return clock(b.from, -Math.sign(gap) * moved).hhmm
}

/** Whether a day was kept: its mark, or for a wake or bed habit what the sleep log says (within
    10 minutes of that day's target). → 1 | 0 | null */
export function keptOn(b, d) {
  if (!b || d < b.start) return null
  if (b.days[d] === 1 || b.days[d] === 0) return b.days[d]
  if (b.kind === 'check') return null
  // the sleep log keeps each night under the morning it ends: day d's wake is in d, its bedtime in d + 1
  const s = state.sleep[b.kind === 'wake' ? d : key(addDays(fromKey(d), 1))], at = s && (b.kind === 'wake' ? s.w : s.b)
  if (!at || !/^\d\d:\d\d$/.test(at)) return null
  // on time: within 15 minutes for waking, 30 for bed, as the app's own "in bed on time"
  return dMin(at, targetOn(b, d)) <= (b.kind === 'wake' ? 15 : 30) ? 1 : 0
}

/** The habit being built, or the one the map suggests: for Home's card, the Coach and its page. */
export function habitModel(k = key(new Date())) {
  const who = person() || {}, b = who.build
  if (!b) return {active: false, suggest: suggestHabit()}
  // -1 when it starts tomorrow (a wake habit begun after the morning's alarm)
  const since = Math.round((fromKey(k) - fromKey(b.start)) / 864e5)
  const all = since < 0 ? [] : days(k, since + 1).reverse()   // every day since the start, oldest first
  const marks = all.map(d => ({k: d, ok: keptOn(b, d)}))
  const kept = marks.filter(m => m.ok === 1).length
  const target = targetOn(b, k)
  const g = lifeGraph(k), node = g.nodes.find(n => n.id === b.node)
  // where a wake or bed time is still moving: today's step and when the goal arrives
  let ramp = null
  if (b.kind !== 'check' && target !== b.time) {
    const left = Math.ceil(Math.abs(dMin(b.time, target)) / STEP_MIN) * STEP_EVERY
    ramp = {today: tclock(target), goal: tclock(b.time), by: addDays(fromKey(k), left).toLocaleDateString('en-AU', {day: 'numeric', month: 'long'})}
  }
  // a wake time earlier than the plan's needs an earlier night, or it costs sleep
  let sleepNote = ''
  if (b.kind === 'wake') {
    const need = 8 * 60, bed = clock(target, need), last = clock(b.time, need)
    const planBed = state.profile.bed
    sleepNote = `For 8 hours of sleep, be in bed by ${bed.txt}${target !== b.time ? ` (${last.txt} once you reach ${tclock(b.time)})` : ''}${planBed && dMin(planBed, last.hhmm) > 15 ? `, earlier than your plan’s ${tclock(planBed)}: an earlier alarm without an earlier night costs sleep, and sleep reaches more of your life than anything else on your map.` : '.'}`
  }
  const today = keptOn(b, k)
  return {
    active: true, b, id: b.id,
    t: fill(b.t, b.time), todayT: target ? fill(b.t, target) : b.t,
    cue: b.cue, kind: b.kind, target, ramp, sleepNote,
    day: since + 1, soon: since < 0, kept, missed: marks.filter(m => m.ok === 0).length,
    of: AUTOMATIC_DAYS, progress: Math.min(1, kept / AUTOMATIC_DAYS),
    today, auto: b.kind !== 'check' && b.days[k] === undefined && today !== null,
    week: days(k, 7).reverse().map(d => ({k: d, ok: d < b.start ? undefined : keptOn(b, d)})),
    month: days(k, 28).reverse().map(d => ({k: d, ok: d < b.start ? undefined : keptOn(b, d)})),
    node: node ? {id: node.id, s: node.s, feeds: feedsOf(g, node.id)} : null,
    note: kept && marks.some(m => m.ok === 0) ? 'A missed day doesn’t reset anything: habits form from the days you keep.' : '',
  }
}

/** Start a habit: a preset (with a time for wake and bed) or your own words, and the cue. */
export function actStartHabit({preset = '', t = '', time = '', cue = '', k = key(new Date())} = {}) {
  const p = P(preset)
  const kind = p ? p.kind : 'check'
  const from = kind === 'wake' ? (state.profile.wake || '07:00') : kind === 'bed' ? (state.profile.bed || '23:00') : undefined
  // a wake habit starts tomorrow once this morning's alarm has gone
  const now = new Date()
  if (kind === 'wake' && k === key(now) && now.getHours() * 60 + now.getMinutes() > dMin(from, '00:00') + (dMin(from, '00:00') < 0 ? 1440 : 0)) k = key(addDays(now, 1))
  const r = setBuild({
    id: p ? p.id : 'own', t: p ? p.t : t, kind, node: p ? p.node : '', start: k,
    cue: cue || (p ? p.cue : ''), time: kind === 'check' ? undefined : (time || p.time), from, days: {},
  })
  return r.build ? {ok: true} : {error: 'Give the habit a name first.'}
}

/** Mark a day kept (1), missed (0) or clear the mark (null). */
export function actHabitDay(k, v) {
  const b = (person() || {}).build
  if (!b) return
  const d = Object.assign({}, b.days)
  if (v === 1 || v === 0) d[k] = v; else delete d[k]
  setBuild(Object.assign({}, b, {days: d}))
}

/** Stop building the current habit. */
export function actStopHabit() { setBuild(null) }

export const presetTitle = (p, time) => fill(p.t, time || p.time)
