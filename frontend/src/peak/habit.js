// Protocols: an operating manual for the body and the day, ranked for you by your life map.
//
// A protocol is a simple, repeatable thing to do with a dose and a reason: daylight within an hour
// of waking, the last coffee nine hours before bed, strength training twice a week. The library is
// grouped by the parts of a day the research covers (sleep, light, movement, stress, food, focus
// and learning, people and purpose). Each protocol gives the steps, the dose, the mechanism in a
// line, how sure the research is and, where a popular version goes further than the evidence, a
// caveat (docs/research/protocols-review.md reviews the popular protocols against the research).
//
// The library is ranked by the life map (peak/lifemodel.js): your biggest lever first, then the
// habits pulling the wrong way, so you start with what matters most for you. Up to three run at
// once, each built as the research says habits form:
//
//   - About 66 days of daily repetition to become automatic, 18 to 254, and one missed day does
//     not undo it (Lally et al. 2010): days kept count toward 66 and nothing ever resets.
//   - A "when X, I will Y" plan: d = 0.65 on following through across 94 studies (Gollwitzer &
//     Sheeran 2006): every protocol has a cue.
//   - The body clock follows a new sleep time only gradually, about an hour a day at most with
//     morning light (Eastman & Burgess 2009): a wake or bed time moves 15 minutes every two days.
//
// Wake and bed protocols mark themselves from the sleep log, and several others from the day's
// log (daylight, caffeine, phone, protein, people, drinks); the rest are one tap a day.
//
//   PROTOCOLS, AREAS          the library
//   rankedProtocols()         the library in your order, each with why it ranks where it does
//   protocolsModel(k)         the protocols you run, for Home, the Coach and the page
//   actStartProtocol(id, o)   start one (three at most); actProtocolDay(id, k, v); actStopProtocol(id)
import { state, L } from './store.js'
import { key, addDays, fromKey, days, clock, dMin } from './util.js'
import { person, setProtocols } from './engine/commands.js'
import { lifeGraph } from './domains.js'
import { feedsOf, SOURCES as MAP_SOURCES } from './lifemodel.js'
import { PROTOCOLS_MAX } from './engine/person.js'

export const AUTOMATIC_DAYS = 66        // Lally 2010: the average; 18 to 254 across people
export const STEP_MIN = 15              // minutes a step moves a wake or bed time
export const STEP_EVERY = 2             // days between steps
export {PROTOCOLS_MAX}

export const SOURCES = Object.assign({}, MAP_SOURCES, {
  lally2010: {cite: 'Lally et al. 2010, Eur J Social Psychology', url: 'https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit'},
  gollwitzer2006: {cite: 'Gollwitzer & Sheeran 2006, Adv Exp Social Psychology', url: 'https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions'},
  eastman2009: {cite: 'Eastman & Burgess 2009, Sleep Medicine Clinics', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2829880'},
  balban2023: {cite: 'Balban et al. 2023, Cell Reports Medicine', url: 'https://pubmed.ncbi.nlm.nih.gov/36630953/'},
  nidra2023: {cite: 'Integrative review of yoga nidra, 2023', url: 'https://pubmed.ncbi.nlm.nih.gov/37489597/'},
  soberg2021: {cite: 'Søberg et al. 2021, Cell Reports Medicine', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8561167'},
  roberts2015: {cite: 'Roberts et al. 2015, Journal of Physiology', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4594298'},
  laukkanen2015: {cite: 'Laukkanen et al. 2015, JAMA Internal Medicine', url: 'https://pubmed.ncbi.nlm.nih.gov/25705824/'},
  dunlosky2013: {cite: 'Dunlosky et al. 2013, Psych Science in the Public Interest', url: 'https://www.psychologicalscience.org/journals/pspi/1529100612453266/'},
  grandner: {cite: 'Grandner, University of Arizona, on delaying caffeine', url: 'https://psychiatry.arizona.edu/node/1960'},
})

export const AREAS = [
  {id: 'sleep', t: 'Sleep'}, {id: 'light', t: 'Light'}, {id: 'move', t: 'Movement'}, {id: 'stress', t: 'Stress'},
  {id: 'food', t: 'Food and drink'}, {id: 'focus', t: 'Focus and learning'}, {id: 'people', t: 'People and purpose'},
]
export const GRADE_WORD = {strong: 'Strong evidence', moderate: 'Moderate evidence', emerging: 'Early evidence'}

// kind 'wake' and 'bed' take a clock time; t may hold {time}. node: the life-map node it moves
// ('' where the research is too thin to draw a link). auto: a log field that marks a day kept.
const P = (id, area, t, o) => Object.assign({id, area, t, kind: 'check', node: '', src: []}, o)
export const PROTOCOLS = [
  // sleep
  P('wake', 'sleep', 'Wake up at {time}, every day', {kind: 'wake', node: 'regular', time: '06:30', grade: 'moderate', src: ['windred2024', 'eastman2009'],
    dose: 'The same time seven days a week, weekends included. To move it, 15 minutes every two days.',
    why: 'A fixed wake time anchors the body clock; regular sleep times predicted lower mortality better than sleep length did.',
    cue: 'When my alarm goes, I get up and open the curtains'}),
  P('bed', 'sleep', 'In bed by {time}', {kind: 'bed', node: 'regular', time: '22:30', grade: 'moderate', src: ['windred2024', 'fang2021'],
    dose: 'The same bedtime most nights, within 30 minutes; eight hours before your wake time.',
    why: 'Bedtimes that wander went with more depressive symptoms, about as much as short sleep.',
    cue: 'When it is 30 minutes before, the phone goes on charge outside the bedroom'}),
  P('caf', 'sleep', 'Last caffeine 9 hours before bed', {node: 'caffeine', grade: 'strong', src: ['gardiner2023', 'grandner'], auto: ['caf', v => v !== 2],
    dose: 'For an 11 pm bedtime, no coffee after 2 pm. Tea is gentler; pre-workout drinks need longer.',
    why: 'Caffeine blocks the sleep pressure molecule, adenosine, for hours: on average it cost 45 minutes of sleep.',
    caveat: 'The popular advice to delay the first coffee 90–120 minutes after waking has no trials behind it. The evening cut-off does.',
    cue: 'When I want an afternoon coffee, I have water or decaf'}),
  P('dark', 'sleep', 'Dim the lights and screens in the last hour', {node: 'screens', grade: 'emerging', src: ['didikoglu2023'],
    dose: 'Overhead lights off, lamps low, screens dimmed or away for the hour before bed.',
    why: 'Bright light late in the evening delays the body clock and went with taking longer to fall asleep.',
    cue: 'When I finish dinner, I switch to lamps'}),
  P('nsdr', 'sleep', '10–20 minutes of deep rest', {node: 'unwind', grade: 'emerging', src: ['nidra2023', 'rusch2019'],
    dose: 'A guided yoga nidra or body-scan recording, lying down, once a day, often after lunch.',
    why: 'Guided deep relaxation lowered stress and helped sleep in small trials.',
    caveat: 'Often called non-sleep deep rest. The trials are small; it is not a replacement for sleep.',
    cue: 'After lunch, I lie down with a 10-minute recording'}),
  // light
  P('morning', 'light', 'Daylight within an hour of waking', {node: 'light', grade: 'moderate', src: ['burns2021', 'didikoglu2023'], auto: ['out', v => v >= 1],
    dose: '10 minutes outside on a bright morning, 20–30 when it is cloudy. No sunglasses, never look at the sun.',
    why: 'Morning light sets the body clock earlier, cuts morning sleepiness and went with better mood and sleep.',
    caveat: 'The exact minutes are a rule of thumb: what is measured is that more daylight, earlier, helps.',
    cue: 'After breakfast, I walk around the block'}),
  P('nature', 'light', 'Two hours a week in nature', {node: 'nature', grade: 'moderate', src: ['white2019'],
    dose: '120 minutes a week in a park, the bush or by the water, in one visit or several.',
    why: 'People with two hours a week in nature reported better health and wellbeing; less than that showed no gain.',
    cue: 'On Saturday morning, I walk somewhere green'}),
  // movement
  P('strength', 'move', 'Strength training, 2–3 times a week', {node: 'strength', grade: 'strong', src: ['momma2022', 'morton2018', 'gordon2018'], auto: ['train', v => v === 'lift'],
    dose: '30–60 minutes a week is where most of the benefit is. Every major muscle group, close to failure.',
    why: 'Builds muscle and strength, lowered depressive symptoms in trials and went with a 10–17% lower risk of death.',
    cue: 'On Monday and Thursday after work, I go straight to the gym'}),
  P('cardio', 'move', 'Cardio 150 minutes a week', {node: 'cardio', grade: 'strong', src: ['milanovic2015', 'noetel2024', 'kredlow2015'], auto: ['train', v => v === 'cardio' || v === 'sport'],
    dose: 'Mostly easy, at a pace you can talk at, plus one harder interval session.',
    why: 'Raises fitness (VO2max), the strongest single predictor of a long life, and improves mood and sleep.',
    cue: 'Before work on Tuesday, Wednesday and Saturday, I run or ride'}),
  P('steps', 'move', '7,000–10,000 steps a day', {node: 'move', grade: 'moderate', src: ['paluch2022', 'ekelund2016'], auto: ['steps', v => v >= 3],
    dose: 'Spread through the day; a walk after meals is an easy way in.',
    why: 'More daily steps went with a lower risk of death, levelling off at 8,000–10,000 under 60.',
    cue: 'When I finish lunch, I walk before I sit down again'}),
  P('cold', 'move', 'Cold water, 1–3 minutes', {grade: 'emerging', src: ['soberg2021', 'roberts2015'],
    dose: 'A cold shower or plunge, a few times a week. Never alone in open water.',
    why: 'Winter swimmers handled cold better and burned more energy in it than others.',
    caveat: 'The widely quoted 11 minutes a week is what a handful of experienced swimmers already did, not a tested dose. Cold water straight after strength training blunted muscle gains over 12 weeks: keep it to other days.',
    cue: 'At the end of my morning shower, I turn it cold'}),
  P('sauna', 'move', 'Sauna, 2–4 times a week', {grade: 'moderate', src: ['laukkanen2015'],
    dose: '15–20 minutes at a time, with water, never after drinking.',
    why: 'Finnish men who used a sauna 4–7 times a week had lower cardiovascular and overall death rates.',
    caveat: 'An observational study of Finnish men: it shows who lived longer, not that the sauna caused it.',
    cue: 'After my Sunday training, I sit in the sauna'}),
  // stress
  P('sigh', 'stress', 'Cyclic sighing, 5 minutes a day', {node: 'unwind', grade: 'emerging', src: ['balban2023'],
    dose: 'Two breaths in through the nose, the second topping up the first, then a long slow breath out. Repeat for 5 minutes.',
    why: 'In a month-long trial, 5 minutes a day improved mood more than the same time of mindfulness meditation.',
    caveat: 'One trial of 111 people, mostly healthy, measured by questionnaires and wearables.',
    cue: 'When I sit down at my desk, I do five minutes before I open email'}),
  P('calm', 'stress', '10 minutes switched off', {node: 'unwind', grade: 'moderate', src: ['goyal2014'],
    dose: 'A walk without a phone, meditation or a hobby, every day.',
    why: 'Meditation programmes brought small, lasting drops in anxiety and depression across 47 trials.',
    cue: 'After work, I sit for 10 minutes with no screen'}),
  P('phone', 'stress', 'Phone out of the bedroom', {node: 'screens', grade: 'emerging', src: ['castelo2025', 'hunt2018'], auto: ['phone', v => v === 1],
    dose: 'It charges in another room overnight. An alarm clock does the waking.',
    why: 'Less phone time improved attention and wellbeing in trials; screens at night cost sleep.',
    cue: 'When I brush my teeth, I put the phone on charge in the kitchen'}),
  // food and drink
  P('cook', 'food', 'Cook from whole foods', {node: 'food', grade: 'strong', src: ['hall2019', 'afshin2019', 'lassale2019'],
    dose: 'Most meals from things that were plants or animals recently: vegetables, fruit, whole grains, beans, fish, eggs, meat.',
    why: 'On ultra-processed food people ate 508 kcal a day more; poor diet was linked to 11 million deaths a year.',
    cue: 'When I get home, I start dinner before I sit down'}),
  P('protein', 'food', 'Protein at every meal', {node: 'protein', grade: 'strong', src: ['morton2018', 'weigle2005'], auto: ['protein', v => v === 2],
    dose: 'About 1.6 g per kg of body weight a day, spread over 3–4 meals.',
    why: 'Adds to the muscle training builds, and keeps hunger down.',
    cue: 'When I plan a meal, I start with the protein'}),
  P('veg', 'food', 'Fruit and vegetables at every meal', {node: 'food', grade: 'moderate', src: ['mujcic2016', 'appel1997'], auto: ['veg', v => v >= 2],
    dose: 'Five portions a day at least; up to eight still helped.',
    why: 'Lowered blood pressure in a feeding trial; more portions went with higher life satisfaction.',
    cue: 'When I fill my plate, half of it is vegetables'}),
  P('water', 'food', 'Water through the day', {node: 'water', grade: 'emerging', src: ['wittbrodt2018'],
    dose: 'A glass when you wake and with each meal; more when you train or it is hot.',
    why: 'Losing 2% of body weight as water impaired attention.',
    cue: 'When I get up, I drink the glass by my bed'}),
  P('dry', 'food', 'Alcohol-free weeknights', {node: 'drinks', grade: 'strong', src: ['gardiner2025', 'zhao2023'], auto: ['drinks', v => v === 0],
    dose: 'No drinks Sunday to Thursday; fewer than two on any night.',
    why: 'About two drinks already disrupt REM sleep, and light drinking did not lower the risk of death.',
    cue: 'When I get home on a weeknight, I pour something without alcohol'}),
  P('smokefree', 'food', 'A smoke-free day', {node: 'smoke', grade: 'strong', src: ['doll2004', 'taylor2014'],
    dose: 'One day at a time, with a quit line or nicotine replacement: they make quitting far more likely.',
    why: 'Stopping by 30 avoided almost all of the ten years smokers lost; people who quit felt less anxious.',
    cue: 'When I want a cigarette, I walk for five minutes first'}),
  // focus and learning
  P('test', 'focus', 'Test yourself instead of rereading', {node: 'selftest', grade: 'strong', src: ['dunlosky2013'],
    dose: 'Close the book and write down what you remember; come back to it in a few days.',
    why: 'Practice testing and spacing were the two study techniques rated most useful; rereading and highlighting were not.',
    cue: 'When I finish a section, I write what I remember before I go on'}),
  P('learn', 'focus', 'Learn something new for 20 minutes', {node: 'learn', grade: 'moderate', src: ['livingston2024'],
    dose: 'Something that stretches you, most days.',
    why: 'Keeping the mind challenged builds a reserve against decline; less education is one of 14 dementia risks.',
    cue: 'When I get into bed, I read before the light goes off'}),
  // people and purpose
  P('people', 'people', 'Reach out to one person a day', {node: 'people', grade: 'moderate', src: ['holtlunstad2010', 'sun2020'], auto: ['social', v => v >= 1],
    dose: 'A message, a call or, best, time in person.',
    why: 'Strong social ties went with 50% better odds of survival; more conversation went with happier moments.',
    cue: 'On my way home, I message someone I have not spoken to this week'}),
  P('purpose', 'people', 'One hour on what matters most', {node: 'motivation', grade: 'moderate', src: ['alimujiang2019'],
    dose: 'The thing you would regret not doing, first, before the day fills.',
    why: 'Over-50s with the least purpose in life died at 2.4 times the rate of those with the most.',
    cue: 'When I sit down in the morning, I start with the one thing'}),
]

const byId = id => PROTOCOLS.find(p => p.id === id)
const tclock = t => clock(t, 0).txt
const fill = (t, time) => t.replace('{time}', time ? tclock(time) : '')
const timeFor = p => (p && p.kind === 'bed' ? (state.profile.bed || p.time) : p && p.kind === 'wake' ? (state.profile.wake || p.time) : undefined)
export const protocolTitle = (p, time) => fill(p.t, time || timeFor(p) || p.time)

/** The library in your order: the map's biggest lever first, then the habits pulling the wrong
    way (hardest first), then the ones your logs show, then the rest; protocols off the map last.
    → [{...protocol, rank: 'lever' | 'drag' | 'logs' | 'fine' | 'good' | 'off', forYou, feeds, running}] */
export function rankedProtocols(g = lifeGraph()) {
  const running = new Set(((person() || {}).protocols || []).map(b => b.id))
  const lever = g.lever && g.lever.id
  return PROTOCOLS.map((p, i) => {
    const n = g.nodes.find(x => x.id === p.node)
    // a habit you said you don't have (no alcohol, never smoked, no caffeine) leaves its protocol out
    if (p.node && !n && ['alcohol', 'smoke', 'caffeine'].includes(p.node)) return null
    const rank = !p.node || !n ? 'off' : n.id === lever ? 'lever' : n.pull < 0 ? 'drag' : n.logs ? 'logs' : n.pull > 0 ? 'good' : 'fine'
    // within a rank, the ones that reach your goal hardest first
    const order = {lever: 0, drag: 1, logs: 2, fine: 3, good: 4, off: 5}[rank] * 100 + (n ? n.pull * 10 : 0) - (n && n.toGoal ? Math.min(9, n.toGoal * 10) : 0) + i / 100
    const forYou = {lever: 'Your biggest lever', drag: n && n.said ? `You said ${n.said.toLowerCase()}` : 'Pulls the wrong way for you', logs: 'Your logs show it pulling the wrong way',
      fine: n && n.toGoal ? 'Reaches your goal' : '', good: 'Already working for you', off: 'Not on your map: the research is too early for a link'}[rank]
    return Object.assign({}, p, {rank, order, forYou, feeds: n ? feedsOf(g, n.id) : [], running: running.has(p.id)})
  }).filter(Boolean).sort((a, b) => a.order - b.order)
}

/** The target on day `d` of a wake or bed protocol: from where it started toward the goal, 15
    minutes every two days. → 'HH:MM' */
export function targetOn(b, d) {
  if (!b || b.kind === 'check') return null
  const gap = dMin(b.time, b.from)
  const n = Math.max(0, Math.round((fromKey(d) - fromKey(b.start)) / 864e5))
  const moved = Math.min(Math.abs(gap), Math.floor(n / STEP_EVERY) * STEP_MIN + STEP_MIN)
  return clock(b.from, -Math.sign(gap) * moved).hhmm
}

/** Whether a day was kept: its mark, else the sleep log (wake and bed: within 15 or 30 minutes of
    that day's target) or the day's log (protocols with an `auto` field). → 1 | 0 | null */
export function keptOn(b, d) {
  if (!b || d < b.start) return null
  if (b.days[d] === 1 || b.days[d] === 0) return b.days[d]
  if (b.kind === 'check') {
    const p = byId(b.id), a = p && p.auto
    if (!a) return null
    const v = L(d)[a[0]]
    return v === undefined || v === null ? null : a[1](v) ? 1 : 0
  }
  // the sleep log keeps each night under the morning it ends: day d's wake is in d, its bedtime in d + 1
  const s = state.sleep[b.kind === 'wake' ? d : key(addDays(fromKey(d), 1))], at = s && (b.kind === 'wake' ? s.w : s.b)
  if (!at || !/^\d\d:\d\d$/.test(at)) return null
  return dMin(at, targetOn(b, d)) <= (b.kind === 'wake' ? 15 : 30) ? 1 : 0
}

// one running protocol, for its card and its page
function runModel(b, k, g) {
  const p = byId(b.id)
  const since = Math.round((fromKey(k) - fromKey(b.start)) / 864e5)        // -1: starts tomorrow
  const all = since < 0 ? [] : days(k, since + 1).reverse()
  const marks = all.map(d => ({k: d, ok: keptOn(b, d)}))
  const kept = marks.filter(m => m.ok === 1).length
  const target = targetOn(b, k)
  let ramp = null
  if (b.kind !== 'check' && target !== b.time) {
    const left = Math.ceil(Math.abs(dMin(b.time, target)) / STEP_MIN) * STEP_EVERY
    ramp = {today: tclock(target), goal: tclock(b.time), by: addDays(fromKey(k), left).toLocaleDateString('en-AU', {day: 'numeric', month: 'long'})}
  }
  let sleepNote = ''
  if (b.kind === 'wake') {
    const bed = clock(target, 480), last = clock(b.time, 480), planBed = state.profile.bed
    sleepNote = `For 8 hours of sleep, be in bed by ${bed.txt}${target !== b.time ? ` (${last.txt} once you reach ${tclock(b.time)})` : ''}${planBed && dMin(planBed, last.hhmm) > 15 ? `, earlier than your plan’s ${tclock(planBed)}: an earlier alarm without an earlier night costs sleep.` : '.'}`
  }
  const today = keptOn(b, k)
  const node = b.node && g.nodes.find(n => n.id === b.node)
  return {
    id: b.id, b, p, t: fill(b.t, b.time), todayT: target ? fill(b.t, target) : b.t, cue: b.cue, kind: b.kind, target, ramp, sleepNote,
    day: since + 1, soon: since < 0, kept, missed: marks.filter(m => m.ok === 0).length,
    of: AUTOMATIC_DAYS, progress: Math.min(1, kept / AUTOMATIC_DAYS),
    today, auto: b.days[k] === undefined && today !== null,
    week: days(k, 7).reverse().map(d => ({k: d, ok: d < b.start ? undefined : keptOn(b, d)})),
    month: days(k, 28).reverse().map(d => ({k: d, ok: d < b.start ? undefined : keptOn(b, d)})),
    node: node ? {id: node.id, s: node.s, feeds: feedsOf(g, node.id)} : null,
    note: kept && marks.some(m => m.ok === 0) ? 'A missed day doesn’t reset anything: habits form from the days you keep.' : '',
  }
}

/** The protocols you run (up to three), and the next one your map suggests. */
export function protocolsModel(k = key(new Date())) {
  const g = lifeGraph(k)
  const runs = ((person() || {}).protocols || []).map(b => runModel(b, k, g))
  const ranked = rankedProtocols(g)
  const next = ranked.find(p => !p.running && p.rank !== 'off')
  return {runs, room: runs.length < PROTOCOLS_MAX, suggest: next ? Object.assign({title: protocolTitle(next)}, next) : null, ranked, goal: g.goal}
}

/** Start a protocol from the library (with a time for wake and bed), or your own words. */
export function actStartProtocol(id, {t = '', time = '', cue = '', k = key(new Date())} = {}) {
  const list = (person() || {}).protocols || []
  if (list.length >= PROTOCOLS_MAX) return {error: 'Three at most. Stop one first.'}
  const p = byId(id)
  if (p && list.some(b => b.id === p.id)) return {error: 'That one is already running.'}
  if (!p && !String(t).trim()) return {error: 'Give it a name first.'}
  const kind = p ? p.kind : 'check'
  const from = kind === 'wake' ? (state.profile.wake || '07:00') : kind === 'bed' ? (state.profile.bed || '23:00') : undefined
  // a wake protocol starts tomorrow once this morning's alarm has gone
  const now = new Date(), fm = from ? (dMin(from, '00:00') + 1440) % 1440 : 0
  if (kind === 'wake' && k === key(now) && now.getHours() * 60 + now.getMinutes() > fm) k = key(addDays(now, 1))
  setProtocols(list.concat({
    id: p ? p.id : 'own', t: p ? p.t : t, kind, node: p ? p.node : '', start: k,
    cue: cue || (p ? p.cue : ''), time: kind === 'check' ? undefined : (time || timeFor(p)), from, days: {},
  }))
  return {ok: true}
}

/** Mark a day of a running protocol kept (1), missed (0) or clear it (null). */
export function actProtocolDay(id, k, v) {
  const list = (person() || {}).protocols || []
  setProtocols(list.map(b => {
    if (b.id !== id) return b
    const d = Object.assign({}, b.days)
    if (v === 1 || v === 0) d[k] = v; else delete d[k]
    return Object.assign({}, b, {days: d})
  }))
}

/** Stop running a protocol. */
export function actStopProtocol(id) {
  setProtocols(((person() || {}).protocols || []).filter(b => b.id !== id))
}
