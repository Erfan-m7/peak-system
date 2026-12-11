// The Mentor, one tap away on every page: a round button above the tab bar that opens the
// conversation in a sheet over whatever page is showing. A badge counts the changes waiting for a
// decision; they are decided on the Plan page, which the sheet links to. The model is fabModel()
// in peak/mentor/chat.js; the conversation is the same Ask the Plan page used to hold.
import { useLocation } from 'react-router-dom'
import Icon from '../../Icon.jsx'
import Ask from './Ask.jsx'
import { usePeak } from '../../../peak/store.js'
import { fabModel } from '../../../peak/mentor/chat.js'
import { useUI } from '../../../store/useUI.js'
import { ROUTES, go, onWorkout } from '../../../lib/nav.js'
import '../../../styles/mentor.css'

function MentorSheet({ close }) {
  usePeak()
  const m = fabModel()
  const toPlan = () => { close(); go('mentor', 'waiting') }
  return (
    <div className="mf-sheet">
      <header className="mf-head">
        <span className="mf-av" aria-hidden="true"><Icon name="sparkles" /></span>
        <div>
          <h3>Mentor</h3>
          <p className="pk-tiny">On {m.where}. It can explain anything here and propose changes; nothing changes until you accept.</p>
        </div>
      </header>
      {m.open > 0 && (
        <button type="button" className="mf-wait" onClick={toPlan}>
          <b>{m.open} {m.open === 1 ? 'change' : 'changes'} waiting for you</b>
          <span>Review on Plan <Icon name="chevronRight" /></span>
        </button>
      )}
      <Ask onWaiting={toPlan} />
    </div>
  )
}

export default function MentorFab() {
  const state = usePeak()
  const loc = useLocation()
  // not during a guided workout (its own controls sit there) and not before there is anything to talk about
  if (!state.setup || onWorkout(loc.pathname) || loc.pathname === ROUTES.settings) return null
  const m = fabModel()
  const open = () => useUI.getState().openSheet(close => <MentorSheet close={close} />)
  return (
    <button type="button" className="mf" onClick={open} aria-label={m.open ? `Ask your Mentor. ${m.open} waiting for you` : 'Ask your Mentor'}>
      <Icon name="sparkles" />
      {m.open > 0 && <span className="mf-badge" aria-hidden="true">{m.open}</span>}
    </button>
  )
}
