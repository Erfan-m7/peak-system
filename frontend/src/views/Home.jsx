// Home: one thing at a time, with the water tracker under the greeting. People open the app for a few seconds, so the page answers one
// question first, "what now?", with a single button, then what carries the day (your three),
// then the one habit worth working on this week and why (from your own logs), then each part
// of your life as a calm row with its last seven days. In the evening the first card is a
// two-tap check-in instead. No grades: a week of dots says more than "Fair".
// Models: run.js vRunModel (the day), peak/domains.js (the focus and the rows).
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Setup from '../components/peak/Setup.jsx'
import { useArrive } from '../components/peak/Shared.jsx'
import { Three } from './Today.jsx'
import WaterStrip from '../components/peak/WaterStrip.jsx'
import { usePeak, state, L, setL, save, nums, key, nice, fromKey } from '../peak/core.js'
import { vRunModel, actTick } from '../peak/run.js'
import { homeDomains, weekFocus, phaseOf, greeting, lastNight } from '../peak/domains.js'
import { FIELDS } from '../peak/store.js'
import { ROUTES, areaPath, go } from '../lib/nav.js'
import '../styles/today.css'
import '../styles/home.css'

const DAY = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

// seven days as dots, oldest first: kept, missed, or nothing logged
function Dots({ days, label }) {
  return (
    <span className="hm-dots" role="img" aria-label={label}>
      {days.map(d => <span key={d.k} className={'hm-dot ' + (d.ok === true ? 'y' : d.ok === false ? 'n' : 'o')} />)}
    </span>
  )
}

// one answer a tap, as equal segments on one row
function Scale({ f, k, label }) {
  const v = L(k)[f], F = FIELDS[f]
  return (
    <div className="hm-scale" role="group" aria-label={label || F.t}>
      <span className="hm-scalet">{label || F.t}</span>
      <div className="hm-scaleo" style={{gridTemplateColumns: `repeat(${F.o.length}, 1fr)`}}>
        {F.o.map(([val, l]) => (
          <button key={val} type="button" className={'chip nocap' + (v === val ? ' on' : '')} aria-pressed={v === val}
            onClick={() => { setL(k, f, val); save() }}>{l}</button>
        ))}
      </div>
    </div>
  )
}

// the one thing to do now; in the evening, the check-in until it is done
function Now({ m, phase }) {
  const k = m.k, cur = m.timeline.cur
  const checked = L(k).energy !== undefined && L(k).mood !== undefined
  if (phase === 'evening' && !checked) return (
    <section className="hm-now" aria-label="Check in">
      <span className="hm-eyebrow">How was today?</span>
      <Scale f="energy" k={k} />
      <Scale f="mood" k={k} />
    </section>
  )
  if (!cur || cur.kind === 'done') return (
    <section className="hm-now" aria-label="Today">
      <span className="hm-eyebrow">{cur ? cur.eyebrow : 'Today'}</span>
      <h2 className="hm-nowt">That’s the day.</h2>
      <p className="hm-nowd">{cur ? cur.do : ''}</p>
      <div className="hm-nowa"><button type="button" className="btn primary" onClick={() => go('today', 'close')}>Close the day</button></div>
    </section>
  )
  const sl = phase === 'morning' ? lastNight(k) : null
  return (
    <section className="hm-now" aria-label={cur.aria}>
      <span className="hm-eyebrow">{cur.cat ? `${cur.cat} · ` : ''}{cur.eyebrow}{sl ? ` · ${sl} of sleep last night` : ''}{cur.fit ? <span className="hm-fit">{cur.fit}</span> : null}</span>
      <h2 className="hm-nowt">{cur.title}</h2>
      {cur.do && <p className="hm-nowd">{cur.do}</p>}
      <div className="hm-nowa">
        {cur.kind === 'missed'
          ? <button type="button" className="btn primary" onClick={() => actTick(k, 'train', 'd', true)}>{cur.done.label}</button>
          : <button type="button" className="btn primary" onClick={() => actTick(k, cur.id, 'd', true)}>Done</button>}
        {cur.kind !== 'missed' && <button type="button" className="hm-later" onClick={() => actTick(k, cur.id, 's', true)}>Not today</button>}
        <Link className="hm-later" to={ROUTES.today}>Whole day</Link>
      </div>
    </section>
  )
}

// the one habit to work on this week, and why
function Focus({ f }) {
  if (!f) return null
  const first = fromKey(f.days[0].k).getDay()
  return (
    <Link className="hm-focus" to={areaPath(f.to)}>
      <span className="hm-eyebrow">This week’s focus</span>
      <span className="hm-focust">{f.t}</span>
      <span className="hm-focusw">{f.why}</span>
      <span className="hm-focusd">
        <Dots days={f.days} label={`Last 7 days: kept on ${f.days.filter(d => d.ok === true).length}`} />
        <span className="hm-dayl" aria-hidden="true">{f.days.map((d, i) => <span key={d.k}>{DAY[(first + i) % 7]}</span>)}</span>
      </span>
    </Link>
  )
}

// each part of life as a quiet row: what it is measured on, and its week
function Life({ list }) {
  return (
    <section className="hm-life" aria-labelledby="hm-life-h">
      <header className="hm-lifeh">
        <h2 id="hm-life-h">Your life</h2>
        <Link className="sy-link" to={ROUTES.areas}>All</Link>
      </header>
      <ul>
        {list.map(d => (
          <li key={d.id}>
            <Link to={areaPath(d.id)} className="hm-row">
              <span className="hm-rowi" aria-hidden="true"><Icon name={d.id === 'energy' ? 'bolt' : d.id} /></span>
              <span className="hm-rowm">
                <span className="hm-rowt">{d.t}</span>
                <span className={'hm-rows' + (d.pull ? ' pull' : '')}>{d.pull ? d.pull.t : d.short}</span>
              </span>
              <Dots days={d.days} label={`${d.t}, last 7 days`} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Home() {
  usePeak()
  useArrive()
  if (!state.setup) return <Setup />
  const now = new Date(), phase = phaseOf(now)
  const m = vRunModel(nums(), key(now))
  return (
    <>
      <header className="hm-head">
        <span className="hm-date">{nice(m.k, {weekday: 'long', day: 'numeric', month: 'long'})}</span>
        <h1>{greeting(phase)}</h1>
        <Link className="iconbtn hm-gear" to={ROUTES.settings} aria-label="Settings"><Icon name="gear" /></Link>
      </header>
      {m.water && <div className="hm-water"><WaterStrip k={m.k} /></div>}
      <Now m={m} phase={phase} />
      <Three m={m} />
      <Focus f={weekFocus()} />
      <Life list={homeDomains()} />
    </>
  )
}
