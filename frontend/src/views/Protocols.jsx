// Protocols: an operating manual for the body and the day, ranked by your life map. At the top, the
// protocols you run (three at most): today's step, the plan, the last four weeks, what each feeds
// on your map. Below, the whole library by area, in your order, each opening to its steps, dose,
// mechanism, evidence grade, sources and any caveat, with a way to start it. Then how habits form.
// Model: peak/habit.js. The review of the popular protocols against the research is
// docs/research/protocols-review.md.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePeak, state } from '../peak/store.js'
import { protocolsModel, actStartProtocol, actStopProtocol, actProtocolDay, protocolTitle, AREAS, SOURCES, GRADE_WORD, AUTOMATIC_DAYS, PROTOCOLS_MAX } from '../peak/habit.js'
import { ROUTES } from '../lib/nav.js'
import { GOAL_T } from '../peak/lifemodel.js'
import { useArrive } from '../components/peak/Shared.jsx'
import { confirmSheet } from '../store/useUI.js'
import Header from '../components/Header.jsx'
import '../styles/home.css'
import '../styles/mentor.css'

const DOW = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const RANK = {lever: 'Biggest lever', drag: 'For you', logs: 'From your logs', good: 'Working', fine: '', off: 'Off the map'}
const rankWord = p => RANK[p.rank] || (p.forYou ? 'For your goal' : '')

export default function Protocols() {
  usePeak()
  useArrive()
  const m = protocolsModel()
  const [open, setOpen] = useState(null)
  const [own, setOwn] = useState(false)
  return (
    <>
      <Header title="Protocols" subtitle={m.goal ? `Ranked for your goal: ${GOAL_T[m.goal.id]}` : 'Your operating manual, ranked by your life map'} back={ROUTES.home} backLabel="Home" />
      {m.runs.length > 0 && (
        <section className="sect" aria-labelledby="pr-run-h">
          <h2 className="sect-t" id="pr-run-h">Running · {m.runs.length} of {PROTOCOLS_MAX}</h2>
          {m.runs.map(r => <Running key={r.id} r={r} />)}
        </section>
      )}
      {AREAS.map(a => {
        const list = m.ranked.filter(p => p.area === a.id)
        if (!list.length) return null
        return (
          <section key={a.id} className="sect" aria-labelledby={'pr-' + a.id}>
            <h2 className="sect-t" id={'pr-' + a.id}>{a.t}</h2>
            <div className="sect-b pr-list">
              {list.map(p => <Item key={p.id} p={p} open={open === p.id} onOpen={() => setOpen(open === p.id ? null : p.id)} room={m.room} />)}
            </div>
          </section>
        )
      })}
      <section className="sect" aria-labelledby="pr-own-h">
        <h2 className="sect-t" id="pr-own-h">Your own</h2>
        <div className="sect-b pr-list">
          {own ? <Own room={m.room} onDone={() => setOwn(false)} /> : <button type="button" className="hb-opt" onClick={() => setOwn(true)}><span>Something else, every day</span><small>Your words, your plan</small></button>}
        </div>
      </section>
      <Science />
    </>
  )
}

function Running({ r }) {
  const first = new Date(r.month[0].k + 'T12:00').getDay()
  return (
    <div className="hb-card on hb-big" id={r.id}>
      <span className="hm-eyebrow">{r.soon ? 'Starts tomorrow' : `Day ${r.day}`}{r.node ? ` · moves your ${r.node.s.toLowerCase()}` : ''}</span>
      <h3 className="hb-t">{r.t}</h3>
      {r.cue && <p className="hb-cue"><b>Your plan.</b> {r.cue}.</p>}
      {r.ramp && <p className="hb-why"><b>{r.soon ? 'Tomorrow' : 'Today'}: {r.ramp.today}.</b> 15 minutes every two days reaches {r.ramp.goal} by {r.ramp.by}. Get daylight in the first half hour.</p>}
      {r.sleepNote && <p className="hb-why">{r.sleepNote}</p>}
      {r.node && r.node.feeds.length > 0 && <p className="hm-feeds">Feeds your <b>{r.node.feeds.map(x => x.toLowerCase()).join(', ')}</b>. <Link to={`${ROUTES.life}?n=${r.node.id}`}>On your map ›</Link></p>}
      <div className="hb-stats"><span><b>{r.kept}</b> kept</span><span><b>{r.missed}</b> missed</span><span><b>{Math.max(0, r.of - r.kept)}</b> to go, about</span></div>
      <span className="hb-bar" aria-hidden="true"><i style={{width: `${Math.round(r.progress * 100)}%`}} /></span>
      {r.note && <p className="hb-note">{r.note}</p>}
      <div className="hb-grid" role="grid" aria-label="The last four weeks: tap a day to change it">
        {DOW.map((d, i) => <span key={'h' + i} className="hb-dow" aria-hidden="true">{DOW[(first + i) % 7]}</span>)}
        {r.month.map(d => (
          <button key={d.k} type="button" disabled={d.ok === undefined} className={'hb-day ' + (d.ok === 1 ? 'y' : d.ok === 0 ? 'n' : d.ok === undefined ? 'x' : 'o')}
            aria-label={`${d.k}: ${d.ok === 1 ? 'kept' : d.ok === 0 ? 'missed' : d.ok === undefined ? 'before you started' : 'not marked'}`}
            onClick={() => actProtocolDay(r.id, d.k, d.ok === 1 ? 0 : d.ok === 0 ? null : 1)}>{+d.k.slice(8)}</button>
        ))}
      </div>
      <div className="hb-acts">
        <button type="button" className="hm-later" onClick={() => confirmSheet({title: 'Stop this protocol?', message: 'Its days are cleared. You can start it again any time.', confirmText: 'Stop', danger: true, onConfirm: () => actStopProtocol(r.id)})}>Stop it</button>
      </div>
    </div>
  )
}

function Item({ p, open, onOpen, room }) {
  const [time, setTime] = useState(p.kind === 'wake' ? (state.profile.wake || p.time) : p.kind === 'bed' ? (state.profile.bed || p.time) : '')
  const [cue, setCue] = useState('')
  const [err, setErr] = useState('')
  const start = () => { const r = actStartProtocol(p.id, {time, cue}); if (r.error) setErr(r.error) }
  return (
    <div className={'pr-item' + (open ? ' open' : '')}>
      <button type="button" className="hb-opt" aria-expanded={open} onClick={onOpen}>
        <span>{protocolTitle(p)}{p.running ? ' · running' : ''}</span>
        <small>{rankWord(p) && <b className={'pr-rank r-' + p.rank}>{rankWord(p)}</b>}{GRADE_WORD[p.grade]}{p.feeds.length ? ` · feeds your ${p.feeds.slice(0, 2).map(x => x.toLowerCase()).join(' and ')}` : ''}</small>
      </button>
      {open && (
        <div className="pr-body">
          {p.forYou && p.rank !== 'off' && <p className="pr-for">{p.forYou}{p.rank === 'lever' ? ': it reaches more of your life than anything else you could change.' : '.'}</p>}
          <p><b>Do.</b> {p.dose}</p>
          <p><b>Why.</b> {p.why}</p>
          {p.rank === 'off' && <p className="hb-note">{p.forYou}.</p>}
          {p.caveat && <p className="pr-cav"><b>Careful.</b> {p.caveat}</p>}
          <p className="lg-ev"><span>{GRADE_WORD[p.grade]}</span>{p.src.map(id => SOURCES[id] && <a key={id} href={SOURCES[id].url} target="_blank" rel="noreferrer">{SOURCES[id].cite}</a>)}</p>
          {!p.running && (room
            ? (
              <div className="hb-form">
                {p.kind !== 'check' && <label className="hb-f"><span>{p.kind === 'wake' ? 'Wake up at' : 'In bed by'}</span><input className="timef" type="time" value={time} onChange={e => setTime(e.target.value)} /></label>}
                <label className="hb-f"><span>Your plan: when, then what</span><input className="field" value={cue} maxLength={80} placeholder={p.cue} onChange={e => setCue(e.target.value)} /></label>
                {err && <p className="small td-err" role="alert">{err}</p>}
                <button type="button" className="btn primary" onClick={start}>Start this protocol</button>
              </div>
            )
            : <p className="hb-note">Three are running. Stop one to start this: new habits compete for the same attention.</p>)}
        </div>
      )}
    </div>
  )
}
function Own({ room, onDone }) {
  const [t, setT] = useState('')
  const [cue, setCue] = useState('')
  const [err, setErr] = useState('')
  if (!room) return <p className="hb-note pr-pad">Three are running. Stop one to start your own.</p>
  return (
    <div className="hb-form pr-pad">
      <label className="hb-f"><span>The protocol</span><input className="field" value={t} maxLength={80} placeholder="e.g. Stretch for five minutes" onChange={e => setT(e.target.value)} /></label>
      <label className="hb-f"><span>Your plan: when, then what</span><input className="field" value={cue} maxLength={80} placeholder="When I …, I …" onChange={e => setCue(e.target.value)} /></label>
      {err && <p className="small td-err" role="alert">{err}</p>}
      <button type="button" className="btn primary" disabled={!t.trim()} onClick={() => { const r = actStartProtocol('own', {t, cue}); if (r.error) setErr(r.error); else onDone() }}>Start it</button>
    </div>
  )
}

function Science() {
  return (
    <section className="sect" aria-labelledby="hb-s-h">
      <h2 className="sect-t" id="hb-s-h">How protocols become habits</h2>
      <div className="sect-b hb-sci">
        <p><b>Ranked for you.</b> A manual is only useful in the right order. Your life map ranks these: your biggest lever first, then what pulls the wrong way for you.</p>
        <p><b>About {AUTOMATIC_DAYS} days, not 21.</b> Daily repetition took 66 days on average to become automatic, anywhere from 18 to 254. <a href={SOURCES.lally2010.url} target="_blank" rel="noreferrer">{SOURCES.lally2010.cite}</a></p>
        <p><b>Missing a day is fine.</b> One missed day didn’t undo the progress; only repeated misses did. Nothing here resets to zero.</p>
        <p><b>Plan it as when, then what.</b> “When X, I will Y” plans had a medium-to-large effect on following through (d = 0.65, 94 studies). <a href={SOURCES.gollwitzer2006.url} target="_blank" rel="noreferrer">{SOURCES.gollwitzer2006.cite}</a></p>
        <p><b>Move sleep times in steps.</b> The body clock follows about an hour a day at most, with morning light. 15 minutes every two days is well within it. <a href={SOURCES.eastman2009.url} target="_blank" rel="noreferrer">{SOURCES.eastman2009.cite}</a></p>
      </div>
    </section>
  )
}
