import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ui } from '../peak/store.js'
import { ROUTES, REDIRECTS, areaPath, go, nav, onWorkout, routeId, setNav, tabOf, takeArrive } from './nav.js'

const navigate = vi.fn()
beforeEach(() => { navigate.mockClear(); setNav(navigate); takeArrive(); delete ui.liftEdit })

describe('ROUTES', () => {
  it('puts every page under one of the three tabs', () => {
    expect(ROUTES).toEqual({
      home: '/home', today: '/today', areas: '/domains', life: '/life', protocols: '/protocols',
      gym: '/gym', workout: '/gym/workout',
      mentor: '/coach', profile: '/coach/answers', playbook: '/coach/ideas', character: '/coach/identity',
      protocol: '/coach/evidence', know: '/coach/evidence/claims', verdicts: '/coach/evidence/claims',
      plan: '/coach/plan', simulate: '/coach/forecast',
      week: '/progress', system: '/progress/overall', you: '/progress/overall',
      settings: '/settings',
    })
  })
  it('redirects every path from before to a live page', () => {
    expect(REDIRECTS['/system/gym']).toBe('/gym')
    expect(REDIRECTS['/mentor/week']).toBe('/progress')
    expect(REDIRECTS['/plan']).toBe('/coach')
    expect(REDIRECTS['/plan/areas']).toBe('/domains')
    expect(REDIRECTS['/forecast']).toBe('/coach/forecast')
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
    expect(routeId('/home')).toBe('home')
    expect(routeId('/today')).toBe('today')
    expect(routeId('/coach')).toBe('mentor')
    expect(routeId('/coach/answers')).toBe('mentor')
    expect(routeId('/coach/plan')).toBe('plan')
    expect(routeId('/progress')).toBe('week')
    expect(routeId('/progress/overall')).toBe('system')
    expect(routeId('/gym')).toBe('gym')
    expect(routeId('/gym/workout')).toBe('gym')
    expect(routeId('/coach/forecast')).toBe('simulate')
    expect(routeId('/coach/identity')).toBe('character')
    expect(routeId('/domains')).toBe('areas')
    expect(routeId('/coach/evidence')).toBe('protocol')
    expect(routeId('/coach/evidence/claims')).toBe('verdicts')
    expect(routeId('/settings')).toBe('settings')
  })
  it('gives an old path the id of the page it redirects to', () => {
    expect(routeId('/week')).toBe('week')
    expect(routeId('/mentor/week')).toBe('week')
    expect(routeId('/plan/gym')).toBe('gym')
    expect(routeId('/system/gym/workout')).toBe('gym')
    expect(routeId('/know')).toBe('protocol')
    expect(routeId('/system/know/claims')).toBe('verdicts')
    expect(routeId('/system/progress')).toBe('system')
    expect(routeId('/forecast')).toBe('simulate')
  })
  it('gives the area id for an area page', () => {
    expect(routeId('/area/sleep')).toBe('sleep')
    expect(routeId('/area/limits/')).toBe('limits')
  })
  it('falls back to home', () => {
    expect(routeId('/')).toBe('home')
    expect(routeId('/nope')).toBe('home')
    expect(routeId('/coach/nope')).toBe('home')
    expect(routeId(undefined)).toBe('home')
  })
  it('round-trips every route the table knows', () => {
    // the workout and the answers page share the id of the page above them
    const shared = [ROUTES.workout, ROUTES.profile]
    for (const path of Object.values(ROUTES)) {
      if (!shared.includes(path)) expect(ROUTES[routeId(path)]).toBe(path)
    }
  })
})

describe('tabOf', () => {
  it('knows the tab of every route', () => {
    // Peak: the briefing, the day, the conversation (/coach is the same screen), the plan and the Gym
    for (const p of ['/home', '/today', '/gym', '/gym/workout', '/coach', '/coach/answers', '/coach/ideas', '/coach/identity', '/coach/plan', '/coach/forecast', '/coach/']) expect(tabOf(p)).toBe('home')
    // Map: the map, the areas and their pages, the protocols and the evidence behind them
    for (const p of ['/life', '/domains', '/area/sleep', '/protocols', '/coach/evidence', '/coach/evidence/claims']) expect(tabOf(p)).toBe('map')
    for (const p of ['/progress', '/progress/overall']) expect(tabOf(p)).toBe('progress')
  })
  it('gives Settings and unknown paths no tab', () => {
    expect(tabOf('/settings')).toBe(null)
    expect(tabOf('/coaches')).toBe(null)
    expect(tabOf('/progression')).toBe(null)
    expect(tabOf('/nope')).toBe(null)
  })
  it('puts an old path on the tab it redirects to', () => {
    expect(tabOf('/week')).toBe('progress')
    expect(tabOf('/mentor/week')).toBe('progress')
    expect(tabOf('/plan/gym')).toBe('home')
    expect(tabOf('/system/gym/workout')).toBe('home')
    expect(tabOf('/know/claims')).toBe('map')
    expect(tabOf('/forecast')).toBe('home')
    expect(tabOf('/plan')).toBe('home')
  })
  it('an empty path is Home', () => {
    expect(tabOf('')).toBe('home')
    expect(tabOf('/')).toBe('home')
  })
})

describe('onWorkout', () => {
  it('is true on the guided workout only', () => {
    expect(onWorkout('/gym/workout')).toBe(true)
    expect(onWorkout('/gym/workout/')).toBe(true)
    expect(onWorkout('/gym')).toBe(false)
    expect(onWorkout('/today')).toBe(false)
  })
})

describe('go', () => {
  it('opens a view by id', () => {
    go('verdicts')
    expect(navigate).toHaveBeenCalledWith('/coach/evidence/claims')
    go('you')
    expect(navigate).toHaveBeenLastCalledWith('/progress/overall')
    go('week')
    expect(navigate).toHaveBeenLastCalledWith('/progress')
    go('gym')
    expect(navigate).toHaveBeenLastCalledWith('/gym')
    go('protocol')
    expect(navigate).toHaveBeenLastCalledWith('/coach/evidence')
    go('mentor')
    expect(navigate).toHaveBeenLastCalledWith('/coach')
    go('profile')
    expect(navigate).toHaveBeenLastCalledWith('/coach/answers')
    go('workout')
    expect(navigate).toHaveBeenLastCalledWith('/gym/workout')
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
    expect(navigate).toHaveBeenLastCalledWith('/gym')
    expect(ui.liftEdit).toBe(true)
    expect(takeArrive()).toBe('k-squat')
    go('train', 'lifts')
    expect(navigate).toHaveBeenLastCalledWith('/gym')
    go('train', 'program')
    expect(navigate).toHaveBeenLastCalledWith('/gym')
    go('train', 'steps')
    expect(navigate).toHaveBeenLastCalledWith('/area/train')
  })
  it('nav() passes a path straight through', () => {
    nav('/settings')
    expect(navigate).toHaveBeenCalledWith('/settings')
  })
})
