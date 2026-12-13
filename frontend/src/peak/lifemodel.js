// The Peak System map: how what you do reaches how you perform and the goals you set, built from
// verified research (docs/research/performance, compiled by scripts/map/build.py into
// research.json; the same data draws docs/peak-system-map.html). Eleven elements in four groups:
// body (sleep, nutrition, training, health markers), mind (psychology, focus), execution (drive,
// habits, skill) and surroundings (people, environment). The left column is behaviours with a dose
// ("8 h in bed every night", "caffeine within 9 h of bed"), the middle the states they move
// (sleep, attention, working memory, mood, stress, motivation, follow-through, skill, muscle,
// fitness...), the right the four goals: work, physical performance, learning, long-term health.
//
// Every link carries a direction (sign: 1 when more of `a` means more of `b`), how sure the research
// is (strong: consistent meta-analyses or trials; moderate; emerging: one trial or mixed results;
// part: the state is part of the goal; reasoned: follows from the links around it, not measured),
// how big the effect is where the study says plainly, the finding in one sentence, the effect, who
// was studied, its limits and source, and other studies on the same link. Some states are bad when
// high (anxiety, stress, burnout, blood sugar): there a link that lowers them helps.
//
// The person is laid over it: their habit answers (person.life, asked at the start and on Settings)
// say how hard each habit pulls, and a habit they do not have (never smoked, no alcohol, no
// caffeine) is left out. Their logs mark the links they have seen themselves (peak/domains.js
// domainMoves), and their goal sets which way the map is read. The biggest lever is the habit
// whose pull, times how strongly its routes reach their goal, is largest.
//
//   lifeModel({life, goals, seen, goal})   pure: {nodes, edges, lever, goal}
//   goalView(g)                           the map cut down to the goal: what moves it, what holds it back
//   whatIf(g, id)                         what moves if one habit gets better, and through what
//   chainsInto(g, id)                     the strongest chains into a node from habits pulling the wrong way
//   feedsOf(g, id)                        what a node (a step of the day) feeds
//   lifeGraph(k, plan)                    (peak/domains.js) the same for the person in the store
import { LIFE_QS } from './engine/person.js'
import MAP from './research.js'

/* ---------- the research ---------- */

// sources the app cites outside the map (protocols, older notes); the map's own come with it
const APP_SOURCES = {
  // food
  afshin2019: {cite: 'Afshin et al. 2019, Lancet (GBD)', what: 'Diet and deaths in 195 countries', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6899507'},
  hall2019: {cite: 'Hall et al. 2019, Cell Metabolism', what: 'Randomised inpatient trial, 20 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/31105044/'},
  appel1997: {cite: 'Appel et al. 1997, NEJM (DASH)', what: 'Randomised feeding trial, 459 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/9099655/'},
  knowler2002: {cite: 'Knowler et al. 2002, NEJM (DPP)', what: 'Randomised trial, 3,234 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/11832527/'},
  lassale2019: {cite: 'Lassale et al. 2019, Molecular Psychiatry', what: 'Meta-analysis, 41 studies', url: 'https://www.ucl.ac.uk/news/news-articles/0918/290918_diet_depression'},
  jacka2017: {cite: 'Jacka et al. 2017, BMC Medicine (SMILES)', what: 'Randomised trial, 67 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/28137247/'},
  stonge2016: {cite: 'St-Onge et al. 2016, J Clin Sleep Med', what: 'Controlled feeding, 26 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/26156950/'},
  vallspedret2015: {cite: 'Valls-Pedret et al. 2015, JAMA Intern Med', what: 'Randomised trial (PREDIMED), 447 adults', url: 'https://diposit.ub.edu/dspace/handle/2445/118935'},
  mujcic2016: {cite: 'Mujcic & Oswald 2016, Am J Public Health', what: 'Panel of 12,000 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/27400354/'},
  morton2018: {cite: 'Morton et al. 2018, Br J Sports Medicine', what: 'Meta-analysis, 49 trials', url: 'https://pubmed.ncbi.nlm.nih.gov/28698222/'},
  weigle2005: {cite: 'Weigle et al. 2005, Am J Clin Nutrition', what: 'Diet study, 19 adults, 12 weeks', url: 'https://pubmed.ncbi.nlm.nih.gov/16002798/'},
  wittbrodt2018: {cite: 'Wittbrodt & Millard-Stafford 2018, Med Sci Sports Exerc', what: 'Meta-analysis of dehydration studies', url: 'https://news.gatech.edu/news/2018/07/16/we-get-parched-cognition-can-sputter-dehydration-study-says'},
  // alcohol, smoking, caffeine
  gardiner2025: {cite: 'Gardiner et al. 2025, Sleep Medicine Reviews', what: 'Meta-analysis of lab studies', url: 'https://research.monash.edu/en/publications/the-effect-of-alcohol-on-subsequent-sleep-in-healthy-adults-a-sys/'},
  parr2014: {cite: 'Parr et al. 2014, PLoS One', what: 'Crossover trial, 8 men', url: 'https://pubmed.ncbi.nlm.nih.gov/24533082/'},
  zhao2023: {cite: 'Zhao et al. 2023, JAMA Network Open', what: 'Meta-analysis, 107 cohorts, 4.8 million people', url: 'https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2802963'},
  daviet2022: {cite: 'Daviet et al. 2022, Nature Communications', what: 'UK Biobank brain scans, 36,678 adults', url: 'https://www.nature.com/articles/s41467-022-28735-5'},
  boden2011: {cite: 'Boden & Fergusson 2011, Addiction', what: 'Systematic review', url: 'https://www.bu.edu/aodhealth/?p=622'},
  doll2004: {cite: 'Doll et al. 2004, BMJ', what: '50 years of British doctors', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC437139'},
  zhang2006: {cite: 'Zhang et al. 2006, Sleep Heart Health Study', what: 'Sleep study, 6,400 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/16829553/'},
  taylor2014: {cite: 'Taylor et al. 2014, BMJ', what: 'Meta-analysis, 26 studies', url: 'https://pubmed.ncbi.nlm.nih.gov/24524926/'},
  livingston2024: {cite: 'Livingston et al. 2024, Lancet Commission on dementia', what: '14 modifiable risk factors', url: 'https://doi.org/10.1016/S0140-6736(24)01296-0'},
  mclellan2016: {cite: 'McLellan et al. 2016, Neurosci Biobehav Rev', what: 'Review of trials', url: 'https://pubmed.ncbi.nlm.nih.gov/27612937/'},
  gardiner2023: {cite: 'Gardiner et al. 2023, Sleep Medicine Reviews', what: 'Meta-analysis, 24 studies', url: 'https://www.pubmed.gov/36870101/'},
  poole2017: {cite: 'Poole et al. 2017, BMJ', what: 'Umbrella review of 218 meta-analyses', url: 'https://pubmed.ncbi.nlm.nih.gov/29167102/'},
  // movement and exercise
  paluch2022: {cite: 'Paluch et al. 2022, Lancet Public Health', what: 'Meta-analysis, 15 cohorts', url: 'https://pubmed.ncbi.nlm.nih.gov/35247352/'},
  ekelund2016: {cite: 'Ekelund et al. 2016, Lancet', what: 'Harmonised meta-analysis, 1 million adults', url: 'https://www.cam.ac.uk/research/news/an-hour-of-moderate-exercise-a-day-enough-to-counter-health-risks-from-prolonged-sitting'},
  milanovic2015: {cite: 'Milanović et al. 2015, Sports Medicine', what: 'Meta-analysis, 28 trials', url: 'https://link.springer.com/10.1007/s40279-015-0365-0'},
  noetel2024: {cite: 'Noetel et al. 2024, BMJ', what: 'Network meta-analysis of trials', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10870815/'},
  kredlow2015: {cite: 'Kredlow et al. 2015, J Behavioral Medicine', what: 'Meta-analysis, 66 studies', url: 'https://pubmed.ncbi.nlm.nih.gov/25596964/'},
  puetz2006: {cite: 'Puetz et al. 2006, Psychological Bulletin', what: 'Meta-analysis, 70 trials', url: 'https://www.frontiersin.org/articles/10.3389/fpsyg.2022.907637/full'},
  acute2025: {cite: 'Meta-review of 30 meta-analyses, Psychological Bulletin 2025', what: 'Acute exercise and thinking', url: 'https://pubmed.ncbi.nlm.nih.gov/39883421/'},
  erickson2011: {cite: 'Erickson et al. 2011, PNAS', what: 'Randomised trial, 120 older adults', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3041121'},
  cornelissen2013: {cite: 'Cornelissen & Smart 2013, J Am Heart Assoc', what: 'Meta-analysis, 93 trials', url: 'https://pubmed.ncbi.nlm.nih.gov/23525435/'},
  gordon2018: {cite: 'Gordon et al. 2018, JAMA Psychiatry', what: 'Meta-analysis, 33 trials', url: 'https://pubmed.ncbi.nlm.nih.gov/29800984/'},
  momma2022: {cite: 'Momma et al. 2022, Br J Sports Medicine', what: 'Meta-analysis of cohorts', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9209691/'},
  mandsager2018: {cite: 'Mandsager et al. 2018, JAMA Network Open', what: '122,007 treadmill tests', url: 'https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2707428'},
  leong2015: {cite: 'Leong et al. 2015, Lancet (PURE)', what: '139,691 adults in 17 countries', url: 'https://pubmed.ncbi.nlm.nih.gov/25982160/'},
  // sleep
  vandongen2003: {cite: 'Van Dongen et al. 2003, Sleep', what: 'Lab trial, 48 adults, 14 days', url: 'https://pubmed.ncbi.nlm.nih.gov/12683469/'},
  palmer2024: {cite: 'Palmer et al. 2024, Psychological Bulletin', what: 'Meta-analysis, 154 experiments', url: 'https://pubmed.ncbi.nlm.nih.gov/38127505/'},
  alkhatib2017: {cite: 'Al Khatib et al. 2017, Eur J Clin Nutrition', what: 'Meta-analysis, 11 trials', url: 'https://www.nature.com/articles/ejcn2016201'},
  lamon2021: {cite: 'Lamon et al. 2021, Physiological Reports', what: 'Crossover trial, 13 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/33400856/'},
  leproult2011: {cite: 'Leproult & Van Cauter 2011, JAMA', what: 'Lab trial, 10 young men', url: 'https://pubmed.ncbi.nlm.nih.gov/21632481/'},
  spiegel1999: {cite: 'Spiegel et al. 1999, Lancet', what: 'Lab trial, 11 young men', url: 'https://pubmed.ncbi.nlm.nih.gov/10543671/'},
  newbury2021: {cite: 'Newbury et al. 2021, Psychological Bulletin', what: 'Meta-analysis of sleep-loss experiments', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8893218/'},
  windred2024: {cite: 'Windred et al. 2024, Sleep', what: 'UK Biobank, 60,977 adults', url: 'https://pubmed.ncbi.nlm.nih.gov/37995126/'},
  phillips2017: {cite: 'Phillips et al. 2017, Scientific Reports', what: '61 students, 30 days of sleep diaries', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5468315'},
  fang2021: {cite: 'Fang et al. 2021, npj Digital Medicine', what: '2,115 doctors in training, wearables', url: 'https://www.nature.com/articles/s41746-021-00400-z'},
  roenneberg2012: {cite: 'Roenneberg et al. 2012, Current Biology', what: 'About 65,000 Europeans', url: 'https://pubmed.ncbi.nlm.nih.gov/22578422/'},
  hafner2017: {cite: 'Hafner et al. 2017, RAND Europe', what: 'Five-country economic study', url: 'https://www.rand.org/pubs/research_reports/RR1791.html'},
  gordonchen2014: {cite: 'Gordon & Chen 2014, Soc Psych Pers Science', what: 'Diary and lab studies of couples', url: 'https://news.berkeley.edu/2013/07/08/sleep-fights/'},
  // stress and rest
  linton2004: {cite: 'Linton 2004, Br J Health Psychology', what: 'Prospective study of workers, 1 year', url: 'https://pubmed.ncbi.nlm.nih.gov/15125800/'},
  kivimaki2012: {cite: 'Kivimäki et al. 2012, Lancet', what: 'Meta-analysis, 197,473 workers', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3486012'},
  goyal2014: {cite: 'Goyal et al. 2014, JAMA Intern Med', what: 'Meta-analysis, 47 trials', url: 'https://pubmed.ncbi.nlm.nih.gov/24395196/'},
  rusch2019: {cite: 'Rusch et al. 2019, Ann NY Acad Sci', what: 'Meta-analysis, 18 trials', url: 'https://pubmed.ncbi.nlm.nih.gov/30575050/'},
  // screens and outdoors
  didikoglu2023: {cite: 'Didikoglu et al. 2023, PNAS', what: 'Light sensors, 59 adults, 7 days', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10589638'},
  castelo2025: {cite: 'Castelo et al. 2025, PNAS Nexus', what: 'Randomised trial, 467 adults', url: 'https://academic.oup.com/pnasnexus/article/4/2/pgaf017/8016017'},
  hunt2018: {cite: 'Hunt et al. 2018, J Soc Clin Psychology', what: 'Randomised trial, 143 students', url: 'https://penntoday.upenn.edu/news/social-media-use-increases-depression-and-loneliness'},
  burns2021: {cite: 'Burns et al. 2021, J Affective Disorders', what: 'UK Biobank, about 400,000 adults', url: 'https://www.pubmed.gov/34488088/'},
  white2019: {cite: 'White et al. 2019, Scientific Reports', what: 'Survey of 19,806 adults', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6565732'},
  // people, purpose, learning, work
  sun2020: {cite: 'Sun, Harris & Vazire 2020, J Pers Soc Psychology', what: 'Recordings and check-ins, 1 week', url: 'https://www.pubmed.gov/31647273/'},
  holtlunstad2010: {cite: 'Holt-Lunstad et al. 2010, PLoS Medicine', what: 'Meta-analysis, 148 studies', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2910600'},
  hall2018: {cite: 'Hall 2018, J Social and Personal Relationships', what: 'Two studies of new friendships', url: 'https://news.ku.edu/2018/03/06/study-reveals-number-hours-it-takes-make-friend'},
  waldinger: {cite: 'Harvard Study of Adult Development (Waldinger)', what: '85 years, 724 men and their families', url: 'https://news.harvard.edu/gazette/story/2017/04/over-nearly-80-years-harvard-study-has-been-showing-how-to-live-a-healthy-and-happy-life/'},
  alimujiang2019: {cite: 'Alimujiang et al. 2019, JAMA Network Open', what: 'Cohort, 6,985 adults over 50', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6632139/'},
  lyubomirsky2005: {cite: 'Lyubomirsky, King & Diener 2005, Psychological Bulletin', what: 'Meta-analysis, 225 studies', url: 'https://pubmed.ncbi.nlm.nih.gov/16351326/'},
  chisholm2016: {cite: 'Chisholm et al. 2016, Lancet Psychiatry', what: 'Return on investment, 36 countries', url: 'https://pubmed.ncbi.nlm.nih.gov/27083119/'},
}
export const SOURCES = Object.assign({}, APP_SOURCES, MAP.sources)

// the elements of a life and their groups, in map order
export const GROUPS = MAP.groups
export const ELEMENTS = MAP.elements
// claims checked against the research, and a base blood panel: what to test and when to act
export const MYTHS = MAP.myths
export const PANEL = MAP.panel

// the three layers, left to right
export const LAYERS = [
  {id: 'do', t: 'What you do'},
  {id: 'feel', t: 'How you perform'},
  {id: 'life', t: 'Your goals'},
]

// which nodes each habit question answers: the first is the habit itself (it carries `habit`), the
// others move with it, with their own pulls where they differ (a morning coffee is fine whenever the
// last one is; 1–7 drinks a week is not 7+)
const Q_NODES = {
  food: ['food'], water: ['water'], smoke: ['smoke'], drink: ['drinks', 'alcohol'], caf: ['caffeine', 'coffee'],
  move: ['move', 'sitbreak'], cardio: ['cardio'], strength: ['strength', 'volume'], sleep: ['sleep', 'sleephours'],
  bedtime: ['regular'], stress: ['stress'], unwind: ['unwind'], phone: ['screens'], light: ['light', 'nature'],
  people: ['people'], learn: ['learn'], purpose: ['motivation'],
}
const Q_PULL = {coffee: {none: null, am: 1, pm: 0, late: 0}}
const Q_OF = {}
for (const [q, ids] of Object.entries(Q_NODES)) ids.forEach((id, i) => { Q_OF[id] = {q, main: i === 0} })

// nodes in display order inside their layer. `s` is the label on the map, `t` the full name, `d`
// the dose or what it means; `el` its element, `area` the app page it opens, `habit` the start
// question it is answered by (`q` on every node that question moves); `bad` worse when higher.
export const NODES = MAP.nodes.map(n => Object.assign({}, n, Q_OF[n.id] ? {q: Q_OF[n.id].q} : {}, Q_OF[n.id] && Q_OF[n.id].main ? {habit: Q_OF[n.id].q} : {}))
export const EDGES = MAP.edges

export const SURE_WORD = {strong: 'Strong evidence', moderate: 'Moderate evidence', emerging: 'Early evidence', part: 'Part of it', reasoned: 'Reasoned'}
export const SIZE_WORD = {small: 'small effect', medium: 'medium effect', large: 'large effect'}
const SURE_W = {strong: 1, moderate: 0.7, emerging: 0.4, part: 0.9, reasoned: 0.3}
const SIZE_W = {small: 0.5, medium: 1, large: 1.4}
const BAD = new Set(NODES.filter(n => n.bad).map(n => n.id))

/** Does a link help: more of `a` makes `b` better (higher, or lower where `b` is bad when high)? */
export const helps = e => e.sign * (BAD.has(e.b) ? -1 : 1) > 0
/** The verb for a link: raises or lowers a state, helps or hurts a goal, or is part of it. */
export const verbOf = e => e.verb || (e.sure === 'part' ? 'is part of' : NODES.some(n => n.id === e.b && n.layer === 'life') ? (helps(e) ? 'helps' : 'hurts') : e.sign < 0 ? 'lowers' : 'raises')
// a behaviour every link of which harms: getting better at it means doing less of it
const HARMS = new Set(NODES.filter(n => EDGES.some(e => e.a === n.id) && EDGES.filter(e => e.a === n.id).every(e => !helps(e))).map(n => n.id))

/* ---------- the person over it ---------- */

// each habit answer as how hard it pulls: -3 daily smoking, -2 a big drag, -1 a drag, 0 neutral,
// 1 helping; `null` means the habit is not theirs and its node is left out
const PULL = {
  food: {home: 1, mix: 0, ready: -1},
  water: {low: -1, mid: 0, high: 1},
  smoke: {never: null, quit: 1, some: -1, daily: -3},   // the largest single risk: about 10 years of life (doll2004)
  drink: {none: null, few: 0, some: -1, lots: -2},
  caf: {none: null, am: 1, pm: -1, late: -2},
  move: {sit: -1, some: 0, feet: 1},
  cardio: {none: -1, some: 0, often: 1},
  strength: {none: -1, some: 0, often: 1},
  sleep: {u6: -2, 6: -1, 7: 0, 8: 1},
  bedtime: {same: 1, some: 0, varies: -1},
  stress: {low: 1, some: 0, high: -2},
  unwind: {rare: -1, some: 0, most: 1},
  phone: {rare: 1, some: 0, most: -1},
  light: {low: -1, mid: 0, high: 1},
  people: {rare: -1, week: 0, often: 1},
  learn: {rare: -1, week: 0, most: 1},
  purpose: {rare: -1, some: 0, most: 1},
}
// a habit that is left out when not answered: most people do not smoke
const OFF_UNLESS_SAID = new Set(['smoke'])

// what each objective from the start makes matter more, by node
const GOAL_NODES = {
  career: ['work', 'focus', 'skill'], mind: ['learning', 'memory', 'focus'], sleep: ['sleep', 'regular'], mood: ['mood', 'stress', 'anxiety'],
  social: ['people', 'mood'], fitness: ['fitness', 'physical', 'health'], lean: ['health', 'sugar'], muscle: ['muscle', 'physical'], strength: ['maxstrength', 'physical'],
}

// the goals you can set the map around: the four on the right, and the states people most often aim at
export const GOAL_IDS = ['work', 'physical', 'learning', 'health', 'focus', 'sleep', 'mood', 'stress']
// the map goal an objective from the start stands for, and goals of the older map
const GOAL_OF = {career: 'work', mind: 'learning', sleep: 'sleep', mood: 'mood', social: 'mood', fitness: 'physical', lean: 'health', muscle: 'physical', strength: 'physical'}
const OLD_GOAL = {brain: 'learning', mental: 'mood', fat: 'health', muscle: 'physical', fitness: 'physical', energy: 'focus', relations: 'mood', satisfaction: 'mood'}
// how a goal reads in a sentence: "for your goal of physical performance"
export const GOAL_T = {work: 'work performance', physical: 'physical performance', learning: 'learning', health: 'long-term health',
  focus: 'focus', sleep: 'better sleep', mood: 'a better mood', stress: 'less stress'}
/** The goal the map is set around: the one chosen, else the first objective's, else work. */
export const goalOf = (goal, goals = []) => (GOAL_IDS.includes(goal) ? goal : OLD_GOAL[goal] || GOAL_OF[(goals || [])[0]] || 'work')

/** A node's name in a sentence: a goal as its phrase ("physical performance"), anything else as its label. */
export const nameOf = n => (n.layer === 'life' ? GOAL_T[n.id] || n.s.toLowerCase() : n.s.toLowerCase())

const Q = q => LIFE_QS.find(x => x.id === q)
const answerT = (q, v) => { const o = Q(q) && Q(q).o.find(([id]) => id === v); return o ? o[1] : '' }
const wE = e => (SURE_W[e.sure] || 0.5) * (SIZE_W[e.size] || 1)

/** The graph for one person. `life` the habit answers, `goals` their objectives (ranked), `goal` the
    goal they set the map around, `seen` the links in their own logs: [{a, b, txt, sign?, n?}] by node
    id (sign -1 where the habit's good side is less of it: no drinks, no late caffeine, phone down).
    → {nodes: [{id, layer, s, t, d, el, area, pull, said, ask, goal, w, toGoal?, goalSign?, goalVia?}],
       edges: [{...EDGE, help, verb, seen?}], lever: {id, said, why, forGoal, basis} | null, goal} */
export function lifeModel({life = {}, goals = [], seen = [], goal = ''} = {}) {
  const gl = Array.isArray(goals) ? goals : []
  const target = goalOf(goal, gl)
  // how much each node matters: 1, plus for each objective that names it (the first most); health
  // underlies every other goal, so it starts at 2; the goal you set counts most of all
  const matter = {health: 2}
  gl.forEach((g, i) => { for (const id of GOAL_NODES[g] || []) matter[id] = (matter[id] || 1) + (i === 0 ? 1.2 : 0.7) })
  matter[target] = (matter[target] || 1) + 2
  const nodes = []
  for (const n of NODES) {
    const v = n.q ? life[n.q] : undefined
    const P = Q_PULL[n.id] || PULL[n.q]
    const pull = v !== undefined && P ? (P[v] === undefined ? 0 : P[v]) : 0
    if (pull === null) continue
    if (v === undefined && OFF_UNLESS_SAID.has(n.q)) continue
    nodes.push(Object.assign({}, n, {pull, ans: v, said: v !== undefined ? answerT(n.q, v) : '', ask: n.q ? Q(n.q).t : '',
      goal: n.id === target || gl.some(g => (GOAL_NODES[g] || []).includes(n.id)), target: n.id === target, w: matter[n.id] || 1}))
  }
  const on = new Set(nodes.map(n => n.id))
  const edges = EDGES.filter(e => on.has(e.a) && on.has(e.b)).map(e => Object.assign({}, e))
  for (const s of seen) {
    const e = edges.find(x => x.a === s.a && x.b === s.b)
    if (e) { if (!e.seen) { e.seen = s.txt; e.seenN = s.n || 0 } continue }
    if (on.has(s.a) && on.has(s.b)) edges.push({a: s.a, b: s.b, sign: s.sign || 1, sure: 'yours', size: null, src: [], t: 'Not one of the research links, but your own logs show it.', seen: s.txt, seenN: s.n || 0})
  }
  for (const e of edges) { e.help = helps(e); e.verb = verbOf(e) }
  const W = Object.fromEntries(nodes.map(n => [n.id, n.w]))
  const outOf = id => edges.filter(e => e.a === id)
  // reach: how much a node matters, itself and through what it feeds, two steps on
  const reach = (id, depth = 0) => outOf(id).reduce((s, e) => s + wE(e) * (W[e.b] + (depth < 1 ? 0.5 * reach(e.b, depth + 1) : 0)), 0)
  // how strongly each node reaches the goal: every route there up to three links, a route worth the
  // product of its links (sure × size), each link after the first worth 0.6 (a state being part of
  // the goal costs nothing); `toGoal` the sum, `goalSign` whether the routes on balance help (1) or
  // hold it back (-1), `goalVia` the best single route, to say how
  const bad = BAD.has(target) ? -1 : 1
  const paths = (id, path, w, sg, out) => {
    for (const e of outOf(id)) {
      if (path.includes(e.b)) continue
      const step = path.length > 1 && e.sure !== 'part' ? 0.6 : 1, x = w * wE(e) * step, s = sg * (e.sign < 0 ? -1 : 1)
      if (e.b === target) out.push({w: x, s, via: path.concat(e.b)})
      else if (path.length < 3) paths(e.b, path.concat(e.b), x, s, out)
    }
    return out
  }
  for (const n of nodes) {
    if (n.id === target) continue
    const ps = paths(n.id, [n.id], 1, 1, [])
    if (!ps.length) continue
    n.toGoal = ps.reduce((s, p) => s + p.w, 0)
    n.goalSign = ps.reduce((s, p) => s + p.w * p.s, 0) * bad < 0 ? -1 : 1
    n.goalVia = ps.reduce((b, p) => (p.w > b.w ? p : b)).via
  }
  // a habit whose answer looks fine but whose logs show it pulling the wrong way
  for (const n of nodes) if (n.pull >= 0 && edges.some(e => e.a === n.id && e.seen)) n.logs = true
  // a lever is something you do (the habit a question asks about, not the nodes that move with it), or sleep
  const canLever = n => (n.layer === 'do' && (!n.q || n.habit)) || n.id === 'sleep'
  // the answer's pull, or where it looks fine but the logs show the habit pulling the wrong way, a
  // pull from the logs, as strong as the logs are (three quarters of a step at 8 times or more)
  const dragOf = n => {
    const own = edges.filter(e => e.a === n.id && e.seen)
    const logN = Math.max(0, ...own.map(e => e.seenN || 8))
    return {own: own.length, drag: n.pull < 0 ? -n.pull : own.length ? 0.75 * Math.min(1, logN / 8) : 0}
  }
  // the biggest lever: the habit pulling the wrong way that reaches your goal hardest; where none
  // reaches it, the one that reaches most of your life
  let lever = null, forGoal = false
  for (const n of nodes) {
    if (!canLever(n) || !n.toGoal) continue
    const {own, drag} = dragOf(n)
    if (!drag) continue
    const score = drag * n.toGoal * (1 + own)
    if (!lever || score > lever.score) { lever = {id: n.id, score, basis: n.pull < 0 ? 'answer' : 'logs'}; forGoal = true }
  }
  if (!forGoal) {
    for (const n of nodes) {
      if (!canLever(n)) continue
      const {own, drag} = dragOf(n)
      if (!drag) continue
      const score = drag * reach(n.id) * (1 + own)
      if (!lever || score > lever.score) lever = {id: n.id, score, basis: n.pull < 0 ? 'answer' : 'logs'}
    }
  }
  // daily smoking is the lever whenever it is there: stopping is the largest single health gain in
  // the research, about ten years of life (doll2004), more than any other habit here can give
  if (life.smoke === 'daily' && on.has('smoke')) lever = {id: 'smoke', score: Infinity, basis: 'answer'}
  const G = nodes.find(x => x.id === target)
  if (lever) {
    const n = nodes.find(x => x.id === lever.id)
    const s = id => nameOf(nodes.find(x => x.id === id))
    const w = whatIf({nodes, edges}, n.id)
    const names = w.changes.slice(0, 3).map(c => s(c.id))
    const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0] || ''
    const moves = `Improving it would move ${w.changes.length} parts of the map, most of all your ${list}${w.strong ? ', on strong evidence' : ''}.`
    const route = n.goalVia && n.goalVia.length > 2 ? ` through your ${n.goalVia.slice(1, -1).map(s).join(' and ')}` : ' directly'
    const forIt = forGoal && G ? `For your goal of ${GOAL_T[G.id] || G.s.toLowerCase()}, start here: it reaches it${route}. ` : ''
    lever = {id: n.id, basis: lever.basis, forGoal, said: lever.basis === 'answer' ? n.said : '', why: n.id === 'smoke' && life.smoke === 'daily'
      ? `Stopping is the largest single health gain in the research, and it would move your ${list} too.`
      : (lever.basis === 'logs' ? 'Your answer looks fine, but your logs show it pulling the wrong way. ' : '') + forIt + moves}
  }
  return {nodes, edges, lever, goal: G ? {id: G.id, s: G.s, t: G.t, bad: !!G.bad} : null}
}

const rankOf = e => (e.seen ? 10 : 0) + (SURE_W[e.sure] || 0.5) * 3 + (SIZE_W[e.size] || 1)
/** What links into and out of a node, for the panel: {into: [edge], from: [edge]}, strongest first. */
export function nodeLinks(g, id) {
  return {
    from: g.edges.filter(e => e.a === id).sort((x, y) => rankOf(y) - rankOf(x)),
    into: g.edges.filter(e => e.b === id).sort((x, y) => rankOf(y) - rankOf(x)),
  }
}

/** One plain line about a habit's answer: what it means against the research. */
export function pullLine(n) {
  if (!n || !n.said) return ''
  const said = `${n.ask}: ${n.said.toLowerCase()}.`
  if (n.pull <= -2) return `${said} One of the strongest pulls on your map.`
  if (n.pull < 0) return `${said} This pulls the links below the wrong way.`
  if (n.pull > 0) return `${said} This is working for you.`
  return said
}

/* ---------- what if, and chains ---------- */

const wOf = e => wE(e)
/** How much a link carries: how sure the research is × how big the effect is. */
export const linkWeight = e => wOf(e)
export const AMOUNT_WORD = x => (x >= 0.67 ? 'a lot' : x >= 0.34 ? 'clearly' : 'a little')

/** The best answer to a habit's question, and the one a step better than theirs. */
export function betterAnswers(q, now) {
  const P = PULL[q]
  if (!P) return []
  const ranked = Object.entries(P).filter(([, v]) => v !== null).sort((a, b) => b[1] - a[1])
  const cur = now !== undefined && P[now] !== null && P[now] !== undefined ? P[now] : -Infinity
  return ranked.filter(([, v]) => v > cur).map(([id, v]) => ({id, pull: v, t: answerT(q, id)}))
}

/** What changes if one habit gets better (more of a good one, less of one that only harms): the
    parts of the map it moves, how much (0–1, by how sure and how big each link is, half again for
    each step on), and the chain each came through. `step` is how far the habit moves (at least 1).
    → {id, changes: [{id, amount, word, via: [ids], strong}], strong: boolean} */
export function whatIf(g, id, step = 1) {
  const node = g.nodes.find(n => n.id === id)
  if (!node) return {id, changes: [], strong: false}
  const less = HARMS.has(id) || BAD.has(id)
  const got = {}, via = {}, sure = {}
  for (const e of g.edges.filter(x => x.a === id && (less ? !x.help : true))) {
    const x = wOf(e) * Math.max(1, step)
    if (!(got[e.b] >= x)) { got[e.b] = x; via[e.b] = [id, e.b]; sure[e.b] = e.sure }
  }
  // one and two steps on, at half and a quarter: every node that gets better makes its targets better
  for (let depth = 0; depth < 2; depth++) {
    for (const [b, x] of Object.entries(Object.assign({}, got))) {
      if (via[b].length !== depth + 2) continue
      for (const e of g.edges.filter(f => f.a === b && f.b !== id)) {
        const y = x * 0.5 * wOf(e)
        if (y > (got[e.b] || 0)) { got[e.b] = y; via[e.b] = via[b].concat(e.b); sure[e.b] = e.sure === 'strong' && sure[b] === 'strong' ? 'strong' : 'mixed' }
      }
    }
  }
  const top = Math.max(0.0001, ...Object.values(got))
  const changes = Object.entries(got).map(([b, amount]) => ({id: b, amount: amount / top, word: AMOUNT_WORD(amount / top), via: via[b], strong: sure[b] === 'strong'}))
    .sort((a, b) => b.amount - a.amount)
  return {id, changes, strong: changes.some(c => c.strong && c.via.length === 2)}
}

// grades from surest to least sure; a chain is as sure as its least sure link
const GRADE = ['strong', 'part', 'moderate', 'emerging', 'reasoned', 'yours']
/** The strongest chains into one node from habits pulling the wrong way (or from every habit,
    `all`): [{nodes: [ids], score, sure: the least sure grade along it}], best first, one per
    starting habit. */
export function chainsInto(g, target, {all = false, max = 3} = {}) {
  const byId = Object.fromEntries(g.nodes.map(n => [n.id, n]))
  const into = id => g.edges.filter(e => e.b === id)
  const out = []
  const walk = (id, path, score, weakest) => {
    for (const e of into(id)) {
      if (path.includes(e.a)) continue
      const s = score * wOf(e), p = [e.a].concat(path), st = GRADE.indexOf(e.sure) > GRADE.indexOf(weakest) ? e.sure : weakest
      const A = byId[e.a], drag = A ? (A.pull < 0 ? -A.pull : A.logs ? 0.75 : 0) : 0
      if (A && A.layer === 'do' && (all || drag)) out.push({nodes: p, score: s * (drag || 1), sure: st})
      // sleep, stress and motivation are answered too
      if (A && A.layer === 'feel' && A.habit && drag && !all) out.push({nodes: p, score: s * drag, sure: st})
      if (p.length < 4) walk(e.a, p, s, st)
    }
  }
  walk(target, [target], 1, 'strong')
  const seen = new Set()
  return out.sort((a, b) => b.score - a.score).filter(c => (seen.has(c.nodes[0]) ? false : seen.add(c.nodes[0]))).slice(0, max)
}

/** The top places a node feeds, as short labels: what a step of the day is for. */
export function feedsOf(g, id, max = 3) {
  const byId = Object.fromEntries(g.nodes.map(n => [n.id, n]))
  return g.edges.filter(e => e.a === id && e.sure !== 'reasoned' && e.help && byId[e.b])
    .sort((x, y) => wOf(y) * (byId[y.b].w || 1) - wOf(x) * (byId[x.b].w || 1)).slice(0, max).map(e => byId[e.b].s)
}

/** The habits as a count: working for you, pulling the wrong way, not answered. */
export function habitCounts(g) {
  const hs = g.nodes.filter(n => n.habit)
  return {good: hs.filter(n => n.pull > 0).length, drag: hs.filter(n => n.pull < 0).length, open: hs.filter(n => !n.said).length}
}

/* ---------- the day's steps on the map ---------- */

const STEP_ID = {
  read: 'learn', study: 'learn', train: 'strength', cardio: 'cardio', out: 'light', walk: 'move', social: 'people', water: 'water',
  breakfast: 'food', lunch: 'food', dinner: 'food', snack: 'food', snack2: 'food', pre: 'food', wind: 'screens', bed: 'regular', sleep: 'sleep',
}
const STEP_AREA = {fuel: 'food', train: 'strength', sleep: 'sleep', learning: 'learn', ai: 'learn', people: 'people', mood: 'unwind', leisure: 'light', career: 'work', direction: 'work', focus: 'batch', week: 'work'}
/** The node of the map a step of the day belongs to, or null. */
export const stepNode = x => (x ? STEP_ID[x.id] || STEP_AREA[x.show || x.area] || null : null)
/** What a step of the day feeds on the map, as short labels: a habit's top links, or the goal itself
    for work on a goal. */
export function stepFeeds(g, x) {
  const id = stepNode(x), n = id && g.nodes.find(y => y.id === id)
  if (!n) return []
  return n.layer === 'life' ? [n.s] : feedsOf(g, id)
}

/** How hard one answer pulls (see PULL); 0 when not known, null when the habit is not theirs. */
export const pullOf = (q, v) => (PULL[q] && v in PULL[q] ? PULL[q][v] : 0)
/** The words of one answer: answerText('sleep', '7') → '7–8 h'. */
export const answerText = (q, v) => answerT(q, v)

/* ---------- the path to your goal: the map, cut down to what matters for it ---------- */

/** The map cut down to your goal: the behaviours that move it most for you (by how strongly they
    reach it, more for the ones pulling the wrong way, the lever always in), the ones that hold it
    back most (left out where you said you avoid them), the states they reach it through, and only
    the links along those routes. → {goal, habits, holds, states, edges, lever} | null */
export function goalView(g, {habits = 6, holds = 3, states = 4} = {}) {
  const target = g.goal && g.goal.id
  const G = target && g.nodes.find(n => n.id === target)
  if (!G) return null
  const lever = g.lever && g.lever.id
  const weight = n => (n.toGoal || 0) * (1 + Math.max(0, -n.pull) + (n.logs ? 0.75 : 0)) + (n.id === lever ? 100 : 0)
  const doers = g.nodes.filter(n => n.layer === 'do' && n.toGoal > 0).sort((a, b) => weight(b) - weight(a))
  const H = doers.filter(n => n.goalSign > 0).slice(0, habits)
  const X = doers.filter(n => n.goalSign < 0 && (n.pull <= 0 || n.id === lever)).slice(0, holds)
  const left = H.concat(X)
  // the states: the parts of how you perform the behaviours' best routes pass through, and the ones
  // that feed the goal directly, strongest first
  const onRoute = new Set(left.flatMap(n => (n.goalVia || []).slice(1, -1)))
  if (lever) { const L = g.nodes.find(n => n.id === lever); if (L && L.layer !== 'do') onRoute.add(L.id); for (const id of (L && L.goalVia) || []) if (id !== lever && id !== target) onRoute.add(id) }
  const S = g.nodes.filter(n => n.layer !== 'do' && n.id !== target && (onRoute.has(n.id) || g.edges.some(e => e.a === n.id && e.b === target && e.sure !== 'reasoned')))
    .sort((a, b) => (onRoute.has(b.id) - onRoute.has(a.id)) || ((b.toGoal || 0) - (a.toGoal || 0))).slice(0, Math.max(states, onRoute.size))
  const on = new Set([...left, ...S].map(n => n.id).concat(target))
  const sIds = new Set(S.map(n => n.id)), lIds = new Set(left.map(n => n.id))
  const edges = g.edges.filter(e => on.has(e.a) && on.has(e.b) && e.b !== e.a && (
    (lIds.has(e.a) && (sIds.has(e.b) || e.b === target)) ||
    (sIds.has(e.a) && (e.b === target || (sIds.has(e.b) && (g.nodes.find(n => n.id === e.b).toGoal || 0) > 0)))))
  return {goal: G, habits: H, holds: X, states: S, edges, lever}
}

/** The links along a node's best route to the goal, in order: [edge] (empty when it has none). */
export function routeEdges(g, id) {
  const n = g.nodes.find(x => x.id === id)
  const via = (n && n.goalVia) || []
  return via.slice(1).map((b, i) => g.edges.find(e => e.a === via[i] && e.b === b)).filter(Boolean)
}
