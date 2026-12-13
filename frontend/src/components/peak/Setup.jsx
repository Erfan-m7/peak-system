// First run: four short steps and a running plan, in about a minute. 1 what matters most (up to
// three goals, in the order tapped), 2 the shape of the day (work hours, wake time), 3 how you live
// now (smoking, drinking, caffeine, sleep, movement, food, phone, daylight, people: one tap each,
// any can be skipped; they shape the life graph on Home), 4 the body numbers food and training need. "Build my plan" builds, forecasts and starts it
// (peak/mentor/intake.js actQuickStart), then Today opens on the day's three. Everything else
// takes the planner's defaults and is on Profile, as is the Mentor's full set-up.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../Header.jsx'
import Icon from '../Icon.jsx'
import { Button, NumberField } from '../ui.jsx'
import LifeQs from './LifeQs.jsx'
import { OBJECTIVES } from '../../peak/engine/person.js'
import { actQuickStart, QUICK_BOUNDS } from '../../peak/mentor/intake.js'
import { ROUTES, go } from '../../lib/nav.js'
import '../../styles/today.css'
import '../../styles/mentor.css'

const STEPS = 4
const WORK = [['fixed', 'Set hours'], ['flexible', 'Flexible'], ['none', 'No fixed work']]
// the whole life first: work and mind, then rest and people, then the body
const GOAL_ORDER = ['career', 'mind', 'sleep', 'mood', 'social', 'fitness', 'lean', 'muscle', 'strength']
const GOALS = [...OBJECTIVES].sort((a, b) => GOAL_ORDER.indexOf(a.id) - GOAL_ORDER.indexOf(b.id))

export default function Setup() {
  const [step, setStep] = useState(1)
  const [goals, setGoals] = useState([])
  const [work, setWork] = useState({kind: 'fixed', start: '09:00', end: '17:00'})
  const [wake, setWake] = useState('07:00')
  const [life, setLife] = useState({})
  const [body, setBody] = useState({age: null, sex: '', cm: null, kg: null})
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const pick = id => setGoals(g => (g.includes(id) ? g.filter(x => x !== id) : g.length >= QUICK_BOUNDS.goals ? g : g.concat(id)))
  const next = () => { setErr(''); setStep(s => Math.min(STEPS, s + 1)); window.scrollTo(0, 0) }
  const back = () => { setErr(''); setStep(s => Math.max(1, s - 1)) }
  const build = () => {
    setBusy(true)
    // a frame for "Building your plan" to show before the engine's work
    setTimeout(() => {
      const r = actQuickStart({goals, work, wake, life, body})
      setBusy(false)
      if (r.error) return setErr(r.error)
      go(r.live ? 'today' : 'simulate')
    }, 30)
  }
  const can = step === 1 ? goals.length > 0 : step === 2 ? !!wake : step === 3 ? true : body.age && body.sex && body.cm && body.kg

  return (
    <div className="qs">
      <Header title={['Welcome', 'Your day', 'How you live', 'About you'][step - 1]} gear={false} />
      <p className="qs-step" aria-live="polite">Step {step} of {STEPS}</p>

      {step === 1 && (
        <section aria-labelledby="qs1">
          <h2 className="qs-q" id="qs1">What matters most to you right now?</h2>
          <p className="qs-hint">Pick up to three, most important first. Your plan, your day and your forecast follow them.</p>
          <div className="sect-b">
            {GOALS.map(o => {
              const n = goals.indexOf(o.id) + 1
              return (
                <button key={o.id} type="button" className={'lrow tap qs-goal' + (n ? ' on' : '')} aria-pressed={!!n} onClick={() => pick(o.id)}>
                  <span className="lrow-m"><span className="lrow-t">{o.t}</span><span className="lrow-s">{o.sub}</span></span>
                  <span className={'qs-n' + (n ? ' on' : '')} aria-hidden="true">{n || ''}</span>
                </button>
              )
            })}
          </div>
        </section>
      )}

      {step === 2 && (
        <section aria-labelledby="qs2">
          <h2 className="qs-q" id="qs2">What does a normal day look like?</h2>
          <p className="qs-hint">The plan fits around your work, never the other way round.</p>
          <div className="qs-seg" role="group" aria-label="Work or study">
            {WORK.map(([id, t]) => (
              <button key={id} type="button" className={'qs-segb' + (work.kind === id ? ' on' : '')} aria-pressed={work.kind === id} onClick={() => setWork(w => ({...w, kind: id}))}>{t}</button>
            ))}
          </div>
          <div className="sect-b">
            {work.kind === 'fixed' && (
              <>
                <label className="lrow qs-row"><span className="lrow-t">Work starts</span><input className="timef" type="time" value={work.start} onChange={e => setWork(w => ({...w, start: e.target.value}))} /></label>
                <label className="lrow qs-row"><span className="lrow-t">Work ends</span><input className="timef" type="time" value={work.end} onChange={e => setWork(w => ({...w, end: e.target.value}))} /></label>
              </>
            )}
            <label className="lrow qs-row"><span className="lrow-t">You wake up at</span><input className="timef" type="time" value={wake} onChange={e => setWake(e.target.value)} /></label>
          </div>
        </section>
      )}

      {step === 3 && (
        <section aria-labelledby="qs3">
          <h2 className="qs-q" id="qs3">How do you live now?</h2>
          <p className="qs-hint">Honest answers build a truer picture: your life graph links each habit to what research says it does. Skip any you like.</p>
          <LifeQs value={life} onChange={setLife} />
        </section>
      )}

      {step === 4 && (
        <section aria-labelledby="qs4">
          <h2 className="qs-q" id="qs4">A little about you</h2>
          <p className="qs-hint">Used only to work out food and training. It stays on this device.</p>
          <div className="qs-seg" role="group" aria-label="Sex">
            {[['f', 'Female'], ['m', 'Male']].map(([id, t]) => (
              <button key={id} type="button" className={'qs-segb' + (body.sex === id ? ' on' : '')} aria-pressed={body.sex === id} onClick={() => setBody(b => ({...b, sex: id}))}>{t}</button>
            ))}
          </div>
          <div className="sect-b">
            {[['age', 'Age', 'years'], ['cm', 'Height', 'cm'], ['kg', 'Weight', 'kg']].map(([k, t, u]) => (
              <label key={k} className="lrow qs-row">
                <span className="lrow-t">{t}</span>
                <NumberField className="field qs-num" value={body[k]} nullable decimal={k === 'kg'} onChange={v => setBody(b => ({...b, [k]: v}))} aria-label={t} />
                <span className="muted">{u}</span>
              </label>
            ))}
          </div>
        </section>
      )}

      {err && <p className="small td-err" role="alert">{err}</p>}

      <div className="qs-acts">
        {step < STEPS
          ? <Button variant="primary" disabled={!can} onClick={next}>Continue</Button>
          : <Button variant="primary" disabled={!can || busy} onClick={build}>{busy ? 'Building your plan…' : 'Build my plan'}</Button>}
        {step > 1 && <Button variant="plain" onClick={back}>Back</Button>}
      </div>

      {step === 1 && (
        <p className="qs-alt">
          <Icon name="sparkles" /> Prefer to tell the Mentor everything first? <Link to={ROUTES.profile}>Full set-up ›</Link>
        </p>
      )}
    </div>
  )
}
