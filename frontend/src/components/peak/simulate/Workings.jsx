// The parts of the Forecast page's workings (views/Forecast.jsx): the simulated first week, the
// hours per area, where the change comes from, what the engine found and what it adjusted, and
// last week against the forecast. Each takes rehearsalModel() (peak/engine/tune.js) or, for the
// drift, reviewModel() (peak/engine/review.js). start() and again() are the page's two commands.
import { Button } from '../../ui.jsx'
import { SecHead } from './QuickModel.jsx'
import { toast } from '../../../peak/store.js'
import { goLive, rehearse, actEngineReview } from '../../../peak/engine/index.js'
import { go } from '../../../lib/nav.js'

const KINDS = [['sleep', 'Sleep'], ['work', 'Work'], ['train', 'Training'], ['meal', 'Meals'], ['focus', 'Focus'], ['read', 'Reading'], ['other', 'Other']]
const kindOf = k => (k === 'commute' ? 'work' : KINDS.some(x => x[0] === k) ? k : 'other')

export function start() {
  const r = goLive()
  if (r.error) return toast(r.error)
  toast('Plan started')
  go('today')
}
export function again() {
  const r = rehearse()
  toast(r.error || (r.rounds ? 'Forecast run again, and the plan adjusted' : 'Forecast run again'))
}

// The simulated first week: one 24-hour bar a day, starting at wake-up.
export function WeekStrip({ m }) {
  return (
    <section className="sect sm-sec" id="week1">
      <SecHead title="The first week" note="Each bar is 24 hours from wake-up" />
      <div className="card sm-wk">
        <div className="sm-wk-rows" role="img" aria-label={`The simulated first week. ${m.week.map(d => `${d.name}: ${d.freeTxt} free`).join('. ')}.`}>
          {m.week.map(d => (
            <div className="sm-wk-row" key={d.dow}>
              <span className="sm-wk-d">{d.name}</span>
              <span className="sm-wk-bar">
                {d.blocks.map(b => <i key={b.id} className={'sm-k-' + kindOf(b.kind)} style={{ left: b.left + '%', width: b.width + '%' }} title={`${b.t}, ${b.startTxt}, ${b.minutes} min`} />)}
              </span>
              <span className="sm-wk-f">{d.freeTxt}</span>
            </div>
          ))}
        </div>
        <div className="sm-legend" aria-hidden="true">
          {KINDS.map(([k, t]) => <span key={k}><i className={'sm-k-' + k} />{t}</span>)}
          <span className="sm-legend-f">Right: free time</span>
        </div>
        <details className="pk-why sm-tbl">
          <summary>Show as a list</summary>
          {m.week.map(d => (
            <div className="sm-day" key={d.dow}>
              <b>{d.name} {d.date}</b>
              <ul>
                {d.blocks.map(b => <li key={b.id}><span>{b.startTxt}</span><span>{b.t}</span><span>{b.minutes} min</span></li>)}
                {d.loose.map(b => <li key={b.id}><span>Any time</span><span>{b.t}</span><span>{b.minutes} min</span></li>)}
                <li><span /><span>Free</span><span>{d.freeTxt}</span></li>
              </ul>
            </div>
          ))}
        </details>
      </div>
    </section>
  )
}

// Where the 168 hours go.
export function Budget({ m }) {
  const b = m.budget
  return (
    <section className="sect sm-sec" id="hours">
      <SecHead title="Hours a week" note={`${b.freeTxt} free of 168`} />
      <div className="card sm-bud">
        {b.rows.map(r => (
          <div className={'sm-bud-r' + (r.area === 'free' ? ' free' : '')} key={r.area}>
            <span className="sm-bud-t">{r.t}</span>
            <span className="sm-bud-b" aria-hidden="true"><i style={{ width: Math.max(1, r.pct) + '%' }} /></span>
            <span className="sm-bud-v">{r.txt}</span>
          </div>
        ))}
        {b.over > 0 && <p className="small sm-blocked">The week as planned asks for more hours than it has.</p>}
      </div>
    </section>
  )
}

// What sits under the projections: early wins, what adds up, goals as arithmetic, the KPIs, the
// areas' own figures and a sleep trade. Folded with the rest of the workings.
export function Breakdown({ m }) {
  const any = m.firstBenefits.length || m.returns.length || m.gaps.length || m.kpis.length || m.figures.length || m.trade
  if (!any) return null
  return (
    <section className="sect sm-sec" id="breakdown">
      <SecHead title="Where the change comes from" />
      {(m.firstBenefits.length > 0 || m.returns.length > 0) && (
        <div className="card sm-ret">
          {m.firstBenefits.length > 0 && (
            <div>
              <span className="sm-dl">Early wins</span>
              <ul>{m.firstBenefits.map(b => <li key={b.id}><span>{b.t}</span><span className="pk-tiny">{b.txt}</span></li>)}</ul>
            </div>
          )}
          {m.returns.length > 0 && (
            <div>
              <span className="sm-dl">What adds up</span>
              <ul>{m.returns.map(r => <li className="sm-ret-s" key={r.id}><span>{r.t}</span><span className="pk-tiny">{r.txt}</span>{r.wait && <span className="pk-tiny">{r.wait}</span>}</li>)}</ul>
            </div>
          )}
        </div>
      )}
      {m.gaps.length > 0 && (
        <div className="card sm-ret">
          <div>
            <span className="sm-dl">Your goals, as arithmetic</span>
            <ul>{m.gaps.map(g => <li className="sm-ret-s" key={g.id}><span>{g.goal}</span><span className="pk-tiny">{g.txt}</span></li>)}</ul>
          </div>
        </div>
      )}
      {m.kpis.length > 0 && (
        <div className="card sm-ret">
          <div>
            <span className="sm-dl">Your KPIs</span>
            <ul>{m.kpis.map(k => <li key={k.id}><span>{k.t}</span><span className="pk-tiny">{k.txt}</span></li>)}</ul>
          </div>
        </div>
      )}
      {m.figures.length > 0 && (
        <details className="card pk-why sm-figs">
          <summary>From your areas ({m.figures.length})</summary>
          <ul>{m.figures.map(f => <li key={f.id}><span>{f.label}<span className="pk-tiny">{f.areaT}</span></span><b>{f.txt}</b></li>)}</ul>
        </details>
      )}
      {m.trade && (
        <div className="card sm-trade">
          <span className="sm-dl">Sleep trade</span>
          <p className="small">{m.trade.txt}</p>
          {m.trade.cost.map((c, i) => <p className="pk-tiny" key={i}>{c}</p>)}
          {m.trade.own.map((c, i) => <p className="pk-tiny" key={'o' + i}>{c}</p>)}
        </div>
      )}
    </section>
  )
}

const LEVELS = [['block', 'Has to be fixed first', 'a'], ['warn', 'Worth knowing', 'l'], ['note', 'Notes', 's']]

export function Flags({ m }) {
  return (
    <section className="sect sm-sec" id="found">
      <SecHead title="What the engine found" note={m.flags.n ? `${m.flags.n} in all` : ''} />
      {!m.flags.n && <p className="card small">Nothing blocks this plan and nothing needs a warning.</p>}
      {LEVELS.filter(([l]) => m.flags[l].length).map(([l, t, c]) => (
        <div className="card sm-flags" key={l}>
          <span className={'pk-pill ' + c}>{t}</span>
          <ul>
            {m.flags[l].map((f, i) => (
              <li key={f.id + i}>
                <p className="small">{f.text}</p>
                <span className="pk-tiny">{[f.areaT, f.fix && `Fix: ${f.fix}`].filter(Boolean).join(' · ')}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export function Tuning({ m }) {
  if (m.which !== 'draft') return null
  return (
    <section className="sect sm-sec" id="tuned">
      <SecHead title="What the engine changed" note={m.tuning.length ? `${m.tuning.length} ${m.tuning.length === 1 ? 'adjustment' : 'adjustments'}` : ''} />
      {!m.tuning.length
        ? <p className="card small">Nothing. The plan held up as it was built.</p>
        : (
          <div className="card sm-tuned">
            <ul>
              {m.tuning.map((t, i) => (
                <li key={t.path + i}>
                  <b>{t.label}: {t.fromTxt} → {t.toTxt}</b>
                  <p className="pk-tiny">{t.why}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
    </section>
  )
}

// With a running plan: last week against what was simulated, and what the engine has learned.
export function Drift({ r }) {
  return (
    <section className="sect sm-sec" id="drift">
      <SecHead title="Last week against the forecast" note={r.summary} />
      <div className="card sm-drift">
        <ul>
          {r.drift.map(d => (
            <li key={d.id}>
              <span className={'pk-pill ' + (d.actualTxt ? (d.off ? 'l' : 'w') : 's')}>{d.t}</span>
              <p className="small">{d.txt}</p>
            </li>
          ))}
        </ul>
        {r.trade.text && <p className="small">{r.trade.text}</p>}
        <div className="sm-learn">
          <span className="sm-dl">What the engine has learned</span>
          {r.learned.lines.map((l, i) => <p className="small" key={i}>{l}</p>)}
        </div>
        <div className="sm-acts">
          <Button variant="tinted" size="sm" onClick={() => actEngineReview()}>Run the weekly review</Button>
          {r.proposals.length > 0 && <Button variant="plain" size="sm" onClick={() => go('mentor')}>{r.proposals.length === 1 ? 'One proposal waiting' : `${r.proposals.length} proposals waiting`}</Button>}
        </div>
      </div>
    </section>
  )
}
