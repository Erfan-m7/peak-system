// The System tab's front page: one tile per System page (the Forecast has a tab of its own), in
// the order state.layout.nav keeps, each with a plain line on what it is for and, where there is
// one, its number now. A number the app cannot work out yet is left out rather than guessed, and a
// page's model failing costs only its number, never the tile.
import { sysNavModel } from './engine/layout.js'
import { vSystemModel } from './system.js'
import { programCardModel } from './gym.js'
import { areasModel } from './engine/areas/page.js'
import { playbookModel } from './engine/playbook.js'
import { vCharModel } from './char.js'
import { state } from './store.js'

const safe = f => { try { return f() } catch { return null } }

// id (SYSTEM_PAGES) → icon, what the page is for, and its number: {v, of?} or null
const TILES = {
  overview: {icon: 'medal', line: 'The last 7 days.', num: () => {
    const m = vSystemModel()
    return m && m.score.total !== null ? {v: String(m.score.total), of: '/100'} : null
  }},
  gym: {icon: 'dumbbell', line: 'Your program and exercises.', num: () => {
    const p = programCardModel()
    return p && p.next ? {v: p.next.title} : null
  }},
  areas: {icon: 'compass', line: 'Every part of your life the plan covers.', num: () => {
    const m = areasModel()
    return m ? {v: String(m.on), of: m.on === 1 ? 'area on' : 'areas on'} : null
  }},
  playbook: {icon: 'book', line: 'Habits worth starting.', num: () => {
    const m = playbookModel()
    const now = m && m.sections ? m.sections.find(s => s.id === 'now') : null
    return now && now.cards.length ? {v: String(now.cards.length), of: 'to start'} : null
  }},
  character: {icon: 'personCircle', line: 'Who you are becoming.', num: () => {
    const m = vCharModel()
    return m && m.kept && m.kept.n ? {v: m.kept.label, of: 'of rules kept'} : null
  }},
  know: {icon: 'shield', line: 'What matters most.', num: () => null},
}

/** → {tiles: [{id, v, t, icon, line, num: {v, of} | null}]} */
export function systemHubModel() {
  const set = !!state.setup
  return {
    // Areas first: the whole life comes before any one part of it; then the stored order
    tiles: [...sysNavModel('hub')].sort((a, b) => (b.id === 'areas') - (a.id === 'areas')).map(x => {
      const d = TILES[x.id] || {icon: 'dot', line: '', num: () => null}
      return {id: x.id, v: x.v, t: x.t, icon: d.icon, line: d.line, num: set ? safe(d.num) : null}
    }),
  }
}
