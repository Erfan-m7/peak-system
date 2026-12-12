# The life graph: what the research says

Home's **Your life** graph is a causal map. On the left is what you do; in the middle is how you
are; on the right is your life. Every link says four things:

- **Direction.** Helps or harms.
- **How sure the research is.** See the grades below.
- **How big the effect is.** Where the studies give a size.
- **Where it comes from.** The source.

The person is then laid over the map:

- **Habit answers.** The answers from the start (Setup step 3, or Settings › How you live) decide
  which habits are drawn and how hard each pulls. A habit you don't have, such as never smoking or
  no alcohol, isn't drawn.
- **Logs.** Your own logs mark the links you have seen yourself, in gold.
- **Goals.** Your goals decide which outcomes count most.

The model lives in `frontend/src/peak/lifemodel.js`. The person is laid over it by `lifeGraph()`
in `peak/domains.js`, and the view is `components/peak/LifeGraph.jsx`.

## Grades

| Grade | Meaning |
|---|---|
| Strong | Consistent meta-analyses of experiments or trials |
| Moderate | Large observational studies, or smaller trials |
| Early | One trial, or mixed results |
| Reasoned | Follows from the links around it; not measured as one link. Drawn dotted, with no source |
| Your logs | Not a research link, but your own logs show it (counted in `domainMoves`) |

The **size** (small, medium, large) is the effect where the research gives one. The grade is how
sure the research is that the effect exists; the size is how much it matters if it does.

## The links

### Sleep, the hub

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Sleep → Focus | Strong, large | Two weeks of 6-hour nights impaired attention as much as two nights without sleep, and people barely noticed. | Van Dongen et al. 2003, *Sleep* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/12683469/)) |
| Sleep → Energy | Strong, large | Sleepiness built up night after night under restriction. | Van Dongen et al. 2003 |
| Sleep → Mood | Strong, medium | Sleep loss lowered positive mood (SMD −0.27 to −1.14) and raised anxiety (0.57–0.63). 154 studies, 5,717 people. | Palmer et al. 2024, *Psychological Bulletin* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/38127505/)) |
| Sleep → Appetite | Strong, medium | Partial sleep loss raised next-day intake by 385 kcal (95% CI 252–517), mostly fat, with no rise in energy spent. | Al Khatib et al. 2017, *Eur J Clin Nutr* ([Nature](https://www.nature.com/articles/ejcn2016201)) |
| Sleep → Recovery | Moderate, medium | One night without sleep cut muscle protein synthesis by 18%, raised cortisol 21% and lowered testosterone 24%. A week of 5-hour nights lowered daytime testosterone 10–15%. | Lamon et al. 2021 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/33400856/)); Leproult & Van Cauter 2011, *JAMA* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/21632481/)) |
| Sleep → Learning | Strong, small | Losing sleep after learning impaired later memory (Hedges' g = 0.28). | Newbury et al. 2021, *Psychological Bulletin* ([PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8893218/)) |
| Sleep → Health | Moderate, medium | More regular sleep went with a 20–48% lower risk of death from any cause. Regularity predicted it better than sleep length. 60,977 people, observational. | Windred et al. 2024, *Sleep* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/37995126/)) |

### Caffeine, alcohol, smoking

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Caffeine → Focus (helps) | Strong, medium | 40–300 mg improves attention and offsets some of the effects of sleep loss. | McLellan et al. 2016, *Neurosci Biobehav Rev* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/27612937/)) |
| Caffeine → Sleep (harms) | Strong, medium | Total sleep fell by 45 min and sleep efficiency by 7%. A coffee should come at least 8.8 h before bed. 24 studies. | Gardiner et al. 2023, *Sleep Med Rev* ([PubMed](https://www.pubmed.gov/36870101/)) |
| Alcohol → Sleep | Strong, medium | REM sleep was disrupted from about two standard drinks (≤0.5 g/kg), more so at higher doses. | Gardiner et al. 2025, *Sleep Med Rev* ([Monash](https://research.monash.edu/en/publications/the-effect-of-alcohol-on-subsequent-sleep-in-healthy-adults-a-sys/)); Ebrahim et al. 2013 agrees at moderate and high doses |
| Alcohol → Recovery | Early, medium | Alcohol after training lowered muscle protein synthesis by 24% even when taken with protein (37% with carbohydrate). 8 men. | Parr et al. 2014, *PLoS One* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/24533082/)) |
| Alcohol → Health | Moderate, medium | Low-volume drinking did not lower the risk of death (RR 0.93, not significant). Risk rose at 45 g a day and above (RR 1.19, then 1.35). 107 cohorts, 4.8 million people. | Zhao et al. 2023, *JAMA Netw Open* ([JAMA](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2802963)) |
| Smoking → Health | Strong, large | Continuing smokers died about 10 years earlier. Stopping at 30, 40, 50 or 60 gained about 10, 9, 6 or 3 years. | Doll et al. 2004, *BMJ* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC437139)) |
| Smoking → Sleep | Moderate, small | Smoking was linked on its own to taking longer to fall asleep and to lighter sleep. 6,400 adults. | Zhang et al. 2006, Sleep Heart Health Study ([PubMed](https://pubmed.ncbi.nlm.nih.gov/16829553/)) |
| Smoking → Mood | Moderate, medium | People who quit had less anxiety (SMD −0.37) and depression (−0.25) than those who kept smoking, about as much as antidepressants. 26 studies, observational. | Taylor et al. 2014, *BMJ* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/24524926/)) |

### Light and screens

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Daylight → Mood | Moderate, small | Each extra hour outdoors went with lower odds of depression, less antidepressant use and less low mood. About 400,000 UK adults. | Burns et al. 2021, *J Affect Disord* ([PubMed](https://www.pubmed.gov/34488088/)) |
| Daylight → Sleep | Moderate, small | Daylight went with easier waking and fewer insomnia symptoms. Brighter light after waking reduced morning sleepiness. | Burns et al. 2021; Didikoglu et al. 2023, *PNAS* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10589638)) |
| Phone at night → Sleep | Early, small | More light before bed went with taking longer to fall asleep. 59 adults with light sensors. | Didikoglu et al. 2023 |
| Phone at night → Focus | Early, medium | Blocking mobile internet for two weeks improved sustained attention, mental health and wellbeing. 467 adults randomised, but only about a quarter fully complied. | Castelo et al. 2025, *PNAS Nexus* ([OUP](https://academic.oup.com/pnasnexus/article/4/2/pgaf017/8016017)) |

### Training, movement, food

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Training → Mood | Strong, medium | Exercise is an effective treatment for depression. Walking or jogging, yoga and strength training worked best. | Noetel et al. 2024, *BMJ* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10870815/)) |
| Training → Energy | Strong, small | Exercise training raised energy and lowered fatigue (Δ = 0.37). 70 trials. | Puetz et al. 2006, *Psychological Bulletin* (2022 update: [Frontiers](https://www.frontiersin.org/articles/10.3389/fpsyg.2022.907637/full)) |
| Training → Sleep | Strong, medium | Regular exercise had a moderate benefit for sleep quality and helped people fall asleep sooner. 66 studies. | Kredlow et al. 2015, *J Behav Med* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/25596964/)) |
| Training → Focus | Strong, small | A single bout of exercise improved thinking a little (mean SMD 0.33). | Meta-review of 30 meta-analyses, *Psychological Bulletin* 2025 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/39883421/)) |
| Training → Body | Strong, large | Resistance training builds muscle and strength, more with added protein. | Morton et al. 2018, *BJSM* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/28698222/)) |
| Training → Health | Moderate, small | Muscle-strengthening activity went with a 10–17% lower risk of death. The biggest drop was at 30–60 min a week. | Momma et al. 2022, *BJSM* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9209691/)) |
| Daily steps → Health | Moderate, medium | More steps went with lower risk of death, levelling off at 8,000–10,000 a day under 60 and 6,000–8,000 at 60 and over. 15 cohorts. | Paluch et al. 2022, *Lancet Public Health* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/35247352/)) |
| Protein → Body, Recovery | Strong, medium | Protein added to training gains in muscle, up to about 1.6 g/kg a day. Above that it added little. 49 trials. | Morton et al. 2018 |
| Food quality → Appetite | Moderate, large | On an ultra-processed diet people ate 508 kcal a day more than on an unprocessed one, with the same calories offered. Randomised, inpatient, 20 adults. | Hall et al. 2019, *Cell Metab* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/31105044/)) |
| Appetite → Body | Moderate, medium | Over the same two weeks people gained 0.9 kg on the ultra-processed diet and lost 0.9 kg on the unprocessed one. | Hall et al. 2019 |
| Food quality → Mood | Early, medium | A better diet helped moderate to severe depression: 32% remitted against 8%. 67 adults, 12 weeks. | Jacka et al. 2017, SMILES ([PubMed](https://pubmed.ncbi.nlm.nih.gov/28137247/)) |
| Body → Health | Moderate, large | Higher fitness went with lower risk of death with no upper limit (elite vs low: HR 0.20). Low fitness carried as much risk as smoking. | Mandsager et al. 2018, *JAMA Netw Open* ([JAMA](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2707428)) |

### People, study, work

| Link | Grade, size | Finding | Source |
|---|---|---|---|
| Time with people → Mood | Moderate, medium | More social interaction went with greater wellbeing in the moment, by self-report and by observers rating audio recordings. Naturalistic, not causal. | Sun, Harris & Vazire 2020, *JPSP* ([PubMed](https://www.pubmed.gov/31647273/)) |
| Time with people → Health | Moderate, large | Stronger social relationships went with 50% higher odds of survival (OR 1.50). 148 studies, 309,000 people. | Holt-Lunstad et al. 2010, *PLoS Med* ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2910600)) |
| How you study → Learning | Strong, large | Practice testing and spacing study out were the only two techniques rated high utility. Rereading and highlighting rated low. | Dunlosky et al. 2013, *PSPI* ([APS](https://www.psychologicalscience.org/journals/pspi/1529100612453266/)) |
| Deep work → Career | Early | Office workers switched task about every two minutes and took about 23 minutes to get back to interrupted work. | Mark et al., field studies (interview: [Gallup](https://news.gallup.com/businessjournal/23146/too-many-interruptions-work.aspx)) |
| Mood → Career, Relationships | Moderate, small | Positive mood tends to come before success at work, in friendships and in marriage, not only after it. 225 studies. | Lyubomirsky, King & Diener 2005, *Psychological Bulletin* ([PubMed](https://pubmed.ncbi.nlm.nih.gov/16351326/)) |
| Focus → Learning, Career; Energy → Career; Recovery → Body; Time with people → Relationships | Reasoned | These follow from the links above. They are drawn dotted and have no source. | n/a |

## How the person is laid over it

**Habit answers.** Each answer sets how hard that habit pulls:

| Pull | Answers |
|---|---|
| −3 | Daily smoking |
| −2 | Sleep under 6 h; 15+ drinks a week; caffeine in the evening |
| −1 | Sometimes smoking; 8–14 drinks; afternoon caffeine; 6–7 h of sleep; mostly sitting; mostly takeaway or packaged food; phone in bed most nights; under 30 min of daylight; rarely seeing people |
| +1 | Quit smoking; morning caffeine only; 8 h+ of sleep; on your feet; cooked meals; phone rarely in bed; over an hour of daylight; seeing people often |
| Not drawn | Never smoked, or the smoking question not answered; no alcohol; no caffeine |

**Goals.** Each goal raises the weight of the outcomes it names. Career raises Career and Focus;
Sharper mind raises Learning and Focus; a body goal raises Body, Recovery or Appetite; and so on.
Health starts at 2, since it underlies every other goal.

**Your logs.** The links your own last eight weeks show (`domainMoves`: a habit's bad side came at
least 3 times and the outcome was low on most of those days) are drawn in gold, with your numbers.
A link the logs show that isn't in the research set is added as "your logs".

**The biggest lever.** This is the habit pulling the wrong way whose reach is largest. Each link
counts by how sure it is, how big it is and how much its target matters to you, plus half of what
that target reaches in turn. A link seen in your logs doubles it. The one fixed rule: daily smoking
is always the lever, because stopping is the largest single health gain in this research (about ten
years of life). The sample person's lever is sleep (6–7 h on work nights), which reaches his focus,
health and energy.

## Limits

- **Observational links are not causal.** Several moderate links (sleep regularity, daylight,
  steps, social ties, fitness, alcohol and mortality) come from cohorts.
- **Some figures come from small trials.** Alcohol and recovery (8 men), sleep and testosterone
  (10 men) and the ultra-processed diet trial (20 adults) are tightly controlled but small.
- **Not everyone responds the same way.** Caffeine's half-life varies 2–10 h between people, so the
  8.8 h figure is a starting point.
- **The graph explains; it doesn't diagnose.** Clinical depression, insomnia or alcohol dependence
  need a doctor, not a habit graph.
