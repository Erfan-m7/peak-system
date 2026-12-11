import { describe, it, expect, beforeEach } from 'vitest'
import { startEngine } from '../testing/fixture.js'
import './index.js'
import { forecastModel, FOLLOW_CHOICES } from './tune.js'
import { simulate } from './simulate.js'
import { config, person } from './commands.js'

beforeEach(() => { startEngine({trainingDays: 4}) })

describe('simulate: opts.follow', () => {
  it('keeps every step at the share given, and scales the change in weight with it', () => {
    const full = simulate(config(), person(), null, {follow: 1}), half = simulate(config(), person(), null, {follow: 0.5})
    expect(full.adherence.kept).toBe(1)
    expect(half.adherence.kept).toBe(0.5)
    const dw = s => s.series.weight[s.weeks].v - s.series.weight[0].v
    expect(Math.abs(dw(half))).toBeCloseTo(Math.abs(dw(full)) / 2, 1)
    const str = s => s.outcomes.find(o => o.id === 'strength').hi
    expect(str(half)).toBeLessThan(str(full))
  })
})

describe('forecastModel', () => {
  it('says where the running plan lands at the likely share, with a headline and a week-by-week path', () => {
    const m = forecastModel()
    expect(m).toMatchObject({which: 'live', simulated: true, weeks: 12})
    expect(m.headline).toMatch(/^By [^:]+: about \d+\.\d kg/)
    expect(m.follow.choices.map(c => c.v)).toEqual(expect.arrayContaining(FOLLOW_CHOICES))
    expect(m.follow.choices.filter(c => c.likely)).toHaveLength(1)
    expect(m.outcomes.map(o => o.id)).toEqual(['weight', 'strength', 'energy', 'sleep', 'mood'])
    expect(m.timeline.map(t => t.w)).toEqual([1, 2, 4, 8, 12])
    expect(m.timeline[4].kgTxt).toMatch(/kg$/)
    expect(m.chart).toBeTruthy()
  })
  it('moves with the share kept: more kept, more change', () => {
    const lo = forecastModel({follow: 0.5}), hi = forecastModel({follow: 0.95})
    const w = m => m.outcomes.find(o => o.id === 'weight').delta
    expect(Math.abs(w(hi))).toBeGreaterThan(Math.abs(w(lo)))
    expect(lo.follow.v).toBe(0.5)
    expect(lo.sub).toMatch(/^If 50% of the plan is kept/)
  })
  it('is null with no plan', async () => {
    const { seed, threeWeeks } = await import('../testing/fixture.js')
    seed(threeWeeks())
    expect(forecastModel()).toBe(null)
  })
})

describe('forecastModel: try a change', () => {
  it('simulates a change to the plan beside the forecast, at the same share kept', () => {
    const m = forecastModel({tryId: 'eat-more'})
    expect(m.tries.find(x => x.on).id).toBe('eat-more')
    expect(m.tried).toMatchObject({id: 'eat-more', refused: '', canApply: true})
    const w = m.tried.rows.find(r => r.id === 'weight')
    expect(parseFloat(w.toTxt)).toBeGreaterThan(parseFloat(w.fromTxt))
    expect(m.tried.ops).toEqual([{path: 'food.kcal', to: expect.any(Number)}])
  })
  it('says why when the bounds refuse it, with no numbers', () => {
    // this plan already sits at the largest deficit the schema allows
    const m = forecastModel({tryId: 'eat-less'})
    expect(m.tried).toMatchObject({id: 'eat-less', rows: []})
    expect(m.tried.refused).toMatch(/under your estimated need/)
    expect(forecastModel({tryId: 'nope'}).tried).toBe(null)
  })
})

describe('forecastModel: a fair comparison', () => {
  it('a change that does not touch food or training leaves the weight where it was', () => {
    const t = forecastModel({tryId: 'bed-earlier'}).tried
    if (t.refused) return
    const w = t.rows.find(r => r.id === 'weight')
    expect(w.toTxt).toBe(w.fromTxt)
    if (t.still) expect(t.stillTxt).toMatch(/^None of these numbers move/)
  })
})

describe('forecastModel: the whole life, led by the person’s goals', () => {
  it('groups what the plan builds, and the headline follows the ranked objectives', async () => {
    const { edit } = await import('./commands.js')
    startEngine({trainingDays: 4, objectives: ['career', 'mind', 'lean']})
    for (const a of ['career', 'learning', 'ai']) edit(`areas.${a}.on`, true)
    const m = forecastModel()
    const ids = m.groups.map(g => g.id)
    expect(ids.slice(0, 3)).toEqual(['career', 'learning', 'focus'])
    expect(ids).toEqual(expect.arrayContaining(['body', 'ai', 'mind', 'sleep']))
    expect(m.groups.find(g => g.id === 'focus').items[0]).toMatchObject({id: 'deepwork', label: 'Deep work', txt: expect.stringMatching(/hours$/)})
    expect(m.headline).toMatch(/career shots/)
    expect(m.headline).toMatch(/hours of (study|reading)/)
  })
  it('a lean goal first puts the body first', () => {
    startEngine({trainingDays: 4, objectives: ['lean']})
    const m = forecastModel()
    expect(m.groups[0].id).toBe('body')
    expect(m.headline).toMatch(/^By [^:]+: about \d+\.\d kg/)
  })
})
