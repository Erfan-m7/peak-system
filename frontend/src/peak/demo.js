/* The sample person the demo build starts with: a 24-year-old physics graduate working toward a
   quant developer role, who keeps his maths sharp, reads every evening and trains four days a
   week to stay well rounded. Three weeks of made-up logs (the test fixture), a profile, a plan
   built and rehearsed by the engine and running, the areas that goal needs, and a short recorded
   Mentor conversation with the proposal it filed. Loaded only by the demo build. */
import { state, ui, save, replaceState, quiet } from './store.js'
import { key, addDays } from './util.js'
import { nums } from './core.js'
import { dayPlan } from './char.js'
import { stepState, doStep, runKey } from './run.js'
import { threeWeeks } from './testing/fixture.js'
import { setPerson, draftFromApp, goLive, edit, propose } from './engine/commands.js'
import { rehearse } from './engine/tune.js'

const ASKED = 'Tailor my plan for the quant dev goal.'
const REPLY = 'I read your plan and your last three weeks. Your study blocks are holding, 5 of 6 days, and the hard probability problem that opens each one is doing its job. The gap is the applications: one of two this week.\n\n- One change is worth making now: three applications a week instead of two. Quant firms hire in cycles and most applications miss, so the count is what moves the odds: about 20 minutes each, and 52 more chances a year. It is waiting for your yes, here on Coach.\n- Keep a list of the problems you miss in the study block. That list is your interview prep.\n- Your bedtime drifts about 40 minutes late at weekends, and late nights are what pulls your energy down. I have left that for next week rather than start two things at once.'

export function seedSample() {
  replaceState(Object.assign(threeWeeks(), {prefs: {theme: 'light', accent: 'sky', body: 'male'}}))
  setPerson({
    body: {age: 24, sex: 'm', cm: 180, kg: 76},
    objectives: ['career', 'mind', 'fitness'], identities: ['intellectual', 'builder', 'athlete'], pace: 'hard',
    training: {daysPerWeek: 4}, mind: {read: 30, readAt: 'evening', topics: 'Probability, statistics and C++ for quant interviews'},
    areas: {direction: {mission: 'Become a quant developer: sharp maths and physics, clean fast code, and a body and mind that keep up with both.'}},
  })
  draftFromApp()
  rehearse()
  goLive()
  for (const id of ['sleep', 'career', 'learning', 'direction', 'ai']) edit(`areas.${id}.on`, true)
  edit('areas.career.shots', 2)
  edit('areas.career.goalHours', 5)
  edit('areas.learning.topic', 'Probability, statistics and C++ for quant interviews')
  edit('areas.learning.problem', true)
  edit('areas.learning.tutor', true)
  edit('areas.direction.goals', [
    {t: 'A quant developer offer at a trading firm', by: '2027-09-30', stretch: false},
    {t: 'Solve 300 probability and brainteaser problems', by: '2027-04-30', stretch: false},
    {t: 'Read 24 books this year, physics and beyond', by: '2027-12-31', stretch: true},
  ])
  const id = propose({source: 'mentor', title: 'Three applications a week', why: 'Quant firms hire in cycles and most applications miss: about 20 minutes each, and 52 more chances a year at the role you ranked first.', ops: [{path: 'areas.career.shots', to: 3}]})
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
  if (!state.sleep[today] && nowM >= 7 * 60 + 15) state.sleep[today] = {b: '23:50', w: '07:05'}
  ui.undo = null
}
