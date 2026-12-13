// The Peak System, cut down to your goal: your goal on the right, the few parts of how you are that
// carry the most to it in the middle, and the habits that reach it most for you on the left, your
// biggest lever first. Only the links along those routes are drawn, thicker where the research is
// surer and the effect bigger. Under it, in words, what moves your goal most, in order; tap one to
// see its chain of links to the goal, each with its finding and source. Model: peak/lifemodel.js
// goalView, routeEdges.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { goalView, routeEdges, linkWeight, GOAL_T, SOURCES, SURE_WORD } from '../../peak/lifemodel.js'
import { ROUTES } from '../../lib/nav.js'

const W = 360, TOP = 24, ROW = 38, PH = 24
const COL = {h: {x: 0, w: 116}, s: {x: 148, w: 98}, g: {x: 270, w: 90}}
const GRADES = ['strong', 'moderate', 'emerging', 'reasoned', 'yours']
const tone = n => (n.pull <= -2 ? ' drag2' : n.pull < 0 ? ' drag' : n.pull > 0 ? ' help' : n.logs ? ' drag' : '')
const status = (n, lever) => (n.id === lever ? 'Biggest lever' : n.pull < 0 ? `You said ${n.said.toLowerCase()}` : n.logs ? 'Your logs show it' : n.pull > 0 ? 'Working for you' : '')

function path(A, B) {
  const x1 = A.x + A.w, x2 = B.x
  if (x2 <= x1) {   // inside one column: an arc out to the right
    const bend = x1 + 16 + Math.min(Math.abs(B.y - A.y) / 5, 16)
    return `M${x1},${A.y} C${bend},${A.y} ${bend},${B.y} ${x1},${B.y}`
  }
  const mx = (x1 + x2) / 2
  return `M${x1},${A.y} C${mx},${A.y} ${mx},${B.y} ${x2},${B.y}`
}

export default function GoalMap({ g, compact = false }) {
  const v = goalView(g)
  const [sel, setSel] = useState(null)
  if (!v) return null
  const rows = Math.max(v.habits.length, v.states.length, 3)
  const H = TOP + rows * ROW + 4
  const at = {}
  const place = (list, col) => { const step = (H - TOP) / list.length; list.forEach((n, i) => { at[n.id] = {x: COL[col].x, w: COL[col].w, y: TOP + step * (i + 0.5)} }) }
  place(v.habits, 'h'); place(v.states, 's')
  at[v.goal.id] = {x: COL.g.x, w: COL.g.w, y: TOP + (H - TOP) / 2}
  const route = sel ? routeEdges(g, sel) : []
  const onRoute = new Set(route.map(e => e.a + '>' + e.b))
  // a selected habit's route may run through a state not on the view: show its links anyway
  const edges = sel ? v.edges.filter(e => onRoute.has(e.a + '>' + e.b)).concat(route.filter(e => !v.edges.includes(e) && at[e.a] && at[e.b])) : v.edges
  const goalT = GOAL_T[v.goal.id] || v.goal.s.toLowerCase()
  const L = v.lever && g.nodes.find(n => n.id === v.lever)
  const via = L && L.goalVia && L.goalVia.length > 2 ? `through your ${L.goalVia.slice(1, -1).map(id => g.nodes.find(n => n.id === id).s.toLowerCase()).join(' and ')}` : 'directly'
  const list = compact ? v.habits.slice(0, 3) : v.habits
  return (
    <section className="gm" aria-labelledby="gm-h">
      <header className="hm-lifeh">
        <h2 id="gm-h">{compact ? 'Your Peak System' : `Your path to ${goalT}`}</h2>
        {compact && <Link className="sy-link" to={ROUTES.life}>Open</Link>}
      </header>
      {compact && <p className="lg-goal">Your goal: <b>{goalT}</b> <Link to={ROUTES.life}>Change</Link></p>}
      {L && <p className="gm-lead"><b>Start with {L.s.toLowerCase()}.</b> It reaches {goalT} {via}{L.pull < 0 && L.said ? `, and you said ${L.said.toLowerCase()}` : L.logs ? ', and your logs show it pulling the wrong way' : ''}.</p>}
      <div className="lg-card gm-card">
        <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={`What gets you to ${goalT}: your habits, how they get there, your goal`}>
          <text className="lg-lh" x={COL.h.x} y={12}>What you do</text>
          <text className="lg-lh" x={COL.s.x} y={12}>How it gets there</text>
          <text className="lg-lh" x={COL.g.x + COL.g.w} y={12} textAnchor="end">Your goal</text>
          {edges.map(e => (
            <path key={e.a + '>' + e.b} d={path(at[e.a], at[e.b])} className={'gm-e' + (e.help ? ' pos' : ' neg') + (e.seen ? ' seen' : '') + (sel ? ' on' : '')}
              style={{strokeWidth: 1.2 + 3.2 * Math.min(1, linkWeight(e))}} strokeDasharray={e.sure === 'emerging' ? '4 3' : e.sure === 'reasoned' ? '1.5 3' : undefined} />
          ))}
          {[...v.habits, ...v.states].map(n => {
            const p = at[n.id], isSel = sel === n.id, dim = sel && !isSel && !route.some(e => e.a === n.id || e.b === n.id)
            return (
              <g key={n.id} className={'lg-n' + tone(n) + (isSel ? ' sel' : '') + (dim ? ' dim' : '')} role="button" tabIndex={0} aria-pressed={isSel}
                aria-label={n.s + (status(n, v.lever) ? `: ${status(n, v.lever)}` : '')}
                onClick={() => setSel(isSel ? null : n.id)} onKeyDown={ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); setSel(isSel ? null : n.id) } }}>
                <rect x={p.x} y={p.y - PH / 2} width={p.w} height={PH} rx={PH / 2} />
                <text x={p.x + 10} y={p.y} dy="0.35em">{n.s}</text>
                {n.id === v.lever && <circle className="lg-lever" cx={p.x + p.w - 5} cy={p.y - PH / 2 + 3} r={4.5} />}
              </g>
            )
          })}
          <g className="gm-goal">
            <rect x={at[v.goal.id].x} y={at[v.goal.id].y - 26} width={COL.g.w} height={52} rx={18} />
            <text x={at[v.goal.id].x + COL.g.w / 2} y={at[v.goal.id].y} dy="0.35em" textAnchor="middle">{v.goal.s}</text>
          </g>
        </svg>
        <div className="lg-key" aria-hidden="true">
          <span><i className="k-pos" />Helps</span><span><i className="k-neg" />Harms</span><span><i className="k-strong" />Thicker: surer, bigger</span><span><i className="k-seen" />In your logs</span>
        </div>
      </div>

      <h3 className="lg-sh gm-sh">What moves {goalT} most</h3>
      <ol className="gm-list">
        {list.map((n, i) => {
          const r = routeEdges(g, n.id), open = sel === n.id
          const weakest = r.reduce((w, e) => (GRADES.indexOf(e.sure) > GRADES.indexOf(w) ? e.sure : w), 'strong')
          return (
            <li key={n.id} className={open ? 'open' : ''}>
              <button type="button" onClick={() => setSel(open ? null : n.id)} aria-expanded={open}>
                <span className="gm-n">{i + 1}</span>
                <span className="gm-m">
                  <b>{n.s}</b>
                  <span>{r.length > 1 ? `Through your ${r.slice(0, -1).map(e => g.nodes.find(x => x.id === e.b).s.toLowerCase()).join(' and ')}` : 'Directly'} · {weakest === 'yours' ? 'your logs' : SURE_WORD[weakest].toLowerCase()}</span>
                </span>
                {status(n, v.lever) && <span className={'gm-tag' + tone(n) + (n.id === v.lever ? ' lever' : '')}>{status(n, v.lever)}</span>}
              </button>
              {open && (
                <ul className="gm-chain">
                  {r.map(e => (
                    <li key={e.a + '>' + e.b}>
                      <b>{g.nodes.find(x => x.id === e.a).s} <span className={'lg-sg' + (e.help ? '' : ' neg')}>{e.verb}</span> {g.nodes.find(x => x.id === e.b).s}</b>
                      <span>{e.t}</span>
                      <span className="lg-ev">{e.sure === 'yours' ? 'Your logs' : SURE_WORD[e.sure]}{e.src.map(id => <a key={id} href={SOURCES[id].url} target="_blank" rel="noreferrer">{SOURCES[id].cite}</a>)}</span>
                    </li>
                  ))}
                  <li className="gm-acts"><Link to={ROUTES.protocols}>Protocols for it ›</Link><Link to={`${ROUTES.life}?n=${n.id}&view=all`}>On the whole map ›</Link></li>
                </ul>
              )}
            </li>
          )
        })}
      </ol>
      {compact && v.habits.length > 3 && <Link className="lg-open" to={ROUTES.life}>See all {v.habits.length} and the whole map ›</Link>}
    </section>
  )
}
