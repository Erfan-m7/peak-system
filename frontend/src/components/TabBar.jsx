import { useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore.js'
import { usePeak } from '../peak/store.js'
import { fabModel } from '../peak/mentor/chat.js'
import { ROUTES, tabOf, onWorkout } from '../lib/nav.js'
import Icon from './Icon.jsx'

// visually hidden, still read out
const SR = { position: 'absolute', width: 1, height: 1, margin: -1, padding: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 }

const TABS = [
  { k: 'home', icon: 'house', label: 'Home' },
  { k: 'mentor', icon: 'sparkles', label: 'Coach' },
  { k: 'progress', icon: 'medal', label: 'Progress' },
]

// where each tab opens
const ROOT = { home: ROUTES.home, mentor: ROUTES.mentor, progress: ROUTES.week }

// Three equal tabs: Home · Coach · Progress (which tab a path belongs to: tabOf in lib/nav.js).
// Coach carries a dot while a change waits for a decision.
//
// A guided workout in progress (state.gym.active) adds an orange "Resume" pill at the end of the
// bar on every page but the workout itself. It lives inside the bar, so it never covers the page.
// A polite live region, mounted from the start so it exists before its text changes, says so
// when the pill appears.
export default function TabBar() {
  const navigate = useNavigate()
  const loc = useLocation()
  const user = useStore(s => s.user)
  const isGuest = useStore(s => s.isGuest())
  const state = usePeak()
  // not before there is a plan: the first-run steps have the screen to themselves
  if ((!user && !isGuest) || !state.setup) return null
  const cur = tabOf(loc.pathname)
  const resume = !!(state.gym && state.gym.active) && !onWorkout(loc.pathname)
  const waiting = fabModel().open

  return (
    <>
      <nav id="tabbar" aria-label="Sections">
        {TABS.map(t => (
          <button key={t.k} type="button" className={cur === t.k ? 'on' : ''} aria-current={cur === t.k ? 'page' : undefined}
            aria-label={t.k === 'mentor' && waiting ? `Coach, ${waiting} waiting for you` : undefined} onClick={() => navigate(ROOT[t.k])}>
            <span className="tb-ic"><Icon name={t.icon} />{t.k === 'mentor' && waiting > 0 && <span className="tb-dot" aria-hidden="true" />}</span><span>{t.label}</span>
          </button>
        ))}
        {resume && (
          <button type="button" className="resume" aria-label="Resume workout" onClick={() => navigate(ROUTES.workout)}>
            <Icon name="play" /><span>Resume</span>
          </button>
        )}
      </nav>
      <div role="status" aria-live="polite" style={SR}>{resume ? 'Workout in progress. Resume workout is in the tab bar.' : ''}</div>
    </>
  )
}
