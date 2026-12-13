// Peak's briefing: what an assistant that knows your whole map would tell you when you open the app,
// in a few plain sentences. Last night's sleep and what it means for today, the one move that
// matters most for your goal and the route by which it gets there, what is next on the day, what
// your own logs keep showing, and anything waiting for your yes. Nothing here is new data: it reads
// the map (peak/lifemodel.js through domains.js lifeGraph), the week's focus, the day (run.js) and
// the proposals (mentor/home.js), and says them in one voice.
//
//   briefing({k, now, g, cur, waiting}) → {hello, lines: [{id, t, to?}], speech, asks: [string]}
import { slept } from './store.js'
import { hm } from './core.js'
import { greeting, phaseOf, weekFocus } from './domains.js'
import { nameOf, GOAL_T } from './lifemodel.js'

const list = a => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '')
const stop = s => (/[.!?]$/.test(s) ? s : s + '.')

/** What last night's sleep means for today, from the research on the map: under 7 h, attention
    lapses build up night after night (Van Dongen 2003) and mood drops (Tomaso 2021). */
export function sleepLine(h) {
  if (!h) return null
  if (h < 6) return `You slept ${hm(h)}. That is short: expect attention and mood to dip today, so put the hard thinking early and skip the late coffee.`
  if (h < 7) return `You slept ${hm(h)}, a little short. Attention slips after a few nights like that, even when you don’t feel it.`
  return `You slept ${hm(h)}. That is what your attention and mood run on.`
}

/** How the lever reaches the goal, in words: "It protects your sleep, which carries work performance." */
export function routeLine(g) {
  const L = g.lever && g.nodes.find(n => n.id === g.lever.id)
  if (!L || !g.goal) return ''
  const goal = GOAL_T[g.goal.id] || g.goal.s.toLowerCase()
  const via = (L.goalVia || []).slice(1, -1).map(id => nameOf(g.nodes.find(n => n.id === id)))
  if (!via.length) return `It reaches your ${goal} directly.`
  return `${L.goalSign < 0 ? 'It protects' : 'It builds'} your ${list(via)}, which ${via.length > 1 ? 'carry' : 'carries'} your ${goal}.`
}

/** The briefing for now. `g` the map for the person, `cur` the current step of the day (run.js
    curStepModel), `waiting` how many proposed changes wait for a decision. */
export function briefing({k, now = new Date(), g, cur = null, waiting = 0}) {
  const phase = phaseOf(now)
  const lines = []
  const h = phase !== 'evening' ? slept(k) : 0
  const sl = sleepLine(h)
  if (sl) lines.push({id: 'sleep', t: sl})
  const f = weekFocus(k)
  if (f) lines.push({id: 'move', t: `Your one move: ${stop(f.t.charAt(0).toLowerCase() + f.t.slice(1))} ${routeLine(g)}`.trim(), to: f.node ? `map:${f.node}` : null})
  else if (!g.answered) lines.push({id: 'move', t: 'Tell me how you live and I’ll find the one move that matters most for your goal.', to: 'habits'})
  // the step on now has its own card under the briefing; only a missed session is worth saying here
  if (cur && cur.kind === 'missed') lines.push({id: 'next', t: 'Training slipped past its time. A short session still counts.'})
  // what the logs keep showing: the link seen most often
  const seen = g.edges.filter(e => e.seen && e.seenN >= 4).sort((a, b) => b.seenN - a.seenN)[0]
  if (seen) lines.push({id: 'logs', t: `Your logs keep showing it: ${stop(seen.seen.charAt(0).toLowerCase() + seen.seen.slice(1))}`})
  if (waiting) lines.push({id: 'waiting', t: `${waiting === 1 ? 'One change is' : `${waiting} changes are`} waiting for your yes.`, to: 'waiting'})
  const goal = g.goal && (GOAL_T[g.goal.id] || g.goal.s.toLowerCase())
  const asks = [
    'Where should I start?',
    !g.goal ? null : g.goal.id === 'stress' ? 'What drives my stress?' : `What's holding my ${['work', 'physical', 'learning', 'health'].includes(g.goal.id) ? goal : g.goal.s.toLowerCase()} back?`,
    'What’s my day?',
    'Why am I tired?',
    'My protocols',
  ].filter(Boolean)
  const hello = greeting(phase)
  return {hello, lines, asks, goal, speech: [hello + '.', ...lines.map(l => l.t)].join(' ')}
}
