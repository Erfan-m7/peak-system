import { describe, it, expect, beforeEach } from 'vitest'
import { state } from './store.js'
import { startEngine } from './testing/fixture.js'
import './engine/index.js'
import { threeOf, vRunModel, actRough, actTick, runKey } from './run.js'
import { nums, key } from './core.js'
import { edit } from './engine/commands.js'

const items = ids => ids.map(([id, area]) => ({id, area: area || 'focus', label: id, m: 0}))

describe('threeOf: the day’s three, picked by the person’s goals', () => {
  it('one step for each goal first, in the order the day runs', () => {
    const day = items([['wake', 'sleep'], ['out'], ['train', 'train'], ['focus'], ['career-shot', 'career'], ['read', 'learning'], ['bed', 'sleep']])
    expect(threeOf(day, ['career', 'mind', 'lean']).map(x => x.id)).toEqual(['train', 'focus', 'career-shot'])
    expect(threeOf(day, ['sleep']).map(x => x.id)).toEqual(['train', 'focus', 'bed'])
  })
  it('with no goals, a fixed order; with fewer than three steps, all of them', () => {
    expect(threeOf(items([['out'], ['read', 'learning'], ['focus']])).map(x => x.id)).toEqual(['out', 'read', 'focus'])
    expect(threeOf(items([['bed', 'sleep']]), ['career'])).toHaveLength(1)
  })
})

describe('Today: your three and a rough day', () => {
  beforeEach(() => {
    startEngine({trainingDays: 3, objectives: ['career', 'mind']})
    edit('areas.career.on', true)
  })
  it('the ring counts the three, and ticking one moves it', () => {
    const m = vRunModel(nums(), key(new Date()))
    expect(m.three).toHaveLength(3)
    expect(m.head).toMatchObject({total: 3, done: 0})
    actTick(runKey(), m.three[0].id, 'd')
    expect(vRunModel(nums(), key(new Date())).head.done).toBe(1)
  })
  it('a rough day is one tap, kept for the day, and the same tap undoes it', () => {
    const k = runKey()
    actRough(k)
    expect(state.rough[k]).toBe(true)
    expect(vRunModel(nums(), key(new Date())).rough).toBe(true)
    actRough(k)
    expect(state.rough[k]).toBeUndefined()
  })
})
