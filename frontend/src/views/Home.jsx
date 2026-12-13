// Peak: the one screen you open. Like an assistant that knows your whole map, it starts by telling
// you what matters in a few sentences (peak/brief.js): last night's sleep and what it means today,
// your one move for your goal and the route by which it gets there, what is next, what your logs
// keep showing, anything waiting for your yes. It can read that out. Under it, the step on now
// with one button (in the evening, a two-tap check-in), then the conversation: ask anything, and
// your path, your day or your protocols are pulled up here rather than kept on pages to browse.
// The map, the areas and the plan are still there, one tap away, when you want to look deeper.
// Models: peak/brief.js briefing, run.js vRunModel (the day), peak/domains.js lifeGraph (the map),
// peak/mentor/home.js and chat.js (the conversation).
import { Link } from 'react-router-dom'
import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import Setup from '../components/peak/Setup.jsx'
import { useArrive } from '../components/peak/Shared.jsx'
import WaterStrip from '../components/peak/WaterStrip.jsx'
import { Thread, Composer } from '../components/peak/Converse.jsx'
import { First } from './Mentor.jsx'
import { usePeak, state, L, setL, save, nums, key, nice } from '../peak/core.js'
import { vRunModel, actTick } from '../peak/run.js'
import { lifeGraph, phaseOf, lastNight } from '../peak/domains.js'
import { stepFeeds } from '../peak/lifemodel.js'
import { briefing } from '../peak/brief.js'
import { mentorHomeModel } from '../peak/mentor/home.js'
import { askModel } from '../peak/mentor/chat.js'
import { FIELDS } from '../peak/store.js'
import { ROUTES, go } from '../lib/nav.js'
import '../styles/today.css'
import '../styles/home.css'
import '../styles/mentor.css'
import '../styles/forecast.css'
import '../styles/ask.css'

const list3 = a => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '')
const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function'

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

// what Peak tells you when you open it, and a way to hear it
function Brief({ b }) {
  const [on, setOn] = useState(false)
  const speak = () => {
    const s = window.speechSynthesis
    if (on) { s.cancel(); setOn(false); return }
    const u = new window.SpeechSynthesisUtterance(b.speech)
    u.rate = 1.02
    u.onend = () => setOn(false)
    u.onerror = () => setOn(false)
    s.cancel(); s.speak(u); setOn(true)
  }
  return (
    <section className="pk-brief" aria-labelledby="pk-brief-h">
      <header>
        <span className="pk-orb" aria-hidden="true" />
        <h2 id="pk-brief-h">Peak</h2>
        {canSpeak() && <button type="button" className="pk-say" onClick={speak} aria-pressed={on}>{on ? 'Stop' : 'Read it to me'}</button>}
      </header>
      <ul>
        {b.lines.map(l => (
          <li key={l.id} className={'pk-l ' + l.id}>
            {l.t}
            {l.to && l.to.startsWith('map:') && <> <Link to={`${ROUTES.life}?n=${l.to.slice(4)}`}>On your map ›</Link></>}
            {l.to === 'habits' && <> <Link to={ROUTES.settings + '#habits'}>Answer 17 quick questions ›</Link></>}
            {l.to === 'waiting' && <> <a href="#waiting">See it ›</a></>}
          </li>
        ))}
      </ul>
    </section>
  )
}

// the one thing to do now; in the evening, the check-in until it is done
function Now({ m, phase, g }) {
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
      {(() => { const f = stepFeeds(g, cur); return f.length ? <p className="hm-feeds">Feeds your <b>{list3(f.map(x => x.toLowerCase()))}</b></p> : null })()}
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

export default function Home() {
  usePeak()
  useArrive()
  if (!state.setup) return <Setup />
  const now = new Date(), phase = phaseOf(now)
  const m = vRunModel(nums(), key(now))
  const g = lifeGraph(m.k, {items: m.R.items, links: m.R.p.links})
  const mh = mentorHomeModel(), am = askModel()
  const b = briefing({k: m.k, now, g, cur: m.timeline.cur, waiting: mh.open.length})
  return (
    <div className="co-page pk-page">
      <header className="hm-head">
        <span className="hm-date">{nice(m.k, {weekday: 'long', day: 'numeric', month: 'long'})}</span>
        <h1>{b.hello}</h1>
        <Link className="iconbtn hm-gear" to={ROUTES.settings} aria-label="Settings"><Icon name="gear" /></Link>
      </header>
      <Brief b={b} />
      <Now m={m} phase={phase} g={g} />
      {m.water && <div className="hm-water"><WaterStrip k={m.k} /></div>}
      {mh.first && <First f={mh.first} />}
      <Thread mh={mh} am={am} g={g} m={m} />
      <nav className="pk-deeper" aria-label="Look deeper">
        <Link to={ROUTES.plan}>Your plan</Link>
        <Link to={ROUTES.simulate}>Where it leads</Link>
        <Link to={ROUTES.areas}>All areas</Link>
        <Link to={ROUTES.gym}>Gym</Link>
      </nav>
      <Composer am={am} asks={b.asks} />
    </div>
  )
}
