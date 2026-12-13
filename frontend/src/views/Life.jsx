// The Peak System, full size: you choose a goal and the map is set around it: the research map of what
// you do, how you perform and your goals, with you over it. A filter for which links to show, "What if" for any habit you could improve, the chains
// from your habits into what you tap, and every link with its source. Below: how you live as you
// answered it, how that has changed, and a way to change it. Opens on the node in `?n=` (Home's
// map, a domain's page and the Coach link here), else on your biggest lever.
// Models: peak/domains.js lifeGraph (the person over peak/lifemodel.js), lifeChanges.
import { Link, useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { usePeak, state } from '../peak/store.js'
import { runKey, dayRun } from '../peak/run.js'
import { nums } from '../peak/core.js'
import { lifeGraph, lifeChanges } from '../peak/domains.js'
import { habitCounts } from '../peak/lifemodel.js'
import { ROUTES } from '../lib/nav.js'
import { useArrive } from '../components/peak/Shared.jsx'
import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import LifeGraph from '../components/peak/LifeGraph.jsx'
import GoalMap from '../components/peak/GoalMap.jsx'
import Evidence from '../components/peak/Evidence.jsx'
import { GOAL_IDS, GOAL_T } from '../peak/lifemodel.js'
import { setMapGoal } from '../peak/engine/commands.js'
import '../styles/home.css'
import '../styles/mentor.css'

export default function Life() {
  usePeak()
  useArrive()
  const [q] = useSearchParams()
  const k = runKey()
  const R = state.setup ? dayRun(nums(), k) : null
  const g = lifeGraph(k, R ? {items: R.items, links: R.p.links} : null)
  const c = habitCounts(g), ch = lifeChanges()
  // the whole map when a link names a node on it, else the path to your goal
  const [view, setView] = useState(q.get('view') === 'all' || q.get('n') ? 'all' : 'goal')
  return (
    <>
      <Header title="The Peak System" subtitle="How your whole life fits together, set around your goal" back={ROUTES.home} backLabel="Home" />
      <div className="lg-goalset">
        <span className="lg-sh">Your goal</span>
        <div className="lg-wib" role="group" aria-label="Your goal">
          {GOAL_IDS.map(id => <button key={id} type="button" className={'chip nocap' + (g.goal && g.goal.id === id ? ' on' : '')} aria-pressed={!!g.goal && g.goal.id === id} onClick={() => setMapGoal(id)}>{GOAL_T[id].charAt(0).toUpperCase() + GOAL_T[id].slice(1)}</button>)}
        </div>
      </div>
      <div className="qs-seg lg-filter" role="group" aria-label="View">
        {[['goal', 'Your goal'], ['all', 'Whole map']].map(([id, t]) => <button key={id} type="button" className={'qs-segb' + (view === id ? ' on' : '')} aria-pressed={view === id} onClick={() => setView(id)}>{t}</button>)}
      </div>
      {view === 'goal'
        ? <GoalMap g={g} key={g.goal ? g.goal.id : 'goal'} />
        : <LifeGraph g={g} full start={q.get('n')} key={q.get('n') || 'map'} />}
      <section className="sect lm-you" aria-labelledby="lm-you-h">
        <h2 className="sect-t" id="lm-you-h">How you live</h2>
        <div className="sect-b lm-sum">
          <p><b>{c.good}</b> {c.good === 1 ? 'habit is' : 'habits are'} working for you, <b>{c.drag}</b> {c.drag === 1 ? 'pulls' : 'pull'} the wrong way{c.open ? `, ${c.open} not answered` : ''}.</p>
          {ch.length > 0 && (
            <>
              <h3 className="lg-sh">Since {ch.since}</h3>
              <ul className="lm-ch">
                {ch.map(x => (
                  <li key={x.id} className={x.better ? 'up' : 'down'}>
                    <span>{x.t}</span><span>{x.from} → <b>{x.to}</b></span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <Link className="lg-open" to={ROUTES.settings + '#habits'}>Change your answers <Icon name="chevronRight" /></Link>
        </div>
        <p className="sect-f">Every link has its grade, effect, limits and source; tap one to see them. The map explains; it does not diagnose.</p>
      </section>
      <Evidence open={q.get('open') || ''} />
      <p className="lm-all"><Link className="sy-link" to={ROUTES.areas}>All areas of life ›</Link></p>
    </>
  )
}
