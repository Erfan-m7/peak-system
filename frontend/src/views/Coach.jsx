// Coach: a conversation, because that is what coaching is. Oldest first, like any chat: what you
// have talked about, then any change the coach suggests (a message you accept or not), then this
// week's note (the one habit to work on, from your logs), then your own questions with their
// answers: a plain question ("why am I tired today?") is answered from your logs, a
// what-if is forecast beside your plan. The box to write in stays at the bottom, with a few
// things worth asking above it. Your plan and the forecast are one tap away under the title.
// Models: peak/domains.js weekFocus, peak/mentor/home.js mentorHomeModel (proposals),
// peak/mentor/chat.js askModel, peak/coachq.js, peak/forecast.js.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Setup from '../components/peak/Setup.jsx'
import Proposal from '../components/peak/mentor/Proposal.jsx'
import { Turn } from '../components/peak/mentor/Ask.jsx'
import { useArrive } from '../components/peak/Shared.jsx'
import { Answer } from './Forecast.jsx'
import { First } from './Mentor.jsx'
import { usePeak, ui } from '../peak/store.js'
import { mentorHomeModel } from '../peak/mentor/home.js'
import { askModel, actAskQ, actAsk } from '../peak/mentor/chat.js'
import { vAskModel, actAskForecast, actAskClear, forecastExamples } from '../peak/forecast.js'
import { readQuestion, asksAnything } from '../peak/engine/scenario.js'
import { COACH_QS, questionOf, coachAnswer, actCoachQ, mapQuestion } from '../peak/coachq.js'
import { weekFocus } from '../peak/domains.js'
import { habitModel } from '../peak/habit.js'
import { dayBuild } from '../peak/daybuild.js'
import { runKey } from '../peak/run.js'
import { ROUTES } from '../lib/nav.js'
import '../styles/mentor.css'
import '../styles/forecast.css'
import '../styles/ask.css'
import '../styles/home.css'

// a message from the coach
function Says({ children, label }) {
  return (
    <li className="co-msg coach" aria-label={label}>
      <span className="co-av" aria-hidden="true"><Icon name="sparkles" /></span>
      <div className="co-body">{children}</div>
    </li>
  )
}
// a message from you
const You = ({ text }) => <li className="co-msg you"><div className="co-body">{text}</div></li>

// a plain question, answered from the logs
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

// the box at the bottom: a plain question, a what-if, or (with Claude on) anything else
function Composer({ am }) {
  const [q, setQ] = useState('')
  const busy = !!ui.fcBusy || !!am.busy
  const send = text => {
    const t = (text ?? q).trim()
    if (!t) return
    setQ('')
    const plain = questionOf(t)
    if (plain && !/^\s*what if\b/i.test(t)) { actAskClear(); actCoachQ(plain) }
    else {
      actCoachQ(null)
      if (!am.can || asksAnything(readQuestion(t)) || /^\s*what if\b/i.test(t)) actAskForecast(t)
      else { actAskQ(t); actAsk() }
    }
    requestAnimationFrame(() => window.scrollTo({top: document.body.scrollHeight, behavior: 'smooth'}))
  }
  const ideas = [mapQuestion().q, ...COACH_QS.map(x => x.q), ...forecastExamples().slice(0, 2)]
  return (
    <div className="co-compose">
      <div className="co-ideas" role="group" aria-label="Things to ask">
        {ideas.map(x => <button key={x} type="button" className="co-idea" disabled={busy} onClick={() => send(x)}>{x}</button>)}
      </div>
      <form className="co-form" onSubmit={e => { e.preventDefault(); send() }}>
        <input id="co-q" value={q} maxLength={300} onChange={e => setQ(e.target.value)} placeholder="Message your coach" aria-label="Message your coach" enterKeyHint="send" autoComplete="off" />
        <button type="submit" className="co-send" disabled={busy || !q.trim()} aria-label="Send"><Icon name="arrowUp" /></button>
      </form>
    </div>
  )
}

export default function Coach() {
  const state = usePeak()
  useArrive()
  if (!state.setup) return <Setup />
  const m = mentorHomeModel(), am = askModel(), a = vAskModel(), f = weekFocus(), b = dayBuild(runKey()), h = habitModel()
  const turns = am.can ? am.turns : (am.recorded || [])
  const r = ui.coachQ ? coachAnswer(ui.coachQ) : null
  return (
    <div className="co-page">
      <header className="co-head">
        <h1>Coach</h1>
        <nav className="co-links" aria-label="Your plan">
          <Link to={ROUTES.plan}>Your plan</Link>
          <Link to={ROUTES.simulate}>Where it leads</Link>
          <Link to={ROUTES.playbook}>Ideas</Link>
        </nav>
        <Link className="iconbtn co-gear" to={ROUTES.settings} aria-label="Settings"><Icon name="gear" /></Link>
      </header>

      {m.first ? <First f={m.first} /> : (
        <ol className="co-thread" aria-label="Conversation with your coach">


          {turns.map((t, i) => (t.role === 'you'
            ? <You key={'t' + i} text={t.blocks.map(b => b.t || (b.items || []).join(' ')).join(' ')} />
            : <li key={'t' + i} className="co-msg coach"><span className="co-av" aria-hidden="true"><Icon name="sparkles" /></span><div className="co-body"><ol className="co-turn"><Turn t={t} /></ol></div></li>))}
          {!am.can && am.notice && turns.length > 0 && <li className="co-note">{am.notice}</li>}

          {m.open.map(c => (
            <Says key={c.id} label="A suggestion">
              <span className="co-kicker">A suggestion</span>
              <div id="waiting"><Proposal c={c} compact /></div>
            </Says>
          ))}
          <Says label="Your habit">
            <span className="co-kicker">Your habit</span>
            {h.active
              ? <><p>{h.soon
                  ? <><b>Starts tomorrow: {h.todayT.charAt(0).toLowerCase() + h.todayT.slice(1)}.</b> </>
                  : <><b>{h.todayT}{h.ramp ? ' today' : ''}.</b> Day {h.day}: {h.kept} kept{h.missed ? `, ${h.missed} missed, which doesn’t set you back` : ''}. </>}
                {h.ramp ? `You reach ${h.ramp.goal} by ${h.ramp.by}, 15 minutes at a time.` : `About ${Math.max(0, h.of - h.kept)} more days and it should run on its own.`}</p><Link className="co-more" to={ROUTES.habit}>Your habit ›</Link></>
              : h.suggest
                ? <><p>I’d build one habit next: <b>{h.suggest.t}</b>. {f ? f.why : ''}</p><Link className="co-more" to={ROUTES.habit}>Start it ›</Link></>
                : <><p>Pick one habit to build, step by step.</p><Link className="co-more" to={ROUTES.habit}>Choose a habit ›</Link></>}
          </Says>

          {b && (
            <Says label="Today">
              <span className="co-kicker">Today</span>
              <p>I built today around your goals{b.links.length ? ' and lined the parts up:' : '.'}</p>
              {b.links.length > 0 && <ul className="co-points co-lined">{b.links.slice(0, 4).map(l => <li key={l.t}>{l.t}</li>)}</ul>}
              <Link className="co-more" to={ROUTES.today}>See your day ›</Link>
            </Says>
          )}

          {r && <><You text={r.q} /><Says label="Answer"><Reply r={r} /></Says></>}
          {a && <><You text={a.q} /><Says label="Forecast"><Answer a={a} /></Says></>}
          {(am.busy || ui.fcBusy) && <Says label="Thinking"><p className="co-typing"><span /><span /><span /></p></Says>}
        </ol>
      )}

      <Composer am={am} />
    </div>
  )
}
