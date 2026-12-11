// The Mentor's profile page: the intake. Who you are and what you want, asked in sections on one
// page and saved as you go. Every question, option, hint and message is intakeModel()
// (peak/mentor/intake.js); every save is an engine command (setPerson, and edit() for the mission
// and goals once a plan is running). The footer builds the plan and opens its rehearsal, or
// re-plans a running one.
import { useId, useState } from 'react'
import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import MentorNav from '../components/peak/mentor/MentorNav.jsx'
import { Field, RankPick, MultiPick, OwnText } from '../components/peak/mentor/Fields.jsx'
import { ValueRow } from '../components/peak/system/AreaParts.jsx'
import { useArrive } from '../components/peak/Shared.jsx'
import { Button, Switch } from '../components/ui.jsx'
import { usePeak, toast } from '../peak/store.js'
import {
  intakeModel, actAnswer, actObjectiveToggle, actObjectiveMove, actIdentityToggle, actWho,
  actMission, actGoal, actBuild, actReplan, actSeed,
} from '../peak/mentor/intake.js'
import { actKnow } from '../peak/engine/areas/page.js'
import { go } from '../lib/nav.js'
import '../styles/peak.css'
import '../styles/mentor.css'

// A titled card of the page. `sub` is one line under the title.
// One part of the profile, as a fold: open while the profile is being set up, folded once a plan
// runs, so a finished profile reads as a short list of what it covers.
function Part({ id, title, sub, open, children }) {
  const hid = useId()
  return (
    <details className="fold mn-part" id={id} open={open}>
      <summary aria-labelledby={hid}>
        <b id={hid}>{title}</b>
        {sub && <span className="pk-tiny">{sub}</span>}
      </summary>
      <div className="card mn-partb">{children}</div>
    </details>
  )
}

// One goal: its text, an optional date, and whether it is a stretch.
function Goal({ g, maxLen, hintId }) {
  const did = useId()
  const [err, setErr] = useState('')
  const set = patch => setErr((actGoal(g.i, patch) || {}).error || '')
  return (
    <div className="mn-goal">
      <OwnText label={`Goal ${g.n}`} value={g.t} maxLen={maxLen} placeholder="In your own words" save={t => actGoal(g.i, { t })} />
      <div className="mn-goalr">
        <label className="mn-goald" htmlFor={did}>
          <span>By when</span>
          <input id={did} className="timef" type="date" value={g.by} disabled={!g.set} onChange={e => set({ by: e.target.value })} />
        </label>
        <label className="mn-goals" aria-describedby={hintId}>
          <span>Stretch goal</span>
          <Switch checked={g.stretch} disabled={!g.set} onChange={v => set({ stretch: v })} />
        </label>
      </div>
      {err && <p className="mn-err" role="alert">{err}</p>}
    </div>
  )
}

// One of the newer areas: closed until asked for, then its few questions.
function AreaCard({ a }) {
  return (
    <details className="card mn-area">
      <summary>
        <span className="pk-ibadge"><Icon name={a.id} /></span>
        <span className="mn-areat">
          <b>{a.t}</b>
          <span>{a.sub}</span>
        </span>
        <span className="pk-tiny mn-areal">{a.line}</span>
      </summary>
      <div className="sect-b mn-arearows">
        {a.rows.map(r => (
          <ValueRow key={r.id} title={r.t} sub={r.wide ? r.valueTxt : r.hint} r={r} clearable={r.answered} save={v => actKnow(a.id, r.id, v)} />
        ))}
      </div>
      {a.limits && <p className="mn-limits"><b>Where the engine stops.</b> {a.limits}</p>}
    </details>
  )
}

export default function MentorProfile() {
  usePeak()
  useArrive()
  const m = intakeModel()
  const [err, setErr] = useState('')
  const stretchHint = useId()
  const sec = id => m.sections.find(s => s.id === id)
  // every part open until a plan is running; then the profile is a list of what it covers
  const setup = m.footer.kind !== 'replan'
  const ranked = m.want.objectives.options.filter(o => o.rank).sort((a, b) => a.rank - b.rank).map(o => o.t)
  const wantLine = [...ranked, ...m.want.identities.options.filter(o => o.on).map(o => o.t)].join(' · ')
  const goalCount = m.goals.rows.filter(g => g.text).length
  const goalsLine = goalCount ? `${goalCount} ${goalCount === 1 ? 'goal' : 'goals'}` : ''
  const part = id => {
    const s = sec(id)
    return (
      <Part id={'p-' + s.id} title={s.t} sub={setup ? s.sub : s.summary || s.sub} open={setup}>
        {s.rows.map(r => <Field key={r.id} r={r} save={actAnswer} />)}
      </Part>
    )
  }

  const build = () => {
    const r = actBuild()
    if (r.error) return setErr(r.error + (r.missing && r.missing.length ? ` Still needed: ${r.missing.map(x => x.t.toLowerCase()).join(', ')}.` : ''))
    setErr('')
    go('simulate')
  }
  const replan = () => {
    const r = actReplan()
    if (r.error) return setErr(r.error)
    setErr('')
    toast(r.text)
    go('mentor', r.same ? null : 'waiting')
  }
  const seed = () => toast(actSeed().text)

  return (
    <>
      <Header title="Profile" subtitle="Who you are and what you want." />
      <MentorNav cur="profile" />

      {m.seed && (
        <section className="card mn-seed" aria-label="Start from what the app already knows">
          <p>{m.seed.line}</p>
          <Button variant="tinted" size="sm" type="button" onClick={seed}>Start from what the app already knows</Button>
        </section>
      )}

      <div className="cols mn-cols">
        <div>
          {part('you')}

          <Part id="mission" title="Mission" sub={setup ? m.mission.note : m.mission.text || m.mission.note} open={setup}>
            <OwnText id="mission-text" label="What you want, in one sentence" value={m.mission.text} maxLen={m.mission.maxLen} long hint={m.mission.hint} save={actMission} />
          </Part>

          <Part id="want" title="What you want" sub={setup || !wantLine ? 'Up to three objectives, ranked, and the kind of person you are becoming.' : wantLine} open={setup}>
            <RankPick label="Objectives" o={m.want.objectives} toggle={actObjectiveToggle} move={actObjectiveMove} missing={m.want.objectives.missing} />
            <MultiPick label="Identities" o={m.want.identities} toggle={actIdentityToggle} hint="Up to three. They shape your rules and the sentence about who you are becoming." />
            <div className="mn-q">
              <OwnText label="In your own words" value={m.want.who.text} maxLen={m.want.who.maxLen} hint={m.want.who.hint} save={actWho} />
            </div>
          </Part>

          <Part id="goals" title="Goals" sub={setup || !goalsLine ? m.goals.note : goalsLine} open={setup}>
            {m.goals.rows.map(g => <Goal key={g.i} g={g} maxLen={m.goals.maxLen} hintId={stretchHint} />)}
            <p className="mn-qhint mn-stretch" id={stretchHint}>{m.goals.stretchHint}</p>
          </Part>

          {part('week')}
        </div>
        <div>
          {part('training')}
          {part('food')}
          {part('sleep')}
          {part('mind')}
          {part('pace')}
        </div>
      </div>

      <details className="fold mn-part" id="areas" open={setup}>
        <summary aria-labelledby="mn-areas-h">
          <b id="mn-areas-h">Areas beyond the basics</b>
          <span className="pk-tiny">{m.areasNote}</span>
        </summary>
        <div className="cols mn-areas">
          <div>{m.areas.filter((_, i) => i % 2 === 0).map(a => <AreaCard key={a.id} a={a} />)}</div>
          <div>{m.areas.filter((_, i) => i % 2 === 1).map(a => <AreaCard key={a.id} a={a} />)}</div>
        </div>
      </details>

      <div className="mn-foot" role="region" aria-label={m.footer.label}>
        <div className="mn-foott">
          <span>{m.footer.line}</span>
          {err && <span className="mn-err" role="alert">{err}</span>}
        </div>
        <Button variant="primary" type="button" disabled={!m.footer.can} onClick={m.footer.kind === 'replan' ? replan : build}>{m.footer.label}</Button>
      </div>
    </>
  )
}
