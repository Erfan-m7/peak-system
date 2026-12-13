// How the coach built today: the goal behind each part of life and what it asks of today, and
// where the parts were lined up with each other (food around training, caffeine around sleep,
// study clear of the session: char.js lineUp). Read by Your day and by Coach.
//
//   dayBuild(k)   → null without a running plan, else
//                   {goals: [{area, t, goal, today}], links: [{from, to, t}], trainDay}
import { state, nums, engineLive } from './store.js'
import { fromKey, hm, toMin } from './util.js'
import { dayPlan } from './char.js'
import { tclock } from './run.js'
import { config, person } from './engine/commands.js'
import { OBJECTIVES } from './engine/person.js'

const BODY = ['lean', 'muscle', 'strength', 'fitness']
const on = (c, id) => !!(c.areas && c.areas[id] && c.areas[id].on)

// the person's nearest dated goal (Direction), else their mission
function careerGoal(c) {
  const d = (c.areas && c.areas.direction) || {}
  const g = (Array.isArray(d.goals) ? d.goals : []).filter(x => x && x.t && !x.stretch).sort((a, b) => String(a.by || '9').localeCompare(String(b.by || '9')))[0]
  return g ? g.t : (d.mission || '')
}

export function dayBuild(k) {
  if (!engineLive() || !state.setup) return null
  const n = nums(), p = dayPlan(n, k), c = config(), who = person() || {}
  const at = id => p.items.find(x => x.id === id)
  const goals = []
  if (on(c, 'career')) {
    const o = at('career-shot')
    goals.push({area: 'career', t: 'Career', goal: careerGoal(c) || 'Your career goal', today: o ? `${o.label} today` : 'No outreach planned today'})
  }
  if (on(c, 'learning') || (c.day && c.day.read)) {
    const r = at('read'), LN = (c.areas && c.areas.learning) || {}, topic = LN.topic || 'Study and reading'
    const ses = Array.isArray(LN.sessions) ? LN.sessions[fromKey(k).getDay()] : ''
    goals.push({area: 'learning', t: 'Mind', goal: topic, today: r ? `Study at ${tclock(r.m)}${ses ? `: ${ses.replace(/[.\s]+$/, '').toLowerCase()}` : `, ${(c.day.read && c.day.read.minutes) || 30} minutes`}` : 'No study block today'})
  }
  const bo = (who.objectives || []).find(x => BODY.includes(x)), bt = bo ? OBJECTIVES.find(o => o.id === bo).t : 'Train regularly'
  const days = c.train && Array.isArray(c.train.days) ? c.train.days.length : 0
  goals.push({area: 'train', t: 'Body', goal: `${bt}: ${days} sessions a week`, today: p.trainDay && at('train') ? `Train at ${tclock(at('train').m)}` : 'Rest day: walk and stretch'})
  const meals = p.items.filter(x => ['breakfast', 'snack2', 'lunch', 'snack', 'dinner', 'pre'].includes(x.id)).length
  goals.push({area: 'fuel', t: 'Food', goal: `${n.protein} g of protein${n.kcal ? `, about ${n.kcal.toLocaleString('en')} kcal` : ''} a day`,
    today: p.trainDay ? `${meals} meals, lined up around training` : `${meals} meals, about ${n.meal} g of protein each`})
  // the plan's own night, and tonight's while the bedtime is being eased toward it
  const S = c.sleep || {}, pb = /^\d\d:\d\d$/.test(S.bed || '') ? toMin(S.bed) : p.bedM, pw = /^\d\d:\d\d$/.test(S.wake || '') ? toMin(S.wake) : p.wm
  const len = ((pw - pb + 1440) % 1440) / 60
  goals.push({area: 'sleep', t: 'Sleep', goal: `${hm(len)} a night: in bed ${tclock(pb)}, up ${tclock(pw)}`,
    today: p.bedM !== pb ? `In bed ${tclock(p.bedM)} tonight, stepping toward ${tclock(pb)}` : `In bed ${tclock(p.bedM)}, up ${tclock(p.wm)}`})
  if (on(c, 'ai')) {
    const ai = c.areas.ai, build = ai.buildDay === fromKey(k).getDay()
    const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    goals.push({area: 'ai', t: 'AI', goal: 'Build with AI every week', today: build ? `Build block today, ${ai.buildMinutes || 60} minutes` : Number.isInteger(ai.buildDay) ? `Nothing today: the build is on ${DAYS[ai.buildDay]}` : 'Nothing planned today'})
  }
  return {goals, links: p.links || [], trainDay: p.trainDay}
}
