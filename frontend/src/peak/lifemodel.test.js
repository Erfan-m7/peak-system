import { describe, it, expect } from 'vitest'
import { lifeModel, nodeLinks, pullLine, NODES, EDGES, SOURCES, LAYERS } from './lifemodel.js'
import { LIFE_QS, normLife, normProfile } from './engine/person.js'

const ERFAN = {smoke: 'never', drink: 'few', caf: 'pm', sleep: '6', move: 'sit', food: 'mix', phone: 'most', light: 'low', people: 'week'}

describe('the research graph', () => {
  it('every measured link names a source that exists; only reasoned links have none', () => {
    for (const e of EDGES) {
      if (e.sure === 'reasoned') { expect(e.src).toEqual([]); continue }
      expect(e.src.length, `${e.a} → ${e.b}`).toBeGreaterThan(0)
      for (const s of e.src) expect(SOURCES[s], s).toBeTruthy()
      expect(['strong', 'moderate', 'emerging']).toContain(e.sure)
    }
  })
  it('every source is used and links to https', () => {
    const used = new Set(EDGES.flatMap(e => e.src))
    for (const [id, s] of Object.entries(SOURCES)) {
      expect(used.has(id), id).toBe(true)
      expect(s.url).toMatch(/^https:\/\//)
    }
  })
  it('links run from what you do toward your life, between known nodes, once each', () => {
    const at = Object.fromEntries(NODES.map(n => [n.id, LAYERS.findIndex(l => l.id === n.layer)]))
    const seen = new Set()
    for (const e of EDGES) {
      expect(at[e.a] !== undefined && at[e.b] !== undefined, `${e.a} → ${e.b}`).toBe(true)
      expect(at[e.b]).toBeGreaterThanOrEqual(at[e.a])
      expect(seen.has(e.a + e.b)).toBe(false)
      seen.add(e.a + e.b)
      expect(e.t.length).toBeGreaterThan(10)
    }
  })
  it('every node is connected, and every outcome has something leading to it', () => {
    for (const n of NODES) expect(EDGES.some(e => e.a === n.id || e.b === n.id), n.id).toBe(true)
    for (const n of NODES.filter(x => x.layer === 'life')) expect(EDGES.some(e => e.b === n.id), n.id).toBe(true)
  })
  it('each habit question is a node', () => {
    for (const q of LIFE_QS) expect(NODES.some(n => n.habit === q.id), q.id).toBe(true)
  })
})

describe('the person over it', () => {
  it('leaves out habits they do not have; smoking only when asked about and answered', () => {
    const ids = g => g.nodes.map(n => n.id)
    expect(ids(lifeModel({}))).not.toContain('smoke')
    expect(ids(lifeModel({life: ERFAN}))).not.toContain('smoke')
    expect(ids(lifeModel({life: {smoke: 'daily'}}))).toContain('smoke')
    expect(ids(lifeModel({life: {drink: 'none', caf: 'none'}}))).not.toContain('alcohol')
    expect(ids(lifeModel({life: {drink: 'none', caf: 'none'}}))).not.toContain('caffeine')
    // no dangling links to a node left out
    const g = lifeModel({life: {drink: 'none'}})
    expect(g.edges.some(e => e.a === 'alcohol')).toBe(false)
  })
  it('marks how hard each answer pulls, and says so', () => {
    const g = lifeModel({life: ERFAN})
    const n = id => g.nodes.find(x => x.id === id)
    expect(n('sleep').pull).toBe(-1)
    expect(n('screens').pull).toBe(-1)
    expect(n('alcohol').pull).toBe(0)
    expect(pullLine(n('sleep'))).toBe('Sleep on a work night: 6–7 h. This pulls the links below the wrong way.')
    expect(pullLine(lifeModel({life: {smoke: 'daily'}}).nodes.find(x => x.id === 'smoke'))).toMatch(/strongest pulls/)
  })
  it('finds the biggest lever: a daily smoker’s is smoking, the sample person’s is sleep', () => {
    expect(lifeModel({life: {smoke: 'daily', sleep: '7'}, goals: ['muscle']}).lever.id).toBe('smoke')
    expect(lifeModel({life: {smoke: 'daily', drink: 'lots', caf: 'late', sleep: 'u6'}, goals: ['sleep', 'career']}).lever.id).toBe('smoke')
    expect(lifeModel({life: {drink: 'lots', sleep: '7'}}).lever.id).toBe('alcohol')
    expect(lifeModel({life: {caf: 'late', sleep: '7'}}).lever.id).toBe('caffeine')
    const g = lifeModel({life: ERFAN, goals: ['career', 'mind', 'fitness']})
    expect(g.lever.id).toBe('sleep')
    expect(g.lever).toMatchObject({said: '6–7 h', why: expect.stringMatching(/^It reaches your .+, on strong evidence\.$/)})
    expect(lifeModel({}).lever).toBe(null)
  })
  it('a link seen in the logs is marked on the research link, or added as their own', () => {
    const g = lifeModel({life: ERFAN, seen: [{a: 'sleep', b: 'energy', txt: 'A late night → lower energy'}, {a: 'light', b: 'energy', txt: 'No daylight → lower energy'}]})
    expect(g.edges.find(e => e.a === 'sleep' && e.b === 'energy').seen).toBe('A late night → lower energy')
    expect(g.edges.find(e => e.a === 'light' && e.b === 'energy')).toMatchObject({sure: 'yours', seen: 'No daylight → lower energy'})
    expect(nodeLinks(g, 'energy').into[0].seen).toBeTruthy()
    const d = lifeModel({life: ERFAN, seen: [{a: 'alcohol', b: 'energy', txt: '3 or more drinks → lower energy', sign: -1}]})
    expect(d.edges.find(e => e.a === 'alcohol' && e.b === 'energy').sign).toBe(-1)
  })
  it('goals make their outcomes count more', () => {
    const g = lifeModel({goals: ['career']})
    expect(g.nodes.find(n => n.id === 'career').goal).toBe(true)
    expect(g.nodes.find(n => n.id === 'body').goal).toBe(false)
  })
})

describe('the habit answers on the person', () => {
  it('keeps real answers only, and is absent until there is one', () => {
    expect(normLife({smoke: 'daily', drink: 'gallons', x: 1, caf: 5})).toEqual({smoke: 'daily'})
    expect(normLife(null)).toEqual({})
    expect(normProfile({}).life).toBeUndefined()
    expect(normProfile({life: {sleep: 'u6'}}).life).toEqual({sleep: 'u6'})
  })
})
