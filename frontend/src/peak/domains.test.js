import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import './engine/index.js'
import { seedSample } from './demo.js'
import { state, L } from './store.js'
import { runKey } from './run.js'
import { homeDomains, domainIds, domainHead, domainMoves, domainUnchecked, actLogField, foodGaps, phaseOf, greeting, DOMAIN_MAX } from './domains.js'

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(2026, 11, 11, 13, 0)); seedSample() })
afterEach(() => vi.useRealTimers())

describe('which domains Home lists', () => {
  it('puts the goals’ domains first, eight at most', () => {
    const ids = domainIds()
    expect(ids.length).toBeLessThanOrEqual(DOMAIN_MAX)
    expect(ids.slice(0, 3)).toEqual(['career', 'focus', 'learning'])   // the sample ranks career first
    expect(ids).toContain('sleep')
  })
  it('gives each a status word and a line, and names a pulling domain once at most', () => {
    const list = homeDomains()
    for (const d of list) {
      expect(['Strong', 'Good', 'Fair', 'Low', 'Not tracked', 'Off']).toContain(d.word)
      expect(d.line.length).toBeGreaterThan(3)
    }
    const pulls = list.filter(d => d.pull).map(d => d.pull.t.replace(/ pulls it down|Helped by /g, '').toLowerCase())
    expect(new Set(pulls).size).toBe(pulls.length)
  })
})

describe('a domain’s page', () => {
  it('counts what moves it plainly, and links to the domain doing the moving', () => {
    const mv = domainMoves('focus')
    expect(mv.length).toBeGreaterThan(0)
    for (const x of mv) {
      expect(x.txt).toMatch(/→ .+: \d+ of \d+ times$/)
      expect(x.n / x.of).toBeGreaterThanOrEqual(0.6)
      expect(x.of).toBeGreaterThanOrEqual(3)
    }
    const h = domainHead('focus')
    expect(h.moving[0]).toMatchObject({to: mv[0].to})
    expect(h.advice.data).toMatch(/matters most here for you/)
    expect(h.advice.src.length).toBeGreaterThan(20)
  })
  it('lists what is not logged, with a one-tap answer that logs today', () => {
    const un = domainUnchecked('mood')
    expect(un.map(u => u.f)).toContain('stress')
    const stress = un.find(u => u.f === 'stress')
    expect(stress.o.map(o => o[1])).toEqual(['Low', 'Some', 'High'])
    actLogField('stress', 2)
    expect(L(runKey()).stress).toBe(2)
    expect(domainUnchecked('mood').map(u => u.f)).not.toContain('stress')
  })
  it('food adds what a diet most often misses', () => {
    const g = foodGaps()
    expect(g.map(x => x.t)).toEqual(['Fibre', 'Magnesium', 'Vitamin D', 'Omega-3', 'Creatine'])
    expect(g.find(x => x.t === 'Creatine').status).toBe('ok')   // the sample takes it daily
    expect(domainHead('fuel').gaps).toHaveLength(5)
    expect(domainHead('sleep').gaps).toBeNull()
  })
  it('has no head for an unknown id', () => {
    expect(domainHead('nope')).toBeNull()
    expect(state.setup).toBe(true)
  })
})

describe('the time of day', () => {
  it('morning to 11, working hours to 5 pm, evening after', () => {
    const at = h => phaseOf(new Date(2026, 11, 11, h, 0))
    expect([at(6), at(10), at(11), at(16), at(17), at(23), at(2)]).toEqual(['morning', 'morning', 'day', 'day', 'evening', 'evening', 'evening'])
    expect(greeting('day')).toBe('Good afternoon')
  })
})
