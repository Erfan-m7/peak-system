import { describe, it, expect, beforeEach } from 'vitest'
import { ui } from './store.js'
import { seed, threeWeeks, startEngine } from './testing/fixture.js'
import './engine/index.js'
import { systemHubModel } from './hub.js'
import { sysNavModel } from './engine/layout.js'
import { fabModel, pageTitle } from './mentor/chat.js'
import { propose } from './engine/commands.js'

beforeEach(() => { seed(threeWeeks()) })

describe('systemHubModel', () => {
  it('has a tile for every System page, Areas first and then the stored order, each saying what it is for', () => {
    const m = systemHubModel()
    expect(m.tiles.map(t => t.id)).toEqual(['areas'].concat(sysNavModel('hub').map(x => x.id).filter(id => id !== 'areas')))
    expect(m.tiles.map(t => t.t)).toEqual(['Areas', 'Progress', 'Gym', 'Playbook', 'Identity', 'Evidence'])
    for (const t of m.tiles) { expect(t.line.length).toBeGreaterThan(8); expect(t.icon).toBeTruthy() }
  })
  it('shows a number where there is one, and none for Evidence', () => {
    const m = systemHubModel(), tile = id => m.tiles.find(t => t.id === id)
    expect(tile('overview').num).toMatchObject({of: '/100'})
    expect(Number(tile('overview').num.v)).toBeGreaterThan(0)
    expect(tile('know').num).toBe(null)
  })
  it('shows no numbers before setup', () => {
    seed({})
    expect(systemHubModel().tiles.every(t => t.num === null)).toBe(true)
  })
})

describe('fabModel', () => {
  it('counts the changes waiting and names the page it opens over', () => {
    startEngine({trainingDays: 4})
    ui.route = 'simulate'
    expect(fabModel()).toEqual({open: 0, where: 'Forecast'})
    propose({source: 'mentor', title: 'Steps up', ops: [{path: 'train.steps', to: 9500}]})
    expect(fabModel().open).toBe(1)
  })
  it('names an area page by its area', () => {
    expect(pageTitle('career')).toBe('Career area')
    expect(pageTitle('hub')).toBe('System')
  })
})
