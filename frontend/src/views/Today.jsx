// Today: the page that runs the day (legacy vToday / vRun). Before setup it is the setup form;
// with another day picked it is that day's log; otherwise the live day as a timeline.
import { Fragment, useEffect, useState } from 'react'
import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import { Button, Row } from '../components/ui.jsx'
import { Ring } from '../components/peak/Vis.jsx'
import { InsRow, useArrive } from '../components/peak/Shared.jsx'
import Setup from '../components/peak/Setup.jsx'
import WaterStrip from '../components/peak/WaterStrip.jsx'
import TargetList from '../components/peak/TargetList.jsx'
import Timeline from '../components/peak/today/Timeline.jsx'
import TargetsCard from '../components/peak/today/TargetsCard.jsx'
import KpiCard from '../components/peak/today/KpiCard.jsx'
import AdjCard from '../components/peak/today/AdjCard.jsx'
import CloseDay from '../components/peak/today/CloseDay.jsx'
import PastDay from '../components/peak/today/PastDay.jsx'
import Arrange from '../components/peak/mentor/Arrange.jsx'
import { usePeak, ui, touch, key, nums } from '../peak/core.js'
import { vRunModel, runKey, actTick, actRough } from '../peak/run.js'
import { dayBuild } from '../peak/daybuild.js'
import { todayModules, adjJoined, TODAY_MODULES } from '../peak/engine/layout.js'
import { go, ROUTES } from '../lib/nav.js'
import '../styles/today.css'

const typing = () => {
  const a = document.activeElement
  return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)
}

/* How the coach built today: the goal behind each part of life and what it asks of today, then
   where the parts were lined up with each other. */
const AREA_ICON = {career: 'career', learning: 'learning', train: 'train', fuel: 'fuel', sleep: 'sleep', ai: 'ai'}
function Built({ b }) {
  if (!b) return null
  return (
    <>
      <section className="sect td-built" aria-labelledby="td-built-h">
        <h2 className="sect-t" id="td-built-h">Built around your goals</h2>
        <ul className="td-goals">
          {b.goals.map(g => (
            <li key={g.area}>
              <span className="hm-rowi" aria-hidden="true"><Icon name={AREA_ICON[g.area] || g.area} /></span>
              <span className="td-goalm">
                <span className="td-goalt">{g.t}<span>{g.goal}</span></span>
                <span className="td-goald">{g.today}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
      {b.links.length > 0 && (
        <section className="sect td-fits" aria-labelledby="td-fits-h">
          <h2 className="sect-t" id="td-fits-h">How it fits together</h2>
          <ul>
            {b.links.map(l => (
              <li key={l.t}><span className="td-fitic" aria-hidden="true"><Icon name="link" /></span><span>{l.t}</span></li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

/* The live day. */
// Your three for today: the steps that carry the day for your goals, a tap to tick each, and the
// rough-day switch that folds everything else away without counting against you.
export function Three({ m }) {
  if (!m.three || !m.three.length) return null
  const all = m.three.every(x => x.done)
  return (
    <section className="sect td-three" aria-labelledby="td-three-h">
      <header className="td-threeh">
        <h2 className="sect-t" id="td-three-h">{all ? 'Your three are done' : 'Your three for today'}</h2>
        <button type="button" className="sy-link" aria-pressed={m.rough} onClick={() => actRough(m.k)}>{m.rough ? 'Normal day' : 'Rough day?'}</button>
      </header>
      <div className="sect-b">
        {m.three.map(x => (
          <button key={x.id} type="button" className={'lrow tap td-threer' + (x.done ? ' done' : '')} aria-pressed={x.done} onClick={() => actTick(m.k, x.id)}>
            <span className={'chk' + (x.done ? ' on' : '')} aria-hidden="true"><Icon name="check" /></span>
            <span className="lrow-m">
              <span className="lrow-t">{x.label}</span>
              <span className="lrow-s">{x.cat ? `${x.cat} · ${x.at}` : x.at}</span>
            </span>
          </button>
        ))}
      </div>
      {m.rough && <p className="sect-f">Just these three today. Nothing else counts against you, and tomorrow runs as normal.</p>}
    </section>
  )
}

function RunDay({ n, today }) {
  const [modeWhy, setModeWhy] = useState(false)
  const m = vRunModel(n, today)
  const h = m.head, k = m.k

  const sub = (
    <span className="td-sub">
      <span className="td-date">{h.title}</span>
      {h.mode ? (
        <>
          <span>{h.dayKind}</span>
          <button type="button" className={'pk-pill td-mode ' + h.mode.c} aria-expanded={modeWhy} onClick={() => setModeWhy(!modeWhy)}>{h.mode.t}</button>
        </>
      ) : (
        <span className="td-nw">{h.dayKind}</span>
      )}
    </span>
  )
  // The cards of the live day, by module id. Which ones show, and in what order, is data
  // (state.layout.today, peak/engine/layout.js); a card with nothing to show renders nothing.
  const ids = todayModules({ evening: m.evening })
  const joined = adjJoined(ids)   // "For today" is one card while its two halves are neighbours
  const CARDS = {
    timeline: () => <Timeline tl={m.timeline} k={k} />,
    kpi: () => <KpiCard k={k} />,
    targets: () => <TargetsCard n={n} k={k} />,
    water: () => m.water && <WaterStrip k={k} />,
    session: () => m.session && (
      <section className="sect" aria-labelledby="td-session-h">
        <h2 className="sect-t" id="td-session-h">{m.session.title}</h2>
        <div className="card td-session">
          <TargetList k={k} />
          <Button variant="tinted" size="sm" icon="play" className="td-guided" onClick={() => go('workout')}>Start guided workout</Button>
        </div>
      </section>
    ),
    adjust: () => <AdjCard adj={m.adj} part={joined ? 'all' : 'adjust'} />,
    insights: () => !joined && <AdjCard adj={m.adj} part="insights" />,
    close: () => <CloseDay close={m.close} k={k} n={n} today={today} />,
    review: () => m.review && (
      <div className="sect">
        <div className="sect-b">
          <Row icon="week" title="Review your week" subtitle="Five minutes. It sets up next week." accessory="chevron" onClick={() => go('week')} />
        </div>
      </div>
    ),
  }
  const card = id => <Fragment key={id}>{CARDS[id]()}</Fragment>

  return (
    <>
      <Header title="Your day" subtitle={sub} back={ROUTES.home} backLabel="Home">
        <span className="td-score" role="img" aria-label={h.aria}>
          <Ring p={h.ring.p} c={h.ring.c} size={56}><b>{h.done}<small>/{h.total}</small></b></Ring>
        </span>
      </Header>
      {modeWhy && m.modeWhy && <p className="td-modewhy">{m.modeWhy}</p>}
      <Built b={dayBuild(k)} />
      {m.alert && <section className="card td-alert" role="alert"><InsRow x={m.alert} /></section>}

      <Three m={m} />
      {/* the timeline and your numbers; everything else is one tap away under More for today.
          On a rough day the rest of the day folds away too. */}
      {m.rough ? (
        <details className="fold td-more">
          <summary><b>The rest of your day</b><span className="pk-tiny">It can wait. Tomorrow runs as normal.</span></summary>
          <div className="cols td-cols">
            <div>{ids.slice(0, 1).map(card)}</div>
            <div>{ids.slice(1, 2).map(card)}</div>
          </div>
        </details>
      ) : (
        <div className="cols td-cols">
          <div>{ids.slice(0, 1).map(card)}</div>
          <div>{ids.slice(1, 2).map(card)}</div>
        </div>
      )}
      {ids.length > 2 && (
        <details className="fold td-more">
          <summary>
            <b>More for today</b>
            <span className="pk-tiny">{ids.slice(2).map(id => (TODAY_MODULES[id] || {}).t).filter(Boolean).join(', ')}</span>
          </summary>
          {ids.slice(2).map(card)}
          <Arrange lists={['today']} />
        </details>
      )}
    </>
  )
}

export default function Today() {
  const state = usePeak()
  useArrive()

  // the page follows the clock: once a minute, and when the tab comes back, unless something is being typed or read
  useEffect(() => {
    const tick = setInterval(() => {
      if (!ui.pf && !ui.parsing && !typing() && !document.querySelector('details.pk-why[open]')) touch()
    }, 60000)
    const back = () => {
      if (document.hidden) return
      const a = document.activeElement
      if (!(a && a.closest('form'))) {
        const t = key(new Date())
        if (ui.day !== t) ui.day = t
      }
      if (!typing()) touch()
    }
    document.addEventListener('visibilitychange', back)
    return () => {
      clearInterval(tick)
      document.removeEventListener('visibilitychange', back)
    }
  }, [])

  if (!state.setup) return <Setup />
  const n = nums(), today = key(new Date())
  if (ui.day === today || ui.day === runKey()) return <RunDay n={n} today={today} />
  return <PastDay n={n} />
}
