// The habit builder: the habit you're building (today's step, the plan, the last four weeks, what it
// feeds on your life map) and how habits form, from the research; or, to start one, the habit your
// map suggests, the ones on offer and your own, each with a time where it needs one and a cue.
// Model: peak/habit.js.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePeak, state } from '../peak/store.js'
import { habitModel, actStartHabit, actStopHabit, actHabitDay, HABIT_PRESETS, HABIT_SOURCES, presetTitle, AUTOMATIC_DAYS } from '../peak/habit.js'
import { NODES } from '../peak/lifemodel.js'
import { ROUTES } from '../lib/nav.js'
import { useArrive } from '../components/peak/Shared.jsx'
import { confirmSheet } from '../store/useUI.js'
import Header from '../components/Header.jsx'
import '../styles/home.css'
import '../styles/mentor.css'

const nodeS = id => (NODES.find(n => n.id === id) || {}).s || ''
const DOW = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

export default function Habit() {
  usePeak()
  useArrive()
  const m = habitModel()
  const [choosing, setChoosing] = useState(false)
  const show = !m.active || choosing
  return (
    <>
      <Header title="Habit builder" subtitle="One habit at a time, built the way habits form" back={ROUTES.home} backLabel="Home" />
      {m.active && !choosing && <Building m={m} onChange={() => setChoosing(true)} />}
      {show && <Chooser suggest={m.active ? null : m.suggest} onDone={() => setChoosing(false)} />}
      <Science />
    </>
  )
}

function Building({ m, onChange }) {
  const first = new Date(m.month[0].k + 'T12:00').getDay()
  return (
    <>
      <section className="hb-card on hb-big" aria-label="Your habit">
        <span className="hm-eyebrow">{m.soon ? 'Starts tomorrow' : `Day ${m.day}`}{m.node ? ` · moves your ${m.node.s.toLowerCase()}` : ''}</span>
        <h2 className="hb-t">{m.t}</h2>
        {m.cue && <p className="hb-cue"><b>Your plan.</b> {m.cue}.</p>}
        {m.ramp && <p className="hb-why"><b>{m.soon ? 'Tomorrow' : 'Today'}: {m.ramp.today}.</b> 15 minutes {m.kind === 'wake' ? 'earlier' : 'closer'} every two days reaches {m.ramp.goal} by {m.ramp.by}. Get daylight in the first half hour: it moves the body clock with you.</p>}
        {m.sleepNote && <p className="hb-why">{m.sleepNote}</p>}
        {m.node && m.node.feeds.length > 0 && <p className="hm-feeds">On your life map it feeds your <b>{m.node.feeds.map(x => x.toLowerCase()).join(', ')}</b>. <Link to={`${ROUTES.life}?n=${m.node.id}`}>See it ›</Link></p>}
        <div className="hb-stats">
          <span><b>{m.kept}</b> days kept</span><span><b>{m.missed}</b> missed</span><span><b>{Math.max(0, m.of - m.kept)}</b> to go, about</span>
        </div>
        <span className="hb-bar" aria-hidden="true"><i style={{width: `${Math.round(m.progress * 100)}%`}} /></span>
        {m.note && <p className="hb-note">{m.note}</p>}
      </section>

      <section className="sect" aria-labelledby="hb-m-h">
        <h2 className="sect-t" id="hb-m-h">The last four weeks</h2>
        <div className="sect-b hb-month">
          <div className="hb-grid" role="grid" aria-label="Each day: kept, missed or not marked. Tap a day to change it.">
            {DOW.map((d, i) => <span key={'h' + i} className="hb-dow" aria-hidden="true">{DOW[(first + i) % 7]}</span>)}
            {m.month.map(d => (
              <button key={d.k} type="button" disabled={d.ok === undefined} className={'hb-day ' + (d.ok === 1 ? 'y' : d.ok === 0 ? 'n' : d.ok === undefined ? 'x' : 'o')}
                aria-label={`${d.k}: ${d.ok === 1 ? 'kept' : d.ok === 0 ? 'missed' : d.ok === undefined ? 'before you started' : 'not marked'}`}
                onClick={() => actHabitDay(d.k, d.ok === 1 ? 0 : d.ok === 0 ? null : 1)}>
                {+d.k.slice(8)}
              </button>
            ))}
          </div>
        </div>
        <p className="sect-f">{m.kind === 'check' ? 'Tap a day to mark it kept, then missed, then clear.' : 'Days fill in from your sleep log; tap one to set it yourself.'}</p>
      </section>

      <div className="hb-acts">
        <button type="button" className="btn" onClick={onChange}>Change habit</button>
        <button type="button" className="hm-later" onClick={() => confirmSheet({title: 'Stop building this habit?', message: 'Its days are cleared. You can start another any time.', confirmText: 'Stop', danger: true, onConfirm: actStopHabit})}>Stop building it</button>
      </div>
    </>
  )
}

function Chooser({ suggest, onDone }) {
  const [pick, setPick] = useState(suggest ? suggest.preset : null)
  const [time, setTime] = useState(suggest && suggest.time ? suggest.time : '')
  const [cue, setCue] = useState('')
  const [own, setOwn] = useState('')
  const p = HABIT_PRESETS.find(x => x.id === pick)
  const start = () => {
    const r = pick === 'own' ? actStartHabit({t: own, cue}) : actStartHabit({preset: pick, time: time || p.time, cue: cue || p.cue})
    if (r.ok) onDone()
  }
  const choose = id => {
    const x = HABIT_PRESETS.find(y => y.id === id)
    setPick(id); setCue('')
    setTime(x && x.kind !== 'check' ? (x.kind === 'wake' ? x.time : (state.profile.bed || x.time)) : '')
  }
  return (
    <section className="sect hb-choose" aria-labelledby="hb-c-h">
      <h2 className="sect-t" id="hb-c-h">Choose a habit</h2>
      {suggest && <p className="hb-sug"><b>Suggested from your life map:</b> {suggest.t}. {suggest.why}</p>}
      <div className="sect-b hb-list">
        {HABIT_PRESETS.map(x => (
          <button key={x.id} type="button" className={'hb-opt' + (pick === x.id ? ' on' : '')} aria-pressed={pick === x.id} onClick={() => choose(x.id)}>
            <span>{presetTitle(x, x.kind === 'bed' ? (state.profile.bed || x.time) : x.time)}</span>
            <small>Moves your {nodeS(x.node).toLowerCase()}{suggest && suggest.preset === x.id ? ' · suggested' : ''}</small>
          </button>
        ))}
        <button type="button" className={'hb-opt' + (pick === 'own' ? ' on' : '')} aria-pressed={pick === 'own'} onClick={() => setPick('own')}>
          <span>Your own</span><small>Anything you want to do every day</small>
        </button>
      </div>
      {pick && (
        <div className="hb-form">
          {pick === 'own' && (
            <label className="hb-f"><span>The habit</span><input className="field" value={own} maxLength={80} placeholder="e.g. Stretch for five minutes" onChange={e => setOwn(e.target.value)} /></label>
          )}
          {p && p.kind !== 'check' && (
            <label className="hb-f"><span>{p.kind === 'wake' ? 'Wake up at' : 'In bed by'}</span><input className="timef" type="time" value={time} onChange={e => setTime(e.target.value)} /></label>
          )}
          <label className="hb-f"><span>Your plan: when, then what</span><input className="field" value={cue} maxLength={80} placeholder={p ? p.cue : 'When I …, I …'} onChange={e => setCue(e.target.value)} /></label>
          <button type="button" className="btn primary" disabled={pick === 'own' && !own.trim()} onClick={start}>Start building it</button>
        </div>
      )}
    </section>
  )
}

function Science() {
  const S = HABIT_SOURCES
  return (
    <section className="sect" aria-labelledby="hb-s-h">
      <h2 className="sect-t" id="hb-s-h">How habits form</h2>
      <div className="sect-b hb-sci">
        <p><b>About {AUTOMATIC_DAYS} days, not 21.</b> Daily repetition took 66 days on average to become automatic, anywhere from 18 to 254. <a href={S.lally2010.url} target="_blank" rel="noreferrer">{S.lally2010.cite}</a></p>
        <p><b>Missing a day is fine.</b> One missed day didn’t undo the progress; only repeated misses did. So nothing here ever resets to zero.</p>
        <p><b>Plan it as when, then what.</b> “When X, I will Y” plans had a medium-to-large effect on following through (d = 0.65, 94 studies). <a href={S.gollwitzer2006.url} target="_blank" rel="noreferrer">{S.gollwitzer2006.cite}</a></p>
        <p><b>Move sleep times in steps.</b> The body clock follows about an hour a day at most, with bright morning light; faster than that and it falls behind. 15 minutes every two days is well within it. <a href={S.eastman2009.url} target="_blank" rel="noreferrer">{S.eastman2009.cite}</a></p>
      </div>
    </section>
  )
}

