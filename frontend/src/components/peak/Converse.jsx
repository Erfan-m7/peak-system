// Talking to Peak: the conversation on the Peak screen (views/Home.jsx). Oldest first, like any chat:
// what you have talked about, any change Peak suggests (a message you accept or not), then your own
// questions with their answers. A plain question ("why am I tired today?", "what's holding my work
// back?") is answered from your logs and your map; a what-if is forecast beside your plan; asking
// for your path, your day or your protocols pulls that card up here instead of sending you to a
// page; anything else goes to Claude when it is on. The box to write in stays at the bottom, with
// a few things worth asking above it.
// Models: peak/mentor/home.js mentorHomeModel (proposals), peak/mentor/chat.js askModel,
// peak/coachq.js (answers and cards), peak/forecast.js.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import Proposal from './mentor/Proposal.jsx'
import { Turn } from './mentor/Ask.jsx'
import GoalMap from './GoalMap.jsx'
import ProtocolsCard from './ProtocolsCard.jsx'
import { Answer } from '../../views/Forecast.jsx'
import { Three } from '../../views/Today.jsx'
import { ui } from '../../peak/store.js'
import { actAskQ, actAsk } from '../../peak/mentor/chat.js'
import { vAskModel, actAskForecast, actAskClear, forecastExamples } from '../../peak/forecast.js'
import { readQuestion, asksAnything } from '../../peak/engine/scenario.js'
import { questionOf, coachAnswer, actCoachQ, cardOf, actPeakCard } from '../../peak/coachq.js'
import { ROUTES } from '../../lib/nav.js'

// a message from Peak
export function Says({ children, label }) {
  return (
    <li className="co-msg coach" aria-label={label}>
      <span className="co-av" aria-hidden="true"><Icon name="sparkles" /></span>
      <div className="co-body">{children}</div>
    </li>
  )
}
// a message from you
const You = ({ text }) => <li className="co-msg you"><div className="co-body">{text}</div></li>

// a plain question, answered from the logs and the map
function Reply({ r }) {
  return (
    <div className="co-reply">
      <p className="co-replyt">{r.t}</p>
      <ul className="co-points">{r.points.map(t => <li key={t}>{t}</li>)}</ul>
      <p className="co-tip"><b>Try this.</b> {r.tip}</p>
      {r.src && <details className="dm-why2"><summary>Where this comes from</summary><p className="dm-src">{r.src}</p></details>}
      {r.map && <Link className="co-more" to={`${ROUTES.life}?n=${r.map}`}>Open it on your map ›</Link>}
    </div>
  )
}

// a card Peak pulls up when asked for it
function Card({ c, g, m }) {
  if (c.id === 'path') return <GoalMap g={g} compact />
  if (c.id === 'day') return <><Three m={m} /><Link className="co-more" to={ROUTES.today}>The whole day ›</Link></>
  if (c.id === 'protocols') return <ProtocolsCard k={m.k} />
  return null
}

/** Send one message: a card, a plain question, a what-if, or (with Claude on) anything else. */
export function send(text, am) {
  const t = String(text || '').trim()
  if (!t) return
  const card = cardOf(t)
  const plain = questionOf(t)
  const whatIf = /^\s*what if\b/i.test(t)
  if (card && !whatIf) { actAskClear(); actCoachQ(null); actPeakCard(card, t) }
  else if (plain && !whatIf) { actAskClear(); actPeakCard(null); actCoachQ(plain) }
  else {
    actCoachQ(null); actPeakCard(null)
    if (!am.can || asksAnything(readQuestion(t)) || whatIf) actAskForecast(t)
    else { actAskQ(t); actAsk() }
  }
  requestAnimationFrame(() => window.scrollTo({top: document.body.scrollHeight, behavior: 'smooth'}))
}

/** The box at the bottom, with things worth asking above it. */
export function Composer({ am, asks = [] }) {
  const [q, setQ] = useState('')
  const busy = !!ui.fcBusy || !!am.busy
  const go = text => { const t = (text ?? q).trim(); if (!t) return; setQ(''); send(t, am) }
  const ideas = [...asks, ...forecastExamples().slice(0, 1)]
  return (
    <div className="co-compose">
      <div className="co-ideas" role="group" aria-label="Things to ask">
        {ideas.map(x => <button key={x} type="button" className="co-idea" disabled={busy} onClick={() => go(x)}>{x}</button>)}
      </div>
      <form className="co-form" onSubmit={e => { e.preventDefault(); go() }}>
        <input id="co-q" value={q} maxLength={300} onChange={e => setQ(e.target.value)} placeholder="Ask Peak anything" aria-label="Ask Peak anything" enterKeyHint="send" autoComplete="off" />
        <button type="submit" className="co-send" disabled={busy || !q.trim()} aria-label="Send"><Icon name="arrowUp" /></button>
      </form>
    </div>
  )
}

/** The conversation so far. `mh` mentorHomeModel(), `am` askModel(), `g` the map, `m` the day. */
export function Thread({ mh, am, g, m }) {
  // only the latest exchange, so what you just asked is in view; the rest one tap away
  const [all, setAll] = useState(false)
  const every = am.can ? am.turns : (am.recorded || [])
  const turns = all ? every : every.slice(-2)
  const r = ui.coachQ ? coachAnswer(ui.coachQ) : null
  const a = vAskModel()
  const c = ui.peakCard
  if (!turns.length && !mh.open.length && !r && !a && !c && !am.busy && !ui.fcBusy) return null
  return (
    <ol className="co-thread" aria-label="Conversation with Peak">
      {every.length > turns.length && <li className="co-note"><button type="button" className="co-more co-put" onClick={() => setAll(true)}>Show {every.length - turns.length} earlier</button></li>}
      {turns.map((t, i) => (t.role === 'you'
        ? <You key={'t' + i} text={t.blocks.map(b => b.t || (b.items || []).join(' ')).join(' ')} />
        : <li key={'t' + i} className="co-msg coach"><span className="co-av" aria-hidden="true"><Icon name="sparkles" /></span><div className="co-body"><ol className="co-turn"><Turn t={t} /></ol></div></li>))}
      {!am.can && am.notice && turns.length > 0 && <li className="co-note">{am.notice}</li>}
      {mh.open.map(p => (
        <Says key={p.id} label="A suggestion">
          <span className="co-kicker">A suggestion</span>
          <div id="waiting"><Proposal c={p} compact /></div>
        </Says>
      ))}
      {r && <><You text={r.q} /><Says label="Answer"><Reply r={r} /></Says></>}
      {a && <><You text={a.q} /><Says label="Forecast"><Answer a={a} /></Says></>}
      {c && <>{c.q && <You text={c.q} />}<Says label="Pulled up"><Card c={c} g={g} m={m} /><button type="button" className="co-more co-put" onClick={() => actPeakCard(null)}>Put it away</button></Says></>}
      {(am.busy || ui.fcBusy) && <Says label="Thinking"><p className="co-typing"><span /><span /><span /></p></Says>}
    </ol>
  )
}
