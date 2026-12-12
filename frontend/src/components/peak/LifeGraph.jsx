// Your life as a causal graph (Home), from research on how people live: what you do on the left
// (food, drink, smoking, movement, rest, screens, outdoors, people, learning, purpose), how you are
// in the middle, your life on the right. A link is teal where it helps and coral where it harms; solid for strong evidence, thinner for moderate, dashed for early, dotted where it is
// reasoned rather than measured; gold where your own logs show it too. Your habits are coloured
// by how you answered at the start (coral pulls the wrong way, teal works for you) and a habit
// you do not have is not drawn. Tap a node: its links light up and the panel says what each does,
// how sure the research is, and where it comes from. Model: peak/lifemodel.js, with you over it
// from peak/domains.js lifeGraph().
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { areaPath, ROUTES } from '../../lib/nav.js'
import { LAYERS, SOURCES, SURE_WORD, SIZE_WORD, nodeLinks, pullLine } from '../../peak/lifemodel.js'

const W = 360, TOP = 22, ROW = 25, PH = 20
const COL = {do: {x: 0, w: 106}, feel: {x: 134, w: 90}, life: {x: 256, w: 104}}

function place(nodes) {
  const by = l => nodes.filter(n => n.layer === l)
  const H = TOP + Math.max(...LAYERS.map(l => by(l.id).length), 4) * ROW + 6
  const at = {}
  for (const l of LAYERS) {
    const list = by(l.id), step = (H - TOP - 4) / Math.max(list.length, 1)
    list.forEach((n, i) => { at[n.id] = {x: COL[l.id].x, w: COL[l.id].w, y: TOP + step * (i + 0.5)} })
  }
  return {at, H}
}

function path(A, B) {
  if (A.x === B.x) {   // inside one layer: an arc out to the right
    const x = A.x + A.w, bend = x + 18 + Math.min(Math.abs(B.y - A.y) / 5, 18)
    return `M${x},${A.y} C${bend},${A.y} ${bend},${B.y} ${x},${B.y}`
  }
  const x1 = A.x + A.w, x2 = B.x, mx = (x1 + x2) / 2
  return `M${x1},${A.y} C${mx},${A.y} ${mx},${B.y} ${x2},${B.y}`
}

const tone = n => (n.pull <= -2 ? ' drag2' : n.pull < 0 ? ' drag' : n.pull > 0 ? ' help' : '')
const dash = {emerging: '4 3', reasoned: '1.5 3'}

export default function LifeGraph({ g }) {
  const first = (g.lever && g.lever.id) || (g.nodes.find(n => n.layer === 'life' && n.goal) || {}).id || 'sleep'
  const [sel, setSel] = useState(first)
  const {at, H} = place(g.nodes)
  const byId = Object.fromEntries(g.nodes.map(n => [n.id, n]))
  const S = byId[sel] || byId[first]
  const near = new Set([S && S.id, ...g.edges.filter(e => S && (e.a === S.id || e.b === S.id)).flatMap(e => [e.a, e.b])])
  const L = S ? nodeLinks(g, S.id) : {from: [], into: []}
  const today = S ? g.today[S.area] || [] : []
  return (
    <section className="lg" aria-labelledby="lg-h">
      <header className="hm-lifeh">
        <h2 id="lg-h">Your life</h2>
        <Link className="sy-link" to={ROUTES.areas}>All</Link>
      </header>
      {g.lever
        ? <p className="lg-lead"><b>Biggest lever: {byId[g.lever.id].s}{g.lever.said ? ` (${g.lever.said.toLowerCase()})` : ''}.</b> {g.lever.why}</p>
        : <p className="lg-lead">How what you do reaches how you feel and your life, from research.</p>}
      {!g.answered && <p className="lg-ask"><Link to={ROUTES.settings + '#habits'}>Tell it how you live</Link> (smoking, drinking, sleep, caffeine) to fit the graph to you.</p>}
      <div className="lg-card">
        <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Your life as a graph: what you do, how you are, your life. Tap a node.">
          {LAYERS.map(l => (
            <text key={l.id} className="lg-lh" x={COL[l.id].x + (l.id === 'life' ? COL[l.id].w : 0)} y={12} textAnchor={l.id === 'life' ? 'end' : 'start'}>{l.t}</text>
          ))}
          {g.edges.map(e => {
            const on = S && (e.a === S.id || e.b === S.id)
            return (
              <path key={e.a + '>' + e.b} d={path(at[e.a], at[e.b])}
                className={'lg-e' + (e.help ? ' pos' : ' neg') + ' s-' + e.sure + (e.seen ? ' seen' : '') + (on ? ' on' : ' dim')}
                strokeDasharray={dash[e.sure]} />
            )
          })}
          {g.nodes.map(n => {
            const p = at[n.id]
            return (
              <g key={n.id} className={'lg-n' + tone(n) + (n.goal ? ' goal' : '') + (S && n.id === S.id ? ' sel' : near.has(n.id) ? '' : ' dim')}
                onClick={() => setSel(n.id)} role="button" tabIndex={0} aria-pressed={!!S && n.id === S.id} aria-label={n.s + (n.said ? `: ${n.said}` : '')}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(n.id) } }}>
                <rect x={p.x} y={p.y - PH / 2} width={p.w} height={PH} rx={PH / 2} />
                {n.pull !== 0 && <circle className="lg-dot" cx={p.x + 9} cy={p.y} r={3} />}
                <text x={p.x + (n.pull !== 0 ? 16 : 9)} y={p.y} dy="0.35em">{n.s}</text>
                {g.lever && g.lever.id === n.id && <circle className="lg-lever" cx={p.x + p.w - 4} cy={p.y - PH / 2 + 2} r={4} />}
              </g>
            )
          })}
        </svg>
        <div className="lg-key" aria-hidden="true">
          <span><i className="k-pos" />Helps</span><span><i className="k-neg" />Harms</span>
          <span><i className="k-strong" />Strong</span><span><i className="k-early" />Early</span><span><i className="k-seen" />In your logs</span>
        </div>
      </div>
      {S && (
        <div className="lg-panel" aria-live="polite" key={S.id}>
          <div className="lg-ph">
            <span className="lg-pt">{S.t}</span>
            <span className="lg-pw">{LAYERS.find(l => l.id === S.layer).t}{S.goal ? ' · your goal' : ''}</span>
          </div>
          {S.said && <p className={'lg-pb' + tone(S)}>{pullLine(S)}</p>}
          <Links title="What it changes" list={L.from} other="b" byId={byId} pick={setSel} />
          <Links title="What changes it" list={L.into} other="a" byId={byId} pick={setSel} />
          {today.length > 0 && <p className="lg-pi"><b>Today</b> {today.map(x => `${x.done ? '✓ ' : ''}${x.t}`).join(' · ')}</p>}
          {S.id === 'career' && g.goals.length > 0 && (
            <div className="lg-pi"><b>Goals</b><ul>{g.goals.map(t => <li key={t}>{t}</li>)}</ul></div>
          )}
          <Link className="lg-open" to={areaPath(S.area)}>Open {S.s} <Icon name="chevronRight" /></Link>
        </div>
      )}
    </section>
  )
}

function Links({ title, list, other, byId, pick }) {
  const [all, setAll] = useState(false)
  if (!list.length) return null
  const shown = all ? list : list.slice(0, 3)
  return (
    <>
      <h3 className="lg-sh">{title}</h3>
      <ul className="lg-pl">
        {shown.map(e => {
          const o = byId[e[other]]
          return (
            <li key={e.a + '>' + e.b}>
              <button type="button" onClick={() => pick(o.id)}>
                {other === 'b'
                  ? <b><span className={'lg-sg' + (e.help ? '' : ' neg')}>{e.verb}</span>{o.s}</b>
                  : <b>{o.s}<span className={'lg-sg after' + (e.help ? '' : ' neg')}>{e.verb}</span></b>}
                <span>{e.t}</span>
              </button>
              <p className="lg-ev">
                <span>{e.sure === 'yours' ? 'Your logs' : SURE_WORD[e.sure]}{e.size ? ` · ${SIZE_WORD[e.size]}` : ''}</span>
                {e.src.map(id => <a key={id} href={SOURCES[id].url} target="_blank" rel="noreferrer">{SOURCES[id].cite}</a>)}
              </p>
              {e.seen && <p className="lg-seen">In your logs: {e.seen}</p>}
            </li>
          )
        })}
      </ul>
      {list.length > 3 && <button type="button" className="lg-more" onClick={() => setAll(a => !a)}>{all ? 'Fewer' : `All ${list.length}`}</button>}
    </>
  )
}
