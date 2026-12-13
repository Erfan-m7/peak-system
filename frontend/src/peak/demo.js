/* The sample person the demo build starts with, set up from a real career plan (the logs are made
   up): 22, an eTrading engineer at a bank in Perth, working toward a quant developer role. A
   33-week fixed income plan (warm-up now: markets, the RBA, Hull chapters 1 and 2, then a bond
   pricer in Python) at about an hour a weekday, AI engineering as a 2-hour Saturday build, one
   outreach a week, a weekly note, and four training days, all inside a 10 to 12 hour cap on
   study. Three weeks of logs (the test fixture), the plan built, rehearsed and running, and a
   short recorded Mentor conversation with the proposal it filed. Loaded only by the demo build. */
import { state, ui, save, replaceState, quiet } from './store.js'
import { key, addDays } from './util.js'
import { nums } from './core.js'
import { dayPlan } from './char.js'
import { stepState, doStep, runKey } from './run.js'
import { threeWeeks } from './testing/fixture.js'
import { setPerson, draftFromApp, goLive, edit, propose } from './engine/commands.js'
import { rehearse } from './engine/tune.js'

const ASKED = 'Plan my week around my career plan.'
const REPLY = 'I read your plan and your last three weeks. You are in week 4 of the fixed income warm-up: markets and the RBA, then the bond price on paper. Your study blocks are holding, 5 of 6 days, and the hard problem that opens each one is doing its job.\n\n- One change is worth making now: outreach twice a week until your actions list is clear. Your manager on funding the Macquarie certificate, afma@mq.edu.au on whether the units cover swaps and DV01, and 30 minutes with a trader on what the desk does. It is waiting for your yes, here on Coach.\n- Keep the 10-minute market habit: RBA decisions and the 3- and 10-year yields.\n- In a bad week, drop the Saturday AI build first, never the fixed income gate work.\n- Late nights are what pull your energy down. I have left your bedtime for next week rather than start two things at once.'

export function seedSample() {
  replaceState(Object.assign(threeWeeks(), {prefs: {theme: 'light', accent: 'sky', body: 'male'}}))
  setPerson({
    body: {age: 22, sex: 'm', cm: 180, kg: 76},
    objectives: ['career', 'mind', 'fitness'], identities: ['intellectual', 'builder', 'athlete'], pace: 'steady',
    training: {daysPerWeek: 4}, mind: {read: 60, readAt: 'evening', topics: 'Fixed income: bonds, the yield curve and swaps'},
    // how he lives now, as answered at the start: the life graph is drawn from these
    life: {food: 'mix', water: 'mid', smoke: 'never', drink: 'few', caf: 'pm', move: 'sit', cardio: 'some', strength: 'often', sleep: '7', bedtime: 'some', stress: 'some', unwind: 'some', phone: 'most', light: 'low', people: 'week', learn: 'most', purpose: 'most'},
    // as he answered at the start, three weeks ago: coffee into the evening, under 6 h, no time off
    lifeLog: [
      {d: key(addDays(new Date(), -21)), life: {food: 'mix', water: 'low', smoke: 'never', drink: 'few', caf: 'late', move: 'sit', cardio: 'none', strength: 'often', sleep: 'u6', bedtime: 'varies', stress: 'high', unwind: 'rare', phone: 'most', light: 'low', people: 'week', learn: 'most', purpose: 'some'}},
      {d: key(new Date()), life: {food: 'mix', water: 'mid', smoke: 'never', drink: 'few', caf: 'pm', move: 'sit', cardio: 'some', strength: 'often', sleep: '7', bedtime: 'some', stress: 'some', unwind: 'some', phone: 'most', light: 'low', people: 'week', learn: 'most', purpose: 'most'}},
    ],
    // the protocols he runs: the bedtime his life map ranked first ten days ago (the days fill in
    // from his sleep log), and morning daylight a week ago (from his daylight log)
    protocols: [
      {id: 'bed', t: 'In bed by {time}', kind: 'bed', node: 'regular', time: '23:00', from: '23:00', start: key(addDays(new Date(), -9)), cue: 'When it is 10:30 pm, the phone goes on charge in the kitchen', days: {}},
      {id: 'morning', t: 'Daylight within an hour of waking', kind: 'check', node: 'light', start: key(addDays(new Date(), -6)), cue: 'After breakfast, I walk to the station the long way', days: {}},
    ],
    areas: {
      direction: {mission: 'Become a quant developer: know the markets behind the trading software I build, and stay sharp and fit enough to keep learning.'},
      // the hour a week on the career goal is the weekly note
      career: {goal: 'The weekly note: write up one thing I learned this week, in public'},
    },
  })
  draftFromApp()
  rehearse()
  goLive()
  for (const id of ['sleep', 'career', 'learning', 'direction', 'ai']) edit(`areas.${id}.on`, true)
  // outreach once a week (a manager, a trader, the certificate's provider) and an hour for the weekly note
  edit('areas.career.shots', 1)
  edit('areas.career.goalHours', 1)
  // the fixed income plan: recall first, problems by hand, AI as a quiz and not an answer key
  edit('areas.learning.topic', 'Fixed income warm-up: markets, the RBA, Hull ch. 1-2, then a bond pricer')
  edit('areas.learning.problem', true)
  edit('areas.learning.tutor', true)
  // the plan's week of study, Sunday first ("How to study" in the plan): an hour a weekday and the
  // weekend build
  edit('areas.learning.sessions', [
    'The weekend build: build or extend this stage’s Python project',
    'Read or watch this stage’s sources, then a 5-line summary in your own words',
    'Read or watch this stage’s sources, then a 5-line summary in your own words',
    'This stage’s problems, by hand, before checking the answers',
    'Explain the concept to AI as if to a junior, and ask it to find the gaps',
    'Where this week’s concept shows up in your system at work',
    'Catch up on what slipped this week, or rest: the AI build is today',
  ])
  // AI engineering: a 2-hour Saturday build, one stage at a time
  edit('areas.ai.buildDay', 6)
  edit('areas.ai.buildMinutes', 120)
  edit('areas.direction.goals', [
    {t: 'Explain a trade’s full path through our system from memory', by: '2027-03-15', stretch: false},
    {t: 'Pass the WorldQuant MScFE entrance exam (75% or more)', by: '2027-10-31', stretch: false},
    {t: 'Finish the 33-week fixed income plan: bonds to swap streaming', by: '2028-01-31', stretch: false},
    {t: 'Macquarie Financial Markets Certificate, AFMA accredited', by: '2028-05-31', stretch: false},
    {t: 'A quant developer role', by: '2029-12-31', stretch: true},
  ])
  const id = propose({source: 'mentor', title: 'Outreach twice a week, until your actions list is clear', why: 'Three are waiting in your career plan: your manager on funding the Macquarie certificate, afma@mq.edu.au on unit coverage, and 30 minutes with a trader.', ops: [{path: 'areas.career.shots', to: 2}]})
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
