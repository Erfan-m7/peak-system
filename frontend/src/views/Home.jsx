// Home: the day by the clock, then your life domains, then your three. In the morning one line
// says how the day looks; in working hours, energy, the next focus block and when caffeine stops;
// in the evening a ten-second check-in. Each domain card says how it is going and which other
// domain pulls it up or down, and opens that domain's page. The whole day, as a timeline, is a
// tap away. Models: peak/domains.js and run.js vRunModel.
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import Setup from '../components/peak/Setup.jsx'
import { useArrive } from '../components/peak/Shared.jsx'
import { Three } from './Today.jsx'
import { usePeak, state, L, setL, save, nums, key, nice } from '../peak/core.js'
import { vRunModel, tclock } from '../peak/run.js'
import { homeDomains, phaseOf, greeting, lastNight } from '../peak/domains.js'
import { FIELDS } from '../peak/store.js'
import { ROUTES, areaPath, go } from '../lib/nav.js'
import '../styles/today.css'
import '../styles/home.css'

const MODE_LINE = {
  recover: 'Take it easier today: lighter training, an earlier night.',
  steady: 'A steady day: run the plan as written.',
  push: 'A strong day: aim a little higher.',
}

// one answer a tap: the check-in's own scale for a field
function Scale({ f, k, label }) {
  const v = L(k)[f], F = FIELDS[f]
  return (
    <div className="hm-scale" role="group" aria-label={label || F.t}>
      <span className="hm-scalet">{label || F.t}</span>
      <div className="hm-scaleo" style={{gridTemplateColumns: `repeat(${F.o.length}, 1fr)`}}>
        {F.o.map(([val, label]) => (
          <button key={val} type="button" className={'chip nocap' + (v === val ? ' on' : '')} aria-pressed={v === val}
            onClick={() => { setL(k, f, val); save() }}>{label}</button>
        ))}
      </div>
    </div>
  )
}

// the strip at the top: one sentence for this time of day (the evening adds the two-tap check-in)
function Strip({ m, phase }) {
  const k = m.k, R = m.R, items = R.items, nowM = new Date().getHours() * 60 + new Date().getMinutes()
  const mode = m.head.mode ? m.head.mode.mode : 'steady'
  const caf = items.find(x => x.id === 'caf')
  const next = R.hero || items.find(x => !x.st && x.m >= nowM)
  if (phase !== 'evening') {
    const sl = lastNight(k)
    const line = phase === 'morning'
      ? `${sl ? `${sl} of sleep. ` : ''}${MODE_LINE[mode] || MODE_LINE.steady}`
      : `${next ? `Next: ${next.label.toLowerCase()} at ${tclock(next.m)}.` : 'Nothing else planned until evening.'}${caf && nowM < caf.m && next !== caf ? ` Coffee is fine until ${tclock(caf.m)}.` : ''}`
    return (
      <section className="card hm-strip" aria-label={phase === 'morning' ? 'This morning' : 'Right now'}>
        <span className="hm-eyebrow"><Icon name={phase === 'morning' ? 'sun' : 'bolt'} /> {phase === 'morning' ? 'This morning' : 'Right now'}</span>
        <p className="hm-line">{line}</p>
        <Link className="sy-link" to={ROUTES.today}>Your day ›</Link>
      </section>
    )
  }
  const done = L(k).energy !== undefined && L(k).mood !== undefined
  return (
    <section className="card hm-strip" aria-label="Check in">
      <span className="hm-eyebrow"><Icon name="moon" /> {done ? 'Checked in. Thanks.' : 'How was today?'}</span>
      <Scale f="energy" k={k} />
      <Scale f="mood" k={k} />
      <button type="button" className="sy-link" onClick={() => go('today', 'close')}>Close the day ›</button>
    </section>
  )
}

function Domains({ list }) {
  return (
    <section className="sect" aria-labelledby="hm-dom-h">
      <header className="hm-domh">
        <h2 className="sect-t" id="hm-dom-h">Your life</h2>
        <Link className="sy-link" to={ROUTES.areas}>All domains ›</Link>
      </header>
      <div className="hm-grid">
        {list.map(d => (
          <Link key={d.id} className={'hm-dom ' + d.cls} to={areaPath(d.id)}>
            <span className="hm-domt"><span className="hm-domi" aria-hidden="true"><Icon name={d.id === 'energy' ? 'bolt' : d.id} /></span>{d.t}</span>
            <b className="hm-word">{d.word}</b>
            {d.pull
              ? <span className="hm-pull down"><Icon name="arrowDown" />{d.pull.short}</span>
              : <span className="hm-basis">{d.short}</span>}
          </Link>
        ))}
      </div>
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
      <Header title={greeting(phase)} subtitle={nice(m.k, {weekday: 'long', day: 'numeric', month: 'long'})} />
      <Strip m={m} phase={phase} />
      <Domains list={homeDomains()} />
      <Three m={m} />
    </>
  )
}
