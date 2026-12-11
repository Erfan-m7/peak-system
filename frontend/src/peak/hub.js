// The System tab's front page: one tile per System page, in the order state.layout.nav keeps,
// each with a plain line on what it is for and, where there is one, its number now. A number the
// app cannot work out yet is left out rather than guessed, and a page's model failing costs only
// its number, never the tile.
import { sysNavModel } from './engine/layout.js'
import { vSystemModel } from './system.js'
import { programCardModel } from './gym.js'
import { areasModel } from './engine/areas/page.js'
import { playbookModel } from './engine/playbook.js'
import { rehearsalModel } from './engine/index.js'
import { vCharModel } from './char.js'
import { state } from './store.js'

const safe = f => { try { return f() } catch { return null } }

// id (SYSTEM_PAGES) → icon, what the page is for, and its number: {v, of?} or null
const TILES = {
  overview: {icon: 'chartLine', line: 'How the last 7 days went, area by area.', num: () => {
    const m = vSystemModel()
    return m && m.score.total !== null ? {v: String(m.score.total), of: '/100'} : null
  }},
  gym: {icon: 'dumbbell', line: 'Your program, the next session and 1,300 exercise demos.', num: () => {
    const p = programCardModel()
    return p && p.next ? {v: p.next.title} : null
  }},
  areas: {icon: 'compass', line: 'The parts of life the engine plans. Work on a few at a time.', num: () => {
    const m = areasModel()
    return m ? {v: String(m.on), of: m.on === 1 ? 'area on' : 'areas on'} : null
  }},
  playbook: {icon: 'book', line: 'Habits and techniques, best return first.', num: () => {
    const m = playbookModel()
    const now = m && m.sections ? m.sections.find(s => s.id === 'now') : null
    return now && now.cards.length ? {v: String(now.cards.length), of: 'to start'} : null
  }},
  simulate: {icon: 'shuffle', line: 'A practice run of your plan on a simulated you.', num: () => {
    const m = rehearsalModel('draft') || rehearsalModel('live')
    return m && m.simulated && m.readiness ? {v: m.readiness.txt, of: `${m.readiness.score}/100`} : null
  }},
  character: {icon: 'personCircle', line: 'Who you are becoming, and the rules that get you there.', num: () => {
    const m = vCharModel()
    return m && m.kept && m.kept.n ? {v: m.kept.label, of: 'of rules kept'} : null
  }},
  know: {icon: 'shield', line: 'What matters most for health, and what is not worth money.', num: () => null},
}

/** → {tiles: [{id, v, t, icon, line, num: {v, of} | null}]} */
export function systemHubModel() {
  const set = !!state.setup
  return {
    tiles: sysNavModel('hub').map(x => {
      const d = TILES[x.id] || {icon: 'dot', line: '', num: () => null}
      return {id: x.id, v: x.v, t: x.t, icon: d.icon, line: d.line, num: set ? safe(d.num) : null}
    }),
  }
}
