// The Progress tab's two views as one segmented switch: This week (the scorecard and the review)
// and Overall (scores, since you started, trends). cur: 'week' | 'system'.
import { Link } from 'react-router-dom'
import { ROUTES } from '../../lib/nav.js'

const VIEWS = [['week', 'This week'], ['system', 'Overall']]

export default function ProgressNav({ cur }) {
  return (
    <nav className="seg-nav" aria-label="Progress">
      {VIEWS.map(([v, t]) => (
        <Link key={v} to={ROUTES[v]} className={'seg-navb' + (v === cur ? ' on' : '')} aria-current={v === cur ? 'page' : undefined}>{t}</Link>
      ))}
    </nav>
  )
}
