// The Forecast page's own state: the share of the plan kept that the person picked to see (null:
// their likely share) and the change they are trying, if any. The forecast itself is
// engine/tune.js forecastModel(); applying a tried change is the person's own edit (editAll).
import { ui, touch, toast } from './store.js'
import { forecastModel, editAll } from './engine/index.js'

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
