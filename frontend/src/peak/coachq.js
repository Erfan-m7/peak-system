// Plain questions the coach answers from the person's own logs, beside the what-ifs: why they are
// tired today, what to eat tonight, how the week is going. Each answer is a headline, two to four
// reasons with their numbers, one thing to do, and where the advice comes from. Nothing here is
// Claude: every line is worked out from the logs and the plan, so it works in the sample too.
//
//   COACH_QS             [{id, q}] the questions offered
//   questionOf(text)     a typed question → an id, or null
//   coachAnswer(id)      → {q, t, points: [text], tip, src} | null
//   actCoachQ(id)        show that answer on Peak (ui.coachQ)
import { state, ui, L, touch, nums, slept, hm, days, key, addDays, fromKey, clock, toMin, HABITS } from './core.js'
import { runKey, MEAL_STEPS } from './run.js'
import { dayPlan } from './char.js'
import { domainMoves, homeDomains, domainName, lifeGraph } from './domains.js'
import { chainsInto, NODES } from './lifemodel.js'
import { person } from './engine/commands.js'
import { vWeekModel } from './week.js'

export const COACH_QS = [
  {id: 'tired', q: 'Why am I tired today?'},
  {id: 'eat', q: 'What should I eat tonight?'},
  {id: 'week', q: 'How is my week going?'},
]

// the words people use for each node of the life map, for "what's holding my … back?"
const MAP_WORDS = [
  ['sleep', /\bsleep/], ['focus', /\benergy|tired|focus|concentrat|attention|alert/], ['mood', /\bmood|happ(y|ier)\b|mental health|depress/],
  ['anxiety', /\banxi|nervous|worr/], ['stress', /\bstress/], ['burnout', /burn(ed)? ?out/], ['motivation', /motivat|drive\b/],
  ['followthrough', /follow.?through|consisten|procrastinat|habit/], ['workmem', /working memory|thinking|reasoning/],
  ['maxstrength', /\bstrength|stronger/], ['muscle', /\bmuscle/], ['fitness', /\bfitness|cardio|stamina|endurance/], ['sugar', /blood sugar|glucose|hba1c/],
  ['physical', /athletic|sport|physical|perform(ance)? in the gym/], ['health', /\bhealth\b|lifespan|live longer/],
  ['learning', /\bmemory|learning|brain|study/], ['skill', /\bskill/], ['work', /\bwork|career|job/],
]
const ASK_MAP = /holding .* back|what (affects|moves|drives|helps|hurts)|how (do|can) i improve|improve my|why is my|what('s| is) (wrong with|dragging)/

/** The map question for a goal: "What's holding my work back?" for the first goal's outcome. */
export function mapQuestion() {
  const who = person(), g0 = who && who.objectives && who.objectives[0]
  const id = {career: 'work', mind: 'learning', sleep: 'sleep', mood: 'mood', social: 'mood', fitness: 'fitness', lean: 'health', muscle: 'muscle', strength: 'maxstrength'}[g0] || 'focus'
  const n = NODES.find(x => x.id === id)
  return {id: 'map:' + id, q: `What's holding my ${n.s.toLowerCase()} back?`}
}

/** A typed question that is one of these, in other words. */
export function questionOf(text) {
  const t = String(text || '').toLowerCase()
  if (ASK_MAP.test(t)) {
    const hit = MAP_WORDS.find(([, re]) => re.test(t))
    if (hit) return 'map:' + hit[0]
  }
  if (/\b(tired|exhausted|drained|sleepy|no energy|low energy|fatigue)/.test(t)) return 'tired'
  if (/\b(eat|dinner|meal|food tonight|cook)\b/.test(t)) return 'eat'
  if (/\b(week|how am i doing|how is it going|progress)\b/.test(t)) return 'week'
  return null
}

// things Peak pulls up rather than answers in words: your path to the goal, your day, your protocols
const CARDS = [
  ['path', /where (should|do) i start|my path|show (me )?(my )?(path|map)|what (moves|matters) most|what should i (do|focus on)/],
  ['day', /\bmy day\b|today'?s plan|\bschedule\b|what'?s next|what('s| is) on today/],
  ['protocols', /\bprotocols?\b|habits? i'?m (building|running)/],
]
/** A typed request for one of the cards Peak pulls up: 'path' | 'day' | 'protocols' | null. */
export const cardOf = text => { const t = String(text || '').toLowerCase().replace(/’/g, "'"); const hit = CARDS.find(([, re]) => re.test(t)); return hit ? hit[0] : null }
/** Pull up a card (or put it away with null), with what was asked. */
export function actPeakCard(id, q = '') {
  ui.peakCard = CARDS.some(([c]) => c === id) ? {id, q: String(q).slice(0, 120)} : null
  touch()
}

export function actCoachQ(id) {
  ui.coachQ = COACH_QS.some(x => x.id === id) || (typeof id === 'string' && NODES.some(n => 'map:' + n.id === id)) ? id : null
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
  if (typeof id === 'string' && id.startsWith('map:')) return state.setup ? mapAnswer(id.slice(4), k) : null
  const Q = COACH_QS.find(x => x.id === id)
  if (!Q || !state.setup) return null
  const a = id === 'tired' ? tired(k) : id === 'eat' ? eat(k) : week()
  return Object.assign({id, q: Q.q}, a)
}

/* ---------- what's holding my … back: from the life map ---------- */
function mapAnswer(id, k) {
  const g = lifeGraph(k), byId = Object.fromEntries(g.nodes.map(n => [n.id, n])), n = byId[id]
  if (!n) return null
  const chains = chainsInto(g, id)
  const points = chains.map(c => {
    const a = byId[c.nodes[0]]
    return `${c.nodes.map(x => byId[x].s).join(' → ')}${a.pull < 0 && a.said ? ` (you said ${a.said.toLowerCase()})` : a.logs ? ' (your logs show it)' : ''}${c.sure === 'strong' ? ': strong evidence all the way.' : c.sure === 'moderate' ? ': moderate evidence.' : '.'}`
  })
  const seen = g.edges.filter(e => e.b === id && e.seen).map(e => `In your logs: ${e.seen.charAt(0).toLowerCase() + e.seen.slice(1)}.`)
  const top = chains[0] && byId[chains[0].nodes[0]]
  const lever = g.lever && byId[g.lever.id]
  return {
    id: 'map:' + id, q: `What's holding my ${n.s.toLowerCase()} back?`,
    t: chains.length ? `Mostly ${top.s.toLowerCase()}${chains[0].nodes.length > 2 ? `, through your ${chains[0].nodes.slice(1, -1).map(x => byId[x].s.toLowerCase()).join(' and ')}` : ', directly'}.` : `Nothing you told me pulls on your ${n.s.toLowerCase()} right now.`,
    points: points.concat(seen).slice(0, 4),
    tip: top ? `Start with ${top.s.toLowerCase()}${lever && lever.id === top.id ? ': it is also your biggest lever overall' : ''}. Open your map and try “What if” on it to see what else would move.` : 'Tell me how you live (Settings › How you live) and I can trace what reaches it.',
    src: chains.length ? 'From the life map: each link is from research, graded by how sure it is (docs/research/performance).' : '',
    map: id,
  }
}

