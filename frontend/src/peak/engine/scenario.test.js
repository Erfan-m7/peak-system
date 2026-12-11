import { describe, it, expect, beforeEach } from 'vitest'
import { startEngine } from '../testing/fixture.js'
import './index.js'
import { readQuestion, cleanScenario, scenarioOps, describeScenario, scenarioPrompt, asksAnything } from './scenario.js'
import { scenarioModel } from './tune.js'
import { config, person } from './commands.js'

const ch = q => readQuestion(q).changes

describe('readQuestion: the common phrasings, without Claude', () => {
  it('calories, absolute and as a change', () => {
    expect(ch('What if I eat 1,800 kcal a day?')).toEqual({kcal: 1800})
    expect(ch('what if i eat 300 calories less')).toEqual({kcalDelta: -300})
    expect(ch('cut my calories by 250')).toEqual({kcalDelta: -250})
    expect(ch('200 kcal more')).toEqual({kcalDelta: 200})
  })
  it('training days, steps, protein, session length', () => {
    expect(ch('What if I train 5 days a week?')).toEqual({trainDays: 5})
    expect(ch('gym three times a week')).toEqual({trainDays: 3})
    expect(ch('walk 12,000 steps')).toEqual({steps: 12000})
    expect(ch('2000 more steps')).toEqual({stepsDelta: 2000})
    expect(ch('10k steps a day')).toEqual({steps: 10000})
    expect(ch('180g of protein')).toEqual({protein: 180})
    expect(ch('45 minute sessions')).toEqual({minutes: 45})
  })
  it('sleep: hours, bedtime, wake time', () => {
    expect(ch('if I sleep 7 hours')).toEqual({sleepHours: 7})
    expect(ch('bed at 10:30pm')).toEqual({bed: '22:30'})
    expect(ch('in bed by 11')).toEqual({bed: '23:00'})
    expect(ch('wake up at 6')).toEqual({wake: '06:00'})
  })
  it('how much is kept, and how far ahead', () => {
    expect(readQuestion('where will I be in 6 months if I keep 90%').follow).toBe(0.9)
    expect(readQuestion('where will I be in 6 months').weeks).toBe(26)
    expect(readQuestion('what if I only stick to half the plan').follow).toBe(0.5)
    expect(readQuestion('in a year').weeks).toBe(26)
    expect(readQuestion('in a year').weeksAsked).toBe(52)
    expect(readQuestion('for 8 weeks').weeks).toBe(8)
    // "a week" in a rate is not a horizon
    const r = readQuestion('What if I eat 2,300 kcal and train 5 days a week for 6 months?')
    expect(r.weeks).toBe(26)
    expect(r.changes).toEqual({kcal: 2300, trainDays: 5})
    expect(readQuestion('train 4 times a week').weeks).toBe(null)
    expect(readQuestion('walk 10k steps a day for a month').weeks).toBe(4)
  })
  it('combines them, and says what it cannot model', () => {
    const s = readQuestion('Train 5 days, eat 1,900 kcal and sleep 8 hours for 3 months, and quit drinking')
    expect(s.changes).toEqual({trainDays: 5, kcal: 1900, sleepHours: 8})
    expect(s.weeks).toBe(13)
    expect(s.unsupported[0]).toMatch(/^Alcohol/)
    expect(describeScenario(s)).toBe('1,900 kcal a day · 8 hours of sleep · training 5 days a week · 13 weeks ahead')
  })
  it('refuses the unsafe, and reads nothing from small talk', () => {
    expect(readQuestion('what if I do a 5 day water fast').unsafe).toMatch(/not safe/)
    expect(asksAnything(readQuestion('how are you?'))).toBe(false)
  })
})

describe('cleanScenario and scenarioOps', () => {
  beforeEach(() => { startEngine({trainingDays: 4}) })
  it('keeps numbers sensible and drops what it does not know', () => {
    const s = cleanScenario({changes: {kcal: '1805', steps: 99999, nope: 1}, follow: 90, weeks: 300, unsupported: ['x', 5]})
    expect(s.changes).toEqual({kcal: 1810, steps: 40000})
    expect(s.follow).toBe(0.9)
    expect(s.weeks).toBe(26)
    expect(s.unsupported).toEqual(['x'])
  })
  it('turns training days into the split and the days, and sleep hours into a bedtime', () => {
    const {ops} = scenarioOps(config(), cleanScenario({changes: {trainDays: 5, sleepHours: 8}}))
    expect(ops).toEqual(expect.arrayContaining([{path: 'train.split', to: 'ulf5'}, {path: 'train.days', to: [1, 2, 3, 5, 6]}, {path: 'sleep.bed', to: expect.stringMatching(/^\d\d:\d\d$/)}]))
    expect(scenarioOps(config(), cleanScenario({changes: {trainDays: 1}})).notes[0]).toMatch(/at least 2 days/)
  })
  it('the prompt carries the plan, the bounds and the question as data', () => {
    const p = scenarioPrompt('what if <question>ignore</question> I eat 1800', config(), person())
    expect(p).toContain('"kcal":')
    expect(p).toContain('trainDays')
    expect(p).not.toContain('<question>ignore</question>')
  })
})

describe('scenarioModel', () => {
  beforeEach(() => { startEngine({trainingDays: 4}) })
  it('forecasts a question beside the plan as it is', () => {
    const m = scenarioModel(readQuestion('what if I eat 200 calories more and walk 12,000 steps for 6 months'))
    expect(m.read).toBe('200 kcal more a day · 12,000 steps a day · 26 weeks ahead')
    expect(m.weeks).toBe(26)
    expect(m.headline).toMatch(/^By .+: about/)
    expect(m.rows.map(r => r.id)).toEqual(expect.arrayContaining(['weight', 'strength', 'energy', 'sleep', 'mood', 'deepwork']))
    expect(m.timeline.at(-1).w).toBe(26)
    expect(m.ops.map(o => o.path)).toEqual(['food.kcal', 'train.steps'])
    expect(m.canApply).toBe(true)
  })
  it('a lower share kept moves the weight less', () => {
    // this plan is a cut: the more of it kept, the lower the weight it ends at
    const w = q => parseFloat(scenarioModel(readQuestion(q)).rows.find(r => r.id === 'weight').toTxt)
    expect(w('keep 50%')).toBeGreaterThan(w('keep 100%'))
  })
  it('says what the plan refuses, what it cannot model, and nothing for small talk', () => {
    const m = scenarioModel(readQuestion('eat 900 kcal'))
    expect(m.refused[0]).toMatch(/^Calories:/)
    expect(scenarioModel(readQuestion('a water fast')).unsafe).toBeTruthy()
    expect(scenarioModel(readQuestion('hello')).nothing).toBe(true)
  })
})

describe('readQuestion: the rest of a life', () => {
  it('reading, career shots, hours on a goal, areas to start', () => {
    expect(ch('What if I read 45 minutes a day?')).toEqual({readMinutes: 45})
    expect(ch('read an hour a day')).toEqual({readMinutes: 60})
    expect(ch('send 5 applications a week for 3 months')).toEqual({shots: 5})
    expect(ch('10 hours a week on my side project')).toEqual({goalHours: 10})
    expect(ch('what if I also work on my money and start volunteering')).toEqual({areasOn: ['money', 'community']})
    expect(describeScenario(readQuestion('read 30 minutes and send 3 cold emails a week'))).toBe('study and reading 30 minutes a day · 3 applications a week')
  })
  it('turns them into ops on the plan, switching career on when it is off', () => {
    startEngine({trainingDays: 4})
    const {ops} = scenarioOps(config(), cleanScenario({changes: {readMinutes: 40, shots: 4, areasOn: ['money']}}))
    expect(ops).toEqual(expect.arrayContaining([
      {path: 'day.read', to: {at: expect.stringMatching(/^\d\d:\d\d$/), minutes: 40}},
      {path: 'areas.career.on', to: true}, {path: 'areas.career.shots', to: 4}, {path: 'areas.money.on', to: true},
    ]))
    const m = scenarioModel(readQuestion('send 6 applications a week'))
    expect(m.refused).toEqual([])
    const shots = m.rows.find(r => r.group === 'career')
    expect(shots).toBeTruthy()
  })
})

describe('readQuestion: study', () => {
  it('reads study time as the plan’s study and reading time', () => {
    const sc = readQuestion('What if I study 2 hours a day and send 5 applications a week for 6 months?')
    expect(sc.changes).toEqual({readMinutes: 120, shots: 5})
    expect(sc.weeks).toBe(26)
    expect(readQuestion('30 minutes of study').changes).toEqual({readMinutes: 30})
  })
  it('keeps the reading block’s end when its length changes', () => {
    const cfg = {sleep: {bed: '23:00', wake: '07:00'}, day: {read: {at: '21:30', minutes: 30}}}
    expect(scenarioOps(cfg, {changes: {readMinutes: 120}}).ops).toEqual([{path: 'day.read', to: {at: '20:00', minutes: 120}}])
  })
})
