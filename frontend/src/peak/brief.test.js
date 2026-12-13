import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import './engine/index.js'
import { seedSample } from './demo.js'
import { runKey } from './run.js'
import { lifeGraph } from './domains.js'
import { briefing, sleepLine, routeLine } from './brief.js'
import { cardOf, questionOf } from './coachq.js'

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(2026, 11, 11, 9, 0)); seedSample() })
afterEach(() => vi.useRealTimers())

describe('the briefing', () => {
  it('says what last night’s sleep means for today', () => {
    expect(sleepLine(0)).toBe(null)
    expect(sleepLine(5.5)).toMatch(/^You slept 5 h 30\. That is short: expect attention and mood to dip/)
    expect(sleepLine(6.5)).toMatch(/a little short/)
    expect(sleepLine(7.8)).toMatch(/what your attention and mood run on/)
  })
  it('gives the one move and the route by which it reaches the goal', () => {
    const g = lifeGraph()
    expect(routeLine(g)).toBe('It protects your sleep, which carries your work performance.')
    const b = briefing({k: runKey(), g, waiting: 2})
    expect(b.hello).toBe('Good morning')
    const move = b.lines.find(l => l.id === 'move')
    expect(move).toMatchObject({t: 'Your one move: no caffeine after 2:00 pm. It protects your sleep, which carries your work performance.', to: 'map:caffeine'})
    expect(b.lines.find(l => l.id === 'waiting').t).toBe('2 changes are waiting for your yes.')
    expect(b.lines.find(l => l.id === 'logs').t).toMatch(/^Your logs keep showing it: /)
    expect(b.speech.startsWith('Good morning. ')).toBe(true)
    expect(b.asks[0]).toBe('Where should I start?')
    expect(questionOf(b.asks[1])).toBe('map:work')
  })
})

describe('what Peak pulls up', () => {
  it('knows a request for a card from a question', () => {
    expect(cardOf('Where should I start?')).toBe('path')
    expect(cardOf('show me my map')).toBe('path')
    expect(cardOf('What’s my day?')).toBe('day')
    expect(cardOf('my protocols')).toBe('protocols')
    expect(cardOf('why am I tired')).toBe(null)
    expect(cardOf("What's holding my work back?")).toBe(null)
  })
})
