// The Forecast tab: where the plan takes the person in 12 weeks. At the top, a box to ask it
// anything ("what if I eat 1,800 kcal and train five days for six months?"): the question is read
// into a scenario and simulated on their data beside the plan (peak/forecast.js, scenarioModel).
// Then: the answer in one
// sentence with the share of the plan kept that it assumes (tap another share and every number
// moves), the outcomes with how far each moves, the weight path, the weeks with what shows up in
// each, what to watch, then "Try a change" (a change to the plan itself, simulated beside the
// forecast, that can be made part of the plan in a tap) and, folded, how the forecast works. The
// draft being previewed gets Start. The model is engine/tune.js forecastModel() through
// peak/forecast.js; with no plan there are the research quick model and the AI twin instead.
import { useState } from 'react'
import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import Setup from '../components/peak/Setup.jsx'
import { TwinSection } from '../components/peak/Twin.jsx'
import { useArrive } from '../components/peak/Shared.jsx'
import { Button, TextField } from '../components/ui.jsx'
import QuickModel from '../components/peak/simulate/QuickModel.jsx'
import SimChart from '../components/peak/simulate/SimChart.jsx'
import { start, again, WeekStrip, Budget, Breakdown, Flags, Tuning, Drift } from '../components/peak/simulate/Workings.jsx'
import { usePeak, ui } from '../peak/store.js'
import { vSimModel } from '../peak/sim.js'
import { reviewModel } from '../peak/engine/index.js'
import { vForecastModel, actFollow, actTry, actTryApply, vAskModel, actAskForecast, actAskClear, actAskApply, askByClaude, forecastExamples } from '../peak/forecast.js'
import { go } from '../lib/nav.js'
import '../styles/simulate.css'
import '../styles/forecast.css'

// Ask the forecast: a question in your own words, and what the engine makes of it
function Ask() {
  const [q, setQ] = useState('')
  const busy = !!ui.fcBusy
  const asked = (ui.fcAsked && ui.fcAsked.length ? ui.fcAsked : forecastExamples()).slice(0, 3)
  const go = text => { const t = (text ?? q).trim(); if (t) { setQ(t); actAskForecast(t) } }
  return (
    <section className="fc-ask" aria-labelledby="fc-ask-h">
      <h2 className="fc-askh" id="fc-ask-h">Ask the forecast</h2>
      <form className="fc-askf" onSubmit={e => { e.preventDefault(); go() }}>
        <TextField id="fc-q" value={q} maxLength={300} onChange={e => setQ(e.target.value)} placeholder="What if I…" aria-label="Your question" enterKeyHint="go" title={askByClaude() ? 'Claude reads the question; the engine works out every number.' : 'Read by the app; the engine works out every number.'} />
        <Button variant="primary" type="submit" disabled={busy || !q.trim()}>{busy ? 'Working…' : 'Forecast'}</Button>
      </form>
      <div className="fc-askx" role="group" aria-label={ui.fcAsked && ui.fcAsked.length ? 'Asked before' : 'Examples'}>
        {asked.map(x => <button key={x} type="button" className="chip nocap" disabled={busy} onClick={() => go(x)}>{x}</button>)}
      </div>
    </section>
  )
}

function Answer({ a }) {
  return (
    <section className="card fc-ans" aria-live="polite" aria-labelledby="fc-ans-h">
      <div className="fc-ansq">
        <span className="pk-tiny">You asked</span>
        <b id="fc-ans-h">“{a.q}”</b>
      </div>
      {a.read && <p className="small fc-read"><span>Read as</span> {a.read}</p>}
      {a.note && <p className="pk-tiny">{a.note}</p>}
      {a.unsafe ? <p className="small fc-warn">{a.unsafe}</p>
        : a.nothing ? <p className="small">Nothing in that is something the forecast can model. Try calories, steps, sleep or bedtime, training days, how much of the plan you keep, or how far ahead.</p>
        : (
          <>
            <h3 className="fc-ansh">{a.headline}</h3>
            <p className="fc-sub">{a.sub}</p>
            {a.still ? <p className="small">None of these numbers move against your plan as it is.</p> : <Moves rows={a.rows} />}
            {a.timeline.length > 0 && (
              <ol className="fc-mini">
                {a.timeline.map(t => <li key={t.w}><b>{t.t}</b><span>{t.date}</span><span>{t.kgTxt}</span></li>)}
              </ol>
            )}
          </>
        )}
      {[...a.refused, ...a.notes, ...a.unsupported, ...(a.warn || [])].length > 0 && (
        <ul className="fc-notes">{[...a.refused, ...a.notes, ...a.unsupported, ...(a.warn || [])].map(t => <li key={t}>{t}</li>)}</ul>
      )}
      <div className="fc-start">
        {a.canApply && <Button variant="primary" size="sm" onClick={() => actAskApply(a)}>Make this part of my plan</Button>}
        <Button variant="plain" size="sm" onClick={actAskClear}>Clear</Button>
      </div>
    </section>
  )
}

// the answer, the share it assumes, and Start for a plan being previewed
function Hero({ f }) {
  return (
    <section className="fc-hero" aria-labelledby="fc-h">
      <span className="fc-eyebrow">{f.which === 'draft' ? 'Preview of your new plan' : `Your plan, ${f.weeks} weeks out`}</span>
      <h2 id="fc-h" className="fc-head">{f.headline}</h2>
      <p className="fc-sub">{f.sub}</p>

      <div className="fc-follow" role="group" aria-label="How much of the plan you keep">
        <span className="fc-fl">How much of the plan you keep</span>
        <div className="fc-fopts">
          {f.follow.choices.map(c => (
            <button key={c.v} type="button" className={'fc-fopt' + (c.v === f.follow.v ? ' on' : '')} aria-pressed={c.v === f.follow.v} onClick={() => actFollow(c.v, f.follow.likely)}>
              <b>{c.txt}</b>{c.likely && <small>likely</small>}
            </button>
          ))}
        </div>
      </div>

      <Groups groups={f.groups} />

      {f.which === 'draft' && (
        <div className="fc-start">
          {f.canStart
            ? <Button variant="primary" onClick={start}>Start this plan</Button>
            : <p className="small">{f.blocked}</p>}
          <Button variant="plain" size="sm" onClick={again}>Run the forecast again</Button>
        </div>
      )}
    </section>
  )
}

// what the plan builds, by part of life, the person's goals first; three groups, then the rest on a tap
const SHOWN = 3
function Groups({ groups }) {
  const [all, setAll] = useState(false)
  const list = all ? groups : groups.slice(0, SHOWN)
  return (
    <div className="fc-groups">
      {list.map(g => (
        <div key={g.id} className="fc-group">
          <h3 className="fc-gt">{g.t}</h3>
          <ul className="fc-outs">
            {g.items.map(o => (
              <li key={o.id}>
                <span className="fc-ol">{o.label}</span>
                <span className="fc-ov">{o.txt}</span>
                {o.deltaTxt && <span className="fc-od">{o.deltaTxt}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {groups.length > SHOWN && (
        <button type="button" className="sy-link fc-allg" onClick={() => setAll(v => !v)}>
          {all ? 'Show less' : `Show all ${groups.length} parts of your life ›`}
        </button>
      )}
    </div>
  )
}

// the weeks, with what has built up by each and what shows up in it
function Timeline({ f }) {
  return (
    <section className="sect" aria-labelledby="fc-tl">
      <h2 className="sect-t" id="fc-tl">Week by week</h2>
      <ol className="fc-tl">
        {f.timeline.map(t => (
          <li key={t.w}>
            <span className="fc-dot" aria-hidden="true" />
            <div className="fc-tlh"><b>{t.t}</b><span>{t.date}</span></div>
            {t.sofar.map(x => <p key={x} className="fc-kg">{x} so far</p>)}
            {t.kgTxt && <p className="fc-kg">Body weight {t.kgTxt}</p>}
            {t.wins.length > 0 && <ul className="fc-wins">{t.wins.map(w => <li key={w}><Icon name="check" />{w}</li>)}</ul>}
          </li>
        ))}
      </ol>
    </section>
  )
}

function NoPlan({ m }) {
  return (
    <>
      <section className="fc-hero" aria-label="No plan yet">
        <span className="fc-eyebrow">No plan to forecast yet</span>
        <h2 className="fc-head">Build your plan, and this page shows where it takes you in 12 weeks.</h2>
        <div className="fc-start"><Button variant="primary" onClick={() => go('profile')}>Set up your plan</Button></div>
      </section>
      {m && <Explore m={m} />}
    </>
  )
}

// what moves, plan → this, and one line for what does not
function Moves({ rows }) {
  const moved = rows.filter(r => !r.same), same = rows.filter(r => r.same)
  return (
    <>
      <ul className="fc-cmp">
        <li className="fc-cmph"><span /><span>Your plan</span><span /><span>This</span></li>
        {moved.map(r => (
          <li key={r.id}><span>{r.label}</span><span className="fc-from">{r.fromTxt}</span><Icon name="arrowRight" /><b>{r.toTxt}</b></li>
        ))}
      </ul>
      {same.length > 0 && <p className="pk-tiny fc-same">No change to {same.map(r => r.label.toLowerCase()).join(', ')}.</p>}
    </>
  )
}

// a change to the plan, simulated beside the forecast at the same share kept
function TryChange({ f }) {
  const t = f.tried
  return (
    <section className="fc-try" id="try" aria-labelledby="fc-try-h">
      <h2 className="mn-h" id="fc-try-h">Try a change</h2>
      <p className="fc-sub">Change one thing in the plan and see where it lands instead, at the same share kept.</p>
      <div className="chips fc-tries" role="group" aria-label="Changes to try">
        {f.tries.map(x => (
          <button key={x.id} type="button" className="chip nocap" aria-pressed={x.on} onClick={() => actTry(x.id)}>{x.t}</button>
        ))}
      </div>
      {t && (
        <div className="card fc-tried" aria-live="polite">
          <b className="fc-triedh">{t.t}</b>
          {t.refused ? <p className="small">{t.refused}</p> : (
            <>
              {t.still ? <p className="small">{t.stillTxt}</p> : <Moves rows={t.rows} />}
              {t.warn.length > 0 && <p className="small fc-warn">{t.warn.join(' ')}</p>}
              {t.canApply
                ? <Button variant="primary" size="sm" onClick={() => actTryApply(t)}>Make this part of my plan</Button>
                : <p className="pk-tiny">Start the plan first; then a change like this is one tap.</p>}
            </>
          )}
        </div>
      )}
    </section>
  )
}

// without a plan: habits from research averages on the person's own numbers, and the AI twin
function Explore({ m }) {
  return (
    <section className="fc-try" id="try" aria-labelledby="fc-try-h">
      <h2 className="mn-h" id="fc-try-h">Try a change</h2>
      <p className="fc-sub">Pick a habit or two and see where they lead, from research averages on your own numbers.</p>
      <div className="cols sm-cols">
        <div><QuickModel m={m} /></div>
        <div><TwinSection /></div>
      </div>
    </section>
  )
}

export default function Forecast() {
  const state = usePeak()
  useArrive()
  const f = vForecastModel()
  const m = state.setup ? vSimModel() : null
  if (!f && !m) return <Setup />
  if (!f) return <><Header title="Forecast" /><NoPlan m={m} /></>

  if (!f.simulated) {
    const r = f.rehearsal || {}
    return (
      <>
        <Header title="Forecast" />
        <section className="fc-hero" aria-label="Forecast">
          <span className="fc-eyebrow">Not forecast yet</span>
          <h2 className="fc-head">{r.stale ? 'Your answers changed since this plan was built.' : 'The engine runs your plan forward 12 weeks, fixes what does not fit, and shows you where it lands.'}</h2>
          <div className="fc-start">
            {r.stale
              ? <Button variant="tinted" onClick={() => go('mentor')}>Build it again on Plan</Button>
              : <Button variant="primary" onClick={again}>Run the forecast</Button>}
          </div>
        </section>
        {m && <Explore m={m} />}
      </>
    )
  }

  const r = f.rehearsal, review = f.which === 'live' ? reviewModel() : null
  const ask = vAskModel()
  const watch = f.flags.block.length + f.flags.warn.length > 0
  return (
    <>
      <Header title="Forecast" />
      <Ask />
      {ask && <Answer a={ask} />}
      <Hero f={f} />

      <div className="cols sm-cols">
        <div>
          {f.chart && (
            <section className="sect" aria-labelledby="fc-ch">
              <h2 className="sect-t" id="fc-ch">Body weight, {f.weeks} weeks</h2>
              <div className="card sm-chartc"><SimChart c={f.chart} name="Body weight" /></div>
            </section>
          )}
          {watch && <Flags m={r} />}
        </div>
        <div><Timeline f={f} /></div>
      </div>

      <TryChange f={f} />

      <details className="fold" id="workings">
        <summary>
          <b>How the forecast works</b>
          <span className="pk-tiny">{review && review.live ? 'Last week against the forecast, ' : ''}the first week hour by hour, hours a week, where the change comes from, what the engine adjusted</span>
        </summary>
        <div className="cols sm-cols">
          <div>
            {review && review.live && <Drift r={review} />}
            <WeekStrip m={r} />
            <Budget m={r} />
          </div>
          <div>
            <Breakdown m={r} />
            <Tuning m={r} />
            {!watch && <Flags m={r} />}
          </div>
        </div>
        <p className="sect-f">{r.note}</p>
      </details>
    </>
  )
}
