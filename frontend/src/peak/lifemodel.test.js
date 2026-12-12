import { describe, it, expect } from 'vitest'
import { lifeModel, nodeLinks, pullLine, helps, verbOf, NODES, EDGES, SOURCES, LAYERS } from './lifemodel.js'
import { LIFE_QS, normLife, normProfile } from './engine/person.js'

// the sample person's answers (peak/demo.js)
const SAMPLE = {food: 'mix', water: 'mid', smoke: 'never', drink: 'few', caf: 'pm', move: 'sit', cardio: 'some', strength: 'often', sleep: '6', stress: 'some', unwind: 'some', phone: 'most', light: 'low', people: 'week', learn: 'most', purpose: 'most'}
const out = id => EDGES.filter(e => e.a === id).map(e => e.b)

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
      expect(seen.has(e.a + '>' + e.b)).toBe(false)
      seen.add(e.a + '>' + e.b)
      expect(e.t.length).toBeGreaterThan(10)
    }
  })
  it('every node is connected; every outcome and state has something leading to it', () => {
    for (const n of NODES) expect(EDGES.some(e => e.a === n.id || e.b === n.id), n.id).toBe(true)
    for (const n of NODES.filter(x => x.layer !== 'do')) expect(EDGES.some(e => e.b === n.id), n.id).toBe(true)
  })
  it('what you eat reaches nearly every part of life, and sleep is the hub of how you are', () => {
    expect(out('food')).toEqual(expect.arrayContaining(['health', 'metabolic', 'cravings', 'fat', 'mental', 'sleep', 'brain', 'satisfaction']))
    expect(out('sleep').length).toBeGreaterThanOrEqual(10)
    // the habits in the left column are the pillars of how people live, not the app's features
    expect(NODES.filter(n => n.layer === 'do').map(n => n.id)).toEqual(
      ['food', 'protein', 'water', 'alcohol', 'smoke', 'caffeine', 'screens', 'light', 'unwind', 'people', 'purpose', 'learn', 'move', 'cardio', 'strength'])
  })
  it('each habit question is a node, and short labels fit the graph', () => {
    for (const q of LIFE_QS) expect(NODES.some(n => n.habit === q.id), q.id).toBe(true)
    for (const n of NODES) expect(n.s.length, n.s).toBeLessThanOrEqual(16)
  })
  it('a link that lowers something bad helps, and says lowers', () => {
    const e = EDGES.find(x => x.a === 'protein' && x.b === 'cravings')
    expect(helps(e)).toBe(true)
    expect(verbOf(e)).toBe('lowers')
    expect(verbOf(EDGES.find(x => x.a === 'alcohol' && x.b === 'sleep'))).toBe('harms')
    expect(verbOf(EDGES.find(x => x.a === 'cravings' && x.b === 'fat'))).toBe('raises')
    expect(helps(EDGES.find(x => x.a === 'cravings' && x.b === 'fat'))).toBe(false)
  })
})

describe('the person over it', () => {
  it('leaves out habits they do not have; smoking only when answered', () => {
    const ids = g => g.nodes.map(n => n.id)
    expect(ids(lifeModel({}))).not.toContain('smoke')
    expect(ids(lifeModel({life: SAMPLE}))).not.toContain('smoke')
    expect(ids(lifeModel({life: {smoke: 'daily'}}))).toContain('smoke')
    expect(ids(lifeModel({life: {drink: 'none', caf: 'none'}}))).not.toContain('alcohol')
    expect(ids(lifeModel({life: {drink: 'none', caf: 'none'}}))).not.toContain('caffeine')
    expect(lifeModel({life: {drink: 'none'}}).edges.some(e => e.a === 'alcohol')).toBe(false)
  })
  it('marks how hard each answer pulls, and says so', () => {
    const g = lifeModel({life: SAMPLE})
    const n = id => g.nodes.find(x => x.id === id)
    expect(n('sleep').pull).toBe(-1)
    expect(n('cardio').pull).toBe(0)
    expect(n('strength').pull).toBe(1)
    expect(pullLine(n('sleep'))).toBe('Sleep on a work night: 6–7 h. This pulls the links below the wrong way.')
    expect(pullLine(n('strength'))).toBe('Strength training: 2+ a week. This is working for you.')
    expect(pullLine(lifeModel({life: {smoke: 'daily'}}).nodes.find(x => x.id === 'smoke'))).toMatch(/strongest pulls/)
  })
  it('finds the biggest lever from the research, not from what the app tracks', () => {
    expect(lifeModel({life: {smoke: 'daily', sleep: '7'}, goals: ['muscle']}).lever.id).toBe('smoke')
    expect(lifeModel({life: {smoke: 'daily', drink: 'lots', caf: 'late', sleep: 'u6'}, goals: ['sleep', 'career']}).lever.id).toBe('smoke')
    expect(lifeModel({life: {drink: 'lots', sleep: '7'}}).lever.id).toBe('alcohol')
    // ultra-processed food with otherwise fine habits: food is the lever, it reaches so much
    expect(lifeModel({life: {food: 'ready', sleep: '7', phone: 'most'}}).lever.id).toBe('food')
    const g = lifeModel({life: SAMPLE, goals: ['career', 'mind', 'fitness']})
    expect(g.lever).toMatchObject({id: 'sleep', said: '6–7 h', why: 'It reaches your focus, health and work, and 8 more, on strong evidence.'})
    expect(lifeModel({}).lever).toBe(null)
  })
  it('a link seen in the logs is marked on the research link, or added as their own', () => {
    const g = lifeModel({life: SAMPLE, seen: [{a: 'sleep', b: 'energy', txt: 'A late night → lower energy'}, {a: 'light', b: 'energy', txt: 'No daylight → lower energy'}]})
    expect(g.edges.find(e => e.a === 'sleep' && e.b === 'energy').seen).toBe('A late night → lower energy')
    expect(g.edges.find(e => e.a === 'light' && e.b === 'energy')).toMatchObject({sure: 'yours', seen: 'No daylight → lower energy', help: true})
    expect(nodeLinks(g, 'energy').into[0].seen).toBeTruthy()
    const d = lifeModel({life: SAMPLE, seen: [{a: 'alcohol', b: 'energy', txt: '3 or more drinks → lower energy', sign: -1}]})
    expect(d.edges.find(e => e.a === 'alcohol' && e.b === 'energy')).toMatchObject({sign: -1, help: false, verb: 'harms'})
  })
  it('goals make their outcomes count more', () => {
    const g = lifeModel({goals: ['career']})
    expect(g.nodes.find(n => n.id === 'work').goal).toBe(true)
    expect(g.nodes.find(n => n.id === 'muscle').goal).toBe(false)
  })
})

describe('the habit answers on the person', () => {
  it('keeps real answers only, and is absent until there is one', () => {
    expect(normLife({smoke: 'daily', drink: 'gallons', x: 1, caf: 5, cardio: 'often'})).toEqual({smoke: 'daily', cardio: 'often'})
    expect(normLife(null)).toEqual({})
    expect(normProfile({}).life).toBeUndefined()
    expect(normProfile({life: {sleep: 'u6'}}).life).toEqual({sleep: 'u6'})
  })
  it('asks in groups, each question once', () => {
    expect([...new Set(LIFE_QS.map(q => q.g))]).toEqual(['Food', 'Alcohol, smoking, caffeine', 'Moving', 'Sleep and stress', 'People, outdoors, meaning'])
    expect(new Set(LIFE_QS.map(q => q.id)).size).toBe(LIFE_QS.length)
  })
})
