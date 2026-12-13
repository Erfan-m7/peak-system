import { describe, it, expect } from 'vitest'
import { PAGES, TOUR, pageFor, tourStep } from './demo-guide.js'
import { ROUTES } from './nav.js'

describe('demo guide', () => {
  it('describes every page in the tour', () => {
    // a domain in the tour is described by the domain page's entry
    for (const path of TOUR) expect(pageFor(path)?.path).toBe(path.startsWith('/area/') ? '/area/' : path)
  })
  it('picks the most specific page', () => {
    expect(pageFor(ROUTES.workout).title).toBe('Guided workout')
    expect(pageFor(ROUTES.profile).title).toBe('Your answers')
    expect(pageFor(ROUTES.verdicts).title).toBe('Claims')
    expect(pageFor('/area/career').title).toBe('A domain')
    expect(pageFor(ROUTES.system).title).toBe('Progress')
    expect(pageFor(ROUTES.week).title).toBe('Progress')
    expect(pageFor(ROUTES.mentor).title).toBe('Peak')
    expect(pageFor(ROUTES.life).title).toBe('The map')
    expect(pageFor(ROUTES.plan).title).toBe('Your plan')
  })
  it('places pages in the tour', () => {
    expect(tourStep(ROUTES.home)).toBe(0)
    expect(tourStep(ROUTES.life)).toBe(1)
    expect(tourStep('/area/focus')).toBe(2)
    expect(tourStep('/area/sleep')).toBe(-1)
    expect(tourStep(ROUTES.gym)).toBe(TOUR.indexOf(ROUTES.gym))
    expect(tourStep(ROUTES.workout)).toBe(-1)
    expect(tourStep('/nowhere')).toBe(-1)
  })
  it('gives each page a description and something to try', () => {
    for (const p of PAGES) { expect(p.what.length).toBeGreaterThan(20); expect(p.try).toBeTruthy() }
  })
})
