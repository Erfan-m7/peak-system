// The Forecast page's own state: the share of the plan kept that the person picked to see (null:
// their likely share), the change they are trying, and the question they asked. The forecasts
// are engine/tune.js forecastModel() and scenarioModel(); applying a change is the person's own
// edit (editAll). A question is read into a scenario by Claude where it is available (the fast
// model: reading is all it does) and otherwise, or when Claude fails, by the app's own reader
// (engine/scenario.js readQuestion). The numbers are the engine's either way.
import { ui, touch, toast } from './store.js'
import { forecastModel, scenarioModel, editAll, config, draftOf, person } from './engine/index.js'
import { readQuestion, scenarioPrompt, cleanScenario, asksAnything, SCENARIO_BOUNDS } from './engine/scenario.js'
import { SAMPLE } from './twin.js'

/** What the ask box offers before anything is asked: a question for each of the person's goals,
    then one about effort. */
const EXAMPLES = {
  lean: 'What if I eat 1,800 kcal a day?', muscle: 'What if I train 5 days a week?', strength: 'What if I train 5 days a week?',
  fitness: 'What if I walk 12,000 steps a day?', mind: 'What if I read 45 minutes a day?', sleep: 'What if I sleep 8 hours?',
  mood: 'What if I sleep 8 hours?', social: 'What if I start working on people?', career: 'What if I send 5 applications a week for 3 months?',
}
export function forecastExamples() {
  const p = person() || {}, out = []
  for (const o of p.objectives || []) if (EXAMPLES[o] && !out.includes(EXAMPLES[o])) out.push(EXAMPLES[o])
  out.push('What if I only keep half the plan?')
  for (const x of ['What if I read 45 minutes a day?', 'What if I send 5 applications a week for 3 months?']) if (!out.includes(x)) out.push(x)
  return out.slice(0, 3)
}
export const FORECAST_EXAMPLES = Object.values(EXAMPLES)

export const vForecastModel = () => forecastModel({
  follow: typeof ui.forecastFollow === 'number' ? ui.forecastFollow : null,
  tryId: typeof ui.forecastTry === 'string' ? ui.forecastTry : null,
})

/** Show the forecast at another share kept; the likely one clears the choice. */
export function actFollow(v, likely) {
  ui.forecastFollow = v === likely ? null : v
  touch()
}

/** Try a change beside the forecast; the same one again puts it away. */
export function actTry(id) {
  ui.forecastTry = ui.forecastTry === id ? null : id
  touch()
}

/** Make the tried change part of the running plan, as the person's own edit (kept in the history,
    revertible). → the edit's result */
export function actTryApply(tried) {
  if (!tried || !tried.ops || !tried.ops.length) return {error: 'Nothing to change.'}
  const r = editAll(tried.ops, {title: tried.t, why: 'Tried on the Forecast tab first.'})
  if (r.error) { toast(r.error); return r }
  ui.forecastTry = null
  toast('Added to your plan. You can undo it from the history on Plan.')
  touch()
  return r
}

/** Ask the Forecast a question: read it into a scenario, then the model simulates it. */
export async function actAskForecast(text) {
  const q = String(text || '').replace(/\s+/g, ' ').trim().slice(0, SCENARIO_BOUNDS.qMax)
  if (!q || ui.fcBusy) return
  ui.fcBusy = true
  touch()
  let sc = null, by = 'app', note = ''
  if (SAMPLE) {
    try {
      const d = draftOf(), cfg = d ? d.config : config()
      const out = await SAMPLE.json(scenarioPrompt(q, cfg, person()), {modelTier: 'fast', cache: false})
      sc = cleanScenario(out)
      by = 'claude'
    } catch {
      note = 'Claude could not read it just now, so the app read it itself.'
    }
  }
  // the app's own reading when Claude is not there, failed, or found nothing it could use
  if (!sc || (!asksAnything(sc) && !sc.unsupported.length)) {
    const own = readQuestion(q)
    if (!sc || asksAnything(own)) { sc = own; by = 'app' }
  }
  ui.fcAsk = {q, sc, by, note}
  ui.fcAsked = [q].concat((ui.fcAsked || []).filter(x => x !== q)).slice(0, 4)
  ui.fcBusy = false
  touch()
}

/** The answer to the last question, or null. */
export function vAskModel() {
  const a = ui.fcAsk
  if (!a) return null
  const m = scenarioModel(a.sc)
  return m ? Object.assign({q: a.q, by: a.by, note: a.note}, m) : null
}

export function actAskClear() {
  ui.fcAsk = null
  touch()
}

/** Make the asked-about changes part of the running plan, as the person's own edit. */
export function actAskApply(m) {
  if (!m || !m.ops || !m.ops.length) return {error: 'Nothing to change.'}
  const r = editAll(m.ops, {title: m.read || 'From a forecast question', why: `Asked on the Forecast tab: “${m.q}”`})
  if (r.error) { toast(r.error); return r }
  toast('Added to your plan. You can undo it from the history on Plan.')
  touch()
  return r
}

/** Whether Claude reads the questions (else the app's own reader). */
export const askByClaude = () => !!SAMPLE
