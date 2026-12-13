// The top of a domain's page: how it is going and why, what moves it in your own logs (each
// row opens the domain doing the moving), what is not checked because you do not log it yet
// (one tap logs today's), and one line of advice from your data and the guide. Food adds what
// a diet most often misses. Training opens the Gym. The model is peak/domains.js domainHead().
import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { domainHead, actLogField, actLogNutrient, lifeGraph } from '../../peak/domains.js'
import { nodeLinks } from '../../peak/lifemodel.js'
import { areaPath, ROUTES } from '../../lib/nav.js'
import '../../styles/home.css'

// a unit for more than one: glass → glasses, drink → drinks
const plural = u => (/(s|x|ch|sh)$/.test(u) ? u + 'es' : u + 's')
const GAP_TAG = {ok: ['w', 'Covered'], low: ['l', 'Low'], unknown: ['s', 'Not checked']}

export default function DomainHead({ id }) {
  const m = domainHead(id)
  if (!m) return null
  return (
    <>
      <section className={'card dm-status ' + m.cls} aria-label="How it is going">
        <span className="dm-word">{m.word}</span>
        <p className="dm-why">{m.why}</p>
        {m.advice.data && <p className="dm-adv">{m.advice.data}</p>}
        {m.advice.src && (
          <details className="dm-why2">
            <summary>Where this comes from</summary>
            <p className="dm-src">{m.advice.src}</p>
          </details>
        )}
      </section>

      <OnMap id={id} />

      {id === 'train' && (
        <section className="sect">
          <div className="sect-b">
            <Link className="dm-move" to={ROUTES.gym}>
              <span className="hm-domi" aria-hidden="true"><Icon name="dumbbell" /></span>
              <span className="dm-movet"><b>Gym</b><span className="hm-sub">Your program, today’s session and exercise demos</span></span>
              <Icon name="chevronRight" />
            </Link>
          </div>
        </section>
      )}

      {m.moving.length > 0 && (
      <section className="sect" aria-labelledby="dm-mv-h">
        <h2 className="sect-t" id="dm-mv-h">What’s moving this</h2>
          <div className="sect-b">
            {m.moving.map(x => (
              <Link key={x.txt} className="dm-move" to={areaPath(x.to)}>
                <span className="dm-movet">{x.txt}{!x.self && <small>{x.toT} ›</small>}</span>
                <Icon name="chevronRight" />
              </Link>
            ))}
          </div>
        <p className="sect-f">{m.movingNote}</p>
      </section>
      )}

      {m.unchecked.length > 0 && (
        <section className="sect" aria-labelledby="dm-un-h">
          <h2 className="sect-t" id="dm-un-h">Not checked</h2>
          <div className="sect-b">
            {m.unchecked.map(u => (
              <div key={u.f} className="dm-un">
                <span className="dm-unt"><b>{u.t}</b> · not logged yet{u.o ? '' : `, ${plural(u.unit)} today`}</span>
                <div className="hm-scaleo dm-row" style={{gridTemplateColumns: `repeat(${u.o ? u.o.length : 5}, 1fr)`}}>
                  {u.o
                    ? u.o.map(([v, l]) => <button key={v} type="button" className="chip nocap" onClick={() => actLogField(u.f, v)}>{l}</button>)
                    : [0, 2, 4, 6, 8].map(v => <button key={v} type="button" className="chip nocap" onClick={() => actLogField(u.f, v)}>{v}{v === 8 ? '+' : ''}</button>)}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {m.gaps && (
        <section className="sect" aria-labelledby="dm-gap-h">
          <h2 className="sect-t" id="dm-gap-h">What your food may be missing</h2>
          <div className="sect-b">
            {m.gaps.map(g => (
              <div key={g.t} className="dm-gap">
                <span className="dm-gapt">{g.t}<span className={'pk-ts ' + GAP_TAG[g.status][0]}>{g.tag || GAP_TAG[g.status][1]}</span></span>
                {!g.ask && <p>{g.short}</p>}
                {g.ask && (
                  <div className="dm-ask">
                    <span>{g.ask.q}</span>
                    <div className="hm-scaleo">
                      {[[1, 'Yes'], [0, 'No']].map(([v, l]) => (
                        <button key={v} type="button" className={'chip nocap' + (g.ask.today === v ? ' on' : '')} aria-pressed={g.ask.today === v} onClick={() => actLogNutrient(g.ask.f, v)}>{l}</button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <details className="dm-why2 dm-srcs">
            <summary>Sources</summary>
            <p className="dm-src">{[...new Set(m.gaps.map(g => g.src))].join('; ')}.</p>
          </details>
        </section>
      )}
    </>
  )
}

// where this part of life sits on the life map: for each of its nodes, what it reaches and what
// reaches it, by name, with the way onto the map
function OnMap({ id }) {
  const g = lifeGraph()
  // the states and goals of this area first, then its behaviours: yours, then the most linked; six at most
  const all = g.nodes.filter(n => n.area === id)
  const links = n => g.edges.filter(e => e.a === n.id || e.b === n.id).length
  const rank = n => (n.layer !== 'do' ? 100 : 0) + (g.lever && g.lever.id === n.id ? 50 : 0) + (n.said ? 20 : 0) + links(n)
  const mine = all.slice().sort((x, y) => rank(y) - rank(x)).slice(0, 6)
  if (!mine.length) return null
  const byId = Object.fromEntries(g.nodes.map(n => [n.id, n]))
  const names = es => es.slice(0, 4).map(e => e).join(', ')
  return (
    <section className="sect" aria-labelledby="dm-map-h">
      <h2 className="sect-t" id="dm-map-h">On your Peak System map</h2>
      <div className="sect-b">
        {mine.map(n => {
          const L = nodeLinks(g, n.id)
          const to = L.from.map(e => byId[e.b].s), from = L.into.map(e => byId[e.a].s)
          return (
            <Link key={n.id} className="dm-move" to={`${ROUTES.life}?n=${n.id}`}>
              <span className="dm-movet">
                <b>{n.s}{n.said ? `: ${n.said.toLowerCase()}` : ''}{g.lever && g.lever.id === n.id ? ' · your biggest lever' : ''}</b>
                <span className="hm-sub">
                  {to.length > 0 && `Reaches ${names(to)}${to.length > 4 ? ` and ${to.length - 4} more` : ''}. `}
                  {from.length > 0 && `Moved by ${names(from)}${from.length > 4 ? ` and ${from.length - 4} more` : ''}.`}
                  {n.now ? ` Your last 7 days: ${n.now.txt}.` : ''}
                </span>
              </span>
              <Icon name="chevronRight" />
            </Link>
          )
        })}
        {all.length > mine.length && <Link className="sy-link" to={`${ROUTES.life}?n=${mine[mine.length - 1].id}&view=all`}>All {all.length} on the map ›</Link>}
      </div>
    </section>
  )
}
