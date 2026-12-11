// Domains: the life areas as Home shows them. Each has a status word with one line of why, what
// moves it in the person's own logs ("Under 7 h of sleep → lower energy that day: 4 of 5 times"),
// what is not checked because it is not logged yet (with a one-tap log), and one line of advice
// that cites their data and the app's guide. Home lists the domains the person works on, their
// goals first, eight at most; the rest are added from All domains.
//
//   homeDomains()        the grid: [{id, t, word, cls, line, pull}]
//   domainHead(id)       the top of a domain's page: {word, cls, why, moving, unchecked, advice, gaps}
//   phaseOf(now)         'morning' | 'day' | 'evening'
//   actLogField(f, v)    one tap: today's value for a check-in field
import { state, L, setL, save, toast, liveAreas, FIELDS, fill } from './store.js'
import { slept, days, nums, HABITS, hm, key, addDays, fromKey } from './core.js'
import { runKey } from './run.js'
import { sysScores, SCORE_WORD } from './system.js'
import { LV, LEVERS } from './links.js'
import { kpiWeekModel } from './engine/kpi.js'
import { area } from './engine/areas/index.js'
import { areaPlaysModel } from './engine/playbook.js'
import { person } from './engine/commands.js'

export const DOMAIN_MAX = 8

// the domains everyone has unless they say otherwise, and the ones each goal brings forward
const CORE = ['sleep', 'train', 'fuel', 'focus', 'mood', 'people']
const FOR_GOAL = {
  lean: ['fuel', 'train'], muscle: ['train', 'fuel'], strength: ['train', 'fuel'], fitness: ['train', 'sleep'],
  mind: ['focus', 'learning'], sleep: ['sleep'], mood: ['mood', 'sleep'], social: ['people', 'community'],
  career: ['career', 'focus', 'learning'],
}

// the person's own words for a domain, where the area's name is a mouthful
const NAME = {fuel: 'Food', train: 'Training', ai: 'AI', looks: 'Looks', limits: 'Drinking'}
export const domainName = id => NAME[id] || (area(id) ? area(id).t : id)

/* ---------- which domains ---------- */

const isOn = id => state.areas.includes(id) || liveAreas().some(a => a.id === id)

/** The domains on Home, in order: the goals' domains, the ones being worked on, the core ones. */
export function domainIds() {
  const who = person(), goals = who && Array.isArray(who.objectives) ? who.objectives : []
  const fromGoals = goals.flatMap(g => FOR_GOAL[g] || [])
  const on = [...state.areas, ...liveAreas().map(a => a.id)]
  return [...new Set([...fromGoals, ...on, ...CORE])].filter(id => area(id)).slice(0, DOMAIN_MAX)
}

/* ---------- status ---------- */

// the score a core domain already has on Progress (system.js), by area
const SCORE_OF = {sleep: 'sleep', train: 'move', fuel: 'food', focus: 'focus', mood: 'mind', people: 'people', limits: 'limits'}
const CLS = s => (s >= 65 ? 'good' : s >= 50 ? 'fair' : 'low')

/** {word, cls: 'good' | 'fair' | 'low' | 'none', why} for the last seven days. */
export function domainStatus(id, e = runKey()) {
  const sc = SCORE_OF[id] && sysScores(e).d[SCORE_OF[id]]
  if (sc) return {word: SCORE_WORD(sc.s), cls: CLS(sc.s), why: id === 'fuel' ? proteinWhy(e) || sc.m[0] : sc.m[0], s: sc.s}
  // a newer area: its tracked numbers this week
  const rows = kpiWeekModel().rows.filter(r => listArea(r.id) === id && r.logged)
  if (rows.length) {
    const hits = rows.reduce((s, r) => s + r.hits, 0), logged = rows.reduce((s, r) => s + r.logged, 0), s = Math.round(hits / logged * 100)
    return {word: SCORE_WORD(s), cls: CLS(s), why: `${rows[0].t}: ${rows[0].countTxt.toLowerCase()}`, s}
  }
  return {word: isOn(id) ? 'Not tracked' : 'Off', cls: 'none', why: isOn(id) ? 'Nothing logged for it yet' : 'Not part of your plan yet', s: null}
}
// food's score counts a close day as half, so its line says so too
function proteinWhy(e) {
  const a = days(e, 7).filter(d => d >= state.started).map(d => L(d).protein).filter(v => v !== undefined)
  if (!a.length) return ''
  const hit = a.filter(v => v === 2).length, close = a.filter(v => v === 1).length
  return `Protein hit ${hit} of ${a.length} days${close ? `, close on ${close}` : ''}`
}
// a KPI id → its area (kpiWeekModel rows carry areaT, not the id)
function listArea(kpiId) {
  for (const id of ['career', 'learning', 'ai', 'direction', 'money', 'health', 'comms', 'home', 'leisure', 'community', 'looks', 'limits', 'people', 'mood', 'focus', 'fuel', 'train', 'sleep']) {
    const a = area(id)
    if (a && Array.isArray(a.kpis) && a.kpis.some(k => k.id === kpiId)) return id
  }
  return null
}

/* ---------- what moves it ---------- */

// outcomes, read per day; a number is "low" under the person's own median, a yes/no when false
const OUT = {
  energy: {t: 'lower energy', v: d => L(d).energy ?? null},
  mood: {t: 'lower mood', v: d => L(d).mood ?? null},
  sleepH: {t: 'shorter sleep', v: d => slept(d) || null},
  blocks: {t: 'no focus block', v: d => (L(d).blocks === undefined ? null : L(d).blocks >= 1), yesNo: true},
}
// the lever on its bad side, in plain words
const BAD = {
  sleep: 'Under 7 h of sleep', bed: 'A late night', dry: '3 or more drinks', caf: 'Late caffeine', phone: 'Phone not down on time',
  train: 'No training', out: 'No daylight', people: 'A day without people', calm: 'A stressful day', protein: 'Protein missed', water: 'Too little water',
}
// the lever on its good side, as a habit
const GOOD = {
  sleep: 'Sleeping 7 hours or more', bed: 'Getting to bed on time', dry: 'Keeping to 2 drinks or fewer', caf: 'Stopping caffeine early', phone: 'Putting the phone down on time',
  train: 'Training', out: 'Getting daylight', people: 'Time with people', calm: 'A calmer day before', protein: 'Hitting protein', water: 'Drinking enough water',
}
const BEFORE = new Set(['dry', 'caf', 'phone', 'calm'])   // read from the day before (links.js LV)
const when = (lv, oc) => (oc === 'sleepH' ? 'that night' : BEFORE.has(lv) ? 'the next day' : 'that day')

// which outcomes each domain shows up in, and which levers to test against them
const MOVES = {
  sleep: {oc: ['sleepH'], lv: ['caf', 'phone', 'dry', 'calm', 'train']},
  focus: {oc: ['blocks', 'energy'], lv: ['sleep', 'dry', 'out', 'bed']},
  mood: {oc: ['mood'], lv: ['sleep', 'train', 'people', 'out', 'dry', 'calm']},
  train: {oc: ['energy'], lv: ['sleep', 'dry', 'protein']},
  fuel: {oc: ['energy'], lv: ['protein', 'water', 'sleep']},
  people: {oc: ['mood'], lv: ['people']},
  limits: {oc: ['energy', 'sleepH'], lv: ['dry']},
  career: {oc: ['energy'], lv: ['sleep', 'dry']},
  learning: {oc: ['energy'], lv: ['sleep', 'dry']},
}
const median = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null }

/** The links between a lever and an outcome in the person's last eight weeks, counted plainly.
    A link shows when the lever's bad side came 3 times or more, the outcome was low on 60% of
    those days or more, and on at least 20 points more of them than on the good days.
    → [{lv, oc, to: the lever's domain, txt, n, of}] best first */
export function domainMoves(id, e = runKey()) {
  const spec = MOVES[id]
  if (!spec) return []
  const ds = days(e, 56).filter(d => d >= state.started)
  const out = []
  for (const oc of spec.oc) {
    const O = OUT[oc], vals = ds.map(O.v).filter(v => v !== null)
    if (vals.length < 6) continue
    const mid = O.yesNo ? null : median(vals)
    const low = v => (O.yesNo ? v === false : v < mid)
    for (const lv of spec.lv) {
      let bad = 0, badLow = 0, good = 0, goodLow = 0
      for (const d of ds) {
        const x = LV[lv](d), y = O.v(d)
        if (x === null || y === null) continue
        if (x) { good++; if (low(y)) goodLow++ } else { bad++; if (low(y)) badLow++ }
      }
      if (bad < 3 || good < 3) continue
      const r = badLow / bad, rg = goodLow / good
      if (r < 0.6 || r - rg < 0.2) continue
      out.push({lv, oc, to: LEVERS[lv].area, n: badLow, of: bad, score: (r - rg) * Math.min(bad, 10),
        txt: `${BAD[lv]} → ${O.t} ${when(lv, oc)}: ${badLow} of ${bad} times`})
    }
  }
  // one row per lever, the strongest
  const seen = new Set()
  return out.sort((a, b) => b.score - a.score).filter(x => (seen.has(x.lv) ? false : seen.add(x.lv))).slice(0, 3)
}

/* ---------- not checked ---------- */

// the check-in fields each domain depends on, in plain names
const FIELD_NAME = {caf: 'Caffeine timing', phone: 'Phone down', stress: 'Stress', out: 'Daylight', social: 'Time with people', water: 'Water', veg: 'Veg and fruit', crea: 'Creatine', steps: 'Steps', blocks: 'Focus blocks', drinks: 'Drinks', energy: 'Energy', mood: 'Mood'}
const NEEDS = {
  sleep: ['caf', 'phone', 'stress'], focus: ['blocks', 'out', 'caf'], mood: ['mood', 'stress', 'social', 'out'], train: ['steps', 'energy'],
  fuel: ['veg', 'water', 'crea'], people: ['social'], limits: ['drinks'], career: ['energy'], learning: ['energy'],
}
const loggedLately = (f, e) => days(e, 14).some(d => L(d)[f] !== undefined)

/** The fields a domain depends on that the person has not logged in two weeks, each with its
    answers for a one-tap log: [{f, t, o: [[value, label]], unit?}] */
export function domainUnchecked(id, e = runKey()) {
  const n = nums()
  return (NEEDS[id] || []).filter(f => FIELDS[f] && !loggedLately(f, e)).map(f => {
    const F = FIELDS[f]
    return {f, t: FIELD_NAME[f] || F.t, o: Array.isArray(F.o) ? F.o.map(([v, l]) => [v, fill(String(l), n)]) : null, unit: F.unit || null}
  })
}

/** One tap: today's value for a check-in field. */
export function actLogField(f, v) {
  if (!FIELDS[f]) return
  setL(runKey(), f, v)
  save()
  toast(`${FIELD_NAME[f] || FIELDS[f].t}: logged for today`)
}

/* ---------- advice ---------- */

// the guide's habit and the line of it each domain cites (peak/data.js HABITS, with its source)
const CITE = {sleep: ['sleep', 0], train: ['lift', 0], fuel: ['food', 0], focus: ['phone', 0], mood: ['move', 0], limits: ['limit', 0], people: null}
const plain = h => String(h || '').replace(/<[^>]+>/g, '')

/** One line: what the data says, and what the guide or the best next play adds. */
export function domainAdvice(id, st = domainStatus(id), moves = domainMoves(id)) {
  // the data part names the lever that matters most here, not a line already on the page
  const data = moves.length ? `${GOOD[moves[0].lv]} matters most here for you: when it slips, ${OUT[moves[0].oc].t} follows ${moves[0].n} of ${moves[0].of} times.` : ''
  const c = CITE[id], h = c && HABITS.find(x => x.id === c[0])
  if (h && h.pts && h.pts[c[1]]) return {data, src: plain(h.pts[c[1]]), from: 'From the guide'}
  const play = areaPlaysModel(id).find(p => p.bucket !== 'inPlace')
  if (play) return {data, src: `Next to try: ${play.t}. Evidence ${play.evidence.t.toLowerCase()}.`, from: 'From the guide'}
  return {data, src: '', from: ''}
}

/* ---------- food: what it may be missing ---------- */

/** The nutrients most diets fall short on, what the logs say about each, and where the line
    comes from. → [{t, status: 'ok' | 'low' | 'unknown', line, src}] */
export function foodGaps(e = runKey()) {
  const ds = days(e, 7)
  const veg = ds.map(d => L(d).veg).filter(v => v !== undefined), crea = ds.map(d => L(d).crea).filter(v => v !== undefined)
  const vegOk = veg.filter(v => v >= 2).length, creaOk = crea.filter(v => v === 1).length
  return [
    {t: 'Fibre', status: !veg.length ? 'unknown' : vegOk >= 5 ? 'ok' : 'low',
      line: veg.length ? `4 or more serves of veg and fruit on ${vegOk} of ${veg.length} days. Aim for about 30 g of fibre a day.` : 'Not logged. Aim for about 30 g a day: veg, fruit, legumes, wholegrains.', src: 'Guide: gut health'},
    {t: 'Magnesium', status: 'unknown', line: 'Not tracked. Nuts, seeds, legumes, leafy greens and wholegrains cover it.', src: '41% of 18 to 29-year-old men fall short (ABS 2023)'},
    {t: 'Vitamin D', status: 'unknown', line: 'Not tracked. Worth a supplement only with little sun, or after a low test.', src: 'Guide: creatine and supplements'},
    {t: 'Omega-3', status: 'unknown', line: 'Not tracked. Two serves of fish a week, one of them oily (salmon, sardines, mackerel).', src: 'Heart Foundation and American Heart Association advice'},
    {t: 'Creatine', status: !crea.length ? 'unknown' : creaOk >= 5 ? 'ok' : 'low',
      line: crea.length ? `Taken on ${creaOk} of ${crea.length} days logged. 3 to 5 g a day.` : 'Not logged. 3 to 5 g of creatine monohydrate a day, if you train.', src: 'Strength gains over placebo in meta-analyses'},
  ]
}

/* ---------- the grid and the page head ---------- */

/** The grid on Home: [{id, t, word, cls, line, pull: {dir: 'down' | 'up', t} | null}] */
export function homeDomains(e = runKey()) {
  const named = new Set()   // one domain named as the pull on one card only, so the grid does not repeat itself
  return domainIds().map(id => {
    const st = domainStatus(id, e), mv = domainMoves(id, e).find(x => x.to !== id && !named.has(x.to))
    if (mv) named.add(mv.to)
    let pull = null
    if (mv) {
      // the lever's bad side came on 2 or more of the last 7 days: it is pulling this down now
      const recent = days(e, 7).filter(d => LV[mv.lv](d) === false).length
      pull = recent >= 2 ? {dir: 'down', t: `${domainName(mv.to)} pulls it down`} : {dir: 'up', t: `Helped by ${domainName(mv.to).toLowerCase()}`}
    }
    return {id, t: domainName(id), word: st.word, cls: st.cls, line: pull ? pull.t : st.why, pull}
  })
}

/** The top of a domain's page. */
export function domainHead(id, e = runKey()) {
  if (!area(id)) return null
  const st = domainStatus(id, e), moving = domainMoves(id, e)
  return {
    id, t: domainName(id), word: st.word, cls: st.cls, why: st.why,
    moving: moving.map(x => ({txt: x.txt, to: x.to, toT: domainName(x.to), self: x.to === id})),
    movingNote: moving.length ? 'Goes with, not proof of cause. From your last eight weeks.' : 'Nothing stands out in your logs yet. A few more weeks of check-ins will show what moves it.',
    unchecked: domainUnchecked(id, e),
    advice: domainAdvice(id, st, moving),
    gaps: id === 'fuel' ? foodGaps(e) : null,
  }
}

/* ---------- the time of day ---------- */

/** 'morning' before 11, 'day' to 5 pm, 'evening' after. */
export function phaseOf(now = new Date()) {
  const h = now.getHours()
  return h >= 4 && h < 11 ? 'morning' : h >= 11 && h < 17 ? 'day' : 'evening'
}
export const greeting = p => (p === 'morning' ? 'Good morning' : p === 'day' ? 'Good afternoon' : 'Good evening')
// last night's sleep, for the morning line
export function lastNight(k = runKey()) {
  const h = slept(k)
  return h ? hm(h) : null
}
export const yesterday = k => key(addDays(fromKey(k), -1))
