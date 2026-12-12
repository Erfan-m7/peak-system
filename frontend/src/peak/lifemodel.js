// Your life as a causal graph, built on research (docs/research/life-graph.md): what you do
// (sleep habits, food, training, drinking, smoking, caffeine, daylight, screens, people, how you
// study and work) changes how you are (sleep, energy, mood, focus, recovery, appetite, body), and
// those change your life (career, learning, health, relationships).
//
// Every link carries a direction (helps or harms), how sure the research is (strong: consistent
// meta-analyses or trials; moderate: large observational studies or smaller trials; emerging: one
// trial or mixed results; reasoned: follows from the links around it, not measured as one link),
// how big the effect is, one plain sentence with the number, and its source.
//
// Then the person is laid over it: the habit answers from the start (person.life) say which
// habits are theirs and which pull the wrong way; a habit they do not have (never smoked, no
// alcohol) is left out. Their logs mark the links they have seen themselves
// (peak/domains.js domainMoves), and their goals size the outcomes. The biggest lever is the habit
// whose pull, times how much its links matter to their goals, is largest.
//
//   lifeModel({life, goals, seen})   pure: {nodes, edges, lever}
//   lifeGraph(k, plan)               the same for the person in the store, with today's steps
import { LIFE_QS } from './engine/person.js'

/* ---------- the research ---------- */

export const SOURCES = {
  vandongen2003: {cite: 'Van Dongen et al. 2003, Sleep', what: 'Lab trial, 48 adults, 14 days', url: 'https://pubmed.ncbi.nlm.nih.gov/12683469/'},
  palmer2024: {cite: 'Palmer et al. 2024, Psychological Bulletin', what: 'Meta-analysis, 154 experiments', url: 'https://pubmed.ncbi.nlm.nih.gov/38127505/'},
  alkhatib2017: {cite: 'Al Khatib et al. 2017, Eur J Clin Nutrition', what: 'Meta-analysis, 11 trials', url: 'https://www.nature.com/articles/ejcn2016201'},
  lamon2021: {cite: 'Lamon et al. 2021, Physiological Reports', what: 'Crossover trial, 13 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/33400856/'},
  leproult2011: {cite: 'Leproult & Van Cauter 2011, JAMA', what: 'Lab trial, 10 young men', url: 'https://pubmed.ncbi.nlm.nih.gov/21632481/'},
  newbury2021: {cite: 'Newbury et al. 2021, Psychological Bulletin', what: 'Meta-analysis of sleep-loss experiments', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8893218/'},
  windred2024: {cite: 'Windred et al. 2024, Sleep', what: 'UK Biobank, 60,977 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/37995126/'},
  gardiner2023: {cite: 'Gardiner et al. 2023, Sleep Medicine Reviews', what: 'Meta-analysis, 24 studies', url: 'https://www.pubmed.gov/36870101/'},
  mclellan2016: {cite: 'McLellan et al. 2016, Neurosci Biobehav Rev', what: 'Review of trials', url: 'https://pubmed.ncbi.nlm.nih.gov/27612937/'},
  gardiner2025: {cite: 'Gardiner et al. 2025, Sleep Medicine Reviews', what: 'Meta-analysis of lab studies', url: 'https://research.monash.edu/en/publications/the-effect-of-alcohol-on-subsequent-sleep-in-healthy-adults-a-sys/'},
  parr2014: {cite: 'Parr et al. 2014, PLoS One', what: 'Crossover trial, 8 men', url: 'https://pubmed.ncbi.nlm.nih.gov/24533082/'},
  zhao2023: {cite: 'Zhao et al. 2023, JAMA Network Open', what: 'Meta-analysis, 107 cohorts, 4.8 million people', url: 'https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2802963'},
  doll2004: {cite: 'Doll et al. 2004, BMJ', what: '50 years of British doctors', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC437139'},
  zhang2006: {cite: 'Zhang et al. 2006, Sleep Heart Health Study', what: 'Sleep study, 6,400 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/16829553/'},
  taylor2014: {cite: 'Taylor et al. 2014, BMJ', what: 'Meta-analysis, 26 studies', url: 'https://pubmed.ncbi.nlm.nih.gov/24524926/'},
  noetel2024: {cite: 'Noetel et al. 2024, BMJ', what: 'Network meta-analysis of trials', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10870815/'},
  puetz2006: {cite: 'Puetz et al. 2006, Psychological Bulletin', what: 'Meta-analysis, 70 trials', url: 'https://www.frontiersin.org/articles/10.3389/fpsyg.2022.907637/full'},
  kredlow2015: {cite: 'Kredlow et al. 2015, J Behavioral Medicine', what: 'Meta-analysis, 66 studies', url: 'https://pubmed.ncbi.nlm.nih.gov/25596964/'},
  acute2025: {cite: 'Meta-review of 30 meta-analyses, Psychological Bulletin 2025', what: 'Acute exercise and thinking', url: 'https://pubmed.ncbi.nlm.nih.gov/39883421/'},
  morton2018: {cite: 'Morton et al. 2018, Br J Sports Medicine', what: 'Meta-analysis, 49 trials', url: 'https://pubmed.ncbi.nlm.nih.gov/28698222/'},
  momma2022: {cite: 'Momma et al. 2022, Br J Sports Medicine', what: 'Meta-analysis of cohorts', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9209691/'},
  mandsager2018: {cite: 'Mandsager et al. 2018, JAMA Network Open', what: '122,007 treadmill tests', url: 'https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2707428'},
  hall2019: {cite: 'Hall et al. 2019, Cell Metabolism', what: 'Randomised inpatient trial, 20 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/31105044/'},
  jacka2017: {cite: 'Jacka et al. 2017, BMC Medicine (SMILES)', what: 'Randomised trial, 67 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/28137247/'},
  paluch2022: {cite: 'Paluch et al. 2022, Lancet Public Health', what: 'Meta-analysis, 15 cohorts', url: 'https://pubmed.ncbi.nlm.nih.gov/35247352/'},
  burns2021: {cite: 'Burns et al. 2021, J Affective Disorders', what: 'UK Biobank, about 400,000 adults', url: 'https://www.pubmed.gov/34488088/'},
  didikoglu2023: {cite: 'Didikoglu et al. 2023, PNAS', what: 'Light sensors, 59 adults, 7 days', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10589638'},
  castelo2025: {cite: 'Castelo et al. 2025, PNAS Nexus', what: 'Randomised trial, 467 adults', url: 'https://academic.oup.com/pnasnexus/article/4/2/pgaf017/8016017'},
  sun2020: {cite: 'Sun, Harris & Vazire 2020, J Pers Soc Psychology', what: 'Recordings and check-ins, 1 week', url: 'https://www.pubmed.gov/31647273/'},
  holtlunstad2010: {cite: 'Holt-Lunstad et al. 2010, PLoS Medicine', what: 'Meta-analysis, 148 studies', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2910600'},
  dunlosky2013: {cite: 'Dunlosky et al. 2013, Psych Science in the Public Interest', what: 'Review of 10 study techniques', url: 'https://www.psychologicalscience.org/journals/pspi/1529100612453266/'},
  mark2005: {cite: 'Mark et al., field studies of office work (CHI)', what: 'Observation of workers', url: 'https://news.gallup.com/businessjournal/23146/too-many-interruptions-work.aspx'},
  lyubomirsky2005: {cite: 'Lyubomirsky, King & Diener 2005, Psychological Bulletin', what: 'Meta-analysis, 225 studies', url: 'https://pubmed.ncbi.nlm.nih.gov/16351326/'},
}

// the three layers, left to right
export const LAYERS = [
  {id: 'do', t: 'What you do'},
  {id: 'feel', t: 'How you are'},
  {id: 'life', t: 'Your life'},
]

// nodes in display order inside their layer (ordered so most links run straight across);
// `area` is the app page it opens, `habit` the start question it is answered by
export const NODES = [
  {id: 'caffeine', layer: 'do', t: 'Caffeine', area: 'focus', habit: 'caf'},
  {id: 'alcohol', layer: 'do', t: 'Alcohol', area: 'limits', habit: 'drink'},
  {id: 'smoke', layer: 'do', t: 'Smoking', area: 'limits', habit: 'smoke'},
  {id: 'screens', layer: 'do', t: 'Phone at night', area: 'sleep', habit: 'phone'},
  {id: 'light', layer: 'do', t: 'Daylight', area: 'focus', habit: 'light'},
  {id: 'deep', layer: 'do', t: 'Deep work', area: 'focus'},
  {id: 'practice', layer: 'do', t: 'How you study', area: 'learning'},
  {id: 'people', layer: 'do', t: 'Time with people', area: 'people', habit: 'people'},
  {id: 'train', layer: 'do', t: 'Training', area: 'train'},
  {id: 'move', layer: 'do', t: 'Daily steps', area: 'train', habit: 'move'},
  {id: 'food', layer: 'do', t: 'Food quality', area: 'fuel', habit: 'food'},
  {id: 'protein', layer: 'do', t: 'Protein', area: 'fuel'},
  {id: 'sleep', layer: 'feel', t: 'Sleep', area: 'sleep', habit: 'sleep'},
  {id: 'energy', layer: 'feel', t: 'Energy', area: 'energy'},
  {id: 'focus', layer: 'feel', t: 'Focus', area: 'focus'},
  {id: 'mood', layer: 'feel', t: 'Mood', area: 'energy'},
  {id: 'appetite', layer: 'feel', t: 'Appetite', area: 'fuel'},
  {id: 'recovery', layer: 'feel', t: 'Recovery', area: 'train'},
  {id: 'body', layer: 'feel', t: 'Body', area: 'train'},
  {id: 'learning', layer: 'life', t: 'Learning', area: 'learning'},
  {id: 'career', layer: 'life', t: 'Career', area: 'career'},
  {id: 'relations', layer: 'life', t: 'Relationships', area: 'people'},
  {id: 'health', layer: 'life', t: 'Health', area: 'train'},
]

// sign: 1 more of `a` helps `b`, -1 it harms; how sure: strong | moderate | emerging | reasoned;
// size: small | medium | large (the effect, where the research gives one)
export const EDGES = [
  // sleep, the hub
  {a: 'sleep', b: 'focus', sign: 1, sure: 'strong', size: 'large', src: ['vandongen2003'],
    t: 'Two weeks of 6-hour nights impaired attention as much as two nights without sleep, and people barely noticed.'},
  {a: 'sleep', b: 'energy', sign: 1, sure: 'strong', size: 'large', src: ['vandongen2003'],
    t: 'Short nights build up sleepiness night after night; a lie-in does not undo a week of them.'},
  {a: 'sleep', b: 'mood', sign: 1, sure: 'strong', size: 'medium', src: ['palmer2024'],
    t: 'Losing sleep lowers positive mood and raises anxiety, across 154 experiments.'},
  {a: 'sleep', b: 'appetite', sign: 1, sure: 'strong', size: 'medium', src: ['alkhatib2017'],
    t: 'After short nights people ate about 385 kcal more the next day, mostly as fat, and burned no more.'},
  {a: 'sleep', b: 'recovery', sign: 1, sure: 'moderate', size: 'medium', src: ['lamon2021', 'leproult2011'],
    t: 'One night without sleep cut muscle building by 18%; a week of 5-hour nights lowered testosterone 10–15%.'},
  {a: 'sleep', b: 'learning', sign: 1, sure: 'strong', size: 'small', src: ['newbury2021'],
    t: 'Sleep after studying holds on to what you learned; losing that night costs recall.'},
  {a: 'sleep', b: 'health', sign: 1, sure: 'moderate', size: 'medium', src: ['windred2024'],
    t: 'Regular sleep times went with a 20–48% lower risk of death, a stronger sign than sleep length.'},
  // caffeine: helps by day, harms at night
  {a: 'caffeine', b: 'focus', sign: 1, sure: 'strong', size: 'medium', src: ['mclellan2016'],
    t: 'A morning coffee (40–300 mg) sharpens attention and covers some lost sleep.'},
  {a: 'caffeine', b: 'sleep', sign: -1, sure: 'strong', size: 'medium', src: ['gardiner2023'],
    t: 'Caffeine cut sleep by 45 minutes on average; stop coffee about 9 hours before bed.'},
  // alcohol
  {a: 'alcohol', b: 'sleep', sign: -1, sure: 'strong', size: 'medium', src: ['gardiner2025'],
    t: 'About two drinks already disrupt REM sleep, and each drink more disrupts it more.'},
  {a: 'alcohol', b: 'recovery', sign: -1, sure: 'emerging', size: 'medium', src: ['parr2014'],
    t: 'Drinking after training cut muscle building by 24%, even with protein.'},
  {a: 'alcohol', b: 'health', sign: -1, sure: 'moderate', size: 'medium', src: ['zhao2023'],
    t: 'Light drinking did not lower the risk of death; the risk rose clearly from about 4 drinks a day.'},
  // smoking
  {a: 'smoke', b: 'health', sign: -1, sure: 'strong', size: 'large', src: ['doll2004'],
    t: 'Lifelong smokers died about 10 years earlier; stopping by 30 avoided almost all of that.'},
  {a: 'smoke', b: 'sleep', sign: -1, sure: 'moderate', size: 'small', src: ['zhang2006'],
    t: 'Smokers took longer to fall asleep and slept more lightly.'},
  {a: 'smoke', b: 'mood', sign: -1, sure: 'moderate', size: 'medium', src: ['taylor2014'],
    t: 'People who quit had less anxiety and depression afterwards than those who kept smoking.'},
  // screens and light
  {a: 'screens', b: 'sleep', sign: -1, sure: 'emerging', size: 'small', src: ['didikoglu2023'],
    t: 'More light in the hour before bed went with taking longer to fall asleep.'},
  {a: 'screens', b: 'focus', sign: -1, sure: 'emerging', size: 'medium', src: ['castelo2025'],
    t: 'Two weeks without mobile internet improved sustained attention and wellbeing (one trial, many dropped out).'},
  {a: 'light', b: 'mood', sign: 1, sure: 'moderate', size: 'small', src: ['burns2021'],
    t: 'Each extra hour outdoors in daylight went with less depression and less antidepressant use.'},
  {a: 'light', b: 'sleep', sign: 1, sure: 'moderate', size: 'small', src: ['burns2021', 'didikoglu2023'],
    t: 'Daylight went with easier mornings and fewer insomnia symptoms; morning light cut early sleepiness.'},
  // training and movement
  {a: 'train', b: 'mood', sign: 1, sure: 'strong', size: 'medium', src: ['noetel2024'],
    t: 'Exercise treats depression; walking or jogging, yoga and strength training worked best.'},
  {a: 'train', b: 'energy', sign: 1, sure: 'strong', size: 'small', src: ['puetz2006'],
    t: 'Regular exercise raised feelings of energy and lowered fatigue across 70 trials.'},
  {a: 'train', b: 'sleep', sign: 1, sure: 'strong', size: 'medium', src: ['kredlow2015'],
    t: 'Regular exercise improved sleep quality, and helped people fall asleep sooner.'},
  {a: 'train', b: 'focus', sign: 1, sure: 'strong', size: 'small', src: ['acute2025'],
    t: 'One session of exercise gives a small lift to thinking for a while afterwards.'},
  {a: 'train', b: 'body', sign: 1, sure: 'strong', size: 'large', src: ['morton2018'],
    t: 'Resistance training builds muscle and strength, more so with enough protein.'},
  {a: 'train', b: 'health', sign: 1, sure: 'moderate', size: 'small', src: ['momma2022'],
    t: '30–60 minutes a week of strength training went with a 10–17% lower risk of death.'},
  {a: 'move', b: 'health', sign: 1, sure: 'moderate', size: 'medium', src: ['paluch2022'],
    t: 'More daily steps went with a lower risk of death, levelling off at 8,000–10,000 under 60.'},
  // food
  {a: 'protein', b: 'body', sign: 1, sure: 'strong', size: 'medium', src: ['morton2018'],
    t: 'Protein adds to the muscle training builds, up to about 1.6 g per kg a day; more adds little.'},
  {a: 'protein', b: 'recovery', sign: 1, sure: 'strong', size: 'medium', src: ['morton2018'],
    t: 'Protein is what training rebuilds muscle from.'},
  {a: 'food', b: 'appetite', sign: 1, sure: 'moderate', size: 'large', src: ['hall2019'],
    t: 'On ultra-processed food people ate 508 kcal a day more than on whole food, with the same on offer.'},
  {a: 'food', b: 'mood', sign: 1, sure: 'emerging', size: 'medium', src: ['jacka2017'],
    t: 'Better eating helped depression in a 12-week trial: 32% recovered against 8%.'},
  {a: 'appetite', b: 'body', sign: 1, sure: 'moderate', size: 'medium', src: ['hall2019'],
    t: 'Eating past your needs shows up fast: 0.9 kg gained in two weeks.'},
  // people
  {a: 'people', b: 'mood', sign: 1, sure: 'moderate', size: 'medium', src: ['sun2020'],
    t: 'Moments with more conversation were happier moments, measured by recordings, not just by asking.'},
  {a: 'people', b: 'health', sign: 1, sure: 'moderate', size: 'large', src: ['holtlunstad2010'],
    t: 'Strong social ties went with 50% better odds of survival, on a par with not smoking.'},
  {a: 'people', b: 'relations', sign: 1, sure: 'reasoned', size: null, src: [],
    t: 'Relationships are kept by time together.'},
  // how you study and work
  {a: 'practice', b: 'learning', sign: 1, sure: 'strong', size: 'large', src: ['dunlosky2013'],
    t: 'Testing yourself and spacing study out work best; rereading and highlighting do little.'},
  {a: 'deep', b: 'career', sign: 1, sure: 'emerging', size: null, src: ['mark2005'],
    t: 'Office workers switched task every few minutes and took about 23 minutes to get back to interrupted work.'},
  {a: 'focus', b: 'learning', sign: 1, sure: 'reasoned', size: null, src: [],
    t: 'What you attend to is what you can learn.'},
  {a: 'focus', b: 'career', sign: 1, sure: 'reasoned', size: null, src: [],
    t: 'Hard, skilled work runs on attention.'},
  {a: 'energy', b: 'career', sign: 1, sure: 'reasoned', size: null, src: [],
    t: 'Energy is what the day’s work draws on.'},
  {a: 'mood', b: 'career', sign: 1, sure: 'moderate', size: 'small', src: ['lyubomirsky2005'],
    t: 'Happier people go on to do better at work: good mood tends to come before success, not only after it.'},
  {a: 'mood', b: 'relations', sign: 1, sure: 'moderate', size: 'small', src: ['lyubomirsky2005'],
    t: 'The same review found happier people have more friends and steadier relationships.'},
  {a: 'recovery', b: 'body', sign: 1, sure: 'reasoned', size: null, src: [],
    t: 'Muscle is built in the hours after training, not during it.'},
  {a: 'body', b: 'health', sign: 1, sure: 'moderate', size: 'large', src: ['mandsager2018'],
    t: 'Fitter people lived longer with no upper limit; low fitness carried as much risk as smoking.'},
]

export const SURE_WORD = {strong: 'Strong evidence', moderate: 'Moderate evidence', emerging: 'Early evidence', reasoned: 'Reasoned'}
export const SIZE_WORD = {small: 'small effect', medium: 'medium effect', large: 'large effect'}
const SURE_W = {strong: 1, moderate: 0.7, emerging: 0.4, reasoned: 0.3}
const SIZE_W = {small: 0.6, medium: 1, large: 1.4}

/* ---------- the person over it ---------- */

// each habit answer as how hard it pulls: -3 daily smoking, -2 a big drag, -1 a drag, 0 neutral, 1 helping;
// `null` means the habit is not theirs and its node is left out
const PULL = {
  smoke: {never: null, quit: 1, some: -1, daily: -3},   // the largest single risk: about 10 years of life (doll2004)
  drink: {none: null, few: 0, some: -1, lots: -2},
  caf: {none: null, am: 1, pm: -1, late: -2},
  sleep: {u6: -2, 6: -1, 7: 0, 8: 1},
  move: {sit: -1, some: 0, feet: 1},
  food: {home: 1, mix: 0, ready: -1},
  phone: {rare: 1, some: 0, most: -1},
  light: {low: -1, mid: 0, high: 1},
  people: {rare: -1, week: 0, often: 1},
}
// a habit that is left out when not answered: most people do not smoke
const OFF_UNLESS_SAID = new Set(['smoke'])

// what each goal makes matter more, by node
const GOAL_NODES = {
  career: ['career', 'focus'], mind: ['learning', 'focus'], sleep: ['sleep'], mood: ['mood'], social: ['relations'],
  fitness: ['body', 'health', 'energy'], lean: ['body', 'appetite'], muscle: ['body', 'recovery'], strength: ['body', 'recovery'],
}

const Q = q => LIFE_QS.find(x => x.id === q)
const answerT = (q, v) => { const o = Q(q) && Q(q).o.find(([id]) => id === v); return o ? o[1] : '' }

/** The graph for one person. `life` the habit answers, `goals` their objectives (ranked), `seen`
    the links in their own logs: [{a, b, txt, sign?}] by node id (sign -1 where the habit's good
    side is less of it: no drinks, no late caffeine, phone down).
    → {nodes: [{id, layer, t, area, pull, said, goal, w}], edges: [{...EDGE, seen?}], lever: {id, why} | null} */
export function lifeModel({life = {}, goals = [], seen = []} = {}) {
  const gl = Array.isArray(goals) ? goals : []
  // how much each node matters: 1, plus for each goal that names it (the first goal most)
  // health and lifespan underlie every other goal, so it starts at 2
  const matter = {health: 2}
  gl.forEach((g, i) => { for (const id of GOAL_NODES[g] || []) matter[id] = (matter[id] || 1) + (i === 0 ? 1.2 : 0.7) })
  const nodes = []
  for (const n of NODES) {
    const v = n.habit ? life[n.habit] : undefined
    const pull = v !== undefined && PULL[n.habit] ? PULL[n.habit][v] : 0
    if (pull === null) continue
    if (v === undefined && OFF_UNLESS_SAID.has(n.habit)) continue
    nodes.push(Object.assign({}, n, {pull, said: v !== undefined ? answerT(n.habit, v) : '', ask: n.habit ? Q(n.habit).t : '', goal: gl.some(g => (GOAL_NODES[g] || []).includes(n.id)), w: matter[n.id] || 1}))
  }
  const on = new Set(nodes.map(n => n.id))
  const edges = EDGES.filter(e => on.has(e.a) && on.has(e.b)).map(e => Object.assign({}, e))
  for (const s of seen) {
    const e = edges.find(x => x.a === s.a && x.b === s.b)
    if (e) { if (!e.seen) e.seen = s.txt; continue }
    if (on.has(s.a) && on.has(s.b) && !edges.some(x => x.a === s.a && x.b === s.b)) {
      edges.push({a: s.a, b: s.b, sign: s.sign || 1, sure: 'yours', size: null, src: [], t: 'Not one of the research links, but your own logs show it.', seen: s.txt})
    }
  }
  // reach: how much a node matters, itself and through what it feeds, two steps on
  const W = Object.fromEntries(nodes.map(n => [n.id, n.w]))
  const out = id => edges.filter(e => e.a === id)
  const reach = (id, depth = 0) => out(id).reduce((s, e) => s + (SURE_W[e.sure] || 0.5) * (SIZE_W[e.size] || 0.6) * (W[e.b] + (depth < 1 ? 0.5 * reach(e.b, depth + 1) : 0)), 0)
  // the biggest lever: a habit pulling the wrong way, weighted by its reach (seen links count double)
  let lever = null
  for (const n of nodes) {
    if (n.layer === 'feel' && n.id !== 'sleep') continue
    const drag = n.pull < 0 ? -n.pull : 0
    if (!drag) continue
    const own = edges.filter(e => e.a === n.id && e.seen).length
    const score = drag * reach(n.id) * (1 + own)
    if (!lever || score > lever.score) lever = {id: n.id, score}
  }
  // daily smoking is the lever whenever it is there: stopping is the largest single health gain in
  // the research, about ten years of life (doll2004), more than any other habit here can give
  if (life.smoke === 'daily') lever = {id: 'smoke', score: Infinity}
  if (lever) {
    const n = nodes.find(x => x.id === lever.id)
    const hits = out(n.id).filter(e => e.sure !== 'reasoned').sort((x, y) => (W[y.b] || 1) - (W[x.b] || 1)).slice(0, 3)
    const names = hits.map(e => nodes.find(x => x.id === e.b).t.toLowerCase())
    const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0] || ''
    lever = {id: n.id, said: n.said, why: n.id === 'smoke' && life.smoke === 'daily'
      ? `Stopping is the largest single health gain in the research, and it reaches your ${list} too.`
      : `It reaches your ${list}${hits.some(e => e.sure === 'strong') ? ', on strong evidence' : ''}.`}
  }
  return {nodes, edges, lever}
}

/** What links into and out of a node, for the panel: {into: [edge], from: [edge]}, strongest first. */
export function nodeLinks(g, id) {
  const rank = e => (e.seen ? 10 : 0) + (SURE_W[e.sure] || 0.5) * 3 + (SIZE_W[e.size] || 0.6)
  return {
    from: g.edges.filter(e => e.a === id).sort((x, y) => rank(y) - rank(x)),
    into: g.edges.filter(e => e.b === id).sort((x, y) => rank(y) - rank(x)),
  }
}

/** One plain line about a habit's answer: what it means against the research. */
export function pullLine(n) {
  if (!n || !n.said) return ''
  const said = `${n.ask}: ${n.said.toLowerCase()}.`
  if (n.pull <= -2) return `${said} One of the strongest pulls on your graph.`
  if (n.pull < 0) return `${said} This pulls the links below the wrong way.`
  if (n.pull > 0) return `${said} This is working for you.`
  return said
}
