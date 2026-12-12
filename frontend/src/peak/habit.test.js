import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { seedSample } from './demo.js'
import { state } from './store.js'
import { person } from './engine/commands.js'
import { habitModel, actStartHabit, actHabitDay, actStopHabit, targetOn, keptOn, suggestHabit, AUTOMATIC_DAYS } from './habit.js'
import { normBuild } from './engine/person.js'

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(2026, 11, 11, 13, 0)); seedSample() })
afterEach(() => vi.useRealTimers())

describe('the habit builder', () => {
  it('suggests the map’s lever as a habit', () => {
    const s = suggestHabit()
    expect(s).toMatchObject({preset: 'bed', node: 'regular'})
    expect(s.t).toMatch(/^In bed by /)
  })
  it('reaches a new wake time in 15-minute steps every two days', () => {
    state.profile.wake = '07:00'
    actStartHabit({preset: 'wake', time: '05:00', k: '2026-12-01'})
    const b = person().build
    expect(b).toMatchObject({kind: 'wake', time: '05:00', from: '07:00', node: 'regular'})
    expect(targetOn(b, '2026-12-01')).toBe('06:45')
    expect(targetOn(b, '2026-12-03')).toBe('06:30')
    expect(targetOn(b, '2026-12-11')).toBe('05:30')   // day 11: the sixth step
    expect(targetOn(b, '2027-01-30')).toBe('05:00')   // and stays there
    const m = habitModel('2026-12-11')
    expect(m).toMatchObject({active: true, t: 'Wake up at 5:00 am', todayT: 'Wake up at 5:30 am', day: 11, of: AUTOMATIC_DAYS})
    expect(m.ramp).toMatchObject({today: '5:30 am', goal: '5:00 am'})
    expect(m.sleepNote).toMatch(/^For 8 hours of sleep, be in bed by 9:30 pm \(9:00 pm once you reach 5:00 am\)/)
    expect(m.node.feeds.length).toBeGreaterThan(0)
  })
  it('marks wake and bed days from the sleep log, and taps for the rest; a miss never resets', () => {
    actStartHabit({preset: 'bed', time: '23:00', k: '2026-12-05'})
    const b = person().build
    // each night is logged under the morning it ends
    state.sleep['2026-12-11'] = {b: '23:20', w: '07:00'}
    expect(keptOn(b, '2026-12-10')).toBe(1)                  // within 30 minutes
    state.sleep['2026-12-10'] = {b: '00:30', w: '07:30'}
    expect(keptOn(b, '2026-12-09')).toBe(0)
    actHabitDay('2026-12-09', 1)
    expect(keptOn(person().build, '2026-12-09')).toBe(1)   // your mark wins over the log
    actStopHabit()
    actStartHabit({t: 'Stretch for five minutes', cue: 'After I shower', k: '2026-12-08'})
    actHabitDay('2026-12-08', 1); actHabitDay('2026-12-09', 0); actHabitDay('2026-12-10', 1)
    const m = habitModel('2026-12-10')
    expect(m).toMatchObject({kind: 'check', kept: 2, missed: 1, day: 3, cue: 'After I shower'})
    expect(m.note).toMatch(/doesn’t reset/)
    expect(m.week).toHaveLength(7)
  })
  it('keeps only a real habit on the person', () => {
    expect(normBuild({t: '', start: '2026-12-01'})).toBe(null)
    expect(normBuild({t: 'Wake', kind: 'wake', start: '2026-12-01'})).toBe(null)   // a wake habit needs its time
    expect(normBuild({t: 'Walk', start: '2026-12-01', days: {'2026-12-01': 1, x: 1, '2026-12-02': 5}})).toMatchObject({kind: 'check', days: {'2026-12-01': 1}})
  })
  it('starts a wake habit tomorrow once this morning’s alarm has gone', () => {
    state.profile.wake = '07:00'
    actStartHabit({preset: 'wake', time: '05:00'})         // 1 pm on the 11th
    expect(person().build.start).toBe('2026-12-12')
    const m = habitModel('2026-12-11')
    expect(m).toMatchObject({soon: true, day: 0, kept: 0, missed: 0, todayT: 'Wake up at 6:45 am'})
  })
})
