// Domains: the life areas as Home shows them. Each has a status word with one line of why, what
// moves it in the person's own logs ("Under 7 h of sleep → lower energy that day: 4 of 5 times"),
// what is not checked because it is not logged yet (with a one-tap log), and one line of advice
// that cites their data and the app's guide. Home lists the domains the person works on, their
// goals first, eight at most; the rest are added from All domains.
//
//   homeDomains()        the grid: [{id, t, word, cls, basis, pull}]
//   domainHead(id)       the top of a domain's page: {word, cls, why, moving, unchecked, advice, gaps}
//   phaseOf(now)         'morning' | 'day' | 'evening'
//   actLogField(f, v)    one tap: today's value for a check-in field
import { state, L, setL, save, toast, liveAreas, FIELDS, fill } from './store.js'
import { slept, days, nums, HABITS, hm, key, addDays, fromKey } from './core.js'
import { runKey } from './run.js'
import { sysScores, SCORE_WORD } from './system.js'
import { LV, LEVERS } from './links.js'
import { kpiWeekModel, kpiReader } from './engine/kpi.js'
import { area } from './engine/areas/index.js'
import { areaPlaysModel } from './engine/playbook.js'
import { person } from './engine/commands.js'
import { lifeModel, pullOf, answerText, NODES as MAP_NODES } from './lifemodel.js'
import { LIFE_QS } from './engine/person.js'

export const DOMAIN_MAX = 8

// the domains everyone has unless they say otherwise, and the ones each goal brings forward
// Energy and mood is not an area of the plan: it is the outcome most of the links point to, so
// it is a domain of its own, second after the person's goals.
const CORE = ['energy', 'sleep', 'train', 'fuel', 'focus', 'people']
const FOR_GOAL = {
  lean: ['fuel', 'train'], muscle: ['train', 'fuel'], strength: ['train', 'fuel'], fitness: ['train', 'sleep'],
  mind: ['focus', 'learning'], sleep: ['sleep'], mood: ['energy', 'sleep'], social: ['people', 'community'],
  career: ['career', 'focus', 'learning'],
}
export const VIRTUAL = {energy: {t: 'Energy and mood', sub: 'How you feel from day to day: where sleep, food, training and drinking show up'}}
export const isDomain = id => !!(VIRTUAL[id] || area(id))

// the person's own words for a domain, where the area's name is a mouthful
const NAME = {fuel: 'Food', train: 'Training', ai: 'AI', looks: 'Looks', limits: 'Drinking'}
export const domainName = id => (VIRTUAL[id] ? VIRTUAL[id].t : NAME[id] || (area(id) ? area(id).t : id))

/* ---------- which domains ---------- */

const isOn = id => state.areas.includes(id) || liveAreas().some(a => a.id === id)

/** The domains on Home, in order: the goals' domains, the ones being worked on, the core ones. */
export function domainIds(all = false) {
  const who = person(), goals = who && Array.isArray(who.objectives) ? who.objectives : []
  const fromGoals = goals.flatMap(g => FOR_GOAL[g] || [])
  const on = [...state.areas, ...liveAreas().map(a => a.id)]
  // energy and mood second: after the first goal, before the rest, since most links point to it
  const ids = [...new Set([...fromGoals.slice(0, 1), 'energy', ...fromGoals, ...on, ...CORE])].filter(isDomain)
  return all ? ids : ids.slice(0, DOMAIN_MAX)
}

/* ---------- status ---------- */

// the score a core domain already has on Progress (system.js), by area
const SCORE_OF = {sleep: 'sleep', train: 'move', fuel: 'food', focus: 'focus', mood: 'mind', people: 'people', limits: 'limits'}
const CLS = s => (s >= 65 ? 'good' : s >= 50 ? 'fair' : 'low')

/** {word, cls: 'good' | 'fair' | 'low' | 'none', why} for the last seven days. */
export function domainStatus(id, e = runKey()) {
  if (id === 'energy') {
    const d = sysScores(e).d, en = d.energy, mo = d.mind
    const a = k => days(e, 7).filter(x => x >= state.started).map(x => L(x)[k]).filter(v => v !== undefined)
    const ea = a('energy'), ma = a('mood')
    if (!en && !mo) return {word: 'Not tracked', cls: 'none', why: 'Log energy and mood to see this', s: null, short: ''}
    const sc = Math.round(((en ? en.s : mo.s) + (mo ? mo.s : en.s)) / 2), f = v => (v.reduce((x, y) => x + y, 0) / v.length).toFixed(1)
    return {word: SCORE_WORD(sc), cls: CLS(sc), why: [ea.length ? `Energy ${f(ea)} of 5` : '', ma.length ? `mood ${f(ma)} of 5` : ''].filter(Boolean).join(', ') + ' this week', s: sc,
      short: [ea.length ? `Energy ${f(ea)}` : '', ma.length ? `mood ${f(ma)}` : ''].filter(Boolean).join(' · ')}
  }
  const sc = SCORE_OF[id] && sysScores(e).d[SCORE_OF[id]]
  if (sc) return {word: SCORE_WORD(sc.s), cls: CLS(sc.s), why: id === 'fuel' ? proteinWhy(e) || sc.m[0] : sc.m[0], s: sc.s, short: SHORT[id] ? SHORT[id](sc, e) : sc.m[0]}
  // a newer area: its tracked numbers this week
  const rows = kpiWeekModel().rows.filter(r => listArea(r.id) === id && r.logged)
  if (rows.length) {
    const hits = rows.reduce((s, r) => s + r.hits, 0), logged = rows.reduce((s, r) => s + r.logged, 0), s = Math.round(hits / logged * 100)
    return {word: SCORE_WORD(s), cls: CLS(s), why: `${rows[0].t} on ${rows[0].hits} of ${rows[0].logged} ${rows[0].logged === 1 ? 'day' : 'days'} this week`, s,
      short: `${plural1(rows[0].t.replace(/ (done|sent|hit|taken|made)$/i, ''))} ${rows[0].hits} of ${rows[0].logged}`}
  }
  return {word: isOn(id) ? 'Not tracked' : 'Off', cls: 'none', why: isOn(id) ? 'Nothing logged for it yet' : 'Not part of your plan yet', s: null, short: ''}
}
// a status in a few words, for a card on Home
const plural1 = t => t.replace(/(\w+)$/, w => (/(s|ch|sh)$/.test(w) ? w : w + 's'))
const SHORT = {
  sleep: sc => sc.m[0].replace(' average', ' a night'),
  train: sc => sc.m[0].replace(' this week', ''),
  fuel: (sc, e) => { const a = days(e, 7).filter(d => d >= state.started).map(d => L(d).protein).filter(v => v !== undefined); return a.length ? `Protein ${a.filter(v => v === 2).length} of ${a.length} days` : sc.m[0] },
  focus: sc => sc.m[0].replace(/ days$/, ''), mood: sc => sc.m[0], people: sc => sc.m[0], limits: sc => sc.m[0],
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

// outcomes, read per day; a number is "low" under the person's own median, a yes/no when false.
// Each domain is tested only against its own outcome, so a pull on a card always means that
// domain's own number went down.
const OUT = {
  energy: {t: 'lower energy', v: d => L(d).energy ?? null},
  mood: {t: 'lower mood', v: d => L(d).mood ?? null},
  sleepH: {t: 'shorter sleep', v: d => slept(d) || null},
  blocks: {t: 'no focus block', v: d => (L(d).blocks === undefined ? null : L(d).blocks >= 1), yesNo: true},
  protein: {t: 'protein missed', v: d => (L(d).protein === undefined ? null : L(d).protein === 2), yesNo: true},
  drinks: {t: '3 or more drinks', v: d => (L(d).drinks === undefined ? null : L(d).drinks < 3), yesNo: true},
}
// an area's first tracked KPI as its outcome: 'hit' counts as yes, 'miss' as no
function kpiOutcome(id) {
  const a = area(id), k = a && Array.isArray(a.kpis) ? a.kpis[0] : null, read = k ? kpiReader(k.id) : null
  if (!read) return null
  return {t: `${k.t.toLowerCase()} missed`, v: d => { const st = read(d); return st === 'hit' ? true : st === 'miss' ? false : null }, yesNo: true}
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
// the lever as a short cause, for a card: "Pulled down by late nights"
const PULL = {
  sleep: 'short sleep', bed: 'late nights', dry: 'drinking', caf: 'late caffeine', phone: 'late phone use',
  train: 'missed training', out: 'no daylight', people: 'days alone', calm: 'stress', protein: 'missed protein', water: 'too little water',
}
const BEFORE = new Set(['dry', 'caf', 'phone', 'calm'])   // read from the day before (links.js LV)
const when = (lv, oc) => (oc === 'sleepH' ? 'that night' : BEFORE.has(lv) ? 'the next day' : 'that day')

// each domain's own outcome, and the levers to test against it
const MOVES = {
  energy: {oc: ['energy', 'mood'], lv: ['sleep', 'bed', 'dry', 'caf', 'train', 'out', 'people', 'protein', 'water', 'calm']},
  sleep: {oc: ['sleepH'], lv: ['caf', 'phone', 'dry', 'calm', 'train']},
  focus: {oc: ['blocks'], lv: ['sleep', 'bed', 'dry', 'out']},
  mood: {oc: ['mood'], lv: ['sleep', 'train', 'people', 'out', 'dry', 'calm']},
  fuel: {oc: ['protein'], lv: ['sleep', 'dry', 'train']},
  limits: {oc: ['drinks'], lv: ['calm', 'train', 'people']},
  career: {oc: ['kpi'], lv: ['sleep', 'bed', 'dry']},
  learning: {oc: ['kpi'], lv: ['sleep', 'bed', 'dry']},
  ai: {oc: ['kpi'], lv: ['sleep', 'bed', 'dry']},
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
    const O = oc === 'kpi' ? kpiOutcome(id) : OUT[oc]
    if (!O) continue
    const vals = ds.map(O.v).filter(v => v !== null)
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
      out.push({lv, oc, ocT: O.t, to: LEVERS[lv].area, n: badLow, of: bad, score: (r - rg) * Math.min(bad, 10),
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
  energy: ['energy', 'mood', 'stress', 'out', 'social'], sleep: ['caf', 'phone', 'stress'], focus: ['blocks', 'out', 'caf'], mood: ['mood', 'stress', 'social', 'out'], train: ['steps', 'energy'],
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
const CITE = {energy: ['sleep', 0], sleep: ['sleep', 0], train: ['lift', 0], fuel: ['eat', 0], focus: ['phone', 0], mood: ['move', 0], limits: ['limit', 0], people: null}
const plain = h => String(h || '').replace(/<[^>]+>/g, '')

// a domain's own numbers, where no link stands out yet
function ownLine(id, e) {
  if (id === 'fuel') {
    const n = nums()
    return `Your target: ${n.protein} g of protein a day, about ${n.meal} g a meal.`
  }
  return ''
}

/** One line: what the data says, and what the guide or the best next play adds. */
export function domainAdvice(id, moves = domainMoves(id), e = runKey()) {
  // the data part names the lever that matters most here, not a line already on the page
  const data = moves.length ? `${GOOD[moves[0].lv]} matters most here for you: when it slips, ${moves[0].ocT} follows ${moves[0].n} of ${moves[0].of} times.` : ownLine(id, e)
  const c = CITE[id], h = c && HABITS.find(x => x.id === c[0])
  if (h && h.pts && h.pts[c[1]]) return {data, src: plain(h.pts[c[1]]), from: 'From the guide'}
  const play = area(id) ? areaPlaysModel(id).find(p => p.bucket !== 'inPlace') : null
  if (play) return {data, src: `Next to try: ${play.t}. Evidence ${play.evidence.t.toLowerCase()}.`, from: 'From the guide'}
  return {data, src: '', from: ''}
}

/* ---------- food: what it may be missing ---------- */

// the nutrients a log does not answer: a yes or no a day, kept in the day's log under these keys
export const NUTRIENTS = {
  mag: {t: 'Magnesium', short: 'Nuts, seeds, legumes, greens.', ask: 'Nuts, seeds, legumes or greens today?', need: 5, food: 'Nuts, seeds, legumes, leafy greens and wholegrains cover it.', src: '41% of young Australian men fall short (ABS 2023)'},
  vitd: {t: 'Vitamin D', short: 'Sun, or a supplement in winter.', ask: 'Sun, or a supplement, today?', need: 4, food: 'In winter or indoors, a supplement is worth it only after a low test.', src: 'Guide: supplements'},
  omega: {t: 'Omega-3', short: 'Fish twice a week, one oily.', ask: 'Fish today?', need: 2, food: 'Two serves of fish a week, one of them oily (salmon, sardines, mackerel).', src: 'Heart Foundation and American Heart Association advice'},
}

/** One tap: yes (1) or no (0) for a nutrient today. */
export function actLogNutrient(f, v) {
  if (!NUTRIENTS[f]) return
  setL(runKey(), f, v ? 1 : 0)
  save()
  toast(`${NUTRIENTS[f].t}: logged for today`)
}

/** The nutrients most diets fall short on, what the logs say about each, and where the line
    comes from. → [{t, status: 'ok' | 'low' | 'unknown', line, src, ask?: {f, q, today}}] */
export function foodGaps(e = runKey()) {
  const ds = days(e, 7)
  const veg = ds.map(d => L(d).veg).filter(v => v !== undefined), crea = ds.map(d => L(d).crea).filter(v => v !== undefined)
  const vegOk = veg.filter(v => v >= 2).length, creaOk = crea.filter(v => v === 1).length
  const nutrient = f => {
    const N = NUTRIENTS[f], a = ds.map(d => L(d)[f]).filter(v => v !== undefined), yes = a.filter(v => v === 1).length
    return {t: N.t, status: !a.length ? 'unknown' : yes >= N.need ? 'ok' : 'low',
      line: a.length ? `Yes on ${yes} of ${a.length} days logged. ${N.food}` : N.food, src: N.src,
      short: a.length ? `Yes on ${yes} of ${a.length} days.` : N.short, tag: a.length ? `Yes ${yes} of ${a.length} days` : '',
      ask: {f, q: N.ask, today: L(e)[f] === undefined ? null : L(e)[f]}}
  }
  return [
    {t: 'Fibre', status: !veg.length ? 'unknown' : vegOk >= 5 ? 'ok' : 'low', short: veg.length ? `Veg and fruit 4+ serves on ${vegOk} of ${veg.length} days.` : 'Veg, fruit, legumes, wholegrains.',
      line: veg.length ? `4 or more serves of veg and fruit on ${vegOk} of ${veg.length} days. Aim for about 30 g of fibre a day.` : 'Not logged. Aim for about 30 g a day: veg, fruit, legumes, wholegrains.', src: 'Guide: gut health'},
    nutrient('mag'), nutrient('vitd'), nutrient('omega'),
    {t: 'Creatine', status: !crea.length ? 'unknown' : creaOk >= 5 ? 'ok' : 'low', short: crea.length ? `Taken on ${creaOk} of ${crea.length} days.` : '3 to 5 g a day, if you train.',
      line: crea.length ? `Taken on ${creaOk} of ${crea.length} days logged. 3 to 5 g a day.` : 'Not logged. 3 to 5 g of creatine monohydrate a day, if you train.', src: 'Strength gains over placebo in meta-analyses'},
  ]
}

/* ---------- the grid and the page head ---------- */

/** The grid on Home: [{id, t, word, cls, basis: what the word is measured on, pull}]. A pull is
    shown only when a link lowered this domain's own outcome and its cause came on 2 or more of
    the last 7 days; one cause is named on one card only. */
export function homeDomains(e = runKey()) {
  const named = new Set()
  return domainIds(true).map(id => {
    const st = domainStatus(id, e)
    const mv = domainMoves(id, e).find(x => !named.has(x.lv) && days(e, 7).filter(d => LV[x.lv](d) === false).length >= 2)
    if (mv) named.add(mv.lv)
    const pull = mv ? {dir: 'down', t: `Pulled down by ${PULL[mv.lv]}`, short: PULL[mv.lv].charAt(0).toUpperCase() + PULL[mv.lv].slice(1), lv: mv.lv} : null
    return {id, t: domainName(id), word: st.word, cls: st.cls, basis: st.why, short: st.short, pull, days: domainDays(id, e)}
  }).filter(d => d.cls !== 'none').slice(0, DOMAIN_MAX)   // nothing tracked yet: it waits under All domains
}

/** The top of a domain's page. */
export function domainHead(id, e = runKey()) {
  if (!isDomain(id)) return null
  const st = domainStatus(id, e), moving = domainMoves(id, e)
  return {
    id, t: domainName(id), word: st.word, cls: st.cls, why: st.why,
    moving: moving.map(x => ({txt: x.txt, to: x.to, toT: domainName(x.to), self: x.to === id})),
    movingNote: 'Goes with, not proof of cause. From your last eight weeks.',
    unchecked: domainUnchecked(id, e),
    advice: domainAdvice(id, moving, e),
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

/* ---------- the week's focus, and each domain's last seven days ---------- */

// the lever's bad side as things you can count, and the outcome that followed
const BADN = {
  bed: 'late nights', sleep: 'short nights', dry: 'nights with 3 or more drinks', caf: 'days with late caffeine', phone: 'nights the phone stayed out',
  train: 'days without training', out: 'days without daylight', people: 'days alone', calm: 'stressful days', protein: 'days protein was missed', water: 'days short on water',
}
const OCN = {energy: 'a low-energy day', mood: 'a low-mood day', sleepH: 'a shorter night', blocks: 'a day without a focus block', protein: 'a missed protein day', drinks: '3 or more drinks'}
// the habit to keep, as an instruction, for each lever
function focusDo(lv) {
  const n = nums()
  return {
    sleep: 'Sleep 7 hours or more', bed: `Be in bed by ${n.bedTxt}`, dry: 'Keep to 2 drinks or fewer', caf: `No caffeine after ${n.coffee.txt}`,
    phone: `Phone down by ${n.phone.txt}`, train: 'Train on your training days', out: 'Daylight before screens', people: 'See someone in person',
    calm: 'Keep the evening calm', protein: `Hit ${n.protein} g of protein`, water: 'Drink your water',
  }[lv]
}

/** The one habit to work on this week: the lever that most lowered a domain's own outcome in
    the person's logs and slipped on 2 or more of the last 7 days; else none.
    → null | {lv, t: the habit, why: sentence, to: domain id, days: [{k, ok: true | false | null}]} */
// the log levers that measure a habit of the map, and what to do about the ones with no lever
const NODE_LV = {sleep: ['sleep'], sleephours: ['sleep'], regular: ['bed'], alcohol: ['dry'], drinks: ['dry'], caffeine: ['caf'], screens: ['phone'], light: ['out'], nature: ['out'], people: ['people'], protein: ['protein'], water: ['water'], strength: ['train'], volume: ['train'], stress: ['calm']}
const NODE_DO = {
  food: 'Cook one more meal a day from whole foods', move: 'Walk 7,000 steps a day', cardio: 'Two 30-minute runs, rides or swims',
  unwind: '15 minutes switched off each day', learn: 'Learn something new for 20 minutes a day', purpose: 'One hour a day on what matters to you',
  smoke: 'Plan your first smoke-free day', strength: 'Two strength sessions this week',
  motivation: 'One hour a day on what matters to you', sitbreak: 'Stand up and walk for 2 minutes every 20 minutes', volume: 'About 10 hard sets per muscle this week',
  drinks: 'Keep to 7 drinks or fewer this week', nature: 'Two hours in green space this week', sleephours: 'Give yourself 8 hours in bed each night',
}

/** This week's focus: the map's biggest lever (peak/lifemodel.js, from your answers, goals and
    logs), as one habit to keep, why in a sentence (its reach in the research, then your own logs
    where they show it) and the week as dots where a log measures it. With no lever on the map
    (nothing answered and nothing in the logs), the habit that most lowered a part of life in the
    logs and slipped lately. → {lv, node, t, to, why, days} | null */
export function weekFocus(e = runKey()) {
  const g = lifeGraph(e)
  if (g.lever) {
    const node = g.nodes.find(n => n.id === g.lever.id)
    // of the log levers that measure it, the one the logs say most about
    const lvs = NODE_LV[node.id] || []
    let mv = null
    for (const id of domainIds(true)) for (const m of domainMoves(id, e)) if (lvs.includes(m.lv) && (!mv || m.score > mv.score)) mv = Object.assign({id}, m)
    const lv = mv ? mv.lv : lvs[0] || null
    const logs = mv ? ` In your logs, ${mv.n} of your last ${mv.of} ${BADN[mv.lv]} ${mv.n === 1 ? 'was' : 'were'} followed by ${OCN[mv.oc] || mv.ocT}.` : ''
    return {
      lv, node: node.id, t: (lv && !NODE_DO[node.id] ? focusDo(lv) : NODE_DO[node.id] || focusDo(lv)) || node.t,
      to: node.area,
      why: `Your biggest lever is ${node.s.toLowerCase()}${g.lever.said ? ` (${g.lever.said.toLowerCase()})` : ''}. ${g.lever.why}${logs}`,
      days: lv ? days(e, 7).reverse().map(k => ({k, ok: LV[lv](k)})) : null,
    }
  }
  let best = null
  for (const id of domainIds(true)) {
    for (const mv of domainMoves(id, e)) {
      const recent = days(e, 7).filter(d => LV[mv.lv](d) === false).length
      if (recent < 2) continue
      const score = mv.score * (1 + recent / 7)
      if (!best || score > best.score) best = {mv, id, score}
    }
  }
  if (!best) return null
  const {mv, id} = best
  return {
    lv: mv.lv, node: null, t: focusDo(mv.lv), to: id,
    why: `${PULL[mv.lv].charAt(0).toUpperCase() + PULL[mv.lv].slice(1)} drag${/s$/.test(PULL[mv.lv]) ? '' : 's'} your ${domainName(id).toLowerCase()} down. ${mv.n} of your last ${mv.of} ${BADN[mv.lv]} ${mv.n === 1 ? 'was' : 'were'} followed by ${OCN[mv.oc] || mv.ocT}.`,
    days: days(e, 7).reverse().map(k => ({k, ok: LV[mv.lv](k)})),
  }
}

// one domain's day as kept (true), missed (false) or not known (null)
const MARK = {
  energy: d => (L(d).energy === undefined ? null : L(d).energy >= 4),
  sleep: d => (slept(d) ? slept(d) >= 7 : null),
  focus: d => (L(d).blocks === undefined ? null : L(d).blocks >= 1),
  fuel: d => (L(d).protein === undefined ? null : L(d).protein === 2),
  train: d => (state.lifts[d] ? true : L(d).train === undefined ? null : L(d).train !== 'rest' ? true : null),
  mood: d => (L(d).mood === undefined ? null : L(d).mood >= 4),
  people: d => (L(d).social === undefined ? null : L(d).social >= 1),
  limits: d => (L(d).drinks === undefined ? null : L(d).drinks < 3),
}
/** The last seven days of a domain, oldest first: [{k, ok}] (an area's tracked number for the newer ones). */
export function domainDays(id, e = runKey()) {
  let f = MARK[id]
  if (!f) {
    const O = kpiOutcome(id)
    f = O ? O.v : () => null
  }
  return days(e, 7).reverse().map(k => ({k, ok: f(k)}))
}

/* ---------- your life as a graph ---------- */

// the logs' levers and outcomes as nodes of the research graph (peak/lifemodel.js); the app's
// training is the gym program, so it is strength
const LV_NODE = {sleep: 'sleep', bed: 'regular', dry: 'drinks', caf: 'caffeine', phone: 'screens', train: 'strength', out: 'light', people: 'people', protein: 'protein', water: 'water', calm: 'stress'}
// levers whose good side is less of the node: a link from them goes the other way
const LV_LESS = new Set(['dry', 'caf', 'phone', 'calm'])
const OC_NODE = {energy: 'focus', mood: 'mood', sleepH: 'sleep', blocks: 'focus'}
const KPI_NODE = {career: 'work', learning: 'learning'}
const STEP_AREA = {focus: 'focus', fuel: 'fuel', train: 'train', sleep: 'sleep', career: 'career', learning: 'learning', ai: 'career', direction: 'career', week: 'career'}

/** Your life as the research graph, with you over it: your habit answers (person.life) and goals
    from the person, the links your own logs show (domainMoves), today's steps by area and your
    dated goals. → lifeModel()'s {nodes, edges, lever} plus {today: {[area]: [{t, done}]}, goals: [t], answered} */
export function lifeGraph(k = runKey(), plan = null) {
  const who = person() || {}
  const seen = []
  for (const id of Object.keys(MOVES)) {
    for (const mv of domainMoves(id, k)) {
      const a = LV_NODE[mv.lv], b = mv.oc === 'kpi' ? KPI_NODE[id] || null : OC_NODE[mv.oc]
      if (a && b && a !== b && !seen.some(x => x.a === a && x.b === b)) seen.push({a, b, txt: mv.txt, sign: LV_LESS.has(mv.lv) ? -1 : 1, n: mv.n})
    }
  }
  const g = lifeModel({life: who.life || {}, goals: who.objectives || [], seen, goal: who.mapGoal})
  const today = {}
  for (const x of (plan && plan.items) || []) {
    if (x.quiet) continue
    const a = x.id === 'read' ? 'learning' : STEP_AREA[x.show || x.area] || x.area
    ;(today[a] = today[a] || []).push({t: x.label, done: x.st === 'd'})
  }
  for (const n of g.nodes) {
    const x = nodeNow(n.id, k)
    if (x) n.now = x
    // where the logs tell a different story from the answer, the answer the logs point to
    const la = n.habit ? logAnswer(n.habit, k) : null
    if (la && la.ans !== n.ans) n.fromLogs = Object.assign({t: answerText(n.habit, la.ans)}, la)
  }
  return Object.assign(g, {today, goals: engineConfigGoals(), answered: Object.keys(who.life || {}).length})
}

// the last seven days of one log field: its values where logged
const last7 = (k, f) => days(k, 7).map(d => L(d)[f]).filter(v => v !== undefined && v !== null)
const cls3 = (good, fair) => (good ? 'good' : fair ? 'fair' : 'low')
const nDays = n => `${n} ${n === 1 ? 'day' : 'days'}`

/** Your own numbers for a node of the map, from the last seven days: {txt, cls: 'good' | 'fair'
    | 'low'} | null where too little is logged (three days at least). */
export function nodeNow(id, k = runKey()) {
  // the nodes that move with a habit's answer read the same logs
  id = {sleephours: 'sleep', drinks: 'alcohol', volume: 'strength', nature: 'light'}[id] || id
  const avg = a => a.reduce((x, y) => x + y, 0) / a.length
  const count = (f, ok) => { const v = last7(k, f); return v.length >= 3 ? {n: v.filter(ok).length, of: v.length} : null }
  if (id === 'sleep') {
    const h = days(k, 7).map(d => slept(d)).filter(Boolean)
    if (h.length < 3) return null
    const a = avg(h)
    return {txt: `${a.toFixed(1)} h a night`, cls: cls3(a >= 7, a >= 6.5)}
  }
  if (id === 'regular') {
    const v = days(k, 7).map(d => LV.bed(d)).filter(x => x !== null)
    if (v.length < 3) return null
    const n = v.filter(Boolean).length
    return {txt: `In bed on time on ${n} of ${nDays(v.length)}`, cls: cls3(n / v.length >= 0.7, n / v.length >= 0.4)}
  }
  if (id === 'energy' || id === 'mood') {
    const v = last7(k, id)
    if (v.length < 3) return null
    const a = avg(v)
    return {txt: `${a.toFixed(1)} of 5 on average`, cls: cls3(a >= 3.8, a >= 3)}
  }
  if (id === 'stress') {
    const v = last7(k, 'stress')
    if (v.length < 3) return null
    const high = v.filter(x => x === 3).length
    return {txt: `High on ${nDays(high)} of ${v.length}`, cls: cls3(high === 0, high <= 2)}
  }
  if (id === 'alcohol') {
    const v = last7(k, 'drinks')
    if (v.length < 3) return null
    const n = v.reduce((x, y) => x + y, 0)
    return {txt: `${n} ${n === 1 ? 'drink' : 'drinks'} in 7 days`, cls: cls3(n <= 3, n <= 7)}
  }
  const C = {
    focus: ['blocks', v => v >= 1, 'A focus block on'], move: ['steps', v => v >= 3, '7,000+ steps on'],
    caffeine: ['caf', v => v !== 2, 'Caffeine stopped in time on'], screens: ['phone', v => v === 1, 'Phone down on time on'],
    light: ['out', v => v >= 1, 'Daylight on'], people: ['social', v => v >= 1, 'Time with people on'],
    protein: ['protein', v => v === 2, 'Protein hit on'], food: ['veg', v => v >= 2, '4+ serves of veg and fruit on'],
  }[id]
  if (C) {
    const c = count(C[0], C[1])
    return c ? {txt: `${C[2]} ${c.n} of ${nDays(c.of)}`, cls: cls3(c.n / c.of >= 0.7, c.n / c.of >= 0.4)} : null
  }
  if (id === 'strength' || id === 'cardio') {
    const want = id === 'strength' ? ['lift'] : ['cardio', 'sport']
    const n = days(k, 7).filter(d => want.includes(L(d).train) || (id === 'strength' && L(d).train === undefined && state.lifts[d])).length
    return n || last7(k, 'train').length >= 3 ? {txt: `${n} ${id === 'strength' ? 'strength' : 'cardio'} ${n === 1 ? 'session' : 'sessions'} in 7 days`, cls: cls3(n >= 2, n >= 1)} : null
  }
  return null
}
// the dated goals of the running plan (Direction), stretch ones last
function engineConfigGoals() {
  try {
    const c = state.engine && state.engine.config, d = c && c.areas && c.areas.direction
    return (d && Array.isArray(d.goals) ? d.goals : []).filter(g => g && g.t).sort((a, b) => Number(!!a.stretch) - Number(!!b.stretch)).map(g => g.t)
  } catch { return [] }
}

// the map node each habit question answers, for its short name
const NODE_OF_Q = Object.fromEntries(MAP_NODES.filter(n => n.habit).map(n => [n.habit, n]))

/** How the habit answers changed since the first entry of the history: [{id, t, from, to, better}]
    with `since` (the first entry's date, for a heading); empty when they have not changed. */
export function lifeChanges() {
  const who = person() || {}, log = Array.isArray(who.lifeLog) ? who.lifeLog : []
  const out = []
  if (log.length < 2) return Object.assign(out, {since: ''})
  const a = log[0].life || {}, b = who.life || log[log.length - 1].life || {}
  // a habit that is not theirs (no alcohol, never smoked) ranks above every answer that is
  const rank = (q, v) => { const p = pullOf(q, v); return p === null ? 2 : p }
  for (const q of LIFE_QS) {
    if (!a[q.id] || !b[q.id] || a[q.id] === b[q.id]) continue
    const T = v => (q.o.find(([id]) => id === v) || [v, v])[1]
    const node = NODE_OF_Q[q.id]
    out.push({id: q.id, t: node ? node.s : q.t, from: T(a[q.id]), to: T(b[q.id]), better: rank(q.id, b[q.id]) > rank(q.id, a[q.id])})
  }
  return Object.assign(out, {since: fromKey(log[0].d).toLocaleDateString('en-AU', {day: 'numeric', month: 'long'})})
}

/** The answer to a habit question that the last seven days of logs point to, where at least five
    days are logged and the logs can tell: {ans, why} | null. Shown beside an answer that differs,
    with one tap to take it (Life map, a node's panel). */
export function logAnswer(q, k = runKey()) {
  const ds = days(k, 7)
  const vals = f => ds.map(d => L(d)[f]).filter(v => v !== undefined && v !== null)
  const share = (f, ok) => { const v = vals(f); return v.length >= 5 ? v.filter(ok).length / v.length : null }
  if (q === 'sleep') {
    const h = ds.map(d => slept(d)).filter(Boolean)
    if (h.length < 5) return null
    const a = h.reduce((x, y) => x + y, 0) / h.length
    return {ans: a < 6 ? 'u6' : a < 7 ? '6' : a < 8 ? '7' : '8', why: `${a.toFixed(1)} h a night`}
  }
  if (q === 'bedtime') {
    const b = ds.map(d => state.sleep[d] && /^\d\d:\d\d$/.test(state.sleep[d].b || '') ? state.sleep[d].b : null).filter(Boolean)
    if (b.length < 5) return null
    // minutes from noon, so 23:30 and 00:30 are an hour apart
    const m = b.map(t => { const [h, mi] = t.split(':').map(Number); return ((h * 60 + mi) - 720 + 1440) % 1440 })
    const mean = m.reduce((x, y) => x + y, 0) / m.length
    const sd = Math.sqrt(m.reduce((x, y) => x + (y - mean) ** 2, 0) / m.length)
    return {ans: sd <= 30 ? 'same' : sd <= 60 ? 'some' : 'varies', why: `your bedtime moved by about ${Math.round(sd)} minutes from night to night`}
  }
  if (q === 'drink') {
    const v = vals('drinks')
    if (v.length < 5) return null
    const n = v.reduce((x, y) => x + y, 0)
    return {ans: n === 0 ? 'none' : n <= 7 ? 'few' : n <= 14 ? 'some' : 'lots', why: `${n} ${n === 1 ? 'drink' : 'drinks'} in 7 days`}
  }
  if (q === 'phone') {
    const r = share('phone', v => v === 1)
    return r === null ? null : {ans: r >= 0.7 ? 'rare' : r >= 0.4 ? 'some' : 'most', why: `phone down on time on ${Math.round(r * 100)}% of nights`}
  }
  if (q === 'people') {
    const v = vals('social')
    if (v.length < 5) return null
    const n = v.filter(x => x >= 1).length
    return {ans: n >= 4 ? 'often' : n >= 1 ? 'week' : 'rare', why: `time with people on ${n} of ${v.length} days`}
  }
  if (q === 'move') {
    const v = vals('steps')
    if (v.length < 5) return null
    const a = v.reduce((x, y) => x + y, 0) / v.length
    return {ans: a < 1.6 ? 'sit' : a < 3 ? 'some' : 'feet', why: a < 1.6 ? 'mostly under 5,000 steps' : a < 3 ? 'about 5,000–7,000 steps' : '7,000+ steps most days'}
  }
  if (q === 'strength' || q === 'cardio') {
    const v = vals('train')
    if (v.length < 5 && !(q === 'strength' && ds.some(d => state.lifts[d]))) return null
    const want = q === 'strength' ? ['lift'] : ['cardio', 'sport']
    const n = ds.filter(d => want.includes(L(d).train) || (q === 'strength' && L(d).train === undefined && state.lifts[d])).length
    return {ans: n === 0 ? 'none' : n === 1 ? 'some' : 'often', why: `${n} ${q === 'strength' ? 'strength' : 'cardio'} ${n === 1 ? 'session' : 'sessions'} in 7 days`}
  }
  if (q === 'stress') {
    const v = vals('stress')
    if (v.length < 5) return null
    const a = v.reduce((x, y) => x + y, 0) / v.length
    return {ans: a < 1.6 ? 'low' : a < 2.4 ? 'some' : 'high', why: `stress ${a < 1.6 ? 'mostly low' : a < 2.4 ? 'mostly some' : 'mostly high'} over ${v.length} days`}
  }
  return null
}

