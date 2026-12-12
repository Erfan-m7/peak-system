// Home's protocols card: the protocols you run (three at most), each with today's step and one tap
// to mark the day, the week as dots and the days kept toward the ~66 it takes to become automatic.
// With none running, the one your life map ranks first, ready to start. Model: peak/habit.js.
import { Link } from 'react-router-dom'
import { protocolsModel, actProtocolDay, actStartProtocol } from '../../peak/habit.js'
import { ROUTES } from '../../lib/nav.js'

export function Dots({ week, label }) {
  return (
    <span className="hb-dots" role="img" aria-label={label}>
      {week.map(d => <span key={d.k} className={'hm-dot ' + (d.ok === 1 ? 'y' : d.ok === 0 ? 'n' : d.ok === undefined ? 'x' : 'o')} />)}
    </span>
  )
}

function Run({ m, k }) {
  return (
    <li className="pc-run">
      <Link className="pc-t" to={`${ROUTES.protocols}#${m.id}`}>
        <b>{m.todayT}{m.soon ? ' tomorrow' : m.ramp ? ' today' : ''}</b>
        <span>{m.soon ? 'Starts tomorrow' : `Day ${m.day} · ${m.kept} of ~${m.of} kept`}</span>
      </Link>
      {!m.soon && (m.today === 1
        ? <button type="button" className="pc-b on" aria-label={`${m.t}: kept today${m.auto ? ', from your log' : ''}`} onClick={() => !m.auto && actProtocolDay(m.id, k, null)}>✓</button>
        : <button type="button" className={'pc-b' + (m.today === 0 ? ' miss' : '')} aria-label={`${m.t}: mark today kept`} onClick={() => actProtocolDay(m.id, k, 1)}>{m.today === 0 ? '✕' : ''}</button>)}
      <Dots week={m.week} label={`Last 7 days: kept on ${m.week.filter(d => d.ok === 1).length}`} />
    </li>
  )
}

export default function ProtocolsCard({ k }) {
  const m = protocolsModel(k), s = m.suggest
  return (
    <section className="hb-card pc" aria-labelledby="pc-h">
      <header className="pc-h">
        <h2 id="pc-h">Your protocols</h2>
        <Link className="sy-link" to={ROUTES.protocols}>All</Link>
      </header>
      {m.runs.length > 0 && <ul className="pc-list">{m.runs.map(r => <Run key={r.id} m={r} k={k} />)}</ul>}
      {s && m.room && (
        <div className={'pc-next' + (m.runs.length ? '' : ' first')}>
          <span className="hm-eyebrow">{m.runs.length ? 'Next, from your life map' : 'Start here, from your life map'}</span>
          <b>{s.title}</b>
          <span className="pc-why">{s.forYou ? `${s.forYou}. ` : ''}{s.dose}</span>
          <div className="hm-nowa">
            <button type="button" className={'btn' + (m.runs.length ? '' : ' primary')} onClick={() => actStartProtocol(s.id, {k})}>Start it</button>
            <Link className="hm-later" to={ROUTES.protocols}>See all {m.ranked.length}</Link>
          </div>
        </div>
      )}
    </section>
  )
}
