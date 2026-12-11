// The Plan tab (the Mentor's home; the conversation itself is the floating MentorFab): the interface to the engine. Top to bottom: the mission and the engine's state,
// the proposals waiting for a decision, the conversation (components/peak/mentor/Ask.jsx), and
// the plan a person reads (food, sleep, training, the day). Under More, folded: identity, each
// area's values, the engine's own settings, the layout, the forms and the history. With nothing started,
// a first screen instead: what the Mentor is, Set up, and "Start from what the app already knows".
// Everything shown is mentorHomeModel() (peak/mentor/home.js); every button is an engine command.
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import MentorNav from '../components/peak/mentor/MentorNav.jsx'
import Proposal from '../components/peak/mentor/Proposal.jsx'
import PlanList, { CORE, PlanTiles } from '../components/peak/mentor/PlanList.jsx'
import { openForm } from '../components/peak/FormEditor.jsx'
import { useArrive } from '../components/peak/Shared.jsx'
import { Button, Row } from '../components/ui.jsx'
import Icon from '../components/Icon.jsx'
import { usePeak } from '../peak/store.js'
import { mentorHomeModel, actRevert, actFirstSeed } from '../peak/mentor/home.js'
import { ROUTES, go } from '../lib/nav.js'
import '../styles/mentor.css'

// Nothing started yet: what this is, and the two ways in.
function First({ f }) {
  const seed = () => { const r = actFirstSeed(); if (r.go) go(r.go) }
  return (
    <section className="card mn-first" aria-labelledby="mn-first-h">
      <h2 id="mn-first-h">Your mentor</h2>
      {f.lead.map(t => <p key={t}>{t}</p>)}
      <div className="mn-firsta">
        <Link className="btn primary" to={ROUTES.profile}><span>{f.known ? 'Continue setting up' : 'Set up'}</span></Link>
        {f.seed && <Button variant="tinted" type="button" onClick={seed}>Start from what the app already knows</Button>}
      </div>
      {f.known && f.missing.length > 0 && <p className="pk-tiny">Still needed: {f.missing.map(x => x.t.toLowerCase()).join(', ')}.</p>}
      <p className="pk-tiny">Until a plan starts, the app runs exactly as it does now.</p>
    </section>
  )
}

// The mission, large, and the engine's state in one quiet line. What the engine has learned is
// under More.
function Top({ m }) {
  const s = m.state
  return (
    <section className="mn-top" aria-label="Your mission">
      <span className="mn-eyebrow">Your mission</span>
      {m.mission.set
        ? <p className="mn-mission">{m.mission.text}</p>
        : <p className="mn-mission empty">{m.mission.prompt}</p>}
      <p className="mn-topline">
        <span>{s.line}</span>
        <button type="button" className="sy-link" onClick={() => go('profile', 'mission')}>{m.mission.set ? 'Change mission ›' : 'Write it ›'}</button>
        {s.rehearsal && !m.live && <Link className="sy-link" to={ROUTES.simulate}>{s.stale ? 'See the forecast ›' : 'Open the forecast and start ›'}</Link>}
        {s.stale && <Link className="sy-link" to={ROUTES.profile}>Open your profile ›</Link>}
      </p>
    </section>
  )
}

// what the engine has learned from the logs, under More
function Learned({ m }) {
  if (!m.learned) return null
  return m.learned.known ? (
    <section className="sect">
      <h2 className="sect-t">What the engine has learned</h2>
      <div className="card"><p className="small">{m.learned.lines[0]}</p><ul className="mn-learnl">{m.learned.lines.slice(1).map(t => <li key={t}>{t}</li>)}</ul></div>
    </section>
  ) : null
}

// What the conversation can file, as forms: they work the same with Claude or without it.
function Forms({ list }) {
  if (!list.length) return null
  return (
    <section className="sect" id="forms" aria-labelledby="mn-forms-h">
      <h2 className="mn-h" id="mn-forms-h">Plan something specific</h2>
      <div className="sect-b">
        {list.map(f => (f.can
          ? <Row key={f.path} icon={f.area} title={f.t} subtitle={f.sub} accessory="chevron" onClick={() => openForm(f.path, { adding: f.adding })} />
          : <Row key={f.path} icon={f.area} title={f.t} subtitle={f.sub} />))}
      </div>
    </section>
  )
}

function History({ h }) {
  if (!h.rows.length) return null
  const row = c => (
    <Row key={c.id} title={c.title} subtitle={<><span className="mn-hmeta">{c.statusTxt} · {c.sourceTxt}{c.whenTxt ? ' · ' + c.whenTxt : ''}</span>{c.summary}</>} className={'mn-hrow ' + c.status}>
      {c.canRevert && <Button size="sm" type="button" aria-label={`Revert: ${c.title}`} onClick={() => actRevert(c.id)}>Revert</Button>}
    </Row>
  )
  return (
    <section className="sect" id="history" aria-labelledby="mn-hist-h">
      <h2 className="mn-h" id="mn-hist-h">History</h2>
      <div className="sect-b">{h.first.map(row)}</div>
      {h.rest.length > 0 && (
        <details className="mn-more">
          <summary>{h.rest.length} earlier {h.rest.length === 1 ? 'change' : 'changes'}</summary>
          <div className="sect-b">{h.rest.map(row)}</div>
        </details>
      )}
      <p className="sect-f">Every change to your plan. An accepted one can be reverted while no later change has moved the same value.</p>
    </section>
  )
}

// the same as tapping the floating button
const openMentor = () => { const b = document.querySelector('.mf'); if (b) b.click() }

export default function Mentor() {
  usePeak()
  useArrive()
  const m = mentorHomeModel()
  return (
    <>
      <Header title="Plan" />
      <MentorNav cur="mentor" />

      {m.first ? <First f={m.first} /> : <Top m={m} />}

      {m.open.length > 0 && (
        <section className="sect" id="waiting" aria-labelledby="mn-wait-h">
          <h2 className="mn-h" id="mn-wait-h">Waiting for you ({m.open.length})</h2>
          <div className="mn-props">{m.open.map(c => <Proposal key={c.id} c={c} />)}</div>
        </section>
      )}

      {m.plan && (
        <section id="plan" aria-labelledby="mn-plan-h">
          <h2 className="mn-h" id="mn-plan-h">{m.plan.live ? 'Your plan' : 'The plan being previewed'}</h2>
          <p className="pk-note">{m.plan.note}</p>
          <PlanTiles plan={m.plan} only={CORE} />
        </section>
      )}

      {!m.first && (
        <button type="button" className="mn-askhint" onClick={openMentor}>
          <Icon name="sparkles" />
          <span><b>Questions about your plan?</b> Ask your Mentor from any page with the round button.</span>
        </button>
      )}

      {(m.plan || m.forms.length > 0 || m.history.rows.length > 0) && (
        <details className="fold" id="more">
          <summary>
            <b>More</b>
            <span className="pk-tiny">Identity, areas, engine settings, layout, history</span>
          </summary>
          <Learned m={m} />
          {m.plan && <PlanList plan={m.plan} only={m.plan.sections.map(x => x.id).filter(id => !CORE.includes(id))} note={false} />}
          <Forms list={m.forms} />
          <History h={m.history} />
        </details>
      )}
    </>
  )
}
