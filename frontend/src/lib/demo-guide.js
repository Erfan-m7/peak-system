// What the demo build's guide says on each page: a few words (short), what the page is for (what)
// and one thing to try. The guide shows `short`; a tap on it shows the rest.
// TOUR is the order of the guided tour; pages outside it still get their description.
import { ROUTES } from './nav.js'

export const PAGES = [
  { path: ROUTES.home, title: 'Peak', short: 'Your briefing, your one move, and a box to ask.',
    what: 'Peak tells you what matters in a few sentences: last night’s sleep and what it means today, the one move that matters most for your goal and how it gets there, what is next, and what your logs keep showing. Under it, the step on now, then ask anything: your path, your day or your protocols come up right here.',
    try: 'Tap “Where should I start?”, or “Read it to me” to hear the briefing.' },
  { path: ROUTES.mentor, title: 'Peak', short: 'Ask anything. Decide what changes.',
    what: 'The same Peak screen: ask anything, and a what-if is forecast from this person’s own logs. Changes Peak suggests wait here for a yes or no, and nothing changes until then.',
    try: 'Tap “What’s my day?”, then accept or decline a suggestion if one is waiting.' },
  { path: ROUTES.life, title: 'The map', short: 'How your whole life fits together.',
    what: 'The Peak System map, set around a goal: what you do on the left, how you perform in the middle, your goal on the right, from verified research. Your path shows what moves the goal most and what holds it back; every link has its effect size, limits and source.',
    try: 'Pick a different goal, then tap the first item to see its chain of evidence.' },
  { path: ROUTES.today, title: 'Your day', short: 'The whole day, hour by hour.',
    what: 'The day, hour by hour, built from this person’s goals and working hours. The highlighted card is what to do right now.',
    try: 'Tap Done or Skip on the highlighted card.' },
  { path: ROUTES.profile, title: 'Your answers', short: 'What the plan is built from.',
    what: 'What the coach knows about this person: body, goals, the person they want to become, and their working hours. Every plan is built from this.',
    try: 'Open Training, change the days a week, then tap Re-plan to see what the coach proposes.' },
  { path: ROUTES.week, title: 'Progress', short: 'How it is going: this week and overall.',
    what: 'How it is going. This week: the few daily numbers this person tracks and how the week is going against them; Overall: scores and what has changed since starting.',
    try: 'Look at Your numbers this week to see which habits are holding and which are slipping.' },
  { path: ROUTES.plan, title: 'Your plan', short: 'What is set, and why.',
    what: 'The mission and the plan part by part. Each tile opens its part of life.',
    try: 'Tap the Career tile.' },
  { path: ROUTES.workout, title: 'Guided workout', short: 'One exercise at a time.',
    what: 'One exercise at a time, with the sets, the weights and a rest timer between sets.',
    try: 'Log a set and watch the rest timer start.' },
  { path: ROUTES.gym, title: 'Gym', short: 'Your program and exercise demos.',
    what: 'Part of Training: a program generated for the goal, with demos for 1,300 exercises.',
    try: 'Tap Start workout for a guided session, or open Library to watch an exercise demo.' },
  { path: ROUTES.areas, title: 'All domains', short: 'Every part of life the plan can cover.',
    what: 'Every part of life the plan can cover, in six groups: body, mind, edge, work, people and self. Switch one on to add it to Home.',
    try: 'Open one, such as Money, and switch it on.' },
  { path: ROUTES.playbook, title: 'Ideas to try', short: 'Habits worth starting, best first.',
    what: 'Habits and techniques ranked by how much they return for the time they take: what to do now, what comes next, and what is worth switching on.',
    try: 'Tap Why this on one to see the evidence, the cost and when it pays off.' },
  { path: ROUTES.simulate, title: 'Forecast', short: 'Where your plan takes you.',
    what: 'Where the plan takes this person in 12 weeks, at the share of it they usually keep. Pick another share and every number moves.',
    try: 'Tap 95% to see what keeping nearly all of it would add.' },
  { path: ROUTES.character, title: 'Who you are becoming', short: 'The person the plan is for.',
    what: 'The person this plan is meant to make, written out: their day, their week, their rules and what they won’t do, with how well the rules are kept.',
    try: 'Look at Weakest to see the rule that slips most often.' },
  { path: ROUTES.verdicts, title: 'Claims', short: 'Health claims, checked.',
    what: 'Popular health and performance claims, each with a verdict on what the evidence says.',
    try: 'Open a claim you have heard of.' },
  { path: ROUTES.protocol, title: 'Why the plan looks this way', short: 'What matters most, in order.',
    what: 'The ten things that matter most, in order of payoff, plus what is not worth money and free resources.',
    try: 'Start with item 01, Sleep, and read why it comes first.' },
  { path: '/area/', short: 'One part of life: how it is going and why.', title: 'A domain',
    what: 'How this part of life is going, what moves it in this person’s own logs, what is not checked yet, and one line of advice with its source. The plan for it is one tap below.',
    try: 'Tap a row under What’s moving this to open the part of life doing the moving.' },
  { path: ROUTES.settings, title: 'Settings', short: 'Theme, data and backups.',
    what: 'Profile numbers, appearance, timer sounds, the plan’s status, and backups of the data kept on this device.',
    try: 'Switch the theme between dark and light.' },
  { path: ROUTES.system, title: 'Progress', short: 'Overall: scores and change since starting.',
    what: 'How the last week went: scores by area, change since starting, momentum, and links found in the data.',
    try: 'Look at the scores by area to see which part of life is lagging.' },
]

export const TOUR = [ROUTES.home, ROUTES.life, '/area/focus', ROUTES.week, ROUTES.gym, ROUTES.today]

const matches = (path, page) => page.path.endsWith('/') ? path.startsWith(page.path) : path === page.path || path.startsWith(page.path + '/')

/** The guide's entry for a route: the most specific page that matches. */
export function pageFor(path) {
  let best = null
  for (const p of PAGES) if (matches(path, p) && (!best || p.path.length > best.path.length)) best = p
  return best
}

/** Where a route sits in the tour, or -1. */
export const tourStep = path => {
  const i = TOUR.indexOf(path)
  if (i >= 0) return i
  const p = pageFor(path)
  return p ? TOUR.indexOf(p.path) : -1
}
