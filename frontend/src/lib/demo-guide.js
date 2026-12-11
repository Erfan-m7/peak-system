// What the demo build's guide says on each page: a few words (short), what the page is for (what)
// and one thing to try. The guide shows `short`; a tap on it shows the rest.
// TOUR is the order of the guided tour; pages outside it still get their description.
import { ROUTES } from './nav.js'

export const PAGES = [
  { path: ROUTES.today, title: 'Today', short: 'What to do right now.',
    what: 'The day, hour by hour, built by the engine from this person’s goals and working hours. The highlighted card is what to do right now.',
    try: 'Tap Done or Skip on the highlighted card. Then tap the round button at the bottom right: that is the Mentor, there on every page.' },
  { path: ROUTES.profile, title: 'Profile', short: 'What the Mentor knows about you.',
    what: 'What the Mentor knows about this person: body, goals, the identity they want, and their working hours. Every plan is built from this.',
    try: 'Open Training, change the days a week, then tap Re-plan to see what the Mentor proposes.' },
  { path: ROUTES.week, title: 'This week', short: 'How the week is going.',
    what: 'The scorecard: the few daily numbers this person tracks, how the week is going against them, and the plan for the rest of the week.',
    try: 'Look at Your numbers this week to see which habits are holding and which are slipping.' },
  { path: ROUTES.mentor, title: 'Plan', short: 'What your Mentor set up.',
    what: 'What the Mentor set up for this person (food, sleep, training and the day) and the changes waiting for a decision. Nothing changes until it is accepted.',
    try: '“Three career shots a week” is waiting: read the before and after, then accept or decline it. Tap a tile to see that part of the plan.' },
  { path: ROUTES.workout, title: 'Guided workout', short: 'One exercise at a time.',
    what: 'One exercise at a time, with the sets, the weights and a rest timer between sets.',
    try: 'Log a set and watch the rest timer start.' },
  { path: ROUTES.gym, title: 'Gym', short: 'Your program and exercise demos.',
    what: 'A training program generated for the goal (here 4 days, upper and lower body), with demos for 1,300 exercises.',
    try: 'Tap Start workout for a guided session, or open Library to watch an exercise demo.' },
  { path: ROUTES.areas, title: 'Areas', short: 'The parts of life the engine plans.',
    what: 'Every part of life the engine can plan, in six groups: body, mind, edge, work, people and self. Each one can be switched on or off.',
    try: 'Open an area, such as Career, to see its plan and daily steps.' },
  { path: ROUTES.playbook, title: 'Playbook', short: 'Habits worth starting, best first.',
    what: 'Habits and techniques ranked by how much they return for the time they take: what to do now, what comes next, and what is worth switching on.',
    try: 'Tap Why this on a play to see the evidence, the cost and when it pays off.' },
  { path: ROUTES.simulate, title: 'Forecast', short: 'Where your plan takes you. Ask it what if.',
    what: 'Where the plan takes this person, and what if. Ask it a question in your own words and it forecasts the answer from their data, beside the plan as it is.',
    try: 'Tap an example under Ask the forecast, or type your own: “What if I read an hour a day and send 5 applications a week for 6 months?”' },
  { path: ROUTES.character, title: 'Identity', short: 'Who you are becoming.',
    what: 'The person this plan is meant to make, written out: their day, their week, their rules and what they won’t do. The engine checks how well the rules are kept.',
    try: 'Look at Weakest to see the rule that slips most often.' },
  { path: ROUTES.verdicts, title: 'Claims', short: 'Health claims, checked.',
    what: 'Popular health and performance claims, each with a verdict on what the evidence says.',
    try: 'Open a claim you have heard of.' },
  { path: ROUTES.protocol, title: 'Evidence', short: 'What matters most for health.',
    what: 'Why the plan looks the way it does: the ten things that matter most, in order of payoff, plus what is not worth money and free resources.',
    try: 'Start with item 01, Sleep, and read why it comes first.' },
  { path: '/area/', short: 'One part of life, planned.', title: 'Area',
    what: 'One part of life: its plan, the daily steps it adds to Today, and the numbers it tracks.',
    try: 'Go back to Areas and open another one.' },
  { path: ROUTES.settings, title: 'Settings', short: 'Theme, data and backups.',
    what: 'Profile numbers, appearance, timer sounds, the engine’s status, and backups of the data kept on this device.',
    try: 'Switch the theme between dark and light.' },
  { path: ROUTES.system, title: 'Progress', short: 'How the last 7 days went.',
    what: 'How the last week went: scores by area, change since starting, momentum, and links the engine found in the data.',
    try: 'Look at the scores by area to see which part of life is lagging.' },
  { path: ROUTES.hub, title: 'System', short: 'Everything the engine runs, one tile each.',
    what: 'Everything the engine runs for this person, one tile each, with its number now.',
    try: 'Open the Forecast tab to see where the plan lands in 12 weeks.' },
]

export const TOUR = [ROUTES.today, ROUTES.mentor, ROUTES.simulate, ROUTES.week, ROUTES.hub,
  ROUTES.areas, ROUTES.playbook, ROUTES.gym, ROUTES.character]

const matches = (path, page) => page.path.endsWith('/') ? path.startsWith(page.path) : path === page.path || path.startsWith(page.path + '/')

/** The guide's entry for a route: the most specific page that matches. */
export function pageFor(path) {
  let best = null
  for (const p of PAGES) if (matches(path, p) && (!best || p.path.length > best.path.length)) best = p
  return best
}

/** Where a route sits in the tour, or -1. */
export const tourStep = path => { const p = pageFor(path); return p ? TOUR.indexOf(p.path) : -1 }
