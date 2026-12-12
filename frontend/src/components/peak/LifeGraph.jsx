// Your life as a graph (Home): the main areas as large nodes, what each holds today as small ones
// around it (its planned steps, filled once done; what it tracks; for Career, your dated goals),
// and links between areas from today's alignments, your logs and how the goal areas serve each
// other. Tap an area: it is ringed, everything not connected to it fades, and the panel below
// says what it connects to and why. Model: peak/domains.js lifeGraph(). The layout is a small
// force simulation, run once per graph and seeded the same way every time, so it does not jump.
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { areaPath, ROUTES } from '../../lib/nav.js'

const W = 360, H = 340
const SHORT = {energy: 'Energy', learning: 'Learning', career: 'Career', train: 'Training', fuel: 'Food', sleep: 'Sleep', focus: 'Focus', ai: 'AI', people: 'People', mood: 'Mood', limits: 'Drinking'}

function layout(nodes, links) {
  const N = nodes.map(n => Object.assign({}, n, {vx: 0, vy: 0}))
  const at = Object.fromEntries(N.map((n, i) => [n.id, i]))
  const areas = N.filter(n => n.kind === 'area')
  areas.forEach((n, i) => {
    const a = (i / areas.length) * Math.PI * 2 - Math.PI / 2, rad = i === 0 ? 0 : 118
    n.x = W / 2 + Math.cos(a) * rad; n.y = H / 2 + Math.sin(a) * rad
  })
  N.filter(n => n.kind === 'item').forEach((n, i) => {
    const p = N[at[n.area]], a = i * 2.39996
    n.x = p.x + Math.cos(a) * (p.r + 18); n.y = p.y + Math.sin(a) * (p.r + 18)
  })
  const springs = links.map(l => [at[l.a], at[l.b], 125, 0.012])
    .concat(N.filter(n => n.kind === 'item').map(n => [at[n.id], at[n.area], N[at[n.area]].r + 16, 0.08]))
  for (let it = 0; it < 320; it++) {
    const cool = 1 - it / 340
    for (let i = 0; i < N.length; i++) {
      for (let j = i + 1; j < N.length; j++) {
        const a = N[i], b = N[j]
        let dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy
        if (d2 < 0.01) { dx = 0.1; dy = 0.1; d2 = 0.02 }
        const big = (a.kind === 'area' ? 1 : 0) + (b.kind === 'area' ? 1 : 0)
        const k = big === 2 ? 5200 : big === 1 ? 520 : 70
        const d = Math.sqrt(d2), f = Math.min(k / d2, 6)
        a.vx -= (dx / d) * f; a.vy -= (dy / d) * f; b.vx += (dx / d) * f; b.vy += (dy / d) * f
      }
    }
    for (const [i, j, L, s] of springs) {
      const a = N[i], b = N[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 0.01
      const f = (d - L) * s
      a.vx += (dx / d) * f; a.vy += (dy / d) * f; b.vx -= (dx / d) * f; b.vy -= (dy / d) * f
    }
    for (const n of N) {
      n.vx += (W / 2 - n.x) * 0.004; n.vy += (H / 2 - n.y) * 0.004
      n.x += n.vx * cool; n.y += n.vy * cool; n.vx *= 0.6; n.vy *= 0.6
      n.x = Math.max(n.r + 4, Math.min(W - n.r - 4, n.x)); n.y = Math.max(n.r + 4, Math.min(H - n.r - 4, n.y))
    }
  }
  return N
}

export default function LifeGraph({ g }) {
  const sig = g.nodes.map(n => n.id + (n.done ? 1 : 0)).join(',') + g.links.length
  // laid out again only when the graph itself changes (its signature), not on every render
  const N = useMemo(() => layout(g.nodes, g.links), [sig])
  const first = g.nodes.find(n => n.kind === 'area')
  const [sel, setSel] = useState(first ? first.id : null)
  const at = Object.fromEntries(N.map(n => [n.id, n]))
  const near = new Set([sel, ...g.links.filter(l => l.a === sel || l.b === sel).map(l => (l.a === sel ? l.b : l.a))])
  const S = at[sel]
  const mine = g.links.filter(l => l.a === sel || l.b === sel)
  const items = N.filter(n => n.kind === 'item' && n.area === sel)
  return (
    <section className="lg" aria-labelledby="lg-h">
      <header className="hm-lifeh">
        <h2 id="lg-h">Your life</h2>
        <Link className="sy-link" to={ROUTES.areas}>All</Link>
      </header>
      <div className="lg-card">
        <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Your life as a graph: tap an area">
          {N.filter(n => n.kind === 'item').map(n => {
            const p = at[n.area]
            return <line key={'e' + n.id} x1={p.x} y1={p.y} x2={n.x} y2={n.y} className={'lg-ie' + (n.area === sel ? ' on' : '')} />
          })}
          {g.links.map(l => (
            <line key={l.a + l.b} x1={at[l.a].x} y1={at[l.a].y} x2={at[l.b].x} y2={at[l.b].y}
              className={'lg-e ' + l.kind + (l.a === sel || l.b === sel ? ' on' : sel ? ' dim' : '')} />
          ))}
          {N.filter(n => n.kind === 'item').map(n => (
            <circle key={n.id} cx={n.x} cy={n.y} r={n.r} className={'lg-i' + (n.done ? ' done' : '') + (n.goal ? ' goal' : '') + (n.kpi ? ' kpi' : '') + (n.area === sel ? '' : ' dim')}>
              <title>{n.t}</title>
            </circle>
          ))}
          {N.filter(n => n.kind === 'area').map(n => (
            <g key={n.id} className={'lg-a' + (n.id === sel ? ' sel' : near.has(n.id) ? '' : ' dim')} onClick={() => setSel(n.id)}
              role="button" tabIndex={0} aria-pressed={n.id === sel} aria-label={n.t}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(n.id) } }}>
              {n.id === sel && <circle cx={n.x} cy={n.y} r={n.r + 5} className="lg-ring" />}
              <circle cx={n.x} cy={n.y} r={n.r} className="lg-ac" />
              <text x={n.x} y={n.y} dy="0.35em" textAnchor="middle" style={{fontSize: Math.max(8, Math.min(12, n.r / 2.3))}}>{SHORT[n.id] || n.t}</text>
            </g>
          ))}
        </svg>
        <div className="lg-key" aria-hidden="true">
          <span><i className="k-al" />Lined up today</span><span><i className="k-lg" />From your logs</span><span><i className="k-sv" />Serves</span>
        </div>
      </div>
      {S && (
        <div className="lg-panel" aria-live="polite">
          <div className="lg-ph">
            <span className="lg-pt">{S.t}</span>
            <span className="lg-pw">{S.word}</span>
          </div>
          <p className="lg-pb">{S.basis}</p>
          {mine.length > 0 && (
            <ul className="lg-pl">
              {mine.map(l => {
                const o = l.a === sel ? l.b : l.a
                return (
                  <li key={l.a + l.b}>
                    <button type="button" onClick={() => setSel(o)}><b>{at[o].t}</b><span>{l.t}</span></button>
                  </li>
                )
              })}
            </ul>
          )}
          {items.some(n => !n.kpi && !n.goal) && (
            <p className="lg-pi"><b>Today</b> {items.filter(n => !n.kpi && !n.goal).map(n => `${n.done ? '✓ ' : ''}${n.t}`).join(' · ')}</p>
          )}
          {items.some(n => n.goal) && (
            <div className="lg-pi"><b>Goals</b><ul>{items.filter(n => n.goal).map(n => <li key={n.id}>{n.t}</li>)}</ul></div>
          )}
          <Link className="lg-open" to={areaPath(S.id)}>Open {S.t} <Icon name="chevronRight" /></Link>
        </div>
      )}
    </section>
  )
}
