import { describe, it, expect } from 'vitest'
import { lifeModel, nodeLinks, pullLine, helps, verbOf, NODES, EDGES, SOURCES, LAYERS, ELEMENTS, GROUPS, MYTHS, PANEL, GOAL_IDS, GOAL_T } from './lifemodel.js'
import { LIFE_QS, normLife, normProfile } from './engine/person.js'

// the sample person's answers (peak/demo.js)
const SAMPLE = {food: 'mix', water: 'mid', smoke: 'never', drink: 'few', caf: 'pm', move: 'sit', cardio: 'some', strength: 'often', sleep: '6', bedtime: 'some', stress: 'some', unwind: 'some', phone: 'most', light: 'low', people: 'week', learn: 'most', purpose: 'most'}
const VARIED = {food: 'ready', water: 'mid', smoke: 'never', drink: 'some', caf: 'am', move: 'sit', cardio: 'none', strength: 'none', sleep: '7', bedtime: 'same', stress: 'high', unwind: 'rare', phone: 'some', light: 'mid', people: 'rare', learn: 'week', purpose: 'some'}
const link = (a, b) => EDGES.find(e => e.a === a && e.b === b)

describe('the research map', () => {
  it('every measured link names a source that exists; part-of and reasoned links have none', () => {
    for (const e of EDGES) {
      if (e.sure === 'reasoned' || e.sure === 'part') { expect(e.src, `${e.a} → ${e.b}`).toEqual([]); continue }
      expect(e.src.length, `${e.a} → ${e.b}`).toBeGreaterThan(0)
      for (const s of e.src) expect(SOURCES[s], s).toBeTruthy()
      expect(['strong', 'moderate', 'emerging']).toContain(e.sure)
      expect(e.t.length, `${e.a} → ${e.b}`).toBeGreaterThan(10)
      for (const o of e.also || []) expect(SOURCES[o.src], o.src).toBeTruthy()
    }
  })
  it('every source links to https, or gives its citation alone where no link was checked', () => {
    for (const [id, s] of Object.entries(SOURCES)) expect(s.url, id).toMatch(/^(https:\/\/|$)/)
  })
  it('links run from what you do toward your goals, between known nodes, once per direction', () => {
    const at = Object.fromEntries(NODES.map(n => [n.id, LAYERS.findIndex(l => l.id === n.layer)]))
    const seen = new Set()
    for (const e of EDGES) {
      expect(at[e.a] !== undefined && at[e.b] !== undefined, `${e.a} → ${e.b}`).toBe(true)
      expect(at[e.b]).toBeGreaterThanOrEqual(at[e.a])
      expect(at[e.a]).toBeLessThan(2)
      const k = e.a + '>' + e.b + e.sign
      expect(seen.has(k), k).toBe(false)
      seen.add(k)
    }
    expect(EDGES.length).toBeGreaterThan(120)
  })
  it('covers eleven elements in four groups, every node on one and connected', () => {
    expect(ELEMENTS.map(e => e.id)).toEqual(['sleep', 'food', 'train', 'health', 'psych', 'focus', 'drive', 'habits', 'skill', 'people', 'env'])
    for (const e of ELEMENTS) expect(GROUPS[e.g], e.id).toBeTruthy()
    for (const n of NODES) {
      expect(EDGES.some(e => e.a === n.id || e.b === n.id), n.id).toBe(true)
      if (n.layer !== 'life') expect(ELEMENTS.some(e => e.id === n.el), n.id).toBe(true)
      expect(n.id).toMatch(/^[a-z]{2,16}$/)   // the ids a running protocol can store (person.js normBuild)
      if (n.layer === 'do') expect(n.d.length, n.id).toBeGreaterThan(5)
    }
    expect(NODES.filter(n => n.layer === 'life').map(n => n.id)).toEqual(['work', 'physical', 'learning', 'health'])
    for (const id of GOAL_IDS) { expect(NODES.some(n => n.id === id), id).toBe(true); expect(GOAL_T[id]).toBeTruthy() }
    for (const n of NODES.filter(x => x.layer !== 'do')) expect(EDGES.some(e => e.b === n.id), n.id).toBe(true)
  })
  it('is specific: a morning coffee raises attention, caffeine late lowers sleep, each with its dose and limits', () => {
    const c = link('coffee', 'focus')
    expect(c).toMatchObject({sign: 1, sure: 'moderate', verb: 'raises', src: ['mclellan2016']})
    expect(c.effect).toMatch(/40–300 mg/)
    expect(c.limits).toMatch(/withdrawal/)
    expect(c.also.length).toBeGreaterThan(0)
    expect(link('caffeine', 'sleep')).toMatchObject({sign: -1, verb: 'lowers'})
    expect(NODES.find(n => n.id === 'caffeine').d).toMatch(/9 hours/)
    expect(link('sleep', 'focus')).toMatchObject({sign: 1, src: ['vandongen2003']})
  })
  it('each habit question is answered by one habit on the map, and short labels fit the map', () => {
    for (const q of LIFE_QS) expect(NODES.filter(n => n.habit === q.id).length, q.id).toBe(1)
    for (const n of NODES) expect(n.s.length, n.s).toBeLessThanOrEqual(16)
  })
  it('a link that lowers something bad helps, and says lowers; a goal is helped or hurt', () => {
    const e = EDGES.find(x => x.b === 'stress' && x.sign < 0)
    expect(helps(e)).toBe(true)
    expect(verbOf(e)).toBe('lowers')
    expect(helps(link('caffeine', 'sleep'))).toBe(false)
    expect(verbOf(link('smoke', 'health'))).toBe('hurts')
    expect(verbOf(link('maxstrength', 'physical'))).toBe('is part of')
  })
  it('comes with checked myths and a base blood panel', () => {
    expect(MYTHS.length).toBeGreaterThan(30)
    for (const m of MYTHS) { expect(m.claim.length).toBeGreaterThan(5); expect(m.t.length).toBeGreaterThan(5) }
    expect(PANEL.map(p => p.m).join(' ')).toMatch(/Ferritin.*HbA1c/)
  })
})

describe('the person over it', () => {
  it('leaves out habits they do not have; smoking only when answered', () => {
    const ids = g => g.nodes.map(n => n.id)
    expect(ids(lifeModel({}))).not.toContain('smoke')
    expect(ids(lifeModel({life: SAMPLE}))).not.toContain('smoke')
    expect(ids(lifeModel({life: {smoke: 'daily'}}))).toContain('smoke')
    const none = ids(lifeModel({life: {drink: 'none', caf: 'none'}}))
    for (const id of ['alcohol', 'drinks', 'caffeine', 'coffee']) expect(none).not.toContain(id)
    expect(lifeModel({life: {drink: 'none'}}).edges.some(e => e.a === 'alcohol')).toBe(false)
  })
  it('marks how hard each answer pulls, on the habit and what moves with it, and says so', () => {
    const g = lifeModel({life: SAMPLE})
    const n = id => g.nodes.find(x => x.id === id)
    expect(n('sleep').pull).toBe(-1)
    expect(n('sleephours').pull).toBe(-1)
    expect(n('cardio').pull).toBe(0)
    expect(n('strength').pull).toBe(1)
    expect(n('caffeine').pull).toBe(-1)
    expect(n('coffee').pull).toBe(0)   // the afternoon coffee still sharpens; its cost is on the late-caffeine node
    expect(pullLine(n('sleep'))).toBe('Sleep on a work night: 6–7 h. This pulls the links below the wrong way.')
    expect(pullLine(n('strength'))).toBe('Strength training: 2+ a week. This is working for you.')
    expect(pullLine(lifeModel({life: {smoke: 'daily'}}).nodes.find(x => x.id === 'smoke'))).toMatch(/strongest pulls/)
  })
  it('finds the biggest lever from the research, a habit you were asked about', () => {
    expect(lifeModel({life: {smoke: 'daily', sleep: '7'}, goals: ['muscle']}).lever.id).toBe('smoke')
    expect(lifeModel({life: {smoke: 'daily', drink: 'lots', caf: 'late', sleep: 'u6'}, goals: ['sleep', 'career']}).lever.id).toBe('smoke')
    expect(lifeModel({life: {drink: 'lots', sleep: '7'}, goal: 'health'}).lever.id).toBe('drinks')
    expect(lifeModel({life: {caf: 'late', sleep: '7'}, goal: 'sleep'}).lever.id).toBe('caffeine')
    const g = lifeModel({life: SAMPLE, goals: ['career', 'mind', 'fitness']})
    expect(g.lever).toMatchObject({id: 'sleep', basis: 'answer', said: '6–7 h', forGoal: true, why: expect.stringMatching(/^For your goal of work performance, start here: it reaches it directly\. Improving it would move \d+ parts of the map, most of all your mood, attention and work performance, on strong evidence\.$/)})
    // answered 7–8 h, but the logs show sleep pulling attention down: still the lever, from the logs
    const l = lifeModel({life: Object.assign({}, SAMPLE, {sleep: '7', caf: 'am', phone: 'rare', move: 'feet', light: 'high'}), goals: ['career'], seen: [{a: 'sleep', b: 'focus', txt: 'A late night → lower energy'}]})
    expect(l.lever).toMatchObject({id: 'sleep', basis: 'logs', said: '', why: expect.stringMatching(/^Your answer looks fine, but your logs show it pulling the wrong way\. For your goal of work performance, start here/)})
    expect(lifeModel({}).lever).toBe(null)
  })
  it('a link seen in the logs is marked on the research link, or added as their own', () => {
    const g = lifeModel({life: SAMPLE, seen: [{a: 'sleep', b: 'focus', txt: 'A late night → lower energy'}, {a: 'light', b: 'mood', txt: 'No daylight → lower mood'}]})
    expect(g.edges.find(e => e.a === 'sleep' && e.b === 'focus').seen).toBe('A late night → lower energy')
    expect(g.edges.find(e => e.a === 'light' && e.b === 'mood')).toMatchObject({sure: 'yours', seen: 'No daylight → lower mood', help: true})
    expect(nodeLinks(g, 'focus').into[0].seen).toBeTruthy()
    const d = lifeModel({life: SAMPLE, seen: [{a: 'alcohol', b: 'mood', txt: '3 or more drinks → lower mood', sign: -1}]})
    expect(d.edges.find(e => e.a === 'alcohol' && e.b === 'mood')).toMatchObject({sign: -1, help: false, verb: 'lowers'})
  })
  it('objectives make their parts of the map count more', () => {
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
  it('better sleep moves mood, attention and work most, and reaches learning through them', () => {
    const w = whatIf(g, 'sleep')
    const ids = w.changes.map(c => c.id)
    expect(ids.slice(0, 3)).toEqual(expect.arrayContaining(['mood', 'focus', 'work']))
    expect(ids).toContain('learning')
    expect(w.strong).toBe(true)
    expect(w.changes.find(c => c.id === 'focus')).toMatchObject({via: ['sleep', 'focus'], word: 'a lot'})
  })
  it('less late caffeine moves only through better sleep; less drinking only drops harms', () => {
    const c = whatIf(g, 'caffeine').changes
    expect(c[0]).toMatchObject({id: 'sleep', via: ['caffeine', 'sleep']})
    for (const x of c.slice(1)) expect(x.via[1]).toBe('sleep')
    const a = whatIf(lifeModel({life: VARIED}), 'drinks')
    expect(a.changes.length).toBeGreaterThan(0)
    for (const x of a.changes.filter(y => y.via.length === 2)) expect(link('drinks', x.id).sign).toBe(-1)
  })
  it('chains into a goal start from the habits pulling the wrong way', () => {
    const ch = chainsInto(g, 'work')
    expect(ch.length).toBeGreaterThan(0)
    for (const c of ch) {
      expect(c.nodes[c.nodes.length - 1]).toBe('work')
      expect(g.nodes.find(n => n.id === c.nodes[0]).pull).toBeLessThan(0)
    }
    expect(ch.map(c => c.nodes[0])).toEqual(expect.arrayContaining(['sleep', 'caffeine']))
    expect(chainsInto(g, 'work', {all: true, max: 10}).length).toBeGreaterThan(ch.length)
  })
  it('says what a habit feeds, the better answers, and how the habits stand', () => {
    expect(feedsOf(g, 'strength')).toEqual(['Health', 'Mood'])
    expect(feedsOf(g, 'caffeine')).toEqual([])   // it only harms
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
    expect(stepFeeds(g, {id: 'dinner', area: 'fuel'})).toEqual(['Health', 'Anxiety', 'Mood'])
    expect(stepFeeds(g, {id: 'goal', area: 'career'})).toEqual(['Work'])
  })
})

import { goalOf } from './lifemodel.js'
describe('set around a goal', () => {
  it('starts from the first objective, or work, unless a goal is chosen; older goals carry over', () => {
    expect(goalOf('', ['career'])).toBe('work')
    expect(goalOf('', ['muscle'])).toBe('physical')
    expect(goalOf('', [])).toBe('work')
    expect(goalOf('stress', ['career'])).toBe('stress')
    expect(goalOf('nonsense', ['mind'])).toBe('learning')
    expect(goalOf('brain', [])).toBe('learning')
    expect(goalOf('fat', [])).toBe('health')
    const g = lifeModel({life: VARIED, goal: 'learning'})
    expect(g.goal).toMatchObject({id: 'learning'})
    expect(g.nodes.find(n => n.id === 'learning').target).toBe(true)
  })
  it('picks the lever that reaches the goal hardest, so different goals start in different places', () => {
    const lev = goal => lifeModel({life: VARIED, goal}).lever.id
    expect(lev('physical')).toBe('cardio')
    expect(lev('health')).toBe('drinks')
    expect(lev('stress')).toBe('unwind')
    expect(lifeModel({life: VARIED, goal: 'physical'}).lever.why).toMatch(/^For your goal of physical performance, start here: it reaches it through your fitness\./)
  })
})

import { goalView, routeEdges } from './lifemodel.js'
describe('the path to your goal', () => {
  it('cuts the map down to what moves the goal, what holds it back and the states between, lever first', () => {
    const g = lifeModel({life: VARIED, goal: 'physical'})
    const v = goalView(g)
    expect(v.goal.id).toBe('physical')
    expect(v.habits[0].id).toBe(g.lever.id)
    expect(v.habits.length).toBeLessThanOrEqual(6)
    expect(v.holds.length).toBeLessThanOrEqual(3)
    for (const n of v.habits) expect(n.goalSign).toBe(1)
    for (const n of v.holds) expect(n.goalSign).toBe(-1)
    expect(v.states.map(n => n.id)).toEqual(expect.arrayContaining(['muscle', 'fitness']))
    const ids = new Set([...v.habits, ...v.holds, ...v.states].map(n => n.id).concat('physical'))
    for (const e of v.edges) { expect(ids.has(e.a)).toBe(true); expect(ids.has(e.b)).toBe(true) }
    expect(v.edges.length).toBeLessThan(g.edges.length / 3)
    for (const h of v.habits) expect(routeEdges(g, h.id).length).toBeGreaterThan(0)
  })
  it('leaves out of what holds you back the habits you said you avoid', () => {
    const v = goalView(lifeModel({life: {phone: 'rare', caf: 'am', drink: 'few'}, goal: 'sleep'}))
    expect(v.holds.map(n => n.id)).not.toContain('screens')
    expect(v.holds.map(n => n.id)).not.toContain('caffeine')
    expect(goalView(lifeModel({life: {phone: 'most'}, goal: 'sleep'})).holds.map(n => n.id)).toContain('screens')
  })
  it('gives the chain of links from a habit to the goal, in order', () => {
    const g = lifeModel({life: VARIED, goal: 'work'})
    const r = routeEdges(g, 'caffeine')
    expect(r[0].a).toBe('caffeine')
    expect(r[r.length - 1].b).toBe('work')
    for (let i = 1; i < r.length; i++) expect(r[i].a).toBe(r[i - 1].b)
  })
})
