// Coach: one place to ask, and to decide. Ask anything; a what-if ("what if I sleep at 10:30?")
// is forecast from your own data and answered here, beside your plan. Then the changes waiting
// for your yes or no, where your plan leads in one line, the conversation so far, and the way
// into the plan and what it is built from. Models: peak/mentor/chat.js askModel, peak/forecast.js
// vAskModel and vForecastModel, peak/mentor/home.js mentorHomeModel.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import Setup from '../components/peak/Setup.jsx'
import Proposal from '../components/peak/mentor/Proposal.jsx'
import { Turn } from '../components/peak/mentor/Ask.jsx'
import { useArrive } from '../components/peak/Shared.jsx'
import { Button, Row, TextField } from '../components/ui.jsx'
import { Answer } from './Forecast.jsx'
import { First } from './Mentor.jsx'
import { usePeak, ui } from '../peak/store.js'
import { mentorHomeModel } from '../peak/mentor/home.js'
import { askModel, actAskQ, actAsk } from '../peak/mentor/chat.js'
import { vForecastModel, vAskModel, actAskForecast, forecastExamples } from '../peak/forecast.js'
import { readQuestion, asksAnything } from '../peak/engine/scenario.js'
import { ROUTES, go } from '../lib/nav.js'
import '../styles/mentor.css'
import '../styles/forecast.css'
import '../styles/ask.css'
import '../styles/home.css'

const toWaiting = () => {
  const el = document.getElementById('waiting')
  if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' })
}

// one box: a what-if goes to the forecast, anything else to the conversation (where Claude is on)
function AskBox({ am }) {
  const [q, setQ] = useState('')
  const busy = !!ui.fcBusy || !!am.busy
  const send = text => {
    const t = (text ?? q).trim()
    if (!t) return
    setQ('')
    if (!am.can || asksAnything(readQuestion(t)) || /^\s*what if\b/i.test(t)) actAskForecast(t)
    else { actAskQ(t); actAsk() }
  }
  return (
    <section className="co-ask" aria-label="Ask your coach">
      <form className="fc-askf" onSubmit={e => { e.preventDefault(); send() }}>
        <TextField id="co-q" value={q} maxLength={300} onChange={e => setQ(e.target.value)} placeholder="Ask your coach…" aria-label="Your question" enterKeyHint="send" />
        <Button variant="primary" type="submit" disabled={busy || !q.trim()}>{busy ? 'Working…' : 'Ask'}</Button>
      </form>
      <div className="fc-askx" role="group" aria-label="Try asking">
        {forecastExamples().slice(0, 3).map(x => <button key={x} type="button" className="chip nocap" disabled={busy} onClick={() => send(x)}>{x}</button>)}
      </div>
      <p className="pk-tiny co-hint">{am.can ? 'Ask anything. A what-if is forecast from your own logs; nothing changes until you say yes.' : 'Ask a what-if: it is forecast from your own logs. Nothing changes until you say yes.'}</p>
    </section>
  )
}

export default function Coach() {
  const state = usePeak()
  useArrive()
  if (!state.setup) return <Setup />
  const m = mentorHomeModel(), am = askModel(), a = vAskModel(), f = vForecastModel()
  const turns = am.can ? am.turns : (am.recorded || [])
  return (
    <>
      <Header title="Coach" />
      <AskBox am={am} />
      {a && <Answer a={a} />}

      {m.first && <First f={m.first} />}

      {m.open.length > 0 && (
        <section className="sect" id="waiting" aria-labelledby="co-wait-h">
          <h2 className="sect-t" id="co-wait-h">Waiting for your yes ({m.open.length})</h2>
          <div className="mn-props">{m.open.map(c => <Proposal key={c.id} c={c} />)}</div>
        </section>
      )}

      {f && f.simulated && (
        <Link className="card co-out" to={ROUTES.simulate}>
          <span className="hm-eyebrow"><Icon name="chartLine" /> Where your plan leads</span>
          <span className="co-outh">{f.headline}</span>
          <span className="hm-sub">If you keep {Math.round(f.follow.v * 100)}% of it, your usual. See the forecast ›</span>
        </Link>
      )}

      {turns.length > 0 && (
        <section className="sect ak" aria-labelledby="co-talk-h">
          <h2 className="sect-t" id="co-talk-h">Your conversation</h2>
          <div className="ak-in">
            <ol className="ak-log" aria-label="Conversation" tabIndex={0}>{turns.map((t, i) => <Turn key={i} t={t} onWaiting={toWaiting} />)}</ol>
            {!am.can && am.notice && <p className="small muted ak-note">{am.notice}</p>}
          </div>
        </section>
      )}

      {!m.first && (
        <nav className="sect" aria-labelledby="co-plan-h">
          <h2 className="sect-t" id="co-plan-h">Your plan</h2>
          <div className="sect-b">
            {[
              ['plan', 'clipboard', 'Your plan', m.mission.set ? m.mission.text : 'What is set, and why'],
              ['character', 'personCircle', 'Who you are becoming', m.who || 'Your rules, and how you keep them'],
              ['playbook', 'book', 'Ideas to try', 'What to start next, best return first'],
              ['profile', 'person', 'Your answers', 'What the plan is built from'],
              ['protocol', 'shield', 'Why the plan looks this way', 'The evidence behind it'],
            ].map(([v, icon, t, sub]) => <Row key={v} icon={icon} title={t} subtitle={sub} accessory="chevron" onClick={() => go(v)} />)}
          </div>
        </nav>
      )}
    </>
  )
}
