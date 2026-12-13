import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { seedSample } from './demo.js'
import { state, setL } from './store.js'
import { person } from './engine/commands.js'
import { protocolsModel, rankedProtocols, actStartProtocol, actProtocolDay, actStopProtocol, targetOn, keptOn, PROTOCOLS, AREAS, SOURCES, AUTOMATIC_DAYS, PROTOCOLS_MAX } from './habit.js'
import { NODES } from './lifemodel.js'
import { normBuild, normProtocols, normProfile } from './engine/person.js'

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(2026, 11, 11, 13, 0)); seedSample() })
afterEach(() => vi.useRealTimers())

describe('the protocol library', () => {
  it('every protocol has an area, a dose, a mechanism, a grade, sources that exist and a cue', () => {
    const areas = AREAS.map(a => a.id), nodes = NODES.map(n => n.id)
    for (const p of PROTOCOLS) {
      expect(areas, p.id).toContain(p.area)
      expect(p.dose.length, p.id).toBeGreaterThan(20)
      expect(p.why.length, p.id).toBeGreaterThan(20)
      expect(['strong', 'moderate', 'emerging'], p.id).toContain(p.grade)
      expect(p.src.length, p.id).toBeGreaterThan(0)
      for (const s of p.src) expect(SOURCES[s], `${p.id}: ${s}`).toBeTruthy()
      expect(p.cue.length, p.id).toBeGreaterThan(10)
      if (p.node) expect(nodes, p.id).toContain(p.node)
    }
    expect(new Set(PROTOCOLS.map(p => p.id)).size).toBe(PROTOCOLS.length)
  })
  it('says where a popular dose goes further than the evidence', () => {
    expect(PROTOCOLS.find(p => p.id === 'caf').caveat).toMatch(/90–120 minutes .* no trials/)
    expect(PROTOCOLS.find(p => p.id === 'cold').caveat).toMatch(/11 minutes a week .* not a tested dose.*blunted muscle gains/)
    expect(PROTOCOLS.find(p => p.id === 'sauna').caveat).toMatch(/observational/)
  })
})

describe('ranked by the life map', () => {
  it('puts the biggest lever first, then what pulls the wrong way, the off-map ones last', () => {
    const r = rankedProtocols()
    expect(r[0]).toMatchObject({id: 'caf', node: 'caffeine', rank: 'lever'})      // for his goal, work, through sleep
    const ranks = r.map(p => p.rank)
    expect(ranks.lastIndexOf('lever')).toBeLessThan(ranks.indexOf('drag'))
    expect(ranks.slice(ranks.indexOf('off')).every(x => x === 'off')).toBe(true)
    expect(r.find(p => p.id === 'smokefree')).toBeUndefined()      // he never smoked
    expect(r.find(p => p.id === 'bed').running).toBe(true)
  })
})

describe('running protocols', () => {
  it('runs the sample’s two, marking bed from the sleep log and daylight from the day’s log', () => {
    const m = protocolsModel()
    expect(m.runs.map(x => x.id)).toEqual(['bed', 'morning'])
    expect(m.runs[0].kept).toBeGreaterThan(0)
    setL('2026-12-10', 'out', 2)
    expect(keptOn(person().protocols[1], '2026-12-10')).toBe(1)
    setL('2026-12-09', 'out', 0)
    expect(keptOn(person().protocols[1], '2026-12-09')).toBe(0)
    expect(m.room).toBe(true)
    expect(m.suggest.running).toBe(false)
  })
  it('three at most, one of each', () => {
    expect(actStartProtocol('bed')).toMatchObject({error: expect.stringMatching(/already running/)})
    expect(actStartProtocol('strength').ok).toBe(true)
    expect(actStartProtocol('cook')).toMatchObject({error: expect.stringMatching(/Three at most/)})
    actStopProtocol('morning')
    expect(person().protocols.map(b => b.id)).toEqual(['bed', 'strength'])
    expect(PROTOCOLS_MAX).toBe(3)
  })
  it('reaches a new wake time in 15-minute steps, starting tomorrow once the alarm has gone', () => {
    actStopProtocol('bed')
    state.profile.wake = '07:00'
    actStartProtocol('wake', {time: '05:00'})                  // 1 pm on the 11th
    const b = person().protocols.find(x => x.id === 'wake')
    expect(b.start).toBe('2026-12-12')
    expect(targetOn(b, '2026-12-12')).toBe('06:45')
    expect(targetOn(b, '2026-12-22')).toBe('05:30')
    const m = protocolsModel('2026-12-22').runs.find(x => x.id === 'wake')
    expect(m).toMatchObject({todayT: 'Wake up at 5:30 am, every day', day: 11, of: AUTOMATIC_DAYS})
    expect(m.sleepNote).toMatch(/^For 8 hours of sleep, be in bed by 9:30 pm \(9:00 pm once you reach 5:00 am\)/)
    expect(protocolsModel('2026-12-11').runs.find(x => x.id === 'wake')).toMatchObject({soon: true, kept: 0, missed: 0})
  })
  it('your own, tapped each day; a miss never resets', () => {
    actStopProtocol('morning')
    actStartProtocol('own', {t: 'Stretch for five minutes', cue: 'After I shower', k: '2026-12-08'})
    actProtocolDay('own', '2026-12-08', 1); actProtocolDay('own', '2026-12-09', 0); actProtocolDay('own', '2026-12-10', 1)
    const m = protocolsModel('2026-12-10').runs.find(x => x.id === 'own')
    expect(m).toMatchObject({kind: 'check', kept: 2, missed: 1, day: 3, cue: 'After I shower'})
    expect(m.note).toMatch(/doesn’t reset/)
  })
  it('keeps only real protocols on the person, and moves an older single habit over', () => {
    expect(normBuild({t: 'Wake', kind: 'wake', start: '2026-12-01'})).toBe(null)
    expect(normProtocols([{t: 'A', start: '2026-12-01'}, {t: 'A', start: '2026-12-01'}, {t: 'B', start: '2026-12-01'}, {t: 'C', start: '2026-12-01'}, {t: 'D', start: '2026-12-01'}]).map(b => b.t)).toEqual(['A', 'B', 'C'])
    expect(normProfile({build: {t: 'Walk', start: '2026-12-01'}}).protocols.map(b => b.t)).toEqual(['Walk'])
  })
})
