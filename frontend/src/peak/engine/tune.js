// Rehearsal: the engine corrects a draft before it guides anyone (docs/ENGINE_PLAN.md section 6).
//
//   tuneStep(config, person, model, sim, opts) → the next adjustment, or null       pure
//   tune(config, person, model, opts)          → {config, sim, tuning, rounds, blocked}   pure
//   rehearse({weeks, now})                     → the command: tune the draft and store the result
//   rehearsalModel(which)                      → the plan's simulation, as the Forecast page's workings show it
//   forecastModel({follow})                    → the Forecast page: where the plan lands, at a share kept
//   scenarioModel(scenario)                    → a question to the Forecast, simulated beside the plan
//   simulateChange(id | {ops})                 → a change's before and after, stored on an open one
//
// How a round goes. The simulation's flags are taken in order (what blocks first, then the
// warnings). For each, the remedies below are tried in this order, and the first one that passes
// the schema's check (config.js checkChanges: nothing here can step outside the bounds) AND makes
// the next simulation better is applied: fewer blocking flags, or as many and a higher readiness.
// One adjustment a round; rehearsal stops when no remedy helps, or after eight rounds. Because
// every round is a strict improvement, it cannot loop.
//
// The remedies, in the order they are tried
//   1 move         the session moves to the nearest time that fits (the flag's own fix)
//   2 shorten      the longest shorter session for which a time exists
//   3 drop-day     the training days that fall on work days are dropped, with the split that fits
//   4 raise-kcal   calories move toward need until the schema accepts them (the flag's own fix)
//   5 widen-sleep  bedtime moves earlier until the night is what the person needs (the flag's own fix)
//   6 read         the reading block moves to end as the phone goes down, shortened if it must be
//   7 area-off     the lowest-priority optional area that holds time is switched off
//   8 phase        the areas beyond the pace's allowance start later (nothing is raised: the
//                  policy's newPerWeek stays as it is)
//   and any other fix a flag carries (an area's own, the end of a sleep trade the schema refuses).
//
// What no remedy touches. Rehearsal judges the week, never the size of a goal: a remedy whose ops
// include a goal (simulate.js isGoalPath: Direction's mission, goals, KPIs and paths, the number of
// shots, anything named as a goal or a target) is not tried, whichever way it would move it, and
// Direction itself is never the area switched off. A gap between a goal and the plan is shown as
// arithmetic on the page; it is not something to tune away.
import { state } from '../store.js'
import { hm, clock, toMin, nice, key, addDays, fromKey } from '../util.js'
import { simChartModel } from '../sim.js'
import { area } from './areas/index.js'
import { PATHS, checkChanges, getPath, setPath } from './config.js'
import { SPLIT_FOR, SPLITS, PLAN_BOUNDS } from './plan.js'
import { areaOrder } from './schedule.js'
import { draftOf, config, person, setDraftSim, goLiveBlock, setChangeSim } from './commands.js'
import { simulate, changeSim, trainSlot, isGoalPath, SIM_RULES, NOTE } from './simulate.js'
import { cleanScenario, scenarioOps, describeScenario, asksAnything, SCENARIO_BOUNDS } from './scenario.js'
import { observed, modelNow, learn } from './calibrate.js'

export const TUNE_ROUNDS = 8
export const REMEDIES = ['move', 'shorten', 'drop-day', 'raise-kcal', 'widen-sleep', 'read', 'area-off', 'phase', 'fix']

const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {})
const fin = v => typeof v === 'number' && Number.isFinite(v)
const at12 = t => clock(t, 0).txt
const DN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const DS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const blocksOf = sim => sim.flags.filter(f => f.level === 'block')
const labelOf = path => (Object.hasOwn(PATHS, path) ? PATHS[path].label : path)
const fmtOf = (path, v) => (Object.hasOwn(PATHS, path) && v !== null && v !== undefined ? PATHS[path].fmt(v) : v === null ? 'None' : '')
const isOn = (cfg, id) => obj(obj(cfg.areas)[id]).on === true
const optsFor = opts => ({weeks: opts.weeks, from: opts.from, base: opts.base, loadOf: opts.loadOf, plays: opts.plays, playsFor: opts.playsFor})

/* ---------- the remedies ---------- */

const KIND_OF = {'train-work': 'move', 'train-bed': 'move', 'no-meal-after': 'move', 'guard-food.kcal': 'raise-kcal', 'short-night': 'widen-sleep', 'read-phone': 'read', over: 'area-off', 'too-many-new': 'phase'}

// what to try for one flag, in order: [{kind, ops, say}]
function remediesFor(flag, cfg, p, sim) {
  const out = [], t = obj(cfg.train)
  if (Array.isArray(flag.fix) && flag.fix.length) {
    const kind = KIND_OF[flag.id] || (flag.id === 'clash' && flag.path === 'day.read' ? 'read' : 'fix'), o = flag.fix[0]
    const say = {
      move: () => `Training moved from ${at12(t.at)} to ${at12(o.to)}, the nearest time that fits.`,
      'raise-kcal': () => `Calories moved from ${fmtOf('food.kcal', obj(cfg.food).kcal)} to ${fmtOf('food.kcal', o.to)}, the nearest the plan allows.`,
      'widen-sleep': () => `Bedtime moved from ${at12(cfg.sleep.bed)} to ${at12(o.to)}.`,
      read: () => `Reading moved to ${at12(o.to.at)}, ${o.to.minutes} minutes, so it ends as the phone goes down.`,
      'area-off': () => `${labelOf(o.path)} switched off for now.`,
      phase: () => `${flag.fix.map(x => labelOf(x.path)).join(' and ')} ${flag.fix.length === 1 ? 'starts' : 'start'} later, once the first habits hold.`,
      fix: () => `${labelOf(o.path)} set to ${fmtOf(o.path, o.to)}.`,
    }[kind]
    out.push({kind, ops: flag.fix, say: say()})
  }
  if (flag.id === 'train-work' || flag.id === 'train-bed') {
    // 2: the longest shorter session that has a time
    for (let m = t.minutes - PLAN_BOUNDS.minutes.step; fin(t.minutes) && m >= PLAN_BOUNDS.minutes.lo; m -= PLAN_BOUNDS.minutes.step) {
      const at = trainSlot(cfg, p, {minutes: m})
      if (!at) continue
      out.push({kind: 'shorten', ops: [{path: 'train.minutes', to: m}, {path: 'train.at', to: at}], say: `Session shortened from ${t.minutes} to ${m} minutes, at ${at12(at)}: the longest that fits.`})
      break
    }
    // 3: no training on work days, and the split for the days that are left
    const work = obj(obj(cfg.day).work), days = Array.isArray(t.days) ? t.days : []
    const keep = days.filter(d => !(Array.isArray(work.days) && work.days.includes(d)))
    if (flag.id === 'train-work' && keep.length < days.length && keep.length >= PLAN_BOUNDS.trainDays.lo) {
      const split = SPLIT_FOR[keep.length], gone = days.filter(d => !keep.includes(d))
      out.push({
        kind: 'drop-day',
        ops: [{path: 'train.days', to: keep}].concat(split !== t.split ? [{path: 'train.split', to: split}] : []),
        say: `Training cut from ${days.length} days to ${keep.length}: ${gone.map(d => DN[d]).join(', ')} left out, with ${SPLITS[split].t.toLowerCase()}.`,
      })
    }
  }
  if (flag.id === 'over' || flag.id === 'no-free') {
    // 7: the lowest-priority optional area that holds time
    const order = areaOrder(cfg, p), held = obj(obj(sim.budget).byArea)
    const id = order.filter(x => isOn(cfg, x) && !area(x).core && x !== 'direction' && held[x] > 0).pop()
    if (id && !out.some(c => c.ops.some(o => o.path === `areas.${id}.on`))) out.push({kind: 'area-off', ops: [{path: `areas.${id}.on`, to: false}], say: `${area(id).t} switched off for now.`})
  }
  return out.filter(c => !c.ops.some(o => isGoalPath(o.path) || o.path === 'areas.direction.on'))
    .sort((a, b) => REMEDIES.indexOf(a.kind) - REMEDIES.indexOf(b.kind))
}

// The schema's check for a set of ops. checkChanges() judges them one at a time, which is right
// for a definition that already holds; a remedy for one that does not (a session that fits
// nowhere at its length) can need two values to move together, each wrong without the other. So
// when ops are dropped, the set is applied to a copy and every op must pass its own check against
// the definition that results. Nothing gets through that the schema would refuse in that definition.
function checked(ops, config, person) {
  const r = checkChanges(ops, config, person)
  if (!r.dropped.length || ops.length < 2 || ops.some(o => !Object.hasOwn(PATHS, o.path))) return r
  const next = JSON.parse(JSON.stringify(config))
  for (const o of ops) setPath(next, o.path, o.to)
  const out = []
  for (const o of ops) {
    const c = PATHS[o.path].check(o.to, next, person)
    if (!c.ok || JSON.stringify(c.value) !== JSON.stringify(getPath(next, o.path))) return r
    out.push({path: o.path, to: c.value})
  }
  return {ok: true, config: next, plan: next, changes: out, ops: out, dropped: []}
}

const better = (a, b) => blocksOf(a).length < blocksOf(b).length || (blocksOf(a).length === blocksOf(b).length && a.readiness > b.readiness)

/** The next adjustment for a simulated definition, or null when no remedy helps.
    → {config, sim, kind, flag: {id, path, text}, adjustments: [{path, from, to, why}]}
    Pure: the definition given is not touched. `tried` (a Set, optional) collects what was refused. */
export function tuneStep(config, person, model, sim, opts = {}) {
  for (const flag of sim.flags.filter(f => f.level === 'block').concat(sim.flags.filter(f => f.level === 'warn'))) {
    for (const c of remediesFor(flag, config, person, sim)) {
      const r = checked(c.ops, config, person)
      if (!r.changes.length) continue
      const next = simulate(r.config, person, model, optsFor(opts))
      if (!better(next, sim)) continue
      const why = `${c.say} ${flag.text}`
      return {
        config: r.config, sim: next, kind: c.kind, flag: {id: flag.id, path: flag.path, text: flag.text},
        adjustments: r.changes.map(o => ({path: o.path, from: getPath(config, o.path) === undefined ? null : getPath(config, o.path), to: o.to, why})),
      }
    }
  }
  return null
}

/** Rehearse a definition: simulate, adjust, simulate again, for at most eight rounds.
    → {config, sim, tuning: [{path, from, to, why}], rounds, blocked: [{id, path, text}]}
    `blocked` lists what still blocks: a definition tuning cannot fix keeps its blocking flags and
    cannot go live. Pure and deterministic; never throws (on a fault it returns what it had).
    opts: {weeks, from, base, loadOf, plays | playsFor}, as simulate() takes them. */
export function tune(config, person, model, opts = {}) {
  let cfg = config, sim = simulate(cfg, person, model, optsFor(opts)), rounds = 0
  const tuning = []
  try {
    while (rounds < TUNE_ROUNDS) {
      const step = tuneStep(cfg, person, model, sim, opts)
      if (!step) break
      rounds++
      cfg = step.config
      sim = step.sim
      tuning.push(...step.adjustments)
    }
  } catch { /* a remedy that faulted: keep the last definition that simulated */ }
  return {config: cfg, sim, tuning, rounds, blocked: blocksOf(sim).map(f => ({id: f.id, path: f.path, text: f.text}))}
}

/* ---------- the command ---------- */

/** Rehearse the draft: learn from the logs (calibrate.js), tune the draft and store the simulation, what was
    adjusted and the readiness on it (commands.js setDraftSim). The same draft and logs give the
    same result. → {ok: true, readiness, tuning, rounds, flags: n, blocked: [{id, path, text}],
    canStart, why: '' | the sentence that stops it} | {error}
    opts.loadOf: lib/muscles.js loadOf, for sets per muscle (a caller inside the Gym chunk has it). */
export function rehearse({weeks = SIM_RULES.weeks, now = new Date(), loadOf} = {}) {
  const d = draftOf()
  if (!d) return {error: 'There is no plan to forecast. Build one first.'}
  if (d.stale) return {error: 'Your answers changed since this plan was built. Build it again first.'}
  learn({now})                                         // the person's own rates first, where the logs have them
  const t = tune(d.config, person(), modelNow(), Object.assign({weeks, loadOf}, observed({now})))
  const tuning = d.tuning.concat(t.tuning)
  const r = setDraftSim(t.sim, tuning, t.sim.readiness, t.tuning.length ? {config: t.config} : {})
  if (r.error) return r
  const why = goLiveBlock()
  return {ok: true, readiness: t.sim.readiness, tuning, rounds: t.rounds, flags: t.sim.flags.length, blocked: t.blocked, canStart: !why, why}
}

/* ---------- changes ---------- */

/** A change simulated over four weeks against the live definition: the handful of numbers it
    would move. Takes the id of a change in the history, or {ops: [{path, to}]} for a change not
    filed yet. For an open change the result is stored on it (commands.js setChangeSim), so every
    proposal shows its before and after.
    → {ok: true, before, after, moved: [{id, t, from, to, fromTxt, toTxt}], appear, gone, dropped} | {error}
    before / after = {readiness, kept, kgPerWeek, free, sets, sessions, sleep, flags}; the stored
    `after` also carries moved, appear and gone. {onlyOpen: true} skips a change that was decided
    meanwhile (the hook after propose() uses it: an edit is proposed and accepted in one step). */
export function simulateChange(change, {now = new Date(), onlyOpen = false} = {}) {
  const cfg = config()
  if (!cfg) return {error: 'No plan is running yet. Start one from the Plan tab first.'}
  const list = Array.isArray(obj(state.engine).changes) ? state.engine.changes : []
  const c = typeof change === 'string' ? list.find(x => x.id === change) : null
  if (typeof change === 'string' && !c) return {error: 'That change is not in the history.'}
  if (c && onlyOpen && c.status !== 'open') return {ok: true, skipped: true}
  const ops = c ? c.ops : obj(change).ops
  if (!Array.isArray(ops) || !ops.length) return {error: 'A change needs at least one value to set.'}
  const r = changeSim(cfg, person(), modelNow(), ops, observed({now}))
  if (c && c.status === 'open') setChangeSim(c.id, {before: r.before, after: Object.assign({}, r.after, {moved: r.moved, appear: r.appear, gone: r.gone})})
  return Object.assign({ok: true}, r)
}

/* ---------- the page ---------- */

// hours as the page writes them: "56 h", "7 h 20", "6 h"
const hTxt = h => { const m = Math.round(h * 60); return m > 0 && m < 60 ? m + ' min' : h >= 10 || m % 60 === 0 ? Math.round(h) + ' h' : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` }
const CORE_T = {strength: 'Strength', energy: 'Energy', mood: 'Mood', sleep: 'Sleep', weight: 'Body weight'}
const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '')

function projection(o, sim) {
  const assumed = (sim.assumed || []).includes(o.id === 'weight' ? 'kg' : o.id)
  const f = o.id === 'strength' ? v => sgn(v) + Math.abs(v) + '%' : o.id === 'sleep' ? v => hm(v) : o.id === 'weight' || o.id === 'energy' || o.id === 'mood' ? v => v.toFixed(1) : v => (Number.isInteger(v) ? String(v) : v.toFixed(1))
  const unit = o.id === 'strength' || o.id === 'sleep' ? '' : o.unit ? ' ' + o.unit : ''
  return {
    id: o.id, area: o.area || null, label: o.label || CORE_T[o.id] || o.id, now: o.now, lo: o.lo, hi: o.hi,
    txt: o.lo === o.hi ? f(o.lo) + unit : `${f(o.lo)} to ${f(o.hi)}${unit}`,
    sub: o.now === null || o.id === 'strength' ? 'against today' : `${f(o.now)}${unit} now${assumed ? ' (assumed)' : ''}`,
  }
}

// one figure of an area's own simulation, as text
function figure(o) {
  const n = v => (o.unit === 'money' ? String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : Number.isInteger(v) ? String(v) : String(Math.round(v * 10) / 10))
  const unit = o.unit && o.unit !== 'money' ? ' ' + o.unit : ''
  return o.lo === o.hi ? n(o.lo) + unit : `${n(o.lo)} to ${n(o.hi)}${unit}`
}

// the weight series as the chart model the slice's SimChart draws (peak/sim.js simChartModel)
function weightChart(sim) {
  const w = sim.series.weight
  if (!w || w.length < 2) return null
  const T = sim.weeks * 7, at = t => {
    const x = Math.min(w.length - 1, t / 7), i = Math.min(w.length - 2, Math.floor(x)), k = x - i
    const mix = f => w[i][f] + (w[i + 1][f] - w[i][f]) * k
    return {kg: [mix('lo') - w[0].v, mix('hi') - w[0].v]}
  }
  return simChartModel({B: {kg: w[0].v}, at}, 'kg', T)
}

const cache = new WeakMap()
// the live definition's simulation, computed once per saved state
function liveSim(cfg, now) {
  const hit = cache.get(cfg)
  if (hit && hit.at === state.updated) return hit.sim
  const sim = simulate(cfg, person(), modelNow(), Object.assign({weeks: SIM_RULES.weeks}, observed({now})))
  cache.set(cfg, {at: state.updated, sim})
  return sim
}

/** Everything the Forecast page's workings show for the draft ('draft'), or the same view of the live
    definition simulated now ('live'). null when there is no such definition.
    → {which, simulated, stale, weeks,
       week: [{dow, name, date, free, freeTxt, blocks: [{id, t, area, kind, startTxt, minutes, left, width}], loose: [{id, t, minutes}]}],
       budget: {total, free, freeTxt, over, rows: [{area, t, hours, txt, pct}]},
       projections: [{id, label, now, lo, hi, txt, sub}], kept: {v, txt}, chart: weight chart model | null,
       figures: [{id, area, areaT, label, txt, text}]          what the areas' own simulations report
       gaps: [{id, area, areaT, goal, txt}]                    a goal and where the arithmetic lands: never a refusal
       kpis: [{id, t, areaT, v, txt}]                          the chosen KPIs and their expected hit rate
       energy: sentence, returns: [{id, t, txt, wait}], firstBenefits: [{id, t, txt}],
       flags: {block: [row], warn: [row], note: [row], n}      row = {id, text, area, areaT, path, label, fix}
       tuning: [{path, label, fromTxt, toTxt, why}],
       readiness: {score, c, txt, parts: [{id, t, minus}]},
       trade: {txt, cost: [sentence], own: [sentence]} | null,
       canStart, blocked: sentence, note}
    left / width place a block on a 24-hour bar that starts at wake-up, in percent. */
export function rehearsalModel(which = 'draft', {now = new Date()} = {}) {
  const d = which === 'draft' ? draftOf() : null, cfg = which === 'draft' ? d && d.config : config()
  if (!cfg) return null
  const sim = which === 'draft' ? d.sim : liveSim(cfg, now)
  const blocked = which === 'draft' ? goLiveBlock() : ''
  if (!sim || !Array.isArray(sim.week1)) return {which, simulated: false, stale: !!(d && d.stale), week: [], budget: null, projections: [], figures: [], gaps: [], kpis: [], kept: null, chart: null, energy: '', returns: [], firstBenefits: [], flags: {block: [], warn: [], note: [], n: 0}, tuning: [], readiness: null, trade: null, canStart: which === 'draft' && !blocked, blocked, note: NOTE}
  const wake = toMin(cfg.sleep.wake)
  const week = sim.week1.map(x => {
    return {
      dow: x.dow, name: DS[x.dow], date: nice(x.day, {day: 'numeric', month: 'short'}), free: x.free, freeTxt: hTxt(Math.max(0, x.free)),
      blocks: x.blocks.filter(b => b.start).map(b => {
        const rel = (toMin(b.start) - wake + 1440) % 1440
        return {id: b.id, t: b.t, area: b.area, kind: b.kind, startTxt: at12(b.start), minutes: b.minutes, left: +(rel / 14.4).toFixed(2), width: +Math.max(.7, Math.min(1440 - rel, b.minutes) / 14.4).toFixed(2)}
      }),
      loose: x.blocks.filter(b => !b.start).map(b => ({id: b.id, t: b.t, minutes: b.minutes})),
    }
  })
  const B = sim.budget || {byArea: {}, free: 0, over: 0}
  const rows = Object.entries(B.byArea).map(([id, h]) => ({area: id, t: (area(id) || {t: id}).t, hours: h, txt: hTxt(h), pct: +(h / 1.68).toFixed(1)}))
    .sort((a, b) => b.hours - a.hours).concat({area: 'free', t: 'Free', hours: B.free, txt: hTxt(B.free), pct: +(B.free / 1.68).toFixed(1)})
  const E = sim.energy, kept = sim.adherence ? sim.adherence.kept : null
  const energy = !E ? '' : Math.abs(E.perWeek) < .005 && E.kcal === E.need
    ? `Calories match the estimated need of ${E.need} kcal, so weight should hold, give or take ${Math.abs(E.hi).toFixed(2)} kg a week.`
    : `${E.kcal} kcal against an estimated need of ${E.need} kcal: about ${sgn(E.perWeek)}${Math.abs(E.perWeek).toFixed(2)} kg a week (${sgn(E.lo)}${Math.abs(E.lo).toFixed(2)} to ${sgn(E.hi)}${Math.abs(E.hi).toFixed(2)}). The range is the need estimate being off by up to ${E.range} kcal a day${E.calibrated ? ', after adjusting for your own weight trend' : ''}.`
  const unit = (v, u) => (u === 'hours' ? hTxt(v) : `${Number.isInteger(v) ? v : v.toFixed(1)}${u ? ' ' + u : ''}`)
  const flagRow = f => ({
    id: f.id, text: f.text, area: f.area || null, areaT: f.area && area(f.area) ? area(f.area).t : '', path: f.path, label: f.path ? labelOf(f.path) : '',
    fix: Array.isArray(f.fix) && f.fix.length ? f.fix.map(o => `${labelOf(o.path)}: ${fmtOf(o.path, o.to)}`).join('; ') : '',
  })
  const tr = sim.trade
  return {
    which, simulated: true, stale: !!(d && d.stale), weeks: sim.weeks, week,
    budget: {total: 168, free: B.free, freeTxt: hTxt(B.free), over: B.over, rows},
    projections: (sim.outcomes || []).filter(o => !o.area).map(o => projection(o, sim)),
    figures: (sim.outcomes || []).filter(o => o.area).map(o => ({id: o.id, area: o.area, areaT: (area(o.area) || {t: ''}).t, label: o.label, txt: figure(o), text: o.text || ''})),
    gaps: (sim.gaps || []).map(g => ({
      id: g.id, area: g.area, areaT: (area(g.area) || {t: ''}).t, goal: g.goal,
      txt: [g.lands ? `At this rate, about ${g.lands}.` : '', g.text, g.changes.length ? `${g.changes.length === 1 ? 'This change' : 'These changes'} would shorten it: ${g.changes.join('; ')}.` : ''].filter(Boolean).join(' '),
    })),
    kpis: (sim.kpis || []).map(k => ({id: k.id, t: k.t, areaT: k.area && area(k.area) ? area(k.area).t : '', v: k.p, txt: `expected on about ${Math.round(k.p * 10)} days in 10`})),
    kept: kept === null ? null : {v: kept, txt: `About ${Math.round(kept * 100)}% of the plan kept`},
    chart: weightChart(sim), energy,
    returns: (sim.returns || []).map(r => ({
      id: r.id, t: r.t, area: r.area,
      txt: r.id === 'trade' ? `${unit(r.atHorizon, r.unit)} bought over ${r.weeksRunning} ${r.weeksRunning === 1 ? 'week' : 'weeks'}` : `${unit(r.perWeek, r.unit)} a week: ${unit(r.atHorizon, r.unit)} in ${sim.weeks} weeks, ${unit(r.atYear, r.unit)} in a year`,
      wait: r.id === 'trade' ? '' : `Start a year from now and that year's ${unit(r.atYear, r.unit)} are not there.`,
    })),
    firstBenefits: (sim.firstBenefits || []).map(b => ({id: b.id, t: b.t, txt: b.day <= 1 ? 'from the first day' : `in about ${b.day} days`})),
    flags: Object.assign(Object.fromEntries(['block', 'warn', 'note'].map(l => [l, sim.flags.filter(f => f.level === l).map(flagRow)])), {n: sim.flags.length}),
    tuning: (d ? d.tuning : []).map(t => ({path: t.path, label: labelOf(t.path), fromTxt: fmtOf(t.path, t.from), toTxt: fmtOf(t.path, t.to), why: t.why})),
    readiness: {
      score: sim.readiness, c: sim.readiness >= 80 ? 'w' : sim.readiness > SIM_RULES.readiness.blockCap ? 'l' : 'a',
      txt: sim.readiness >= 80 ? 'Ready' : sim.readiness > SIM_RULES.readiness.blockCap ? 'Workable' : 'Not ready',
      parts: (sim.readinessParts || []).slice(0, 3),
    },
    trade: tr ? {txt: `${hm(tr.hours)} a night instead of ${hm(tr.usual)} until ${tr.until}: about ${tr.bought} hours for ${tr.play}.`, cost: tr.cost, own: tr.own.map(x => x.text)} : null,
    canStart: which === 'draft' && !blocked, blocked, note: NOTE,
  }
}

/* ---------- the Forecast page ---------- */

// the shares of the plan the person can pick on the Forecast page, besides their own likely one
export const FOLLOW_CHOICES = [0.5, 0.65, 0.8, 0.95]

// "Try a change": changes to the plan itself, simulated beside the forecast at the same share kept.
// Each is ops on the definition, through the schema's check like any edit; one the bounds refuse
// says why instead of showing a number.
const shift = (t, min) => { const m = (toMin(t) + min + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}` }
const careerOps = (c, field, add) => {
  const cur = c.areas && c.areas.career ? c.areas.career : {}
  return (cur.on ? [] : [{path: 'areas.career.on', to: true}]).concat({path: `areas.career.${field}`, to: (fin(cur[field]) ? cur[field] : 0) + add})
}
export const TRY_CHANGES = [
  {id: 'read-more', group: 'learning', t: 'Read 15 minutes more a day', ops: c => {
    const r = c.day && c.day.read
    return [{path: 'day.read', to: r ? {at: shift(r.at, -15), minutes: r.minutes + 15} : {at: shift(c.sleep.bed, -60), minutes: 15}}]
  }},
  {id: 'more-shots', group: 'career', t: '2 more applications a week', ops: c => careerOps(c, 'shots', 2)},
  {id: 'goal-hours', group: 'career', t: '3 more hours a week on your goal', ops: c => careerOps(c, 'goalHours', 3)},
  {id: 'bed-earlier', group: 'sleep', t: 'Bed 30 minutes earlier', ops: c => [{path: 'sleep.bed', to: shift(c.sleep.bed, -30)}]},
  {id: 'eat-less', group: 'body', t: 'Eat 200 kcal less a day', ops: c => [{path: 'food.kcal', to: c.food.kcal - 200}]},
  {id: 'eat-more', group: 'body', t: 'Eat 200 kcal more a day', ops: c => [{path: 'food.kcal', to: c.food.kcal + 200}]},
  {id: 'more-steps', group: 'body', t: '2,000 more steps a day', ops: c => [{path: 'train.steps', to: (fin(c.train.steps) ? c.train.steps : 8000) + 2000}]},
]
// four changes to offer, the person's goals first: one from each of their groups, then the rest
function triesFor(tryId) {
  const order = groupOrder().map(g => (g === 'focus' ? 'learning' : g === 'mind' ? 'sleep' : g))
  const picked = []
  for (const g of order) { const t = TRY_CHANGES.find(x => x.group === g && !picked.includes(x)); if (t) picked.push(t) }
  for (const t of TRY_CHANGES) if (!picked.includes(t)) picked.push(t)
  const four = picked.slice(0, 4), on = TRY_CHANGES.find(x => x.id === tryId)
  // the one being tried always stays in the list
  return on && !four.includes(on) ? four.slice(0, 3).concat(on) : four
}

const followCache = new Map()
// a definition simulated at a share kept and a horizon, once per saved state
function followSim(which, cfg, follow, now, tag = '', weeks = SIM_RULES.weeks) {
  const k = `${which}|${state.updated}|${follow}|${weeks}|${tag}`
  if (followCache.has(k)) return followCache.get(k)
  if (followCache.size > 24) followCache.clear()
  const sim = simulate(cfg, person(), modelNow(), Object.assign({weeks, follow}, observed({now})))
  followCache.set(k, sim)
  return sim
}

const pct = v => `${Math.round(v * 100)}%`
const dayTxt = k => nice(k, {day: 'numeric', month: 'long'})
const ORDER = ['weight', 'strength', 'energy', 'sleep', 'mood']
const mid = o => (o.lo + o.hi) / 2
// an outcome's middle, as the person reads it
const midTxt = o => (o.id === 'strength' ? `${sgn(o.lo)}${Math.abs(o.lo)} to ${sgn(o.hi)}${Math.abs(o.hi)}%` : o.id === 'sleep' ? hm(mid(o)) : o.id === 'weight' ? `${mid(o).toFixed(1)} kg` : `${mid(o).toFixed(1)} of 5`)

// The life a forecast covers, in groups. Each objective brings its groups forward; the rest follow
// in this order. Body and mind outcomes come from the simulation's curves; the rest from what
// accumulates (sim.returns: hours of deep work and study, career shots, AI builds).
const GROUP_T = {body: 'Body', focus: 'Deep work', learning: 'Learning', career: 'Career', ai: 'AI skills', mind: 'Energy and mood', sleep: 'Sleep', other: 'More'}
const GROUP_ORDER = ['body', 'focus', 'learning', 'career', 'ai', 'mind', 'sleep', 'other']
const OBJ_GROUPS = {lean: ['body'], muscle: ['body'], strength: ['body'], fitness: ['body'], mind: ['focus', 'learning'], sleep: ['sleep'], mood: ['mind'], social: ['other'], career: ['career', 'learning']}
const OUT_GROUP = {weight: 'body', strength: 'body', energy: 'mind', mood: 'mind', sleep: 'sleep'}
const hrs = v => `${Math.round(v)} ${Math.round(v) === 1 ? 'hour' : 'hours'}`
function groupOrder() {
  const objs = (person() || {}).objectives || [], first = []
  for (const o of objs) for (const g of OBJ_GROUPS[o] || []) if (!first.includes(g)) first.push(g)
  return first.concat(GROUP_ORDER.filter(g => !first.includes(g)))
}
// what accumulates, one item per kind: deep work, study (with reading), career shots, AI builds, any other area's
function lifeReturns(sim) {
  const items = [], add = (id, group, label, v, unit, perWeek) => items.push({id, group, label, v, unit, perWeek})
  const R = sim.returns || []
  const focus = R.filter(r => r.area === 'focus' && r.id !== 'read' && r.unit === 'hours')
  if (focus.length) add('deepwork', 'focus', 'Deep work', focus.reduce((a, r) => a + r.atHorizon, 0), 'hours', focus.reduce((a, r) => a + r.perWeek, 0))
  const study = R.filter(r => (r.area === 'learning' || r.id === 'read') && r.unit === 'hours')
  if (study.length) add('study', 'learning', study.some(r => r.id !== 'read') ? 'Study and reading' : 'Reading', study.reduce((a, r) => a + r.atHorizon, 0), 'hours', study.reduce((a, r) => a + r.perWeek, 0))
  for (const r of R.filter(x => x.id === 'career-shots' || (x.area === 'career' && x.unit !== 'hours'))) add(r.id, 'career', 'Applications sent', r.atHorizon, /^shots?$/.test(r.unit) ? 'applications' : r.unit, r.perWeek)
  for (const r of R.filter(x => x.area === 'career' && x.unit === 'hours')) add(r.id, 'career', 'Hours on your career goal', r.atHorizon, 'hours', r.perWeek)
  for (const r of R.filter(x => x.area === 'ai' && x.unit === 'hours')) add(r.id, 'ai', 'Building with AI', r.atHorizon, 'hours', r.perWeek)
  for (const r of R.filter(x => x.area && !['focus', 'learning', 'career', 'ai', 'train', 'sleep'].includes(x.area) && x.id !== 'read' && x.id !== 'trade')) add(r.id, 'other', r.t, r.atHorizon, r.unit, r.perWeek)
  return items.map(x => ({
    id: x.id, group: x.group, label: x.label, mid: x.v, perWeek: x.perWeek, unit: x.unit,
    txt: x.unit === 'hours' ? hrs(x.v) : `${Math.round(x.v)} ${x.unit}`,
    deltaTxt: x.unit === 'hours' ? `about ${Math.round(x.perWeek * 10) / 10} a week` : `${Math.round(x.perWeek * 10) / 10} a week`,
  }))
}
// a group's lead item in the headline's words
function headPart(item, outs) {
  if (item.id === 'weight') { const o = outs.weight; return `about ${mid(o).toFixed(1)} kg (${sgn(mid(o) - o.now)}${Math.abs(mid(o) - o.now).toFixed(1)})` }
  if (item.id === 'strength') { const o = outs.strength; return o.hi > 0 ? `${o.lo}–${o.hi}% stronger` : '' }
  if (item.id === 'energy') { const o = outs.energy; return mid(o) - o.now >= 0.1 ? 'more energy' : '' }
  if (item.id === 'mood') { const o = outs.mood; return mid(o) - o.now >= 0.1 ? 'a better mood' : '' }
  if (item.id === 'sleep') return `${hm(mid(outs.sleep))} of sleep a night`
  if (item.id === 'deepwork') return `${hrs(item.mid)} of deep work`
  if (item.id === 'study') return `${hrs(item.mid)} of ${item.label === 'Reading' ? 'reading' : 'study'}`
  if (item.group === 'career' && !/hours/.test(item.txt)) return `${Math.round(item.mid)} applications`
  if (item.group === 'ai') return `${hrs(item.mid)} building with AI`
  return ''
}

// what a simulation says, the way the page shows it: the life it covers in groups, the weeks with
// the weight range and what arrives in each, and the answer in one sentence, led by the
// person's own goals
function readSim(sim, now) {
  const weeks = sim.weeks, from = sim.from || key(now), until = key(addDays(fromKey(from), weeks * 7))
  const outs = Object.fromEntries((sim.outcomes || []).filter(o => !o.area).map(o => [o.id, o]))
  const proj = Object.fromEntries((sim.outcomes || []).filter(o => !o.area).map(o => [o.id, projection(o, sim)]))
  const outcomes = ORDER.filter(id => outs[id]).map(id => {
    const o = outs[id], p = proj[id]
    const delta = id === 'strength' ? mid(o) : mid(o) - o.now
    const deltaTxt = id === 'strength' ? 'against today'
      : id === 'sleep' ? `${sgn(delta)}${Math.round(Math.abs(delta) * 60)} min a night`
      : id === 'weight' ? `${sgn(delta)}${Math.abs(delta).toFixed(1)} kg`
      : `${sgn(delta)}${Math.abs(delta).toFixed(1)} of 5`
    return {id, label: p.label, txt: p.txt, nowTxt: id === 'strength' ? 'against today' : p.sub, delta: Math.round(delta * 100) / 100, deltaTxt}
  })
  const W = sim.series && sim.series.weight ? sim.series.weight : []
  const wins = sim.firstBenefits || []
  const stops = [1, 2, 4, 8, 12, 26].filter(w => w < weeks).concat(weeks).filter((w, i, a) => a.indexOf(w) === i).slice(-6)
  const order0 = groupOrder(), life0 = lifeReturns(sim).sort((a, b) => order0.indexOf(a.group) - order0.indexOf(b.group))
  const bodyLeads = order0.indexOf('body') < 2
  const lead = life0.slice(0, bodyLeads ? 1 : 2)
  const sofar = (it, w) => (it.unit === 'hours' ? `${hrs(it.perWeek * w)} of ${it.label.toLowerCase()}` : `${Math.round(it.perWeek * w)} ${it.label.toLowerCase().replace(' taken', '')}`)
  const timeline = stops.map((w, i) => {
    const prev = i ? stops[i - 1] : 0, pt = W[w]
    return {w, t: `Week ${w}`, date: dayTxt(key(addDays(fromKey(from), w * 7))), kg: pt ? pt.v : null,
      kgTxt: pt && bodyLeads ? `${pt.lo.toFixed(1)} to ${pt.hi.toFixed(1)} kg` : '',
      sofar: lead.map(it => sofar(it, w)),
      wins: wins.filter(b => b.day > prev * 7 && b.day <= w * 7).map(b => b.t).slice(0, 4)}
  })
  // the life, in groups, the person's own goals first
  const items = outcomes.map(o => Object.assign({}, o, {group: OUT_GROUP[o.id] || 'other', mid: o.id === 'strength' ? mid(outs[o.id]) : mid(outs[o.id])}))
    .concat(lifeReturns(sim).map(x => Object.assign({nowTxt: ''}, x)))
  const order = groupOrder()
  const groups = order.map(g => ({id: g, t: GROUP_T[g], items: items.filter(x => x.group === g)})).filter(g => g.items.length)
  // the headline: the lead of each of the first two groups, so it stays one line
  const parts = []
  for (const g of groups) {
    for (const it of g.items) { const t = headPart(it, outs); if (t) { parts.push(t); break } }
    if (parts.length === 2) break
  }
  const last = parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0]
  const headline = parts.length ? `By ${dayTxt(until)}: ${last}.` : `By ${dayTxt(until)}, the plan holds its course.`
  return {outs, proj, outcomes, items, groups, timeline, headline, until: dayTxt(until), weeks, bodyLeads}
}

// two simulations side by side: [{id, label, fromTxt, toTxt, same}]
const itemTxt = (R, it) => (R.outs[it.id] ? midTxt(R.outs[it.id]) : it.txt)
// both forecasts' items, side by side; one that only the change brings in reads "None" before it
// in the order of the person's goals
const compare = (a, b) => {
  const order = groupOrder()
  return a.items.concat(b.items.filter(x => !a.items.some(y => y.id === x.id))).map(it => {
    const was = a.items.find(x => x.id === it.id), is = b.items.find(x => x.id === it.id)
    const from = was ? itemTxt(a, was) : 'None', to = is ? itemTxt(b, is) : 'None'
    return {id: it.id, group: it.group, label: it.label, fromTxt: from, toTxt: to, same: from === to}
  }).sort((x, y) => order.indexOf(x.group) - order.indexOf(y.group))
}
const newFlags = (a, b) => (b.flags || []).filter(f => f.level !== 'note' && !(a.flags || []).some(x => x.id === f.id)).map(f => f.text)
const STILL_TXT = 'None of these numbers move with this change: the plan already has most of its benefit.'

// the plan the page forecasts: the draft being previewed, else the running one
function forecastBase(now) {
  const d = draftOf(), which = d ? 'draft' : config() ? 'live' : null
  if (!which) return null
  const cfg = which === 'draft' ? d.config : config()
  const base = which === 'draft' ? d.sim : liveSim(cfg, now)
  const likely = base && base.adherence && fin(base.adherence.kept) ? Math.round(base.adherence.kept * 20) / 20 : 0.8
  return {which, cfg, base, likely}
}

/** Everything the Forecast page shows: where the plan (the draft being previewed, or the running
    one) lands in 12 weeks at a share of it kept, the person's likely share by default. `follow`
    picks another share (0.3 to 1). null with no plan at all.
    → {which, simulated, rehearsal: rehearsalModel(which) for the workings,
       follow: {v, likely, choices: [{v, txt, likely}]}, until: 'D Month', weeks,
       headline, outcomes: [{id, label, txt, delta, deltaTxt, nowTxt}],
       timeline: [{w, t, date, kg, kgTxt, wins: [text]}], chart, readiness, flags, canStart, blocked,
       tries: [{id, t, on}], tried: {id, t, refused, rows: [{id, label, fromTxt, toTxt, same}], still, stillTxt, warn, ops, canApply} | null}
    `tryId` simulates one of TRY_CHANGES beside the forecast. */
export function forecastModel({follow = null, tryId = null, now = new Date()} = {}) {
  const B = forecastBase(now)
  if (!B) return null
  const {which, cfg, likely} = B
  const rehearsal = rehearsalModel(which, {now})
  if (!rehearsal || !rehearsal.simulated) return {which, simulated: false, rehearsal}
  const v = fin(follow) ? Math.max(SIM_RULES.adherence.lo, Math.min(1, follow)) : likely
  // always simulated at the share shown, the likely one included, so the forecast and a change
  // tried beside it are worked out the same way
  const sim = followSim(which, cfg, v, now)
  const R = readSim(sim, now)
  let tried = null
  const T = TRY_CHANGES.find(x => x.id === tryId)
  if (T) {
    const r = checkChanges(T.ops(cfg), cfg, person())
    if (!r.changes.length) tried = {id: T.id, t: T.t, refused: (r.dropped[0] && r.dropped[0].why) || 'Not possible with this plan.', rows: []}
    else {
      const s2 = followSim(which, r.config, v, now, T.id)
      const rows = compare(R, readSim(s2, now)), still = rows.every(x => x.same)
      tried = {id: T.id, t: T.t, refused: '', rows, still, stillTxt: still ? STILL_TXT : '', warn: newFlags(sim, s2).slice(0, 2), ops: r.changes, canApply: which === 'live'}
    }
  }
  return {
    which, simulated: true, rehearsal, weeks: R.weeks, until: R.until,
    follow: {v, likely, choices: [...new Set(FOLLOW_CHOICES.concat(likely))].sort((a, b) => a - b).map(c => ({v: c, txt: pct(c), likely: c === likely}))},
    headline: R.headline, sub: `If ${pct(v)} of the plan is kept${v === likely ? ', your likely share' : ''}. Estimates, not promises.`,
    outcomes: R.outcomes, groups: R.groups, timeline: R.timeline, chart: R.bodyLeads ? weightChart(sim) : null,
    readiness: rehearsal.readiness, flags: rehearsal.flags, canStart: rehearsal.canStart, blocked: rehearsal.blocked,
    tries: triesFor(tryId).map(x => ({id: x.id, t: x.t, on: x.id === tryId})), tried,
  }
}

// which row a question is about: the one its change asks for, else the first that moved
const ASKED = [
  [c => fin(c.readMinutes), it => it.id === 'study'],
  [c => fin(c.shots), it => it.group === 'career' && it.unit !== 'hours'],
  [c => fin(c.goalHours), it => it.group === 'career' && it.unit === 'hours'],
  [c => fin(c.sleepHours) || !!c.bed || !!c.wake, it => it.id === 'sleep'],
  [c => fin(c.kcal) || fin(c.kcalDelta) || fin(c.protein) || fin(c.steps) || fin(c.stepsDelta), it => it.id === 'weight'],
  [c => fin(c.trainDays) || fin(c.minutes), it => it.id === 'strength' || it.id === 'weight'],
]
const countTxt = (v, label) => { const n = Math.round(v), w = label.toLowerCase().replace(' sent', ''); return `${n} ${n === 1 ? w.replace(/s$/, '') : w}` }
/* The answer to what was asked: the row the question is about, how far it moves by the date,
   its build-up week by week when it accumulates, and the other rows that move.
   → null when nothing moves, else {t, sub, weeks: [{t, date, txt}], also: [{label, fromTxt, toTxt}]} */
function leadOf(sc, A, Bq, rows, weeks, kept) {
  const moved = rows.filter(r => !r.same)
  if (!moved.length) return null
  const item = r => Bq.items.find(x => x.id === r.id) || A.items.find(x => x.id === r.id)
  let row = null
  for (const [asks, is] of ASKED) if (asks(sc.changes || {})) { row = moved.find(r => is(item(r))); if (row) break }
  row = row || moved[0]
  const was = A.items.find(x => x.id === row.id), is = Bq.items.find(x => x.id === row.id), it = is || was
  const also = moved.filter(r => r !== row).slice(0, 3).map(r => ({label: r.label, fromTxt: r.fromTxt, toTxt: r.toTxt}))
  const sub = `${row.fromTxt} now → ${row.toTxt}, ${kept}.`
  if (!fin(it.perWeek)) return {t: `${row.label}: ${row.toTxt} by ${Bq.until}, not ${row.fromTxt}`, sub: `${kept.charAt(0).toUpperCase() + kept.slice(1)}.`, weeks: [], also}
  const per0 = was ? was.perWeek : 0, per1 = is ? is.perWeek : 0, d = (is ? is.mid : 0) - (was ? was.mid : 0)
  const amount = v => (it.unit === 'hours' ? hrs(Math.abs(v)) : countTxt(Math.abs(v), row.label))
  const t = `${d >= 0 ? '+' : '−'}${amount(d)}${it.unit === 'hours' ? ` of ${row.label.toLowerCase()}` : ''} by ${Bq.until}`
  const wk = Bq.timeline.map(x => {
    const v0 = per0 * x.w, v1 = per1 * x.w, dd = Math.round(v1 - v0)
    return {t: x.t, date: x.date, txt: `${it.unit === 'hours' ? hrs(v1) : countTxt(v1, row.label)} (${dd >= 0 ? '+' : '−'}${Math.abs(dd)})`}
  })
  return {t, sub, weeks: wk, also}
}

/** A question to the Forecast, read into a scenario (engine/scenario.js), simulated on the
    person's data beside the plan as it is, at the scenario's share kept (else the likely one) and
    horizon (else 12 weeks). null with no plan.
    → {which, read, unsafe, notes, refused: [text], unsupported: [text], nothing,
       headline, sub, rows: [{id, label, fromTxt, toTxt, same}], still, timeline, chart, warn,
       ops, canApply, weeks, follow} */
export function scenarioModel(raw, {now = new Date()} = {}) {
  const B = forecastBase(now)
  if (!B || !B.base || !Array.isArray(B.base.week1)) return null
  const sc = cleanScenario(raw), {which, cfg, likely} = B
  const notes = []
  if (sc.weeksAsked && sc.weeksAsked > SCENARIO_BOUNDS.weeksMax) notes.push('Forecasts stop at 26 weeks: further out, a straight line overstates what a body does.')
  const out = {which, read: describeScenario(sc), unsafe: sc.unsafe, notes, refused: [], unsupported: sc.unsupported, nothing: false, rows: [], timeline: [], chart: null, warn: [], ops: [], canApply: false}
  if (sc.unsafe) return out
  if (!asksAnything(sc)) return Object.assign(out, {nothing: true})
  const {ops, notes: opNotes} = scenarioOps(cfg, sc)
  notes.push(...opNotes)
  const r = checkChanges(ops, cfg, person())
  out.refused = r.dropped.map(x => `${labelOf(x.path)}: ${x.why}`)
  const weeks = sc.weeks === null ? SIM_RULES.weeks : sc.weeks, v = sc.follow === null ? likely : sc.follow
  const a = followSim(which, cfg, likely, now, '', weeks)
  const b = r.changes.length || v !== likely ? followSim(which, r.config, v, now, 'q:' + JSON.stringify(r.changes), weeks) : a
  const A = readSim(a, now), Bq = readSim(b, now)
  const rows = compare(A, Bq)
  return Object.assign(out, {
    headline: Bq.headline, sub: `If ${pct(v)} of the plan is kept${v === likely ? ', your likely share' : ''}, ${weeks} ${weeks === 1 ? 'week' : 'weeks'} ahead. Compared with your plan as it is, at your likely share. Estimates, not promises.`,
    rows, still: rows.every(x => x.same), timeline: Bq.timeline, chart: weightChart(b), warn: newFlags(a, b).slice(0, 2),
    ops: r.changes, canApply: which === 'live' && r.changes.length > 0, weeks, follow: v,
    lead: leadOf(sc, A, Bq, rows, weeks, v === likely ? 'keeping your plan as you usually do' : `keeping ${pct(v)} of the plan`),
  })
}
