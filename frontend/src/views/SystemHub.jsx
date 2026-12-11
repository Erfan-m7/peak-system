// The System tab's front page: one tile per page (Progress, Gym, Areas, Playbook, Rehearsal,
// Identity, Evidence), each with what it is for and its number now. The model is
// peak/hub.js systemHubModel(); every page beneath has a way back here.
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Icon from '../components/Icon.jsx'
import Setup from '../components/peak/Setup.jsx'
import { usePeak } from '../peak/store.js'
import { systemHubModel } from '../peak/hub.js'
import { ROUTES } from '../lib/nav.js'
import '../styles/system.css'

export default function SystemHub() {
  const state = usePeak()
  if (!state.setup) return <Setup />
  const m = systemHubModel()
  return (
    <>
      <Header title="System" subtitle="Everything the engine runs for you, one place each." />
      <nav className="hub" aria-label="System pages">
        {m.tiles.map(t => (
          <Link key={t.id} className="hub-t" to={ROUTES[t.v]}>
            <span className="hub-i"><Icon name={t.icon} /></span>
            <span className="hub-m">
              <b>{t.t}</b>
              <span>{t.line}</span>
            </span>
            {t.num && <span className="hub-n"><b>{t.num.v}</b>{t.num.of && <small>{t.num.of}</small>}</span>}
            <Icon name="chevronRight" className="hub-c" />
          </Link>
        ))}
      </nav>
    </>
  )
}
