import { describe, it, expect, beforeEach, vi } from 'vitest'

const json = vi.fn()
vi.mock('./twin.js', () => ({ SAMPLE: { json: (...a) => json(...a) } }))

const { ui } = await import('./store.js')
const { startEngine } = await import('./testing/fixture.js')
await import('./engine/index.js')
const { actAskForecast, vAskModel, actAskApply, actAskClear, askByClaude } = await import('./forecast.js')
const { config } = await import('./engine/commands.js')

beforeEach(() => { startEngine({trainingDays: 4}); ui.fcAsk = null; ui.fcAsked = []; ui.fcBusy = false; json.mockReset() })

describe('asking the Forecast', () => {
  it('Claude reads the question with the fast model; the engine works out the numbers', async () => {
    json.mockResolvedValue({changes: {kcalDelta: 200}, follow: null, weeks: 8, unsupported: ['Travel: not modelled.'], unsafe: ''})
    expect(askByClaude()).toBe(true)
    await actAskForecast('What if I eat a bit more while travelling for two months?')
    expect(json.mock.calls[0][1]).toMatchObject({modelTier: 'fast'})
    expect(json.mock.calls[0][0]).toContain('<question>')
    const a = vAskModel()
    expect(a).toMatchObject({by: 'claude', read: '200 kcal more a day · 8 weeks ahead', weeks: 8, unsupported: ['Travel: not modelled.']})
    expect(a.rows.find(r => r.id === 'weight')).toBeTruthy()
    expect(ui.fcAsked[0]).toMatch(/^What if I eat/)
  })
  it('falls back to the app’s own reader when Claude fails, and says so', async () => {
    json.mockRejectedValue({code: 'network'})
    await actAskForecast('train 5 days a week')
    expect(vAskModel()).toMatchObject({by: 'app', read: 'training 5 days a week', note: expect.stringMatching(/the app read it itself/)})
  })
  it('applies what was asked as the person’s own change, and clears', async () => {
    json.mockResolvedValue({changes: {steps: 12000}})
    await actAskForecast('12,000 steps')
    expect(actAskApply(vAskModel()).ok).toBe(true)
    expect(config().train.steps).toBe(12000)
    actAskClear()
    expect(vAskModel()).toBe(null)
  })
})
