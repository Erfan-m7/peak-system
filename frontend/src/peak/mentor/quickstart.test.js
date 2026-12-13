import { describe, it, expect, beforeEach } from 'vitest'
import { state, fresh, replaceState } from '../store.js'
import '../engine/index.js'
import { actQuickStart } from './intake.js'
import { engineStatus, config, person } from '../engine/commands.js'

beforeEach(() => { replaceState(fresh(), {persist: false}) })

const body = {age: 29, sex: 'f', cm: 168, kg: 64}

describe('actQuickStart: three answers, a running plan', () => {
  it('builds, forecasts and starts the plan, with the goals’ life areas on', () => {
    const r = actQuickStart({goals: ['career', 'mind'], work: {kind: 'fixed', start: '08:30', end: '17:00'}, wake: '06:30', body})
    expect(r).toEqual({ok: true, live: true})
    expect(engineStatus()).toBe('live')
    expect(state.setup).toBe(true)
    expect(person().objectives).toEqual(['career', 'mind'])
    expect(config().sleep.wake).toBe('06:30')
    expect(config().areas.career.on).toBe(true)
    expect(config().areas.learning.on).toBe(true)
    expect(config().train.days).toHaveLength(2)
  })
  it('keeps how they live, which only the life graph reads', () => {
    expect(actQuickStart({goals: ['mind'], body, life: {smoke: 'daily', drink: 'beer'}}).ok).toBe(true)
    expect(person().life).toEqual({smoke: 'daily'})
  })
  it('a body goal trains three days', () => {
    expect(actQuickStart({goals: ['lean'], work: {kind: 'none'}, body}).ok).toBe(true)
    expect(config().train.days).toHaveLength(3)
  })
  it('asks for what is missing, and for at least one goal', () => {
    expect(actQuickStart({goals: [], body})).toMatchObject({error: expect.stringMatching(/Pick what matters/)})
    expect(actQuickStart({goals: ['mind'], body: {age: 29, sex: 'f'}})).toMatchObject({error: 'Still needed: height, weight.'})
    expect(engineStatus()).not.toBe('live')
  })
})
