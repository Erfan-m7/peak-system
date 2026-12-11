/* The sample person the demo build starts with: three weeks of made-up logs (the test fixture),
   a profile, a plan built and rehearsed by the engine and running, a few areas on, and a short
   recorded Mentor conversation with the proposal it filed. Loaded only by the demo build. */
import { state, save, replaceState } from './store.js'
import { threeWeeks } from './testing/fixture.js'
import { setPerson, draftFromApp, goLive, edit, propose } from './engine/commands.js'
import { rehearse } from './engine/tune.js'

const ASKED = 'Tailor my plan.'
const REPLY = 'I read your plan and your last three weeks. One change is worth making now: three career shots a week instead of two. An application, a pitch or a cold email takes about 20 minutes, and over a year that is 52 more chances at the work you ranked first.\n\n- It is waiting for you on the Plan page. Nothing changes until you accept it.\n- Your bedtime drifts about 40 minutes late at weekends. I have left that for next week rather than start two things at once.'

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
  for (const id of ['career', 'learning', 'direction', 'ai']) edit(`areas.${id}.on`, true)
  edit('areas.career.shots', 2)
  edit('areas.career.goalHours', 4)
  const id = propose({source: 'mentor', title: 'Three career shots a week', why: 'About 20 minutes each, and 52 more chances a year at the work you ranked first.', ops: [{path: 'areas.career.shots', to: 3}]})
  const at = Date.now()
  state.mentor = {chat: [{role: 'you', text: ASKED, at: at - 60000}, {role: 'mentor', text: REPLY, at, changes: id ? [id] : []}]}
  save()
}
