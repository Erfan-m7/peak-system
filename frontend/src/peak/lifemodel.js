// Your life as a causal graph, built from research on how people live (docs/research/life-graph.md),
// not from what the app happens to track. The left column is the lifestyle-medicine pillars and the
// big modifiable risks: what you eat, drink and smoke, how you move, sleep, rest, use screens, get
// outside, spend time with people, learn and find meaning. The middle is how you are: sleep, energy,
// mood, stress, focus, appetite, body fat, metabolic health, fitness, muscle. The right is your
// life: health and lifespan, mental health, learning and memory, work, relationships, life
// satisfaction. Food reaches nearly all of it, as the research says it does.
//
// Every link carries a direction (sign: 1 when more of `a` means more of `b`), how sure the research
// is (strong: consistent meta-analyses or trials; moderate: large observational studies or smaller
// trials; emerging: one trial or mixed results; reasoned: follows from the links around it, not
// measured as one link), how big the effect is, one plain sentence with the number, and its source.
// Some nodes are bad when high (stress, cravings, body fat): there a link that lowers them helps.
//
// The person is laid over it: their habit answers (person.life, asked at the start and on
// Settings) say which habits are theirs and how hard each pulls; a habit they do not have (never
// smoked, no alcohol, no caffeine) is left out. Their logs mark the links they have seen themselves
// (peak/domains.js domainMoves), and their goals size the outcomes. The biggest lever is the habit
// whose pull, times how far its links reach into what matters to them, is largest.
//
//   lifeModel({life, goals, seen})   pure: {nodes, edges, lever}
//   whatIf(g, id)                    what moves if one habit gets better, and through what
//   chainsInto(g, id)                the strongest chains into a node from habits pulling the wrong way
//   feedsOf(g, id)                   what a node (a step of the day) feeds
//   lifeGraph(k, plan)               (peak/domains.js) the same for the person in the store
import { LIFE_QS } from './engine/person.js'

/* ---------- the research ---------- */

export const SOURCES = {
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

// the three layers, left to right
export const LAYERS = [
  {id: 'do', t: 'What you do'},
  {id: 'feel', t: 'How you are'},
  {id: 'life', t: 'Your life'},
]

// nodes in display order inside their layer (ordered so most links run straight across). `s` is
// the label on the graph, `t` the full name; `area` the app page it opens, `habit` the start
// question it is answered by; `bad` a node that is worse when higher.
export const NODES = [
  {id: 'food', layer: 'do', s: 'Food quality', t: 'Food quality: whole foods or ultra-processed', area: 'fuel', habit: 'food'},
  {id: 'protein', layer: 'do', s: 'Protein', t: 'Protein', area: 'fuel'},
  {id: 'water', layer: 'do', s: 'Water', t: 'Water', area: 'fuel', habit: 'water'},
  {id: 'alcohol', layer: 'do', s: 'Alcohol', t: 'Alcohol', area: 'limits', habit: 'drink'},
  {id: 'smoke', layer: 'do', s: 'Smoking', t: 'Smoking or vaping', area: 'limits', habit: 'smoke'},
  {id: 'caffeine', layer: 'do', s: 'Caffeine', t: 'Caffeine', area: 'focus', habit: 'caf'},
  {id: 'screens', layer: 'do', s: 'Screens', t: 'Phone and screens', area: 'sleep', habit: 'phone'},
  {id: 'regular', layer: 'do', s: 'Sleep times', t: 'Regular sleep times: the same bedtime most nights', area: 'sleep', habit: 'bedtime'},
  {id: 'light', layer: 'do', s: 'Outdoors', t: 'Daylight and nature', area: 'leisure', habit: 'light'},
  {id: 'unwind', layer: 'do', s: 'Switching off', t: 'Switching off: rest, meditation, hobbies', area: 'mood', habit: 'unwind'},
  {id: 'people', layer: 'do', s: 'People', t: 'Time with people', area: 'people', habit: 'people'},
  {id: 'purpose', layer: 'do', s: 'Purpose', t: 'Purpose: days that feel meaningful', area: 'direction', habit: 'purpose'},
  {id: 'learn', layer: 'do', s: 'Learning', t: 'Learning something new', area: 'learning', habit: 'learn'},
  {id: 'move', layer: 'do', s: 'Movement', t: 'Daily movement: steps and less sitting', area: 'train', habit: 'move'},
  {id: 'cardio', layer: 'do', s: 'Cardio', t: 'Cardio exercise', area: 'train', habit: 'cardio'},
  {id: 'strength', layer: 'do', s: 'Strength', t: 'Strength training', area: 'train', habit: 'strength'},
  {id: 'cravings', layer: 'feel', s: 'Cravings', t: 'Hunger and cravings', area: 'fuel', bad: true},
  {id: 'fat', layer: 'feel', s: 'Body fat', t: 'Body fat', area: 'fuel', bad: true},
  {id: 'metabolic', layer: 'feel', s: 'Metabolism', t: 'Metabolic health: blood sugar, blood pressure', area: 'health'},
  {id: 'sleep', layer: 'feel', s: 'Sleep', t: 'Sleep', area: 'sleep', habit: 'sleep'},
  {id: 'energy', layer: 'feel', s: 'Energy', t: 'Energy', area: 'energy'},
  {id: 'stress', layer: 'feel', s: 'Stress', t: 'Stress', area: 'mood', habit: 'stress', bad: true},
  {id: 'mood', layer: 'feel', s: 'Mood', t: 'Mood', area: 'energy'},
  {id: 'focus', layer: 'feel', s: 'Focus', t: 'Focus and thinking', area: 'focus'},
  {id: 'fitness', layer: 'feel', s: 'Fitness', t: 'Cardio fitness', area: 'train'},
  {id: 'muscle', layer: 'feel', s: 'Muscle', t: 'Muscle and strength', area: 'train'},
  {id: 'health', layer: 'life', s: 'Health', t: 'Health and lifespan', area: 'health'},
  {id: 'mental', layer: 'life', s: 'Mental health', t: 'Mental health', area: 'mood'},
  {id: 'brain', layer: 'life', s: 'Memory', t: 'Learning, memory and brain health', area: 'learning'},
  {id: 'work', layer: 'life', s: 'Work', t: 'Work and career', area: 'career'},
  {id: 'relations', layer: 'life', s: 'Relationships', t: 'Relationships', area: 'people'},
  {id: 'satisfaction', layer: 'life', s: 'Satisfaction', t: 'Life satisfaction', area: 'energy'},
]

// sign: 1 more of `a` means more of `b`, -1 less; how sure: strong | moderate | emerging | reasoned;
// size: small | medium | large (the effect, where the research gives one)
const E = (a, b, sign, sure, size, src, t) => ({a, b, sign, sure, size, src, t})
export const EDGES = [
  // what you eat reaches nearly everything
  E('food', 'health', 1, 'strong', 'large', ['afshin2019'], 'Poor diet was linked to 11 million deaths in 2017, more than tobacco in many countries; too much salt and too few whole grains and fruit led.'),
  E('food', 'metabolic', 1, 'strong', 'medium', ['appel1997'], 'A diet rich in fruit, vegetables and whole foods lowered blood pressure by 5.5/3.0 mmHg in eight weeks, 11.6/5.3 in people with high blood pressure.'),
  E('food', 'cravings', -1, 'moderate', 'large', ['hall2019'], 'On ultra-processed food people ate 508 kcal a day more than on whole food, with the same on offer, and ate faster.'),
  E('food', 'fat', -1, 'moderate', 'medium', ['hall2019'], 'Two weeks on ultra-processed food added 0.9 kg; two weeks on whole food took 0.9 kg off.'),
  E('food', 'mental', 1, 'moderate', 'medium', ['lassale2019', 'jacka2017'], 'Eating closest to a Mediterranean diet went with a 33% lower risk of depression; in a trial, better eating helped 32% recover against 8%.'),
  E('food', 'sleep', 1, 'emerging', 'small', ['stonge2016'], 'More fibre meant deeper sleep; more saturated fat and sugar meant lighter sleep with more waking.'),
  E('food', 'brain', 1, 'moderate', 'small', ['vallspedret2015'], 'A Mediterranean diet with olive oil or nuts held off cognitive decline over four years in a randomised trial.'),
  E('food', 'satisfaction', 1, 'moderate', 'small', ['mujcic2016'], 'More fruit and veg went with higher life satisfaction within two years, up to 8 portions a day: as much as moving from unemployment to a job.'),
  E('protein', 'muscle', 1, 'strong', 'medium', ['morton2018'], 'Protein adds to the muscle training builds, up to about 1.6 g per kg a day; more adds little.'),
  E('protein', 'cravings', -1, 'moderate', 'medium', ['weigle2005'], 'At 30% of calories from protein, people ate 441 kcal a day less without trying and lost 3.7 kg of fat in 12 weeks.'),
  E('water', 'focus', 1, 'emerging', 'small', ['wittbrodt2018'], 'Losing 2% of body weight as water impaired attention and complex tasks; simple reactions held up.'),
  // alcohol, smoking, caffeine
  E('alcohol', 'sleep', -1, 'strong', 'medium', ['gardiner2025'], 'About two drinks already disrupt REM sleep, and each drink more disrupts it more.'),
  E('alcohol', 'health', -1, 'moderate', 'medium', ['zhao2023'], 'Light drinking did not lower the risk of death; the risk rose clearly from about 4 drinks a day.'),
  E('alcohol', 'brain', -1, 'moderate', 'small', ['daviet2022'], 'One to two drinks a day already went with smaller brain volume, and more with each drink.'),
  E('alcohol', 'mental', -1, 'moderate', 'medium', ['boden2011'], 'Alcohol misuse and depression each roughly double the risk of the other.'),
  E('alcohol', 'muscle', -1, 'emerging', 'medium', ['parr2014'], 'Drinking after training cut muscle building by 24%, even with protein.'),
  E('smoke', 'health', -1, 'strong', 'large', ['doll2004'], 'Lifelong smokers died about 10 years earlier; stopping by 30 avoided almost all of that.'),
  E('smoke', 'mental', -1, 'moderate', 'medium', ['taylor2014'], 'People who quit had less anxiety and depression afterwards than those who kept smoking.'),
  E('smoke', 'brain', -1, 'moderate', 'small', ['livingston2024'], 'Smoking is one of 14 risks behind about 45% of dementia.'),
  E('smoke', 'sleep', -1, 'moderate', 'small', ['zhang2006'], 'Smokers took longer to fall asleep and slept more lightly.'),
  E('caffeine', 'focus', 1, 'strong', 'medium', ['mclellan2016'], 'A morning coffee (40–300 mg) sharpens attention and covers some lost sleep.'),
  E('caffeine', 'sleep', -1, 'strong', 'medium', ['gardiner2023'], 'Caffeine cut sleep by 45 minutes on average; stop coffee about 9 hours before bed.'),
  E('caffeine', 'health', 1, 'moderate', 'small', ['poole2017'], 'Three to four cups of coffee a day went with a 17% lower risk of death than none (observational).'),
  // screens, outdoors, rest
  E('screens', 'sleep', -1, 'emerging', 'small', ['didikoglu2023'], 'More light in the hour before bed went with taking longer to fall asleep.'),
  E('screens', 'focus', -1, 'emerging', 'medium', ['castelo2025'], 'Two weeks without mobile internet improved sustained attention and wellbeing (one trial, many dropped out).'),
  E('screens', 'mood', -1, 'emerging', 'medium', ['hunt2018'], 'Cutting social media to about 30 minutes a day for three weeks reduced loneliness and depression.'),
  E('light', 'mood', 1, 'moderate', 'small', ['burns2021'], 'Each extra hour outdoors in daylight went with less depression and less antidepressant use.'),
  E('light', 'sleep', 1, 'moderate', 'small', ['burns2021', 'didikoglu2023'], 'Daylight went with easier mornings and fewer insomnia symptoms; morning light cut early sleepiness.'),
  E('light', 'satisfaction', 1, 'moderate', 'small', ['white2019'], 'People with two hours a week or more in nature reported better health and wellbeing; less than that showed no gain.'),
  E('unwind', 'stress', -1, 'moderate', 'small', ['goyal2014'], 'Meditation programmes brought small, lasting drops in anxiety and depression across 47 trials.'),
  E('unwind', 'sleep', 1, 'moderate', 'small', ['rusch2019'], 'Mindfulness improved sleep quality against matched controls, more so months later.'),
  // people, purpose, learning
  E('people', 'mood', 1, 'moderate', 'medium', ['sun2020'], 'Moments with more conversation were happier moments, measured by recordings, not just by asking.'),
  E('people', 'health', 1, 'moderate', 'large', ['holtlunstad2010'], 'Strong social ties went with 50% better odds of survival, on a par with not smoking.'),
  E('people', 'satisfaction', 1, 'moderate', 'large', ['waldinger'], 'Over 85 years, close relationships kept people happier than money or fame, and satisfaction with them at 50 predicted health at 80.'),
  E('people', 'brain', 1, 'moderate', 'small', ['livingston2024'], 'Social isolation is one of the 14 risks behind about 45% of dementia.'),
  E('people', 'relations', 1, 'moderate', 'large', ['hall2018'], 'Friendships are built by hours together: about 50 to become casual friends, 90 to become friends and 200 or more to become close.'),
  E('purpose', 'health', 1, 'moderate', 'medium', ['alimujiang2019'], 'Over-50s with the least purpose in life died at 2.4 times the rate of those with the most.'),
  E('purpose', 'satisfaction', 1, 'reasoned', null, [], 'Meaning is a large part of how satisfied people are with their lives.'),
  E('learn', 'brain', 1, 'moderate', 'medium', ['livingston2024'], 'Less education is one of the 14 dementia risks: keeping the mind challenged builds a reserve against decline.'),
  E('learn', 'work', 1, 'reasoned', null, [], 'New skills are what open new work.'),
  // moving and exercise
  E('move', 'health', 1, 'moderate', 'medium', ['paluch2022', 'ekelund2016'], 'More daily steps went with a lower risk of death, levelling off at 8,000–10,000 under 60; about an hour of moderate activity a day offset 8 hours of sitting.'),
  E('cardio', 'fitness', 1, 'strong', 'large', ['milanovic2015'], 'Endurance training and intervals both raised VO2max a lot in healthy adults; intervals a little more.'),
  E('cardio', 'mood', 1, 'strong', 'medium', ['noetel2024'], 'Exercise treats depression; walking or jogging, yoga and strength training worked best.'),
  E('cardio', 'sleep', 1, 'strong', 'medium', ['kredlow2015'], 'Regular exercise improved sleep quality and helped people fall asleep sooner.'),
  E('cardio', 'energy', 1, 'strong', 'small', ['puetz2006'], 'Regular exercise raised feelings of energy and lowered fatigue across 70 trials.'),
  E('cardio', 'focus', 1, 'strong', 'small', ['acute2025'], 'One session of exercise gives a small lift to thinking for a while afterwards.'),
  E('cardio', 'metabolic', 1, 'strong', 'medium', ['cornelissen2013', 'knowler2002'], 'Endurance training lowered blood pressure; 150 minutes a week with a better diet cut new diabetes by 58%.'),
  E('cardio', 'brain', 1, 'emerging', 'small', ['erickson2011'], 'A year of walking grew the memory centre (hippocampus) by 2% in older adults, undoing 1–2 years of age loss.'),
  E('strength', 'muscle', 1, 'strong', 'large', ['morton2018'], 'Resistance training builds muscle and strength, more so with enough protein.'),
  E('strength', 'mental', 1, 'strong', 'medium', ['gordon2018'], 'Strength training lowered depressive symptoms moderately across 33 trials, whatever the volume.'),
  E('strength', 'health', 1, 'moderate', 'small', ['momma2022'], '30–60 minutes a week of strength training went with a 10–17% lower risk of death.'),
  E('strength', 'metabolic', 1, 'moderate', 'small', ['cornelissen2013'], 'Resistance training lowered blood pressure too.'),
  // sleep, the hub of how you are
  E('sleep', 'focus', 1, 'strong', 'large', ['vandongen2003'], 'Two weeks of 6-hour nights impaired attention as much as two nights without sleep, and people barely noticed.'),
  E('sleep', 'energy', 1, 'strong', 'large', ['vandongen2003'], 'Short nights build up sleepiness night after night; a lie-in does not undo a week of them.'),
  E('sleep', 'mood', 1, 'strong', 'medium', ['palmer2024'], 'Losing sleep lowers positive mood, across 154 experiments.'),
  E('sleep', 'stress', -1, 'strong', 'medium', ['palmer2024'], 'Losing sleep raises anxiety, with a medium effect.'),
  E('sleep', 'cravings', -1, 'strong', 'medium', ['alkhatib2017'], 'After short nights people ate about 385 kcal more the next day, mostly as fat, and burned no more.'),
  E('sleep', 'metabolic', 1, 'moderate', 'medium', ['spiegel1999'], 'Six nights of 4 hours lowered glucose tolerance and insulin release by about 30%, like ageing.'),
  E('sleep', 'muscle', 1, 'moderate', 'medium', ['lamon2021', 'leproult2011'], 'One night without sleep cut muscle building by 18%; a week of 5-hour nights lowered testosterone 10–15%.'),
  E('sleep', 'brain', 1, 'strong', 'small', ['newbury2021'], 'Sleep after studying holds on to what you learned; losing that night costs recall.'),
  E('sleep', 'health', 1, 'moderate', 'small', ['hafner2017'], 'People sleeping under 6 hours had a 13% higher risk of death than those sleeping 7 or more.'),
  E('sleep', 'work', 1, 'moderate', 'medium', ['hafner2017'], 'Short sleep costs the US about 1.2 million working days a year, through absence and working below par.'),
  E('sleep', 'relations', 1, 'emerging', 'small', ['gordonchen2014'], 'After poor nights couples fought more and read each other’s feelings less well.'),
  // regular sleep times
  E('regular', 'health', 1, 'moderate', 'medium', ['windred2024'], 'Regular sleep times went with a 20–48% lower risk of death, a stronger sign than sleep length.'),
  E('regular', 'sleep', 1, 'moderate', 'medium', ['phillips2017'], 'Irregular sleepers had body clocks running later (melatonin rose later) and dimmer days.'),
  E('regular', 'mental', 1, 'moderate', 'small', ['fang2021'], 'Bedtimes and wake times that varied from day to day went with more depressive symptoms, about as much as short sleep did.'),
  E('regular', 'brain', 1, 'moderate', 'small', ['phillips2017'], 'Students with more regular sleep got better grades (r = 0.37).'),
  E('regular', 'fat', -1, 'moderate', 'small', ['roenneberg2012'], 'Each hour of gap between workday and weekend sleep times went with a higher BMI.'),
  // stress
  E('stress', 'sleep', -1, 'moderate', 'medium', ['linton2004'], 'A stressful job doubled the odds of developing sleep problems within a year.'),
  E('stress', 'health', -1, 'moderate', 'small', ['kivimaki2012'], 'Job strain raised the risk of heart disease by 23% across 197,000 workers.'),
  E('stress', 'mood', -1, 'reasoned', null, [], 'Stress that does not let up wears mood down.'),
  // the body
  E('cravings', 'fat', 1, 'moderate', 'medium', ['hall2019'], 'Eating past your needs shows up fast: 0.9 kg in two weeks.'),
  E('fat', 'metabolic', -1, 'strong', 'large', ['knowler2002'], 'Losing 7% of body weight, with 150 minutes of activity a week, cut new diabetes by 58%.'),
  E('metabolic', 'health', 1, 'strong', 'large', ['afshin2019'], 'Most diet-linked deaths were heart disease and diabetes, the diseases of poor metabolic health.'),
  E('metabolic', 'brain', 1, 'moderate', 'small', ['livingston2024'], 'High blood pressure, diabetes and high LDL cholesterol are among the 14 dementia risks.'),
  E('fitness', 'health', 1, 'moderate', 'large', ['mandsager2018'], 'Fitter people lived longer with no upper limit; low fitness carried as much risk as smoking.'),
  E('muscle', 'health', 1, 'moderate', 'medium', ['leong2015'], 'Each 5 kg less grip strength went with a 16% higher risk of death, a stronger sign than blood pressure.'),
  // how you are, into your life
  E('energy', 'work', 1, 'reasoned', null, [], 'Energy is what the day’s work draws on.'),
  E('focus', 'work', 1, 'reasoned', null, [], 'Skilled work runs on attention.'),
  E('focus', 'brain', 1, 'reasoned', null, [], 'What you attend to is what you can learn.'),
  E('mood', 'work', 1, 'moderate', 'small', ['lyubomirsky2005'], 'Happier people go on to do better at work: good mood tends to come before success, not only after it.'),
  E('mood', 'relations', 1, 'moderate', 'small', ['lyubomirsky2005'], 'The same review found happier people have more friends and steadier relationships.'),
  E('mood', 'mental', 1, 'reasoned', null, [], 'Low mood that lasts is how depression begins.'),
  E('mood', 'satisfaction', 1, 'reasoned', null, [], 'How your days feel adds up to how your life feels.'),
  E('mental', 'work', 1, 'moderate', 'medium', ['chisholm2016'], 'Treating depression and anxiety returns about $4 for every $1, in health and in the ability to work.'),
]

export const SURE_WORD = {strong: 'Strong evidence', moderate: 'Moderate evidence', emerging: 'Early evidence', reasoned: 'Reasoned'}
export const SIZE_WORD = {small: 'small effect', medium: 'medium effect', large: 'large effect'}
const SURE_W = {strong: 1, moderate: 0.7, emerging: 0.4, reasoned: 0.3}
const SIZE_W = {small: 0.6, medium: 1, large: 1.4}
const BAD = new Set(NODES.filter(n => n.bad).map(n => n.id))

/** Does a link help: more of `a` makes `b` better (higher, or lower where `b` is bad when high)? */
export const helps = e => e.sign * (BAD.has(e.b) ? -1 : 1) > 0
/** The verb for a link: helps or harms, or lowers or raises where its target is bad when high. */
export const verbOf = e => (BAD.has(e.b) ? (e.sign < 0 ? 'lowers' : 'raises') : helps(e) ? 'helps' : 'harms')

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

// what each goal makes matter more, by node
const GOAL_NODES = {
  career: ['work', 'focus'], mind: ['brain', 'focus'], sleep: ['sleep', 'regular'], mood: ['mood', 'mental'], social: ['relations'],
  fitness: ['fitness', 'health', 'energy'], lean: ['fat', 'cravings'], muscle: ['muscle'], strength: ['muscle'],
}

// the goals you can set the map around: your life on the right, and the states people most often
// aim at in the middle
export const GOAL_IDS = ['work', 'health', 'mental', 'brain', 'relations', 'satisfaction', 'energy', 'fat', 'muscle', 'fitness', 'sleep', 'mood', 'focus', 'stress']
// the map goal an objective from the start stands for
const GOAL_OF = {career: 'work', mind: 'brain', sleep: 'sleep', mood: 'mood', social: 'relations', fitness: 'fitness', lean: 'fat', muscle: 'muscle', strength: 'muscle'}
/** The goal the map is set around: the one chosen, else the first objective's, else health. */
// how a goal reads in a sentence: "for your goal of a leaner body"
export const GOAL_T = {work: 'work and career', health: 'health and lifespan', mental: 'mental health', brain: 'learning and memory', relations: 'relationships',
  satisfaction: 'life satisfaction', energy: 'more energy', fat: 'a leaner body', muscle: 'more muscle', fitness: 'fitness', sleep: 'better sleep', mood: 'a better mood', focus: 'focus', stress: 'less stress'}
export const goalOf = (goal, goals = []) => (GOAL_IDS.includes(goal) ? goal : GOAL_OF[(goals || [])[0]] || 'health')

const Q = q => LIFE_QS.find(x => x.id === q)
const answerT = (q, v) => { const o = Q(q) && Q(q).o.find(([id]) => id === v); return o ? o[1] : '' }

/** The graph for one person. `life` the habit answers, `goals` their objectives (ranked), `seen`
    the links in their own logs: [{a, b, txt, sign?}] by node id (sign -1 where the habit's good
    side is less of it: no drinks, no late caffeine, phone down, a calm day).
    → {nodes: [{id, layer, s, t, area, pull, said, ask, goal, w}], edges: [{...EDGE, help, verb, seen?}], lever: {id, said, why} | null} */
export function lifeModel({life = {}, goals = [], seen = [], goal = ''} = {}) {
  const gl = Array.isArray(goals) ? goals : []
  const target = goalOf(goal, gl)
  // how much each node matters: 1, plus for each goal that names it (the first goal most);
  // health and lifespan underlie every other goal, so it starts at 2
  const matter = {health: 2}
  gl.forEach((g, i) => { for (const id of GOAL_NODES[g] || []) matter[id] = (matter[id] || 1) + (i === 0 ? 1.2 : 0.7) })
  // the goal you set counts most of all
  matter[target] = (matter[target] || 1) + 2
  const nodes = []
  for (const n of NODES) {
    const v = n.habit ? life[n.habit] : undefined
    const pull = v !== undefined && PULL[n.habit] ? PULL[n.habit][v] : 0
    if (pull === null) continue
    if (v === undefined && OFF_UNLESS_SAID.has(n.habit)) continue
    nodes.push(Object.assign({}, n, {pull, ans: v, said: v !== undefined ? answerT(n.habit, v) : '', ask: n.habit ? Q(n.habit).t : '', goal: n.id === target || gl.some(g => (GOAL_NODES[g] || []).includes(n.id)), target: n.id === target, w: matter[n.id] || 1}))
  }
  const on = new Set(nodes.map(n => n.id))
  const edges = EDGES.filter(e => on.has(e.a) && on.has(e.b)).map(e => Object.assign({}, e))
  for (const s of seen) {
    const e = edges.find(x => x.a === s.a && x.b === s.b)
    if (e) { if (!e.seen) { e.seen = s.txt; e.seenN = s.n || 0 } continue }
    if (on.has(s.a) && on.has(s.b)) edges.push({a: s.a, b: s.b, sign: s.sign || 1, sure: 'yours', size: null, src: [], t: 'Not one of the research links, but your own logs show it.', seen: s.txt, seenN: s.n || 0})
  }
  for (const e of edges) { e.help = helps(e); e.verb = verbOf(e) }
  // reach: how much a node matters, itself and through what it feeds, two steps on
  const W = Object.fromEntries(nodes.map(n => [n.id, n.w]))
  const out = id => edges.filter(e => e.a === id)
  const reach = (id, depth = 0) => out(id).reduce((s, e) => s + (SURE_W[e.sure] || 0.5) * (SIZE_W[e.size] || 0.6) * (W[e.b] + (depth < 1 ? 0.5 * reach(e.b, depth + 1) : 0)), 0)
  // the biggest lever: a habit pulling the wrong way, weighted by its reach (seen links count double)
  let lever = null
  // a habit whose answer looks fine but whose logs show it pulling the wrong way
  for (const n of nodes) if (n.pull >= 0 && edges.some(e => e.a === n.id && e.seen)) n.logs = true
  // how strongly each node reaches the goal: every route there, link by link (sure × size), each
  // step on worth 0.6 of the last, three steps deep; and the best single route, to say how
  const outOf = id => edges.filter(x => x.a === id)
  const wE = e => (SURE_W[e.sure] || 0.5) * (SIZE_W[e.size] || 0.6)
  const flow = (id, depth, path) => outOf(id).reduce((sum, e) => {
    if (path.includes(e.b)) return sum
    if (e.b === target) return sum + wE(e)
    return depth > 1 ? sum + wE(e) * 0.6 * flow(e.b, depth - 1, path.concat(e.b)) : sum
  }, 0)
  const route = (id, depth, path) => {
    let bestR = null
    for (const e of outOf(id)) {
      if (path.includes(e.b)) continue
      const r = e.b === target ? {score: wE(e), via: path.concat(e.b)} : depth > 1 ? route(e.b, depth - 1, path.concat(e.b)) : null
      const sc = r ? (e.b === target ? r.score : wE(e) * 0.6 * r.score) : 0
      if (r && (!bestR || sc > bestR.score)) bestR = {score: sc, via: e.b === target ? r.via : r.via}
    }
    return bestR
  }
  for (const n of nodes) {
    if (n.id === target) continue
    const f = flow(n.id, 3, [n.id])
    if (f > 0) { n.toGoal = f; const r = route(n.id, 3, [n.id]); n.goalVia = r ? r.via : null }
  }
  // the biggest lever: the habit pulling the wrong way that reaches your goal hardest; where none
  // reaches it, the one that reaches most of your life
  let forGoal = false
  for (const n of nodes) {
    if (n.layer === 'feel' && n.id !== 'sleep') continue
    const own0 = edges.filter(e => e.a === n.id && e.seen).length
    const logN0 = Math.max(0, ...edges.filter(e => e.a === n.id && e.seen).map(e => e.seenN || 8))
    const drag0 = n.pull < 0 ? -n.pull : own0 > 0 ? 0.75 * Math.min(1, logN0 / 8) : 0
    if (!drag0 || !n.toGoal) continue
    const score = drag0 * n.toGoal * (1 + own0)
    if (!lever || score > lever.score) { lever = {id: n.id, score, basis: n.pull < 0 ? 'answer' : 'logs'}; forGoal = true }
  }
  for (const n of nodes) {
    if (forGoal) break
    if (n.layer === 'feel' && n.id !== 'sleep') continue
    const own = edges.filter(e => e.a === n.id && e.seen).length
    // the answer's pull, or, where the answer looks fine but the logs show the habit pulling the
    // wrong way, a pull from the logs
    // (as strong as the logs are: three quarters of a step at 8 times or more)
    const logN = Math.max(0, ...edges.filter(e => e.a === n.id && e.seen).map(e => e.seenN || 8))
    const drag = n.pull < 0 ? -n.pull : own > 0 ? 0.75 * Math.min(1, logN / 8) : 0
    if (!drag) continue
    const score = drag * reach(n.id) * (1 + own)
    if (!lever || score > lever.score) lever = {id: n.id, score, basis: n.pull < 0 ? 'answer' : 'logs'}
  }
  // daily smoking is the lever whenever it is there: stopping is the largest single health gain in
  // the research, about ten years of life (doll2004), more than any other habit here can give
  if (life.smoke === 'daily') lever = {id: 'smoke', score: Infinity, basis: 'answer'}
  if (lever) {
    const n = nodes.find(x => x.id === lever.id)
    // what improving it would move, as the What if does
    const w = whatIf({nodes, edges}, n.id)
    const names = w.changes.slice(0, 3).map(c => nodes.find(x => x.id === c.id).s.toLowerCase())
    const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0] || ''
    const moves = `Improving it would move ${w.changes.length} parts of your life, most of all your ${list}${w.strong ? ', on strong evidence' : ''}.`
    const G = nodes.find(x => x.id === target)
    const route = n.goalVia && n.goalVia.length > 2 ? ` through your ${n.goalVia.slice(1, -1).map(id => nodes.find(x => x.id === id).s.toLowerCase()).join(' and ')}` : ' directly'
    const forIt = forGoal && G ? `For your goal of ${GOAL_T[G.id] || G.s.toLowerCase()}, start here: it reaches it${route}. ` : ''
    lever = {id: n.id, basis: lever.basis, forGoal, said: lever.basis === 'answer' ? n.said : '', why: n.id === 'smoke' && life.smoke === 'daily'
      ? `Stopping is the largest single health gain in the research, and it would move your ${list} too.`
      : (lever.basis === 'logs' ? 'Your answer looks fine, but your logs show it pulling the wrong way. ' : '') + forIt + moves}
  }
  const G = nodes.find(x => x.id === target)
  return {nodes, edges, lever, goal: G ? {id: G.id, s: G.s, t: G.t} : null}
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

/* ---------- what if, and chains ---------- */

// what improving a habit does to its links: 'more' strengthens what it helps (more sleep, more
// cardio), 'less' weakens what it harms (less alcohol, fewer late screens), 'time' only moves it
// (caffeine in the morning keeps the focus and drops the cost to sleep)
const IMPROVE = {alcohol: 'less', smoke: 'less', screens: 'less', stress: 'less', caffeine: 'time'}
const wOf = e => (SURE_W[e.sure] || 0.5) * (SIZE_W[e.size] || 0.6)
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

/** What changes if one habit gets better: the parts of life it moves, how much (0–1+, by how sure
    and how big each link is, half again for each step on), and the chain each came through.
    `step` is how far the habit moves (the gain in pull, at least 1).
    → {id, changes: [{id, amount, word, via: [ids]}], strong: boolean} */
export function whatIf(g, id, step = 1) {
  const node = g.nodes.find(n => n.id === id)
  if (!node) return {id, changes: [], strong: false}
  const mode = IMPROVE[id] || 'more'
  const got = {}, via = {}, sure = {}
  const first = g.edges.filter(e => e.a === id && (mode === 'more' ? true : !e.help))
  for (const e of first) {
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
  // words relative to the biggest change: the top third "a lot", then "clearly", then "a little"
  const changes = Object.entries(got).map(([b, amount]) => ({id: b, amount: amount / top, word: AMOUNT_WORD(amount / top), via: via[b], strong: sure[b] === 'strong'}))
    .sort((a, b) => b.amount - a.amount)
  return {id, changes, strong: changes.some(c => c.strong && c.via.length === 2)}
}

// grades from surest to least sure; a chain is as sure as its least sure link
const GRADE = ['strong', 'moderate', 'emerging', 'reasoned', 'yours']
/** The strongest chains into one node from habits pulling the wrong way (or from every habit,
    `all`): [{nodes: [ids], score, sure: the least sure grade along it}], best first, one per
    starting habit. */
export function chainsInto(g, target, {all = false, max = 3} = {}) {
  const byId = Object.fromEntries(g.nodes.map(n => [n.id, n]))
  const into = id => g.edges.filter(e => e.b === id)
  const out = []
  const walk = (id, path, score, strong) => {
    for (const e of into(id)) {
      if (path.includes(e.a)) continue
      const s = score * wOf(e), p = [e.a].concat(path), st = GRADE.indexOf(e.sure) > GRADE.indexOf(strong) ? e.sure : strong
      const A = byId[e.a], drag = A ? (A.pull < 0 ? -A.pull : A.logs ? 0.75 : 0) : 0
      if (A && A.layer === 'do' && (all || drag)) out.push({nodes: p, score: s * (drag || 1), sure: st})
      // sleep and stress are habits too, when answered or logged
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
  return g.edges.filter(e => e.a === id && e.sure !== 'reasoned' && byId[e.b])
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
  breakfast: 'food', lunch: 'food', dinner: 'food', snack: 'food', snack2: 'food', pre: 'food', wind: 'sleep', bed: 'regular', sleep: 'sleep',
}
const STEP_AREA = {fuel: 'food', train: 'strength', sleep: 'sleep', learning: 'learn', ai: 'learn', people: 'people', mood: 'unwind', leisure: 'light', career: 'work', direction: 'work', focus: 'work', week: 'work'}
/** The node of the map a step of the day belongs to, or null. */
export const stepNode = x => (x ? STEP_ID[x.id] || STEP_AREA[x.show || x.area] || null : null)
/** What a step of the day feeds on the map, as short labels: a habit's top links, or the part of
    life itself for work on a goal. */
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

/** The map cut down to your goal: the habits that reach it most for you (by how strongly they
    reach it, more for the ones pulling the wrong way, the lever always in), the parts of how you
    are they reach it through, and only the links along those routes. For the goal view, where the
    whole map is too much to read.
    → {goal, habits: [node], states: [node], edges: [edge], lever} | null */
export function goalView(g, {habits = 6, states = 4} = {}) {
  const target = g.goal && g.goal.id
  const G = target && g.nodes.find(n => n.id === target)
  if (!G) return null
  const lever = g.lever && g.lever.id
  // the habits: what you do, ranked by how strongly it reaches the goal for you
  const weight = n => (n.toGoal || 0) * (1 + Math.max(0, -n.pull) + (n.logs ? 0.75 : 0)) + (n.id === lever ? 100 : 0)
  const H = g.nodes.filter(n => n.layer === 'do' && n.toGoal > 0).sort((a, b) => weight(b) - weight(a)).slice(0, habits)
  // the states: the parts of how you are (and of your life) the habits' best routes pass through,
  // and the ones that feed the goal directly, strongest first
  const onRoute = new Set(H.flatMap(n => (n.goalVia || []).slice(1, -1)))
  if (lever) { const L = g.nodes.find(n => n.id === lever); if (L && L.layer !== 'do') onRoute.add(L.id); for (const id of (L && L.goalVia) || []) if (id !== lever && id !== target) onRoute.add(id) }
  const S = g.nodes.filter(n => n.layer !== 'do' && n.id !== target && (onRoute.has(n.id) || g.edges.some(e => e.a === n.id && e.b === target && e.sure !== 'reasoned')))
    .sort((a, b) => (onRoute.has(b.id) - onRoute.has(a.id)) || ((b.toGoal || 0) - (a.toGoal || 0))).slice(0, Math.max(states, [...onRoute].length))
  const on = new Set([...H, ...S].map(n => n.id).concat(target))
  const sIds = new Set(S.map(n => n.id))
  // the links: a habit's links into the states or the goal, the states' links on toward the goal
  const edges = g.edges.filter(e => on.has(e.a) && on.has(e.b) && e.b !== e.a && (
    (H.some(n => n.id === e.a) && (sIds.has(e.b) || e.b === target)) ||
    (sIds.has(e.a) && (e.b === target || (sIds.has(e.b) && (g.nodes.find(n => n.id === e.b).toGoal || 0) > 0)))))
  return {goal: G, habits: H, states: S, edges, lever}
}

/** The links along a node's best route to the goal, in order: [edge] (empty when it has none). */
export function routeEdges(g, id) {
  const n = g.nodes.find(x => x.id === id)
  const via = (n && n.goalVia) || []
  return via.slice(1).map((b, i) => g.edges.find(e => e.a === via[i] && e.b === b)).filter(Boolean)
}
