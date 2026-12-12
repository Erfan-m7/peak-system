// The Peak System: your life map, from research on how people live, set around a goal you choose: what you do on the left (food, drink, smoking,
// movement, rest, screens, outdoors, people, learning, purpose), how you are in the middle, your
// life on the right. A link is teal where it helps and coral where it harms; solid for strong
// evidence, thinner for moderate, dashed for early, dotted where it is reasoned rather than
// measured; gold where your own logs show it too. Your habits are coloured by how you answered (a
// outline: coral pulls the wrong way, teal works for you); your own numbers from the last week
// colour a dot on the right, and where your logs tell a different story from your answer, the
// panel offers the answer they point to. A habit you do not have is not drawn.
//
// Two sizes. On Home (`full` false): the map, the lever, and for the node you tap its top links
// with a way into the full map. On the map page (`full`): an evidence filter, "What if" (pick a
// habit to improve and see what moves, how much and through what), the chains from your habits
// into what you tap, every link with its source. Model: peak/lifemodel.js; the person over it:
// peak/domains.js lifeGraph().
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { areaPath, ROUTES } from '../../lib/nav.js'
import { LAYERS, SOURCES, SURE_WORD, SIZE_WORD, nodeLinks, pullLine, whatIf, chainsInto, betterAnswers, GOAL_IDS, GOAL_T } from '../../peak/lifemodel.js'
import { person, setLife, setMapGoal } from '../../peak/engine/commands.js'

const W = 360, TOP = 22, ROW = 25, PH = 20
const COL = {do: {x: 0, w: 106}, feel: {x: 134, w: 90}, life: {x: 256, w: 104}}
const FILTERS = [['all', 'All links'], ['strong', 'Strong evidence'], ['mine', 'Your habits']]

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
const list3 = a => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '')
// the best answer a habit could have, and how far that is from theirs
const bestOf = n => { const b = betterAnswers(n.habit, n.ans)[0]; return b ? Object.assign({gain: Math.max(1, b.pull - n.pull)}, b) : null }

export default function LifeGraph({ g, full = false, start = null }) {
  const first = (start && g.nodes.some(n => n.id === start) && start) || (g.lever && g.lever.id) || (g.nodes.find(n => n.layer === 'life' && n.goal) || {}).id || 'sleep'
  const [sel, setSel] = useState(first)
  const [filter, setFilter] = useState('all')
  const [wi, setWi] = useState(null)
  const {at, H} = place(g.nodes)
  const byId = Object.fromEntries(g.nodes.map(n => [n.id, n]))
  const S = byId[sel] || byId[first]
  // the habits that can get better, and what if one did: what moves and through which links
  const better = full ? g.nodes.filter(n => n.habit && n.pull <= 0).map(n => ({n, b: bestOf(n)})).filter(x => x.b)
    // your lever first, then the habits pulling hardest the wrong way
    .sort((x, y) => (g.lever && y.n.id === g.lever.id) - (g.lever && x.n.id === g.lever.id) || x.n.pull - y.n.pull) : []
  const pickedWi = better.find(x => x.n.id === wi)
  const sim = pickedWi ? whatIf(g, wi, pickedWi.b.gain) : null
  const up = sim ? Object.fromEntries(sim.changes.map(c => [c.id, c])) : null
  const onPath = sim ? new Set(sim.changes.flatMap(c => c.via.slice(1).map((b, i) => c.via[i] + '>' + b))) : null
  const shown = g.edges.filter(e => filter === 'all' || (filter === 'strong' ? e.sure === 'strong' : byId[e.a].pull !== 0 || e.seen))
  const lit = e => (sim ? onPath.has(e.a + '>' + e.b) : S && (e.a === S.id || e.b === S.id))
  const near = sim ? new Set([wi, ...Object.keys(up)]) : new Set([S && S.id, ...shown.filter(e => S && (e.a === S.id || e.b === S.id)).flatMap(e => [e.a, e.b])])
  const L = S ? nodeLinks({edges: shown}, S.id) : {from: [], into: []}
  const today = S ? g.today[S.area] || [] : []
  const pick = id => { setWi(null); setSel(id) }
  return (
    <section className={'lg' + (full ? ' full' : '')} aria-labelledby="lg-h">
      {full
        ? <h2 className="sr-only" id="lg-h">The map</h2>
        : (
          <header className="hm-lifeh">
            <h2 id="lg-h">Your Peak System</h2>
            <Link className="sy-link" to={ROUTES.life}>Open map</Link>
          </header>
        )}
      {g.goal && (full
        ? (
          <div className="lg-goalset">
            <span className="lg-sh">Your goal</span>
            <div className="lg-wib" role="group" aria-label="Your goal">
              {GOAL_IDS.map(id => <button key={id} type="button" className={'chip nocap' + (g.goal.id === id ? ' on' : '')} aria-pressed={g.goal.id === id} onClick={() => { setMapGoal(id); setSel(id) }}>{GOAL_T[id].charAt(0).toUpperCase() + GOAL_T[id].slice(1)}</button>)}
            </div>
          </div>
        )
        : <p className="lg-goal">Your goal: <b>{GOAL_T[g.goal.id]}</b> <Link to={`${ROUTES.life}?n=${g.goal.id}`}>Change</Link></p>)}
      {g.lever
        ? <p className="lg-lead"><b>Biggest lever: {byId[g.lever.id].s}{g.lever.said ? ` (${g.lever.said.toLowerCase()})` : g.lever.basis === 'logs' ? ' (from your logs)' : ''}.</b> {g.lever.why}</p>
        : <p className="lg-lead">How what you do reaches how you are and your life, from research.</p>}
      {!g.answered && <p className="lg-ask"><Link to={ROUTES.settings + '#habits'}>Tell it how you live</Link> to fit the map to you.</p>}
      {full && (
        <div className="qs-seg lg-filter" role="group" aria-label="Which links">
          {FILTERS.map(([id, t]) => <button key={id} type="button" className={'qs-segb' + (filter === id ? ' on' : '')} aria-pressed={filter === id} onClick={() => setFilter(id)}>{t}</button>)}
        </div>
      )}
      <div className="lg-card">
        <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Your life map: what you do, how you are, your life. Tap a node.">
          {LAYERS.map(l => (
            <text key={l.id} className="lg-lh" x={COL[l.id].x + (l.id === 'life' ? COL[l.id].w : 0)} y={12} textAnchor={l.id === 'life' ? 'end' : 'start'}>{l.t}</text>
          ))}
          {shown.map(e => (
            <path key={e.a + '>' + e.b} d={path(at[e.a], at[e.b])}
              className={'lg-e' + (e.help ? ' pos' : ' neg') + ' s-' + e.sure + (e.seen ? ' seen' : '') + (lit(e) ? ' on' : ' dim')}
              strokeDasharray={dash[e.sure]} />
          ))}
          {g.nodes.map(n => {
            const p = at[n.id], u = up && up[n.id]
            const isSel = sim ? n.id === wi : !!S && n.id === S.id
            return (
              <g key={n.id} className={'lg-n' + tone(n) + (n.goal ? ' goal' : '') + (n.target ? ' target' : '') + (isSel ? ' sel' : near.has(n.id) ? '' : ' dim')}
                onClick={() => pick(n.id)} role="button" tabIndex={0} aria-pressed={isSel} aria-label={n.s + (n.said ? `: ${n.said}` : '') + (n.now ? `, ${n.now.txt}` : '')}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(n.id) } }}>
                {u && <rect className="lg-glow" x={p.x - 3} y={p.y - PH / 2 - 3} width={p.w + 6} height={PH + 6} rx={(PH + 6) / 2} style={{opacity: Math.min(1, 0.3 + u.amount * 0.6)}} />}
                <rect x={p.x} y={p.y - PH / 2} width={p.w} height={PH} rx={PH / 2} />
                <text x={p.x + 9} y={p.y} dy="0.35em">{n.s}</text>
                {n.now && <circle className={'lg-now ' + n.now.cls} cx={p.x + p.w - 8} cy={p.y} r={3} />}
                {g.lever && g.lever.id === n.id && <circle className="lg-lever" cx={p.x + p.w - 4} cy={p.y - PH / 2 + 2} r={4} />}
              </g>
            )
          })}
        </svg>
        <div className="lg-key" aria-hidden="true">
          <span><i className="k-pos" />Helps</span><span><i className="k-neg" />Harms</span>
          <span><i className="k-strong" />Strong</span><span><i className="k-early" />Early</span><span><i className="k-seen" />In your logs</span>
          <span><b className="k-now" />Your last 7 days</span>
        </div>
      </div>

      {better.length > 0 && (
        <div className="lg-wi">
          <h3 className="lg-sh">What if you…</h3>
          <div className="lg-wib">
            {better.map(({n, b}) => (
              <button key={n.id} type="button" className={'chip nocap' + (wi === n.id ? ' on' : '')} aria-pressed={wi === n.id} onClick={() => setWi(wi === n.id ? null : n.id)}>
                {n.s}: {b.t.toLowerCase()}
              </button>
            ))}
          </div>
          {sim && <WhatIf sim={sim} n={byId[wi]} b={pickedWi.b} byId={byId} />}
        </div>
      )}

      {S && !sim && (
        <div className="lg-panel" aria-live="polite" key={S.id}>
          <div className="lg-ph">
            <span className="lg-pt">{S.t}</span>
            <span className="lg-pw">{LAYERS.find(l => l.id === S.layer).t}{S.target ? ' · your goal' : S.toGoal && S.layer === 'do' ? ' · reaches your goal' : ''}</span>
          </div>
          {S.said && <p className={'lg-pb' + tone(S)}>{pullLine(S)}</p>}
          {S.fromLogs && (
            <div className="lg-logs">
              <p>Your logs say {S.fromLogs.why}: closer to “{S.fromLogs.t.toLowerCase()}” than {S.said ? `the “${S.said.toLowerCase()}” you answered` : 'no answer'}.</p>
              <button type="button" className="btn" onClick={() => setLife(Object.assign({}, (person() || {}).life, {[S.habit]: S.fromLogs.ans}))}>Use what my logs say</button>
            </div>
          )}
          {S.now && <p className={'lg-pnow ' + S.now.cls}>Your last 7 days: {S.now.txt}</p>}
          {full && S.layer !== 'do' && <Chains g={g} id={S.id} byId={byId} pick={pick} />}
          <Links title="What it changes" list={L.from} other="b" byId={byId} pick={pick} max={full ? 3 : 2} more={full} />
          <Links title="What changes it" list={L.into} other="a" byId={byId} pick={pick} max={full ? 3 : 2} more={full} />
          {today.length > 0 && <p className="lg-pi"><b>Today</b> {today.map(x => `${x.done ? '✓ ' : ''}${x.t}`).join(' · ')}</p>}
          {S.id === 'work' && g.goals.length > 0 && (
            <div className="lg-pi"><b>Goals</b><ul>{g.goals.map(t => <li key={t}>{t}</li>)}</ul></div>
          )}
          <div className="lg-acts">
            {!full && <Link className="lg-open" to={`${ROUTES.life}?n=${S.id}`}>On your map <Icon name="chevronRight" /></Link>}
            <Link className="lg-open" to={areaPath(S.area)}>Open {S.s} <Icon name="chevronRight" /></Link>
          </div>
        </div>
      )}
    </section>
  )
}

function WhatIf({ sim, n, b, byId }) {
  const top = sim.changes.slice(0, 3).map(c => byId[c.id].s.toLowerCase())
  return (
    <div className="lg-panel" aria-live="polite">
      <p className="lg-wil"><b>{n.s}: {b.t.toLowerCase()}</b>{n.said ? ` instead of ${n.said.toLowerCase()}` : ''} would move {sim.changes.length} parts of your life, most of all your {list3(top)}{sim.strong ? ', on strong evidence' : ''}.</p>
      <ul className="lg-wl">
        {sim.changes.slice(0, 8).map(c => (
          <li key={c.id}>
            <span className={'lg-wa w-' + c.word.replace(' ', '')}>{c.word}</span>
            <b>{byId[c.id].s}</b>
            <span className="lg-wv">{c.via.length > 2 ? `through ${c.via.slice(1, -1).map(id => byId[id].s.toLowerCase()).join(' and ')}` : 'directly'}</span>
          </li>
        ))}
      </ul>
      {sim.changes.length > 8 && <p className="lg-pi">And {sim.changes.length - 8} more, a little.</p>}
    </div>
  )
}

function Chains({ g, id, byId, pick }) {
  const ch = chainsInto(g, id)
  if (!ch.length) return null
  return (
    <>
      <h3 className="lg-sh">How your habits reach it</h3>
      <ul className="lg-ch">
        {ch.map(c => (
          <li key={c.nodes.join('>')}>
            <button type="button" onClick={() => pick(c.nodes[0])}>{c.nodes.map(x => byId[x].s).join(' → ')}</button>
            <span>{c.sure === 'strong' ? 'Strong evidence all the way' : c.sure === 'moderate' ? 'Moderate evidence at its weakest' : 'Early or reasoned evidence at its weakest'}{byId[c.nodes[0]].logs ? ' · your logs show it' : ''}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

function Links({ title, list, other, byId, pick, max = 3, more = true }) {
  const [all, setAll] = useState(false)
  if (!list.length) return null
  const shown = all ? list : list.slice(0, max)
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
      {more && list.length > max && <button type="button" className="lg-more" onClick={() => setAll(a => !a)}>{all ? 'Fewer' : `All ${list.length}`}</button>}
    </>
  )
}
