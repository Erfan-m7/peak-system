// Plain questions the coach answers from the person's own logs, beside the what-ifs: why they are
// tired today, what to eat tonight, how the week is going. Each answer is a headline, two to four
// reasons with their numbers, one thing to do, and where the advice comes from. Nothing here is
// Claude: every line is worked out from the logs and the plan, so it works in the sample too.
//
//   COACH_QS             [{id, q}] the questions offered
//   questionOf(text)     a typed question → an id, or null
//   coachAnswer(id)      → {q, t, points: [text], tip, src} | null
//   actCoachQ(id)        show that answer on Coach (ui.coachQ)
import { state, ui, L, touch, nums, slept, hm, days, key, addDays, fromKey, clock, toMin, HABITS } from './core.js'
import { runKey, MEAL_STEPS } from './run.js'
import { dayPlan } from './char.js'
import { domainMoves, homeDomains, domainName } from './domains.js'
import { vWeekModel } from './week.js'

export const COACH_QS = [
  {id: 'tired', q: 'Why am I tired today?'},
  {id: 'eat', q: 'What should I eat tonight?'},
  {id: 'week', q: 'How is my week going?'},
]

/** A typed question that is one of these, in other words. */
export function questionOf(text) {
  const t = String(text || '').toLowerCase()
  if (/\b(tired|exhausted|drained|sleepy|no energy|low energy|fatigue)/.test(t)) return 'tired'
  if (/\b(eat|dinner|meal|food tonight|cook)\b/.test(t)) return 'eat'
  if (/\b(week|how am i doing|how is it going|progress)\b/.test(t)) return 'week'
  return null
}

export function actCoachQ(id) {
  ui.coachQ = COACH_QS.some(x => x.id === id) ? id : null
  touch()
}

const plain = h => String(h || '').replace(/<[^>]+>/g, '')
const guide = (id, i) => { const h = HABITS.find(x => x.id === id); return h && h.pts && h.pts[i] ? plain(h.pts[i]) : '' }
const avg = a => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : null)
const yest = k => key(addDays(fromKey(k), -1))
const mins = m => `${Math.round(m)} minutes`

/* ---------- why am I tired ---------- */
function tired(k) {
  const n = nums(), y = yest(k), points = []
  const last = slept(k), usual = avg(days(yest(k), 14).map(d => slept(d)).filter(Boolean))
  if (last && usual && usual - last >= 0.33) points.push(`You slept ${hm(last)} last night, ${mins((usual - last) * 60)} under your usual ${hm(usual)}.`)
  else if (last && last < 7) points.push(`You slept ${hm(last)} last night, under 7 hours.`)
  const s = state.sleep[k], planBed = state.profile.bed
  if (s && /^\d\d:\d\d$/.test(s.b || '') && planBed) {
    const late = ((toMin(s.b) - toMin(planBed) + 1440 + 720) % 1440) - 720
    if (late >= 30) points.push(`You went to bed at ${clock(s.b, 0).txt}, ${mins(late)} after your plan’s ${clock(planBed, 0).txt}.`)
  }
  const ly = L(y)
  if (ly.drinks >= 3) points.push(`${ly.drinks} drinks yesterday: alcohol cuts the deep part of sleep even when the hours look fine.`)
  if (ly.caf === 2) points.push(`Caffeine after ${n.coffee.txt} yesterday: it lingers for hours and costs sleep.`)
  if (ly.stress === 3) points.push('A high-stress day yesterday.')
  if (state.lifts[y]) points.push('A training session yesterday: some tiredness the next day is normal.')
  // what the logs say moves energy most
  const mv = domainMoves('energy').find(x => x.oc === 'energy')
  if (mv) points.push(`In your logs: ${mv.txt.charAt(0).toLowerCase() + mv.txt.slice(1)}.`)
  const t = points.length && !/^In your logs/.test(points[0]) ? 'Most likely last night.' : 'Nothing in last night stands out.'
  return {
    t, points: points.slice(0, 4),
    tip: `For now: 10 minutes outside and a glass of water, and no caffeine after ${n.coffee.txt}. Tonight: in bed by ${n.bedTxt}.`,
    src: guide('sleep', 0),
  }
}

/* ---------- what to eat tonight ---------- */
function eat(k) {
  const n = nums(), D = (state.done && state.done[k]) || {}
  let items = []
  try { items = dayPlan(n, k).items } catch { items = [] }
  const meals = items.filter(x => MEAL_STEPS.includes(x.id)), done = meals.filter(x => D[x.id] === 'd')
  const per = n.meal || Math.round(n.protein / 4), sofar = done.length * per, left = Math.max(per, n.protein - sofar)
  const tonight = Math.min(left, Math.round(per * 1.6))
  const points = [`Protein: about ${sofar} g so far from ${done.length} of ${meals.length} meals, out of ${n.protein} g today.`]
  const veg = L(k).veg
  points.push(veg === undefined ? 'Veg and fruit: not logged today. Make half the plate vegetables.' : veg >= 2 ? 'Veg and fruit: on track today.' : 'Veg and fruit: low today, so make half the plate vegetables.')
  const tr = items.find(x => x.id === 'train')
  if (tr && D.train === 'd') points.push('You trained today: add a fist of rice, potatoes or pasta to refuel.')
  else if (tr) points.push(`You train at ${clock(String(Math.floor(tr.m / 60)).padStart(2, '0') + ':' + String(tr.m % 60).padStart(2, '0'), 0).txt}: eat about 2 hours before or soon after.`)
  if (n.kcal) points.push(`Your day’s target is about ${n.kcal.toLocaleString('en')} kcal.`)
  return {
    t: `About ${tonight} g of protein tonight, and half the plate vegetables.`,
    points,
    tip: `For example: a palm-and-a-half of chicken, fish or tofu (about ${Math.round(tonight * 0.75)} g of protein), vegetables, and a glass of milk or a yoghurt for the rest.`,
    src: guide('eat', 0),
  }
}

/* ---------- how is my week going ---------- */
function week() {
  const w = vWeekModel(), ds = homeDomains().filter(d => d.cls !== 'none')
  const points = []
  if (w && w.setup) points.push(`${w.head.c} of ${w.head.t} planned steps done in the last 7 days (${Math.round(w.head.c / Math.max(1, w.head.t) * 100)}%).`)
  const best = ds.filter(d => d.cls === 'good')[0], weak = ds.filter(d => d.cls === 'low' || d.cls === 'fair')[0]
  if (best) points.push(`Going well: ${best.t}, ${best.basis.charAt(0).toLowerCase() + best.basis.slice(1)}.`)
  if (weak) points.push(`Needs attention: ${weak.t}, ${weak.basis.charAt(0).toLowerCase() + weak.basis.slice(1)}.`)
  const pulled = ds.find(d => d.pull)
  if (pulled) points.push(`${pulled.t}: ${pulled.pull.t.charAt(0).toLowerCase() + pulled.pull.t.slice(1)}.`)
  return {
    t: weak ? `A good week, with ${domainName(weak.id).toLowerCase()} the one to watch.` : 'A good week across the board.',
    points,
    tip: weak ? `Open ${weak.t} on Home: it shows what moves it in your logs and one thing to try.` : 'Keep the plan as it is: the coach will suggest a change when your logs show one is worth it.',
    src: '',
  }
}

/** The answer to one of the questions, from today's logs. */
export function coachAnswer(id, k = runKey()) {
  const Q = COACH_QS.find(x => x.id === id)
  if (!Q || !state.setup) return null
  const a = id === 'tired' ? tired(k) : id === 'eat' ? eat(k) : week()
  return Object.assign({id, q: Q.q}, a)
}
