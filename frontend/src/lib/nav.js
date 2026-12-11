// Navigation for code that is not a component (engine actions, sheet flows).
// App registers the router's navigate once; everything else goes through nav() / go().
import { ui } from '../peak/store.js'

let _nav = () => {}
export const setNav = fn => { _nav = fn }
export const nav = to => _nav(to)

// View id → route: the one table of paths. Four tabs, each one kind of question: Today (what now),
// Plan (who you are becoming and the plan, with the areas, gym, playbook, identity and evidence it
// is made of beneath it), Forecast (where it leads) and Progress (how it is going: this week and
// overall). The Mentor is on every page. Any id not listed here is an area id
// (`/area/<id>`); use areaPath(id) for a link to one.
export const ROUTES = {
  today: '/today',
  // Plan: who you are becoming and the plan, with everything it is made of beneath it
  mentor: '/plan', profile: '/plan/profile',
  gym: '/plan/gym', workout: '/plan/gym/workout',
  areas: '/plan/areas', playbook: '/plan/playbook', character: '/plan/identity',
  protocol: '/plan/evidence', know: '/plan/evidence/claims', verdicts: '/plan/evidence/claims',
  // Forecast: where it leads
  simulate: '/forecast',
  // Progress: how it is going, this week and overall
  week: '/progress', system: '/progress/overall', you: '/progress/overall',
  settings: '/settings',
}

/** The route of a life area's page. */
export const areaPath = id => '/area/' + encodeURIComponent(id)

// Paths from before: the shell redirects each one (old links, the installed app's start URL,
// bookmarks) to where the page lives now.
export const REDIRECTS = {
  '/week': ROUTES.week, '/gym': ROUTES.gym, '/gym/workout': ROUTES.workout, '/know': ROUTES.protocol, '/know/claims': ROUTES.verdicts,
  '/mentor': ROUTES.mentor, '/mentor/profile': ROUTES.profile, '/mentor/week': ROUTES.week,
  '/system': ROUTES.mentor, '/system/progress': ROUTES.system, '/system/simulate': ROUTES.simulate,
  '/system/gym': ROUTES.gym, '/system/gym/workout': ROUTES.workout, '/system/areas': ROUTES.areas,
  '/system/playbook': ROUTES.playbook, '/system/character': ROUTES.character,
  '/system/know': ROUTES.protocol, '/system/know/claims': ROUTES.verdicts,
}

// Route → the view id the engine reads from ui.route. The guided workout counts as the gym and
// the profile page as the mentor.
const ROUTE_ID = {
  [ROUTES.today]: 'today',
  [ROUTES.mentor]: 'mentor', [ROUTES.profile]: 'mentor', [ROUTES.week]: 'week',
  [ROUTES.system]: 'system', [ROUTES.gym]: 'gym', [ROUTES.workout]: 'gym',
  [ROUTES.areas]: 'areas', [ROUTES.playbook]: 'playbook', [ROUTES.simulate]: 'simulate', [ROUTES.character]: 'character',
  [ROUTES.protocol]: 'protocol', [ROUTES.verdicts]: 'verdicts',
  [ROUTES.settings]: 'settings',
}

const clean = pathname => String(pathname || '').replace(/\/+$/, '') || ROUTES.today

/** Pathname → the legacy view id the engine reads from `ui.route` (an area id for `/area/:id`).
    A path from before the three tabs gives the id of the page it redirects to. */
export function routeId(pathname) {
  let p = clean(pathname)
  if (Object.hasOwn(REDIRECTS, p)) p = REDIRECTS[p]
  if (Object.hasOwn(ROUTE_ID, p)) return ROUTE_ID[p]
  const m = /^\/area\/([^/]+)$/.exec(p)
  return m ? decodeURIComponent(m[1]) : 'today'
}

/** Which tab a path belongs to: 'today' | 'mentor' (Plan) | 'forecast' | 'progress', or null
    (Settings, unknown paths). Area pages belong to Plan. */
export function tabOf(pathname) {
  let p = clean(pathname)
  if (Object.hasOwn(REDIRECTS, p)) p = REDIRECTS[p]
  const under = base => p === base || p.startsWith(base + '/')
  if (p === ROUTES.today) return 'today'
  if (under(ROUTES.mentor) || p.startsWith('/area/')) return 'mentor'
  if (under(ROUTES.simulate)) return 'forecast'
  if (under(ROUTES.week)) return 'progress'
  return null
}

/** True on the guided-workout page itself. */
export const onWorkout = pathname => clean(pathname) === ROUTES.workout

// The program and lift log used to live on the Training area page; they are on the Gym page now,
// so a legacy go('train', 'k-squat' | 'lifts' | 'program') has to land there instead.
const GYM_TARGET = /^(k-|lifts$|program$)/

let pending = null

/**
 * Legacy go(view, to): open a view and, optionally, ask it to scroll to / focus the element
 * with id `to` once it has rendered (the view picks that up with takeArrive()).
 */
export function go(view, to) {
  pending = to || null
  if (to && /^k-/.test(to)) ui.liftEdit = true   // as the prototype: a lift target opens the lift editor
  const path = to && GYM_TARGET.test(to) ? ROUTES.gym
    : Object.hasOwn(ROUTES, view) ? ROUTES[view]
    : areaPath(view)
  nav(path)
}

/** The element id the last go() asked for, or null. Reading it clears it. */
export function takeArrive() {
  const to = pending
  pending = null
  return to
}
