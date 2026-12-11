/* The sample person the demo build starts with: three weeks of made-up logs (the test fixture),
   a profile, a plan built and rehearsed by the engine and running, a few areas on, and a short
   recorded Mentor conversation with the proposal it filed. Loaded only by the demo build. */
import { state, ui, save, replaceState, quiet } from './store.js'
import { key, addDays } from './util.js'
import { nums } from './core.js'
import { dayPlan } from './char.js'
import { stepState, doStep, runKey } from './run.js'
import { threeWeeks } from './testing/fixture.js'
import { setPerson, draftFromApp, goLive, edit, propose } from './engine/commands.js'
import { rehearse } from './engine/tune.js'

const ASKED = 'Tailor my plan.'
const REPLY = 'I read your plan and your last three weeks. One change is worth making now: three applications a week instead of two. An application, a pitch or a cold email takes about 20 minutes, and over a year that is 52 more chances at the work you ranked first.\n\n- It is waiting for your yes, here on Coach. Nothing changes until you accept it.\n- Your bedtime drifts about 40 minutes late at weekends. I have left that for next week rather than start two things at once.'

export function seedSample() {
  replaceState(Object.assign(threeWeeks(), {prefs: {theme: 'light', accent: 'sky', body: 'male'}}))
  setPerson({
    body: {age: 24, sex: 'm', cm: 180, kg: 76},
    objectives: ['career', 'mind', 'lean'], identities: ['builder', 'intellectual'], pace: 'hard',
    training: {daysPerWeek: 3}, mind: {read: 30, readAt: 'evening'},
    areas: {direction: {mission: 'Do the best work of my life, and stay sharp and healthy enough to keep doing it.'}},
  })
  draftFromApp()
  rehearse()
  goLive()
  for (const id of ['sleep', 'career', 'learning', 'direction', 'ai']) edit(`areas.${id}.on`, true)
  edit('areas.career.shots', 2)
  edit('areas.career.goalHours', 4)
  edit('areas.direction.goals', [
    {t: 'A role on a product team I admire', by: '2027-06-30', stretch: false},
    {t: 'Ship a side project people pay for', by: '2027-03-31', stretch: true},
  ])
  const id = propose({source: 'mentor', title: 'Three applications a week', why: 'About 20 minutes each, and 52 more chances a year at the work you ranked first.', ops: [{path: 'areas.career.shots', to: 3}]})
  quiet(keptWeek)
  const at = Date.now()
  state.mentor = {chat: [{role: 'you', text: ASKED, at: at - 60000}, {role: 'mentor', text: REPLY, at, changes: id ? [id] : []}]}
  save()
}

// A believable week: the plan's steps over the last six days, most of them done, a few skipped,
// weekends looser; today up to now the same. The fixture's own logs (sleep, lifts) stay as they
// are: steps it already answers, and training, are left alone. Deterministic, so every viewer
// sees the same person.
const OWN = new Set(['wake', 'bed', 'train'])
function keptWeek() {
  const now = new Date(), today = runKey(now), nowM = now.getHours() * 60 + now.getMinutes()
  for (let i = 6; i >= 0; i--) {
    const k = i ? key(addDays(now, -i)) : today, dow = addDays(now, -i).getDay(), wkend = dow === 0 || dow === 6
    let items = []
    try { items = dayPlan(nums(), k).items } catch { items = [] }
    items.forEach((it, n) => {
      if (OWN.has(it.id) || stepState(k, it.id)) return
      if (!i && !(it.m < nowM && it.m >= 240)) return
      const r = (n * 37 + i * 53 + it.id.length * 11) % 100
      const how = r < (wkend ? 55 : 82) ? 'd' : r < (wkend ? 70 : 90) ? 's' : ''
      if (how) doStep(k, it.id, how)
    })
  }
  // last night, once the morning has started: the outlook on Home reads it
  if (!state.sleep[today] && nowM >= 7 * 60 + 15) state.sleep[today] = {b: '23:20', w: '07:05'}
  ui.undo = null
}
