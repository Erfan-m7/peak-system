import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import './engine/index.js'
import { seedSample } from './demo.js'
import { state, L } from './store.js'
import { runKey } from './run.js'
import { homeDomains, domainIds, domainHead, domainMoves, domainUnchecked, actLogField, actLogNutrient, foodGaps, phaseOf, greeting, weekFocus, domainDays, DOMAIN_MAX } from './domains.js'
import { coachAnswer, questionOf } from './coachq.js'

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(2026, 11, 11, 13, 0)); seedSample() })
afterEach(() => vi.useRealTimers())

describe('which domains Home lists', () => {
  it('puts the goals’ domains first, eight at most', () => {
    const ids = domainIds()
    expect(ids.length).toBeLessThanOrEqual(DOMAIN_MAX)
    expect(ids.slice(0, 4)).toEqual(['career', 'energy', 'focus', 'learning'])   // the sample ranks career first; energy and mood comes second
    expect(ids).toContain('sleep')
  })
  it('gives each a status word and what it is measured on, and names a cause once at most', () => {
    const list = homeDomains()
    for (const d of list) {
      expect(['Strong', 'Good', 'Fair', 'Low', 'Not tracked', 'Off']).toContain(d.word)
      expect(d.basis.length).toBeGreaterThan(3)
    }
    const pulls = list.filter(d => d.pull)
    expect(new Set(pulls.map(d => d.pull.lv)).size).toBe(pulls.length)
    // a pull is only ever on a domain whose own outcome it lowered
    expect(list.find(d => d.id === 'energy').pull).toMatchObject({dir: 'down', t: 'Pulled down by late nights'})
    expect(list.find(d => d.id === 'focus').pull).toBeNull()
  })
})

describe('a domain’s page', () => {
  it('counts what moves it plainly, and links to the domain doing the moving', () => {
    const mv = domainMoves('energy')
    expect(mv.length).toBeGreaterThan(0)
    for (const x of mv) {
      expect(x.txt).toMatch(/→ .+: \d+ of \d+ times$/)
      expect(x.n / x.of).toBeGreaterThanOrEqual(0.6)
      expect(x.of).toBeGreaterThanOrEqual(3)
    }
    const h = domainHead('energy')
    expect(h.moving[0]).toMatchObject({to: mv[0].to})
    expect(h.advice.data).toMatch(/matters most here for you/)
    expect(h.advice.src.length).toBeGreaterThan(20)
  })
  it('lists what is not logged, with a one-tap answer that logs today', () => {
    const un = domainUnchecked('mood')
    expect(un.map(u => u.f)).toContain('stress')
    const stress = un.find(u => u.f === 'stress')
    expect(stress.o.map(o => o[1])).toEqual(['Low', 'Some', 'High'])
    actLogField('stress', 2)
    expect(L(runKey()).stress).toBe(2)
    expect(domainUnchecked('mood').map(u => u.f)).not.toContain('stress')
  })
  it('food’s advice uses the person’s own protein numbers', () => {
    expect(domainHead('fuel').advice.data).toMatch(/^Your target: \d+ g of protein a day/)
    expect(domainHead('fuel').moving).toEqual([])
  })
  it('magnesium, vitamin D and omega-3 are a yes or no a day', () => {
    const mag = () => foodGaps().find(x => x.t === 'Magnesium')
    expect(mag()).toMatchObject({status: 'unknown', ask: {f: 'mag', today: null}})
    actLogNutrient('mag', 1)
    expect(mag()).toMatchObject({status: 'low', ask: {today: 1}})
    expect(mag().line).toMatch(/^Yes on 1 of 1 days logged/)
  })
  it('food adds what a diet most often misses', () => {
    const g = foodGaps()
    expect(g.map(x => x.t)).toEqual(['Fibre', 'Magnesium', 'Vitamin D', 'Omega-3', 'Creatine'])
    expect(['ok', 'low']).toContain(g.find(x => x.t === 'Creatine').status)   // logged in the sample
    expect(domainHead('fuel').gaps).toHaveLength(5)
    expect(domainHead('sleep').gaps).toBeNull()
  })
  it('has no head for an unknown id', () => {
    expect(domainHead('nope')).toBeNull()
    expect(state.setup).toBe(true)
  })
})

describe('the time of day', () => {
  it('morning to 11, working hours to 5 pm, evening after', () => {
    const at = h => phaseOf(new Date(2026, 11, 11, h, 0))
    expect([at(6), at(10), at(11), at(16), at(17), at(23), at(2)]).toEqual(['morning', 'morning', 'day', 'day', 'evening', 'evening', 'evening'])
    expect(greeting('day')).toBe('Good afternoon')
  })
})

describe('plain questions on Coach', () => {
  it('reads a typed question', () => {
    expect(questionOf('why am I so tired?')).toBe('tired')
    expect(questionOf('What should I eat for dinner')).toBe('eat')
    expect(questionOf('how is my week')).toBe('week')
    expect(questionOf('What if I read more?')).toBe(null)
  })
  it('answers tiredness from last night and the links in the logs', () => {
    const a = coachAnswer('tired')
    expect(a.t).toBe('Most likely last night.')
    expect(a.points[0]).toMatch(/^You slept 7 h 15 last night, \d+ minutes under your usual/)
    expect(a.points.some(p => /went to bed at 11:50 pm/.test(p))).toBe(true)
    expect(a.src).toMatch(/48 adults/)
  })
  it('answers dinner from the protein left today', () => {
    const a = coachAnswer('eat')
    expect(a.t).toMatch(/^About \d+ g of protein tonight/)
    expect(a.points[0]).toMatch(/^Protein: about \d+ g so far from \d of \d meals/)
  })
  it('sums up the week from the domains', () => {
    const a = coachAnswer('week')
    expect(a.points[0]).toMatch(/planned steps done in the last 7 days/)
    expect(coachAnswer('nope')).toBe(null)
  })
})

describe('the week’s focus and each domain’s week', () => {
  it('picks the one habit that lowered a domain’s own outcome and slipped lately, and says why', () => {
    const f = weekFocus()
    // for his goal, work, the lever is his afternoon coffee: caffeine within 9 h of bed costs sleep,
    // and sleep reaches work; the log lever that measures it is the caffeine cut-off
    expect(f).toMatchObject({lv: 'caf', node: 'caffeine', t: 'No caffeine after 2:00 pm', to: 'fuel'})
    expect(f.why).toMatch(/^Your biggest lever is late caffeine \(afternoon\)\. For your goal of work performance, start here: it reaches it through your sleep\. Improving it would move \d+ parts of the map, most of all your sleep, mood and attention/)
    expect(f.days).toHaveLength(7)
    expect(f.days[0].k < f.days[6].k).toBe(true)   // oldest first
  })
  it('marks each day of a domain kept, missed or not known, with no grades', () => {
    const d = domainDays('sleep')
    expect(d).toHaveLength(7)
    for (const x of d) expect([true, false, null]).toContain(x.ok)
    expect(homeDomains().every(x => Array.isArray(x.days) && x.days.length === 7)).toBe(true)
  })
})

describe('how the coach built today', () => {
  it('names the goal behind each part of life and what it asks of today, and the links it made', async () => {
    const { dayBuild } = await import('./daybuild.js')
    const b = dayBuild(runKey())
    expect(b.goals.map(g => g.t)).toEqual(['Career', 'Mind', 'Body', 'Food', 'Sleep', 'AI'])
    expect(b.goals.find(g => g.t === 'Body')).toMatchObject({today: 'Train at 5:30 pm'})
    expect(b.goals.find(g => g.t === 'Sleep').goal).toMatch(/^8 h 00 a night: in bed 11:00 pm, up 7:00 am$/)
    expect(b.links.map(l => l.to)).toEqual(expect.arrayContaining(['train', 'dinner']))
    expect(b.links.find(l => l.to === 'dinner').t).toMatch(/recovery meal/)
  })
})

describe('your life as a graph', () => {
  it('is the research graph with the sample person over it: habits, goals, logs, today and goals', async () => {
    const { lifeGraph } = await import('./domains.js')
    const { dayRun } = await import('./run.js')
    const { nums } = await import('./core.js')
    const R = dayRun(nums(), runKey())
    const g = lifeGraph(runKey(), {items: R.items, links: R.p.links})
    const ids = g.nodes.map(n => n.id)
    expect(ids).toEqual(expect.arrayContaining(['food', 'sleep', 'caffeine', 'alcohol', 'screens', 'work', 'learning', 'health']))
    expect(ids).not.toContain('smoke')               // he never smoked
    expect(g.answered).toBe(17)
    expect(g.nodes.find(n => n.id === 'work').goal).toBe(true)
    expect(g.lever.id).toBe('caffeine')
    expect(g.goal.id).toBe('work')
    // his late nights and his drinking pull his energy (attention on the map) down in the logs: his own links
    expect(g.edges.find(e => e.a === 'regular' && e.b === 'focus')).toMatchObject({sure: 'yours', seen: expect.stringMatching(/lower energy/)})
    expect(g.edges.find(e => e.a === 'drinks' && e.b === 'focus')).toMatchObject({sure: 'yours', sign: -1, help: false})
    expect(g.goals.length).toBe(5)
    expect(Object.keys(g.today).length).toBeGreaterThan(0)
    for (const e of g.edges) { expect(ids).toContain(e.a); expect(ids).toContain(e.b) }
  })
})

describe('the map around the person', () => {
  it('puts their own numbers on the nodes they log', async () => {
    const { nodeNow, lifeGraph } = await import('./domains.js')
    expect(nodeNow('sleep')).toMatchObject({txt: expect.stringMatching(/^\d\.\d h a night$/), cls: expect.stringMatching(/good|fair|low/)})
    expect(nodeNow('energy').txt).toMatch(/of 5 on average$/)
    expect(nodeNow('purpose')).toBe(null)
    expect(lifeGraph().nodes.find(n => n.id === 'sleep').now).toBeTruthy()
  })
  it('keeps how the answers changed, one entry a day', async () => {
    const { person, setLife } = await import('./engine/commands.js')
    expect(person().lifeLog.length).toBe(2)
    setLife(Object.assign({}, person().life, {phone: 'rare'}))
    expect(person().lifeLog.length).toBe(2)      // the same day: replaced
    expect(person().lifeLog[1].life.phone).toBe('rare')
    setLife(person().life)
    expect(person().lifeLog.length).toBe(2)      // nothing changed: nothing added
  })
})


describe('the coach reads the map', () => {
  it('answers what is holding a part of life back with chains from the habits', async () => {
    const { coachAnswer, questionOf, mapQuestion } = await import('./coachq.js')
    expect(questionOf("What's holding my focus back?")).toBe('map:focus')
    expect(questionOf('how can I improve my sleep')).toBe('map:sleep')
    expect(questionOf('why am I tired')).toBe('tired')
    expect(mapQuestion()).toEqual({id: 'map:work', q: "What's holding my work back?"})
    const a = coachAnswer('map:work')
    // afternoon caffeine costs sleep, and sleep reaches work; so do his phone in bed and little daylight
    expect(a.t).toBe('Mostly late caffeine, through your sleep.')
    expect(a.points[0]).toBe('Late caffeine → Sleep → Work (you said afternoon): moderate evidence.')
    expect(a.points).toContain('Screens in bed → Sleep → Work (you said most nights): moderate evidence.')
    expect(a.points.length).toBeGreaterThan(1)
    expect(a.map).toBe('work')
  })
  it('says how the answers changed since the first time', async () => {
    const { lifeChanges } = await import('./domains.js')
    const ch = lifeChanges()
    expect(ch.since).toBeTruthy()
    expect(ch.find(x => x.id === 'sleep')).toMatchObject({t: 'Sleep', from: 'Under 6 h', to: '7–8 h', better: true})
    expect(ch.find(x => x.id === 'caf')).toMatchObject({from: 'Evening', to: 'Afternoon', better: true})
    expect(ch.every(x => x.better)).toBe(true)
  })
})

describe('answers checked against the logs', () => {
  it('offers the answer the logs point to where it differs', async () => {
    const { lifeGraph, logAnswer } = await import('./domains.js')
    expect(logAnswer('sleep')).toMatchObject({ans: '7'})
    const g = lifeGraph()
    expect(g.nodes.find(n => n.id === 'sleep').fromLogs).toBeUndefined()   // answered 7–8 h, the logs agree
    expect(g.nodes.find(n => n.id === 'screens').fromLogs).toMatchObject({ans: 'some', t: 'Some nights', why: expect.stringMatching(/^phone down on time on \d+% of nights$/)})
    expect(logAnswer('purpose')).toBe(null)
  })
})

