// The Forecast tab: where the plan takes the person in 12 weeks. Top to bottom: the answer in one
// sentence with the share of the plan kept that it assumes (tap another share and every number
// moves), the outcomes with how far each moves, the weight path, the weeks with what shows up in
// each, what to watch, then "Try a change" (a change to the plan itself, simulated beside the
// forecast, that can be made part of the plan in a tap) and, folded, how the forecast works. The
// draft being previewed gets Start. The model is engine/tune.js forecastModel() through
// peak/forecast.js; with no plan there are the research quick model and the AI twin instead.
import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import Setup from '../components/peak/Setup.jsx'
import { TwinSection } from '../components/peak/Twin.jsx'
import { useArrive } from '../components/peak/Shared.jsx'
import { Button } from '../components/ui.jsx'
import QuickModel from '../components/peak/simulate/QuickModel.jsx'
import SimChart from '../components/peak/simulate/SimChart.jsx'
import { start, again, WeekStrip, Budget, Breakdown, Flags, Tuning, Drift } from '../components/peak/simulate/Workings.jsx'
import { usePeak } from '../peak/store.js'
import { vSimModel } from '../peak/sim.js'
import { reviewModel } from '../peak/engine/index.js'
import { vForecastModel, actFollow, actTry, actTryApply } from '../peak/forecast.js'
import { go } from '../lib/nav.js'
import '../styles/simulate.css'
import '../styles/forecast.css'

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

      <ul className="fc-outs">
        {f.outcomes.map(o => (
          <li key={o.id}>
            <span className="fc-ol">{o.label}</span>
            <span className="fc-ov">{o.txt}</span>
            <span className="fc-od">{o.deltaTxt}</span>
          </li>
        ))}
      </ul>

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

// the weeks, with the weight range and what shows up in each
function Timeline({ f }) {
  return (
    <section className="sect" aria-labelledby="fc-tl">
      <h2 className="sect-t" id="fc-tl">Week by week</h2>
      <ol className="fc-tl">
        {f.timeline.map(t => (
          <li key={t.w}>
            <span className="fc-dot" aria-hidden="true" />
            <div className="fc-tlh"><b>{t.t}</b><span>{t.date}</span></div>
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
              {t.still ? <p className="small">{t.stillTxt}</p> : <ul className="fc-cmp">
                {t.rows.map(r => (
                  <li key={r.id} className={r.same ? 'same' : ''}>
                    <span>{r.label}</span>
                    <span className="fc-from">{r.fromTxt}</span>
                    <Icon name="arrowRight" />
                    <b>{r.toTxt}</b>
                  </li>
                ))}
              </ul>}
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
  if (!f) return <><Header title="Forecast" subtitle="Where your plan takes you in 12 weeks." /><NoPlan m={m} /></>

  if (!f.simulated) {
    const r = f.rehearsal || {}
    return (
      <>
        <Header title="Forecast" subtitle="Where your plan takes you in 12 weeks." />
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
  const watch = f.flags.block.length + f.flags.warn.length > 0
  return (
    <>
      <Header title="Forecast" subtitle="Where your plan takes you in 12 weeks." />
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
