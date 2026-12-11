/* The sample person the demo build starts with: three weeks of made-up logs (the test fixture),
   a profile, a plan built and rehearsed by the engine and running, a few areas on, and a short
   recorded Mentor conversation with the proposal it filed. Loaded only by the demo build. */
import { state, save, replaceState } from './store.js'
import { threeWeeks } from './testing/fixture.js'
import { setPerson, draftFromApp, goLive, edit, propose } from './engine/commands.js'
import { rehearse } from './engine/tune.js'

const ASKED = 'Tailor my plan.'
const REPLY = 'I read your plan and your last three weeks. One change is worth making now: raise your daily steps to 9,500. It costs about 15 minutes a day, needs no new habit, and supports the lean-out you ranked first.\n\n- It is waiting for you on the Plan page. Nothing changes until you accept it.\n- Your bedtime drifts about 40 minutes late at weekends. I have left that for next week rather than start two things at once.'

export function seedSample() {
  replaceState(Object.assign(threeWeeks(), {prefs: {theme: 'dark', accent: 'lime', body: 'male'}}))
  setPerson({
    body: {age: 24, sex: 'm', cm: 180, kg: 76},
    objectives: ['lean', 'mind', 'career'], identities: ['shredded', 'intellectual'], pace: 'hard',
    training: {daysPerWeek: 4}, mind: {read: 30, readAt: 'evening'},
    areas: {direction: {mission: 'Build a body and a mind that let me do my best work for decades.'}},
  })
  draftFromApp()
  rehearse()
  goLive()
  for (const id of ['career', 'learning', 'direction', 'ai']) edit(`areas.${id}.on`, true)
  const id = propose({source: 'mentor', title: 'Steps up to 9,500', why: 'Cheap, pays within a week, and supports the lean-out you ranked first.', ops: [{path: 'train.steps', to: 9500}]})
  const at = Date.now()
  state.mentor = {chat: [{role: 'you', text: ASKED, at: at - 60000}, {role: 'mentor', text: REPLY, at, changes: id ? [id] : []}]}
  save()
}
