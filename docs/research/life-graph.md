# The life graph: what the research says

Home's **Your life** graph is a causal map of a human life, built from research on how people live.
It does not start from what the app tracks.

The first version leaned on the app's own areas: deep work, study technique, a career-first right
column. This version starts from the pillars of lifestyle medicine:

- what you eat;
- how you move;
- sleep;
- stress and rest;
- risky substances;
- social connection.

It adds the other modifiable risks the big studies keep finding: daylight and nature, screens,
learning and purpose. It follows each one as far as the evidence goes. That is why food reaches 8
parts of life and sleep reaches 11.

The graph has three columns:

- **What you do (15).** Food quality, protein, water, alcohol, smoking, caffeine, phone and screens,
  daylight and nature, switching off, time with people, purpose, learning, daily movement, cardio,
  strength training.
- **How you are (10).** Hunger and cravings, body fat, metabolic health (blood sugar and blood
  pressure), sleep, energy, stress, mood, focus, cardio fitness, muscle and strength.
- **Your life (6).** Health and lifespan, mental health, learning and memory (brain health), work,
  relationships, life satisfaction.

There are 80 links from 62 sources. Each link says four things:

- whether it helps or harms;
- how sure the research is;
- how big the effect is;
- where it comes from.

Three nodes are worse when higher: stress, cravings and body fat. A link that **lowers** one of
them helps, and the graph says "lowers" or "raises" for them.

The model lives in `frontend/src/peak/lifemodel.js`. The person is laid over it by `lifeGraph()` in
`peak/domains.js`, and the view is `components/peak/LifeGraph.jsx`.

## Grades

| Grade | Meaning |
|---|---|
| Strong | Consistent meta-analyses of experiments or trials, or a large randomised trial |
| Moderate | Large observational studies, or smaller trials |
| Early | One small trial, or mixed results |
| Reasoned | Follows from the links around it; not measured as one link. Drawn dotted, with no source (9 of 80) |
| Your logs | Not a research link, but your own logs show it (counted in `domainMoves`) |

The **size** (small, medium, large) is the effect where the research gives one. The grade is how
sure the research is that the effect exists; the size is how much it matters if it does.

## What you eat

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Food → Health | Strong, large | 11 million deaths in 2017 were attributed to diet (95% UI 10–12 million). High sodium, low whole grains and low fruit made up over half. In many countries poor diet causes more deaths than tobacco. | Afshin et al. 2019, *Lancet* (GBD) ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6899507)) |
| Food → Metabolic health | Strong, medium | A diet rich in fruit, vegetables and low-fat dairy lowered blood pressure by 5.5/3.0 mmHg in 8 weeks, and by 11.6/5.3 in people with hypertension. Randomised, 459 adults, with weight and sodium held constant. | Appel et al. 1997, *NEJM* (DASH) ([PubMed](https://pubmed.ncbi.nlm.nih.gov/9099655/)) |
| Food → Cravings (lowers) | Moderate, large | People ate 508 kcal a day more on ultra-processed food than on unprocessed food, with matched meals offered. They also ate faster. | Hall et al. 2019, *Cell Metab* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/31105044/)) |
| Food → Body fat (lowers) | Moderate, medium | People gained 0.9 kg in two weeks on ultra-processed food and lost 0.9 kg on unprocessed food. | Hall et al. 2019 |
| Food → Mental health | Moderate, medium | People who followed a Mediterranean diet most closely had a 33% lower risk of depression (20 longitudinal studies). In a trial, 32% remitted against 8%. | Lassale et al. 2019, *Mol Psychiatry* ([UCL](https://www.ucl.ac.uk/news/news-articles/0918/290918_diet_depression)); Jacka et al. 2017 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/28137247/)) |
| Food → Sleep | Early, small | More fibre predicted more slow-wave sleep. Saturated fat predicted less, and sugar predicted more arousals. 26 adults, controlled feeding. | St-Onge et al. 2016, *J Clin Sleep Med* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/26156950/)) |
| Food → Learning and memory | Moderate, small | A Mediterranean diet with olive oil or nuts improved some cognitive scores against a control diet, whose cognition declined. Randomised (PREDIMED), 447 adults, median 4.1 years. | Valls-Pedret et al. 2015, *JAMA Intern Med* ([UB](https://diposit.ub.edu/dspace/handle/2445/118935)) |
| Food → Life satisfaction | Moderate, small | Life satisfaction rose by up to 0.24 points with 8 more portions of fruit and veg a day, as much as moving from unemployment to a job. Gains came within 24 months. Panel of 12,000 adults. | Mujcic & Oswald 2016, *AJPH* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/27400354/)) |
| Protein → Muscle | Strong, medium | Protein added to training gains in muscle up to about 1.6 g/kg a day. 49 trials. | Morton et al. 2018, *BJSM* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/28698222/)) |
| Protein → Cravings (lowers) | Moderate, medium | At 30% protein, people ate 441 kcal a day less without trying and lost 3.7 kg of fat in 12 weeks. 19 adults. | Weigle et al. 2005, *AJCN* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/16002798/)) |
| Water → Focus | Early, small | From about 2% of body mass lost as water, attention and complex tasks were impaired; simple reactions held up. | Wittbrodt & Millard-Stafford 2018 ([Georgia Tech](https://news.gatech.edu/news/2018/07/16/we-get-parched-cognition-can-sputter-dehydration-study-says)) |

## Alcohol, smoking, caffeine

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Alcohol → Sleep | Strong, medium | REM sleep was disrupted from about two drinks, more with each one. | Gardiner et al. 2025, *Sleep Med Rev* ([Monash](https://research.monash.edu/en/publications/the-effect-of-alcohol-on-subsequent-sleep-in-healthy-adults-a-sys/)) |
| Alcohol → Health | Moderate, medium | Low-volume drinking did not lower the risk of death (RR 0.93, not significant). Risk rose from 45 g a day (RR 1.19). 107 cohorts, 4.8 million people. | Zhao et al. 2023, *JAMA Netw Open* ([JAMA](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2802963)) |
| Alcohol → Learning and memory | Moderate, small | Lower brain volume was already visible at one to two units a day, and grew with intake. 36,678 adults, cross-sectional. | Daviet et al. 2022, *Nat Commun* ([Nature](https://www.nature.com/articles/s41467-022-28735-5)) |
| Alcohol → Mental health | Moderate, medium | Alcohol use disorder and depression each roughly double the risk of the other (adjusted OR 1.03–4.21). | Boden & Fergusson 2011, *Addiction* ([BU summary](https://www.bu.edu/aodhealth/?p=622)) |
| Alcohol → Muscle | Early, medium | Alcohol after training cut muscle protein synthesis by 24% with protein, and by 37% with carbohydrate. 8 men. | Parr et al. 2014 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/24533082/)) |
| Smoking → Health | Strong, large | Continuing smokers died about 10 years earlier. Stopping at 30, 40, 50 or 60 gained about 10, 9, 6 or 3 years. | Doll et al. 2004, *BMJ* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC437139)) |
| Smoking → Mental health | Moderate, medium | People who quit had less anxiety (SMD −0.37) and depression (−0.25) than those who kept smoking. 26 studies. | Taylor et al. 2014, *BMJ* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/24524926/)) |
| Smoking → Learning and memory | Moderate, small | Smoking is one of 14 modifiable risks that together account for about 45% of dementia. | Livingston et al. 2024, *Lancet* Commission ([DOI](https://doi.org/10.1016/S0140-6736(24)01296-0)) |
| Smoking → Sleep | Moderate, small | Smokers took longer to fall asleep and slept more lightly. 6,400 adults. | Zhang et al. 2006 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/16829553/)) |
| Caffeine → Focus | Strong, medium | 40–300 mg improves attention and offsets some sleep loss. | McLellan et al. 2016 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/27612937/)) |
| Caffeine → Sleep | Strong, medium | Sleep fell by 45 min. A coffee should come at least 8.8 h before bed. 24 studies. | Gardiner et al. 2023 ([PubMed](https://www.pubmed.gov/36870101/)) |
| Caffeine → Health | Moderate, small | Three to four cups of coffee a day went with a 17% lower risk of death than none. Umbrella review of 218 meta-analyses, mostly observational. | Poole et al. 2017, *BMJ* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/29167102/)) |

## Screens, the outdoors, switching off

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Phone and screens → Sleep | Early, small | More light before bed went with taking longer to fall asleep. 59 adults. | Didikoglu et al. 2023, *PNAS* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10589638)) |
| Phone and screens → Focus | Early, medium | Blocking mobile internet for two weeks improved sustained attention and wellbeing. 467 adults randomised; about a quarter fully complied. | Castelo et al. 2025, *PNAS Nexus* ([OUP](https://academic.oup.com/pnasnexus/article/4/2/pgaf017/8016017)) |
| Phone and screens → Mood | Early, medium | Limiting social media to about 30 min a day for 3 weeks reduced loneliness and depression. 143 students. | Hunt et al. 2018 ([Penn](https://penntoday.upenn.edu/news/social-media-use-increases-depression-and-loneliness)) |
| Daylight → Mood, Sleep | Moderate, small | Each extra hour outdoors went with less depression and antidepressant use, easier waking and fewer insomnia symptoms. About 400,000 adults. | Burns et al. 2021 ([PubMed](https://www.pubmed.gov/34488088/)); Didikoglu et al. 2023 |
| Daylight and nature → Life satisfaction | Moderate, small | People with 120 minutes or more a week in nature reported better health and wellbeing; less than that showed no gain. 19,806 adults, cross-sectional. | White et al. 2019, *Sci Rep* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6565732)) |
| Switching off → Stress (lowers) | Moderate, small | Mindfulness programmes had small effects on anxiety (0.38) and depression (about 0.3). 47 trials, 3,515 people. | Goyal et al. 2014, *JAMA Intern Med* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/24395196/)) |
| Switching off → Sleep | Moderate, small | Mindfulness improved sleep quality against matched controls (0.33, then 0.54 at follow-up). 18 trials. | Rusch et al. 2019 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/30575050/)) |

## People, purpose, learning

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Time with people → Mood | Moderate, medium | More interaction went with greater wellbeing, by self-report and by observers rating recordings. | Sun, Harris & Vazire 2020 ([PubMed](https://www.pubmed.gov/31647273/)) |
| Time with people → Health | Moderate, large | Stronger relationships went with 50% higher odds of survival (OR 1.50). 148 studies. | Holt-Lunstad et al. 2010 ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2910600)) |
| Time with people → Life satisfaction | Moderate, large | Over 85 years, satisfaction with relationships at 50 predicted health at 80 better than cholesterol. Close relationships, more than money or fame, kept people happy. | Harvard Study of Adult Development ([Gazette](https://news.harvard.edu/gazette/story/2017/04/over-nearly-80-years-harvard-study-has-been-showing-how-to-live-a-healthy-and-happy-life/)) |
| Time with people → Learning and memory | Moderate, small | Social isolation is one of the 14 dementia risks. | Livingston et al. 2024 |
| Purpose → Health | Moderate, medium | People with the least purpose in life had 2.43 times the death rate of those with the most. 6,985 adults over 50. | Alimujiang et al. 2019, *JAMA Netw Open* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6632139/)) |
| Learning → Learning and memory | Moderate, medium | Less education is one of the 14 dementia risks; mental challenge builds a reserve against decline. | Livingston et al. 2024 |

## Movement and exercise

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Daily movement → Health | Moderate, medium | More steps went with lower risk of death, levelling off at 8,000–10,000 a day under 60. About 60–75 min a day of moderate activity offset the risk of 8 hours' sitting. | Paluch et al. 2022 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/35247352/)); Ekelund et al. 2016, *Lancet* ([Cambridge](https://www.cam.ac.uk/research/news/an-hour-of-moderate-exercise-a-day-enough-to-counter-health-risks-from-prolonged-sitting)) |
| Cardio → Fitness | Strong, large | Endurance training raised VO2max by about 4.9 ml/kg/min, and intervals a little more. 28 trials. | Milanović et al. 2015, *Sports Med* ([Springer](https://link.springer.com/10.1007/s40279-015-0365-0)) |
| Cardio → Mood | Strong, medium | Exercise treats depression; walking or jogging, yoga and strength training worked best. | Noetel et al. 2024, *BMJ* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10870815/)) |
| Cardio → Sleep | Strong, medium | Regular exercise had a moderate benefit for sleep quality. 66 studies. | Kredlow et al. 2015 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/25596964/)) |
| Cardio → Energy | Strong, small | Exercise training raised energy and lowered fatigue (Δ 0.37). 70 trials. | Puetz et al. 2006 ([2022 update](https://www.frontiersin.org/articles/10.3389/fpsyg.2022.907637/full)) |
| Cardio → Focus | Strong, small | One bout of exercise improved thinking a little (SMD 0.33). | Meta-review, *Psych Bull* 2025 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/39883421/)) |
| Cardio → Metabolic health | Strong, medium | Endurance training lowered blood pressure (93 trials). 150 min a week of activity plus diet cut new diabetes by 58% against placebo (3,234 adults). | Cornelissen & Smart 2013 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/23525435/)); Knowler et al. 2002, *NEJM* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/11832527/)) |
| Cardio → Learning and memory | Early, small | A year of aerobic exercise grew the hippocampus by about 2% in 120 older adults. The memory gain is disputed. | Erickson et al. 2011, *PNAS* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3041121)) |
| Strength → Muscle | Strong, large | Resistance training builds muscle and strength, more with protein. | Morton et al. 2018 |
| Strength → Mental health | Strong, medium | Resistance training reduced depressive symptoms (Δ 0.66) whatever the volume. 33 trials. | Gordon et al. 2018, *JAMA Psychiatry* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/29800984/)) |
| Strength → Health | Moderate, small | Muscle-strengthening activity went with a 10–17% lower risk of death, most at 30–60 min a week. | Momma et al. 2022 ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9209691/)) |
| Strength → Metabolic health | Moderate, small | Dynamic resistance training lowered blood pressure. | Cornelissen & Smart 2013 |

## Sleep and stress

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Sleep → Focus, Energy | Strong, large | Two weeks of 6-hour nights impaired attention as much as two nights without sleep, and people barely noticed. | Van Dongen et al. 2003 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/12683469/)) |
| Sleep → Mood; Sleep → Stress (lowers) | Strong, medium | Sleep loss lowered positive mood (SMD −0.27 to −1.14) and raised anxiety (0.57–0.63). 154 studies. | Palmer et al. 2024 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/38127505/)) |
| Sleep → Cravings (lowers) | Strong, medium | After short nights people ate 385 kcal more the next day. 11 trials. | Al Khatib et al. 2017 ([Nature](https://www.nature.com/articles/ejcn2016201)) |
| Sleep → Metabolic health | Moderate, medium | Six nights of 4 h lowered glucose tolerance and insulin release by about 30%. 11 men. | Spiegel et al. 1999, *Lancet* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/10543671/)) |
| Sleep → Muscle | Moderate, medium | One night without sleep cut muscle protein synthesis 18%; a week of 5 h nights lowered testosterone 10–15%. | Lamon et al. 2021 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/33400856/)); Leproult & Van Cauter 2011 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/21632481/)) |
| Sleep → Learning and memory | Strong, small | Losing sleep after learning impaired memory (g = 0.28). | Newbury et al. 2021 ([PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8893218/)) |
| Sleep → Health | Moderate, medium | Regular sleep went with a 20–48% lower risk of death, more than sleep length did. 60,977 adults. | Windred et al. 2024 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/37995126/)) |
| Sleep → Work | Moderate, medium | Insufficient sleep costs the US about 1.23 million working days a year through absence and lower productivity. | Hafner et al. 2017, RAND ([RAND](https://www.rand.org/pubs/research_reports/RR1791.html)) |
| Sleep → Relationships | Early, small | After poor nights couples had more conflict and less empathic accuracy. | Gordon & Chen 2014 ([Berkeley](https://news.berkeley.edu/2013/07/08/sleep-fights/)) |
| Stress → Sleep | Moderate, medium | A poor psychosocial work environment doubled the risk of a new sleep problem within a year. | Linton 2004 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/15125800/)) |
| Stress → Health | Moderate, small | Job strain raised the risk of coronary heart disease (HR 1.23). 197,473 workers. | Kivimäki et al. 2012, *Lancet* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3486012)) |

## The body, and into your life

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Cravings → Body fat | Moderate, medium | Eating past your needs showed up as 0.9 kg in two weeks. | Hall et al. 2019 |
| Body fat → Metabolic health | Strong, large | 7% weight loss with 150 min of activity a week cut new diabetes by 58%. | Knowler et al. 2002 |
| Metabolic health → Health | Strong, large | Most diet-related deaths were cardiovascular (10 million) and diabetes. | Afshin et al. 2019 |
| Metabolic health → Learning and memory | Moderate, small | Hypertension, diabetes and high LDL are among the 14 dementia risks. | Livingston et al. 2024 |
| Fitness → Health | Moderate, large | Higher fitness went with lower risk of death with no upper limit (elite vs low: HR 0.20). | Mandsager et al. 2018 ([JAMA](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2707428)) |
| Muscle → Health | Moderate, medium | Each 5 kg lower grip strength: HR 1.16 for death, a stronger predictor than systolic blood pressure. 139,691 adults. | Leong et al. 2015, *Lancet* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/25982160/)) |
| Mood → Work, Relationships | Moderate, small | Positive mood tends to come before success at work and in relationships. 225 studies. | Lyubomirsky et al. 2005 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/16351326/)) |
| Mental health → Work | Moderate, medium | Treating depression and anxiety returns about $4 per $1 in health and ability to work. | Chisholm et al. 2016, *Lancet Psychiatry* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/27083119/)) |
| Reasoned links | Reasoned | Time with people → Relationships; Purpose → Life satisfaction; Learning → Work; Stress → Mood; Energy → Work; Focus → Work and Learning and memory; Mood → Mental health and Life satisfaction. | n/a |

## How the person is laid over it

**Habit answers.** Setup asks 16 questions in five groups. Each answer sets how hard that habit
pulls:

| Pull | Answers |
|---|---|
| −3 | Daily smoking |
| −2 | Sleep under 6 h; 15+ drinks a week; evening caffeine; high stress on most days |
| −1 | Takeaway or packaged food; under 1 L of water; sometimes smoking; 8–14 drinks; afternoon caffeine; mostly sitting; no cardio; no strength training; 6–7 h sleep; rarely switching off; phone in bed most nights; under 30 min of daylight; rarely seeing people; rarely learning; days rarely meaningful |
| +1 | The best answer to each question |
| Not drawn | Never smoked or not answered; no alcohol; no caffeine |

**Goals.** Each goal raises the weight of the outcomes it names. Health starts at 2, since it
underlies every other goal.

**Your logs.** Links your last eight weeks show are drawn in gold, with your numbers. The app's
training maps to Strength, and a calm day to Stress.

**The biggest lever.** This is the habit pulling the wrong way whose reach is largest. Each link
counts by how sure it is, how big it is and how much its target matters to you, plus half of what
that target reaches. A link your logs show doubles it. The one fixed rule: daily smoking is always
the lever.

Because food reaches so much, mostly takeaway or packaged food becomes the lever when the rest is
fine. The sample person's lever is sleep, from his logs; see below.

## What you can do with it

- **What if.** Pick a habit and the map follows its links:
  - Improving a habit strengthens what it helps (more sleep, more cardio). For alcohol, smoking,
    screens and stress, it weakens what they harm. For caffeine, only the timing changes.
  - Each node that gets better passes half of that on to what it reaches, two steps deep.
  - Changes are graded "a lot", "clearly" or "a little", relative to the biggest one.
- **Chains.** The strongest paths into a part of life from your habits pulling the wrong way, each
  as sure as its least sure link.
- **Your numbers.** Your last seven days of logs: hours slept, average energy and mood, days with
  daylight, drinks, and so on.
- **Answers against logs.** Where at least five days are logged and they point to a different
  answer (7.8 h a night against "6–7 h"), the map offers that answer.
- **Levers from logs.** A habit whose answer looks fine but whose logs show it pulling the wrong
  way still counts, at three quarters of a step. The sample person answered 7–8 h of sleep, but
  late nights were followed by a low-energy day 9 times out of 9. Sleep is his lever from the logs,
  which fits the research on regular sleep times (Windred 2024).

## Set around your goal

You choose a goal: one of the six parts of life, or energy, a leaner body, more muscle, fitness,
sleep, mood, focus or less stress.

- **How strongly each habit reaches it.** Every route to the goal counts, each link weighted by how
  sure and how big it is, and each step further on worth 0.6 of the last.
- **The biggest lever.** The habit pulling the wrong way that reaches the goal hardest. Different
  goals start in different places for the same person. One test profile gets:
  - food quality for health and for a leaner body;
  - strength training for more muscle;
  - time with people for relationships;
  - switching off for less stress.
- **When sleep comes first for every goal.** Someone sleeping 6–7 hours with everything else roughly
  fine starts with sleep whatever the goal, because sleep reaches almost everything.

Time with people → relationships is sourced now. It takes about 50 hours together to become casual
friends, 90 to become friends and 200 or more to become close
([Hall 2018](https://news.ku.edu/2018/03/06/study-reveals-number-hours-it-takes-make-friend)).

## Regular sleep times

Sleep times is a habit of its own, separate from how long you sleep:

- Regular sleep went with a 20–48% lower risk of death, more than sleep length did (Windred 2024).
- Irregular sleepers had later body clocks (melatonin rose later) and lower grades, r = 0.37
  (Phillips 2017, [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5468315)).
- Day-to-day variability in bed and wake times went with more depressive symptoms, about as much as
  short sleep (Fang 2021, [npj Digit Med](https://www.nature.com/articles/s41746-021-00400-z)).
- Each hour of "social jetlag" went with a higher BMI (Roenneberg 2012,
  [PubMed](https://pubmed.ncbi.nlm.nih.gov/22578422/)).

Sleep length's link to health is now the RAND figure: under 6 hours had a 13% higher mortality risk
than 7 or more (Hafner 2017).

## The habit builder

The map's biggest lever becomes the suggested habit (`peak/habit.js`). The builder follows the
research on how habits form:

- **About 66 days.** It took 66 days on average to become automatic, ranging from 18 to 254, and
  one missed day didn't undo progress (Lally 2010,
  [UCL](https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit)).
- **A when-then plan.** "When X, I will Y" plans had d = 0.65 across 94 studies (Gollwitzer &
  Sheeran 2006).
- **Sleep times move in steps.** The body clock follows about an hour a day at most, with morning
  light (Eastman & Burgess 2009, [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2829880)). The
  builder moves 15 minutes every two days.

## Limits

- **Observational links are not causal.** Many moderate links come from cohorts, including diet and
  depression, steps, social ties, purpose, coffee and alcohol and the brain.
- **The dementia-risk links come from one source.** Livingston's 45% assumes the risks are causal and
  could be removed. It is an estimate of what is preventable, not a proven effect.
- **Some figures come from small trials.** Alcohol and muscle (8 men), sleep and glucose (11 men),
  the ultra-processed diet trial (20 adults) and the protein appetite study (19 adults).
- **The graph explains; it doesn't diagnose.** Depression, insomnia, alcohol dependence or high blood
  pressure need a doctor.
