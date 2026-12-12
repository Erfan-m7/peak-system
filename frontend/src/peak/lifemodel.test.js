import { describe, it, expect } from 'vitest'
import { lifeModel, nodeLinks, pullLine, helps, verbOf, NODES, EDGES, SOURCES, LAYERS } from './lifemodel.js'
import { LIFE_QS, normLife, normProfile } from './engine/person.js'

// the sample person's answers (peak/demo.js)
const SAMPLE = {food: 'mix', water: 'mid', smoke: 'never', drink: 'few', caf: 'pm', move: 'sit', cardio: 'some', strength: 'often', sleep: '6', bedtime: 'some', stress: 'some', unwind: 'some', phone: 'most', light: 'low', people: 'week', learn: 'most', purpose: 'most'}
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
      ['food', 'protein', 'water', 'alcohol', 'smoke', 'caffeine', 'screens', 'regular', 'light', 'unwind', 'people', 'purpose', 'learn', 'move', 'cardio', 'strength'])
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
    expect(g.lever).toMatchObject({id: 'sleep', basis: 'answer', said: '6–7 h', forGoal: true, why: expect.stringMatching(/^For your goal of work and career, start here: it reaches it directly\. Improving it would move \d+ parts of your life, most of all your focus, energy and mood, on strong evidence\.$/)})
    // answered 7–8 h, but the logs show sleep pulling energy down: still the lever, from the logs
    const l = lifeModel({life: Object.assign({}, SAMPLE, {sleep: '7'}), goals: ['career'], seen: [{a: 'sleep', b: 'energy', txt: 'A late night → lower energy'}]})
    expect(l.lever).toMatchObject({id: 'sleep', basis: 'logs', said: '', why: expect.stringMatching(/^Your answer looks fine, but your logs show it pulling the wrong way\. For your goal of work and career, start here/)})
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

import { whatIf, chainsInto, feedsOf, betterAnswers, habitCounts } from './lifemodel.js'

describe('what if, chains and feeds', () => {
  const g = lifeModel({life: SAMPLE, goals: ['career', 'mind', 'fitness']})
  it('better sleep moves focus, energy and mood most, and reaches work and health through them', () => {
    const w = whatIf(g, 'sleep')
    const ids = w.changes.map(c => c.id)
    expect(ids.slice(0, 3)).toEqual(expect.arrayContaining(['focus', 'energy']))
    expect(ids).toEqual(expect.arrayContaining(['work', 'health', 'mood', 'brain']))
    expect(w.strong).toBe(true)
    expect(w.changes.find(c => c.id === 'focus')).toMatchObject({via: ['sleep', 'focus'], word: 'a lot'})
  })
  it('caffeine in the morning only drops its cost to sleep; drinking less only drops harms', () => {
    const c = whatIf(g, 'caffeine').changes
    expect(c[0].id).toBe('sleep')
    // health moves through better sleep, not through coffee's own link to health
    expect(c.find(x => x.id === 'health').via[0]).toBe('caffeine')
    expect(c.find(x => x.id === 'health').via.length).toBeGreaterThan(2)
    expect(c.some(x => x.id === 'focus' && x.via.length === 2)).toBe(false)
    const a = whatIf(g, 'alcohol')
    expect(a.changes.map(x => x.id)).toEqual(expect.arrayContaining(['sleep', 'health', 'brain', 'mental']))
  })
  it('chains into an outcome start from the habits pulling the wrong way', () => {
    const ch = chainsInto(g, 'work')
    expect(ch.length).toBeGreaterThan(0)
    for (const c of ch) {
      expect(c.nodes[c.nodes.length - 1]).toBe('work')
      expect(g.nodes.find(n => n.id === c.nodes[0]).pull).toBeLessThan(0)
    }
    expect(ch[0].nodes[0]).toBe('sleep')
    expect(chainsInto(g, 'work', {all: true, max: 10}).length).toBeGreaterThan(ch.length)
  })
  it('says what a habit feeds, the better answers, and how the habits stand', () => {
    expect(feedsOf(g, 'strength')).toEqual(['Muscle', 'Health', 'Mental health'])
    expect(betterAnswers('sleep', '6').map(a => a.id)).toEqual(['8', '7'])
    expect(betterAnswers('sleep', '8')).toEqual([])
    expect(habitCounts(g)).toEqual({good: 3, drag: 5, open: 0})   // late caffeine, sitting, 6–7 h, phone in bed, little daylight
  })
})

import { stepNode, stepFeeds } from './lifemodel.js'
describe('the day on the map', () => {
  const g = lifeModel({life: SAMPLE})
  it('puts each step on its node and says what it feeds', () => {
    expect(stepNode({id: 'train', area: 'train'})).toBe('strength')
    expect(stepNode({id: 'dinner', area: 'fuel'})).toBe('food')
    expect(stepNode({id: 'goal', area: 'career'})).toBe('work')
    expect(stepNode({id: 'x', area: 'nothing'})).toBe(null)
    expect(stepFeeds(g, {id: 'dinner', area: 'fuel'})).toEqual(['Health', 'Metabolism', 'Cravings'])
    expect(stepFeeds(g, {id: 'goal', area: 'career'})).toEqual(['Work'])
  })
})

import { goalOf } from './lifemodel.js'
describe('set around a goal', () => {
  const VARIED = {food: 'ready', water: 'mid', smoke: 'never', drink: 'some', caf: 'am', move: 'sit', cardio: 'none', strength: 'none', sleep: '7', bedtime: 'same', stress: 'high', unwind: 'rare', phone: 'some', light: 'mid', people: 'rare', learn: 'week', purpose: 'some'}
  it('starts from the first objective, or health, unless a goal is chosen', () => {
    expect(goalOf('', ['career'])).toBe('work')
    expect(goalOf('', [])).toBe('health')
    expect(goalOf('fat', ['career'])).toBe('fat')
    expect(goalOf('nonsense', ['lean'])).toBe('fat')
    const g = lifeModel({life: VARIED, goal: 'mental'})
    expect(g.goal).toMatchObject({id: 'mental'})
    expect(g.nodes.find(n => n.id === 'mental').target).toBe(true)
  })
  it('picks the lever that reaches the goal hardest, so different goals start in different places', () => {
    const lev = goal => lifeModel({life: VARIED, goal}).lever.id
    expect(lev('health')).toBe('food')
    expect(lev('fat')).toBe('food')
    expect(lev('muscle')).toBe('strength')
    expect(lev('relations')).toBe('people')
    expect(lev('stress')).toBe('unwind')
    expect(lifeModel({life: VARIED, goal: 'fat'}).lever.why).toBe('For your goal of a leaner body, start here: it reaches it directly. Improving it would move 15 parts of your life, most of all your health, metabolism and cravings, on strong evidence.')
  })
})


import { goalView, routeEdges } from './lifemodel.js'
describe('the path to your goal', () => {
  const VARIED = {food: 'ready', water: 'mid', smoke: 'never', drink: 'some', caf: 'am', move: 'sit', cardio: 'none', strength: 'none', sleep: '7', bedtime: 'same', stress: 'high', unwind: 'rare', phone: 'some', light: 'mid', people: 'rare', learn: 'week', purpose: 'some'}
  it('cuts the map down to the habits and states that reach the goal, lever first', () => {
    const g = lifeModel({life: VARIED, goal: 'fat'})
    const v = goalView(g)
    expect(v.goal.id).toBe('fat')
    expect(v.habits[0].id).toBe(g.lever.id)
    expect(v.habits.length).toBeLessThanOrEqual(6)
    expect(v.states.map(n => n.id)).toEqual(expect.arrayContaining(['cravings']))
    // every link shown joins two nodes on the view, and the whole view is far smaller than the map
    const ids = new Set([...v.habits, ...v.states].map(n => n.id).concat('fat'))
    for (const e of v.edges) { expect(ids.has(e.a)).toBe(true); expect(ids.has(e.b)).toBe(true) }
    expect(v.edges.length).toBeLessThan(g.edges.length / 3)
    // every habit shown has a way to the goal
    for (const h of v.habits) expect(routeEdges(g, h.id).length).toBeGreaterThan(0)
  })
  it('gives the chain of links from a habit to the goal, in order', () => {
    const g = lifeModel({life: VARIED, goal: 'work'})
    const r = routeEdges(g, 'alcohol')
    expect(r[0].a).toBe('alcohol')
    expect(r[r.length - 1].b).toBe('work')
    for (let i = 1; i < r.length; i++) expect(r[i].a).toBe(r[i - 1].b)
  })
})
