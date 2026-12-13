import { describe, it, expect } from 'vitest'
import { ui } from '../store.js'
import { startEngine } from '../testing/fixture.js'
import '../engine/index.js'
import { fabModel, pageTitle } from './chat.js'
import { propose } from '../engine/commands.js'

describe('fabModel', () => {
  it('counts the changes waiting and names the page it opens over', () => {
    startEngine({trainingDays: 4})
    ui.route = 'simulate'
    expect(fabModel()).toEqual({open: 0, where: 'Forecast'})
    propose({source: 'mentor', title: 'Steps up', ops: [{path: 'train.steps', to: 9500}]})
    expect(fabModel().open).toBe(1)
  })
  it('names an area page by its area, and the Progress views', () => {
    expect(pageTitle('career')).toBe('Career area')
    expect(pageTitle('week')).toBe('This week')
    expect(pageTitle('system')).toBe('Overall progress')
  })
})
