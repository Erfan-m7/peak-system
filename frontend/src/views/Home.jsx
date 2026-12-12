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
import { fabModel } from '../peak/mentor/chat.js'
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

// the strip at the top: what matters at this time of day
function Strip({ m, phase }) {
  const k = m.k, R = m.R, items = R.items, nowM = new Date().getHours() * 60 + new Date().getMinutes()
  const mode = m.head.mode ? m.head.mode.mode : 'steady'
  const focus = items.filter(x => /^focus/.test(x.id))
  const nextFocus = focus.find(x => !x.st && x.m >= nowM - 30)
  const caf = items.find(x => x.id === 'caf')
  if (phase === 'morning') {
    const sl = lastNight(k)
    const first = R.hero || items.find(x => !x.st)
    return (
      <section className="card hm-strip" aria-label="This morning">
        <span className="hm-eyebrow"><Icon name="sun" /> This morning</span>
        <p className="hm-line">{sl ? `${sl} of sleep. ` : ''}{MODE_LINE[mode] || MODE_LINE.steady}</p>
        <p className="hm-sub">
          {nextFocus ? `Best focus: ${tclock(nextFocus.m)}.` : ''}{first ? ` First up: ${first.label.toLowerCase()} at ${tclock(first.m)}.` : ''}
        </p>
        <Link className="sy-link" to={ROUTES.today}>See your whole day ›</Link>
      </section>
    )
  }
  if (phase === 'day') {
    const en = L(k).energy
    const cafDone = caf && nowM > caf.m
    const three = m.three || [], threeDone = three.filter(x => x.done).length
    return (
      <section className="card hm-strip" aria-label="Right now">
        <span className="hm-eyebrow"><Icon name="bolt" /> Right now</span>
        <div className="hm-stats">
          <div><span>Focus block</span><b>{nextFocus ? tclock(nextFocus.m) : focus.length ? 'All done' : 'None today'}</b></div>
          <div><span>Caffeine</span><b>{caf ? (cafDone ? 'Stop now' : `Until ${tclock(caf.m)}`) : 'Any time'}</b></div>
          <div><span>Your three</span><b>{threeDone} of {three.length}</b></div>
        </div>
        {en === undefined
          ? <Scale f="energy" k={k} label="How is your energy?" />
          : <p className="hm-sub">Energy logged: {FIELDS.energy.o.find(o => o[0] === en)[1].toLowerCase()}. {mode === 'recover' ? 'A lighter day.' : ''}</p>}
        <Link className="sy-link" to={ROUTES.today}>See your whole day ›</Link>
      </section>
    )
  }
  const done = L(k).energy !== undefined && L(k).mood !== undefined
  return (
    <section className="card hm-strip" aria-label="Check in">
      <span className="hm-eyebrow"><Icon name="moon" /> {done ? 'Checked in' : 'Ten-second check-in'}</span>
      {done
        ? <p className="hm-line">Thanks. That is today logged.</p>
        : <p className="hm-sub">How was today? Two taps.</p>}
      <Scale f="energy" k={k} />
      <Scale f="mood" k={k} />
      <button type="button" className="sy-link" onClick={() => go('today', 'close')}>Close the day in full ›</button>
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
            <span className="hm-basis">{d.basis}</span>
            {d.pull && <span className="hm-pull down"><Icon name="arrowDown" />{d.pull.t}</span>}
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
  const waiting = fabModel().open
  return (
    <>
      <Header title={greeting(phase)} subtitle={nice(m.k, {weekday: 'long', day: 'numeric', month: 'long'})} />
      <Strip m={m} phase={phase} />
      <Domains list={homeDomains()} />
      {waiting > 0 && (
        <Link className="card hm-wait" to={ROUTES.mentor}>
          <span className="hm-waitd" aria-hidden="true" />
          <span><b>{waiting} {waiting === 1 ? 'change' : 'changes'} from your coach</b><span className="hm-sub">Nothing changes until you say yes.</span></span>
          <Icon name="chevronRight" />
        </Link>
      )}
      <Three m={m} />
    </>
  )
}
