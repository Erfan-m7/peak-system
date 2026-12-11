import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ui } from '../peak/store.js'
import { ROUTES, REDIRECTS, areaPath, go, nav, onWorkout, routeId, setNav, tabOf, takeArrive } from './nav.js'

const navigate = vi.fn()
beforeEach(() => { navigate.mockClear(); setNav(navigate); takeArrive(); delete ui.liftEdit })

describe('ROUTES', () => {
  it('puts every page under one of the four tabs', () => {
    expect(ROUTES).toEqual({
      today: '/today',
      mentor: '/plan', profile: '/plan/profile',
      gym: '/plan/gym', workout: '/plan/gym/workout',
      areas: '/plan/areas', playbook: '/plan/playbook', character: '/plan/identity',
      protocol: '/plan/evidence', know: '/plan/evidence/claims', verdicts: '/plan/evidence/claims',
      simulate: '/forecast',
      week: '/progress', system: '/progress/overall', you: '/progress/overall',
      settings: '/settings',
    })
  })
  it('redirects every path from before to a live page', () => {
    expect(REDIRECTS['/system/gym']).toBe('/plan/gym')
    expect(REDIRECTS['/mentor/week']).toBe('/progress')
    expect(REDIRECTS['/system']).toBe('/plan')
    expect(REDIRECTS['/system/progress']).toBe('/progress/overall')
    const live = Object.values(ROUTES)
    for (const [from, to] of Object.entries(REDIRECTS)) {
      expect(live).toContain(to)
      expect(live).not.toContain(from)
    }
  })
  it('builds an area path', () => {
    expect(areaPath('sleep')).toBe('/area/sleep')
    expect(areaPath('a b')).toBe('/area/a%20b')
  })
})

describe('routeId', () => {
  it('maps every route to the view id the engine expects', () => {
    expect(routeId('/today')).toBe('today')
    expect(routeId('/plan')).toBe('mentor')
    expect(routeId('/plan/profile')).toBe('mentor')
    expect(routeId('/progress')).toBe('week')
    expect(routeId('/progress/overall')).toBe('system')
    expect(routeId('/plan/gym')).toBe('gym')
    expect(routeId('/plan/gym/workout')).toBe('gym')
    expect(routeId('/forecast')).toBe('simulate')
    expect(routeId('/plan/identity')).toBe('character')
    expect(routeId('/plan/areas')).toBe('areas')
    expect(routeId('/plan/evidence')).toBe('protocol')
    expect(routeId('/plan/evidence/claims')).toBe('verdicts')
    expect(routeId('/settings')).toBe('settings')
  })
  it('gives an old path the id of the page it redirects to', () => {
    expect(routeId('/week')).toBe('week')
    expect(routeId('/mentor/week')).toBe('week')
    expect(routeId('/gym')).toBe('gym')
    expect(routeId('/system/gym/workout')).toBe('gym')
    expect(routeId('/know')).toBe('protocol')
    expect(routeId('/system/know/claims')).toBe('verdicts')
    expect(routeId('/system/progress')).toBe('system')
  })
  it('gives the area id for an area page', () => {
    expect(routeId('/area/sleep')).toBe('sleep')
    expect(routeId('/area/limits/')).toBe('limits')
  })
  it('falls back to today', () => {
    expect(routeId('/')).toBe('today')
    expect(routeId('/nope')).toBe('today')
    expect(routeId('/plan/nope')).toBe('today')
    expect(routeId(undefined)).toBe('today')
  })
  it('round-trips every route the table knows', () => {
    // the workout and the profile page share the id of the page above them
    const shared = [ROUTES.workout, ROUTES.profile]
    for (const path of Object.values(ROUTES)) {
      if (!shared.includes(path)) expect(ROUTES[routeId(path)]).toBe(path)
    }
  })
})

describe('tabOf', () => {
  it('knows the tab of every route', () => {
    expect(tabOf('/today')).toBe('today')
    for (const p of ['/plan', '/plan/profile', '/plan/gym', '/plan/gym/workout', '/plan/areas', '/plan/identity', '/plan/evidence', '/plan/evidence/claims', '/plan/', '/area/sleep']) expect(tabOf(p)).toBe('mentor')
    expect(tabOf('/forecast')).toBe('forecast')
    for (const p of ['/progress', '/progress/overall']) expect(tabOf(p)).toBe('progress')
  })
  it('gives Settings and unknown paths no tab', () => {
    expect(tabOf('/settings')).toBe(null)
    expect(tabOf('/plans')).toBe(null)
    expect(tabOf('/progression')).toBe(null)
    expect(tabOf('/nope')).toBe(null)
  })
  it('puts an old path on the tab it redirects to', () => {
    expect(tabOf('/week')).toBe('progress')
    expect(tabOf('/mentor/week')).toBe('progress')
    expect(tabOf('/gym')).toBe('mentor')
    expect(tabOf('/system/gym/workout')).toBe('mentor')
    expect(tabOf('/know/claims')).toBe('mentor')
    expect(tabOf('/system/simulate')).toBe('forecast')
    expect(tabOf('/system')).toBe('mentor')
  })
  it('an empty path is Today', () => {
    expect(tabOf('')).toBe('today')
    expect(tabOf('/')).toBe('today')
  })
})

describe('onWorkout', () => {
  it('is true on the guided workout only', () => {
    expect(onWorkout('/plan/gym/workout')).toBe(true)
    expect(onWorkout('/plan/gym/workout/')).toBe(true)
    expect(onWorkout('/plan/gym')).toBe(false)
    expect(onWorkout('/today')).toBe(false)
  })
})

describe('go', () => {
  it('opens a view by id', () => {
    go('verdicts')
    expect(navigate).toHaveBeenCalledWith('/plan/evidence/claims')
    go('you')
    expect(navigate).toHaveBeenLastCalledWith('/progress/overall')
    go('week')
    expect(navigate).toHaveBeenLastCalledWith('/progress')
    go('gym')
    expect(navigate).toHaveBeenLastCalledWith('/plan/gym')
    go('protocol')
    expect(navigate).toHaveBeenLastCalledWith('/plan/evidence')
    go('mentor')
    expect(navigate).toHaveBeenLastCalledWith('/plan')
    go('profile')
    expect(navigate).toHaveBeenLastCalledWith('/plan/profile')
    go('workout')
    expect(navigate).toHaveBeenLastCalledWith('/plan/gym/workout')
  })
  it('treats any other id as an area', () => {
    go('sleep')
    expect(navigate).toHaveBeenCalledWith('/area/sleep')
  })
  it('remembers the arrival target once', () => {
    go('today', 'say')
    expect(takeArrive()).toBe('say')
    expect(takeArrive()).toBe(null)
  })
  it('sends lift, lift-log and program targets to the gym', () => {
    go('train', 'k-squat')
    expect(navigate).toHaveBeenLastCalledWith('/plan/gym')
    expect(ui.liftEdit).toBe(true)
    expect(takeArrive()).toBe('k-squat')
    go('train', 'lifts')
    expect(navigate).toHaveBeenLastCalledWith('/plan/gym')
    go('train', 'program')
    expect(navigate).toHaveBeenLastCalledWith('/plan/gym')
    go('train', 'steps')
    expect(navigate).toHaveBeenLastCalledWith('/area/train')
  })
  it('nav() passes a path straight through', () => {
    nav('/settings')
    expect(navigate).toHaveBeenCalledWith('/settings')
  })
})
