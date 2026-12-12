// Progress, on the life map: how your habits stand (working for you, pulling the wrong way), your
// biggest lever, and how the way you live has changed since you first answered, each change marked
// better or worse. Opens the map. Models: peak/domains.js lifeGraph, lifeChanges.
import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { lifeGraph, lifeChanges } from '../../peak/domains.js'
import { habitCounts } from '../../peak/lifemodel.js'
import { ROUTES } from '../../lib/nav.js'
import '../../styles/home.css'

export default function MapProgress() {
  const g = lifeGraph(), c = habitCounts(g), ch = lifeChanges()
  if (!g.answered) return null
  const lever = g.lever && g.nodes.find(n => n.id === g.lever.id)
  const ups = ch.filter(x => x.better).length
  return (
    <section className="sect mp" aria-labelledby="mp-h">
      <h2 className="sect-t" id="mp-h">Your life map</h2>
      <Link className="sect-b mp-card" to={ROUTES.life}>
        <span className="mp-n"><b>{c.good}</b> working for you · <b>{c.drag}</b> pulling the wrong way</span>
        {lever && <span className="mp-l">Biggest lever: <b>{lever.s}</b>{lever.said ? ` (${lever.said.toLowerCase()})` : ''}</span>}
        {ch.length > 0 && (
          <>
            <span className="mp-s">Since {ch.since}: {ups} better{ch.length - ups ? `, ${ch.length - ups} worse` : ''}</span>
            <ul className="lm-ch">
              {ch.slice(0, 4).map(x => <li key={x.id} className={x.better ? 'up' : 'down'}><span>{x.t}</span><span>{x.from} → <b>{x.to}</b></span></li>)}
            </ul>
          </>
        )}
        <span className="lg-open">Open your map <Icon name="chevronRight" /></span>
      </Link>
    </section>
  )
}
