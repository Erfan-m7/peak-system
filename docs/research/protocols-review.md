# Protocols, reviewed: the popular protocols against the research

The app's Protocols page (`/protocols`, `frontend/src/peak/habit.js`) is an operating manual for
the body and the day. It was shaped by a review of Andrew Huberman's book *Protocols: An Operating
Manual for the Human Body* (2025).

The book itself was not available to read here. This review uses what is public about it:

- the publisher's description and the book's seven areas;
- third-party summaries;
- published reviews.

It then checks each of the book's best-known protocols against the primary research. Nothing in the
app reproduces the book's text. The protocols are written in the app's own words, with doses taken
from the studies themselves.

## The book in brief

- **What it is.** A guide built around "protocols": simple, repeatable actions grounded in how the
  body works.
- **Its seven areas.** Sleep, exercise, stress control, nutrition, light, focus, motivation and
  learning, and personal growth. ([Penguin](https://www.penguin.co.uk/books/460108/protocols-by-huberman-andrew/9781804949061))
- **Its best-known protocols.** Morning sunlight, caffeine timing, the physiological sigh, non-sleep
  deep rest, deliberate cold and heat, exercise and light schedules.
  ([summaries](https://www.supersummary.com/protocols/key-takeaways/))

**What the reviews praise.** The free, practical behavioural tools, and clear explanations of the
stress response. Readers rate it about 4.2/5
([Goodreads](https://www.goodreads.com/book/show/228986838-protocols)).

**What the reviews criticise.**

1. **False precision.** Doses and timings are often more precise than the research measured.
2. **No ranking.** There is no way to choose where to start, and no ranking of which few protocols
   matter most.
3. **Repetition.** It is best used as a reference rather than read cover to cover.

([review roundup](https://www.goodreads.com/book/show/214151287))

## How the app answers those criticisms

1. **Ranked for you.** The library is ordered by your life map (`docs/research/life-graph.md`):
   your biggest lever first, then the habits pulling the wrong way for you, so you know where to
   start.
2. **Doses as the research gives them.** Each protocol carries an evidence grade and its sources.
   Where a popular dose goes beyond the research, the protocol says so in a "Careful" note.
3. **Three at most.** A few protocols run at once, each built as a habit: a "when, then what" plan,
   days counted toward about 66, and no reset after a missed day. Many mark themselves from your
   logs.

## The protocols, checked

| Protocol | What the research shows | Grade in the app |
|---|---|---|
| **Morning daylight** | Morning light advances the body clock and cuts early sleepiness ([Didikoglu 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10589638)). More hours outdoors went with less depression and better sleep in about 400,000 adults ([Burns 2021](https://www.pubmed.gov/34488088/)). The exact minutes are a rule of thumb. | Moderate |
| **Delay caffeine 90–120 min after waking** | No trials support it. A sleep researcher says no studies show an optimal morning time ([Grandner](https://psychiatry.arizona.edu/node/1960)). | Not adopted. A caveat on the caffeine protocol says so |
| **Caffeine cut-off before bed** | Caffeine cost 45 minutes of sleep on average; a coffee should come at least 8.8 h before bed ([Gardiner 2023](https://www.pubmed.gov/36870101/)). | Strong: "Last caffeine 9 hours before bed" |
| **Physiological / cyclic sigh** | 5 minutes a day for a month improved mood more than mindfulness meditation. One randomised trial, 111 people ([Balban 2023](https://pubmed.ncbi.nlm.nih.gov/36630953/)). | Early |
| **Non-sleep deep rest (yoga nidra)** | Small trials and reviews suggest better sleep and less stress; no large trial yet ([integrative review](https://pubmed.ncbi.nlm.nih.gov/37489597/)). | Early |
| **Deliberate cold, 11 min a week** | The 11 minutes is what about seven experienced Danish winter swimmers already did. It wasn't prescribed or tested ([Søberg 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8561167)). Cold water after strength training blunted muscle and strength gains over 12 weeks ([Roberts 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4594298)). | Early, with both caveats. Not on the map |
| **Sauna** | Men using a sauna 4–7 times a week had lower cardiovascular and all-cause death rates over 20 years. Finnish men only, observational ([Laukkanen 2015](https://pubmed.ncbi.nlm.nih.gov/25705824/)). | Moderate, with the caveat. Not on the map |
| **Zone 2 and cardio** | Endurance training raises VO2max a lot ([Milanović 2015](https://link.springer.com/10.1007/s40279-015-0365-0)). Fitness predicts lifespan with no upper limit ([Mandsager 2018](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2707428)). | Strong: "Cardio 150 minutes a week" |
| **Resistance training** | 30–60 min a week went with a 10–17% lower risk of death ([Momma 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9209691/)). It eased depressive symptoms ([Gordon 2018](https://pubmed.ncbi.nlm.nih.gov/29800984/)). | Strong |
| **Time-restricted eating** | Over 12 months, an 8-hour eating window plus calorie restriction did no better than calorie restriction alone ([Liu 2022, NEJM](https://pubmed.ncbi.nlm.nih.gov/35443107/)). | Not adopted. Whole foods and protein are in the library instead |
| **Regular sleep and wake times** | Regularity predicted mortality better than sleep length ([Windred 2024](https://pubmed.ncbi.nlm.nih.gov/37995126/)). Shifting it works in steps of up to about an hour a day with morning light ([Eastman & Burgess 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC2829880)). | Moderate. The app moves 15 minutes every two days |
| **Learning: test yourself** | Practice testing and spacing were the only two techniques rated high utility ([Dunlosky 2013](https://www.psychologicalscience.org/journals/pspi/1529100612453266/)). | Strong |

## The library

25 protocols in seven areas: sleep, light, movement, stress, food and drink, focus and learning,
people and purpose. Each has:

- the steps and the dose;
- the mechanism in one line;
- the grade and sources;
- a caveat where needed;
- a ready-made "when, then what" cue;
- the life-map node it moves, so the map can rank it.

These mark themselves from the logs:

| Protocol | How it's marked |
|---|---|
| Wake and bed | The sleep log, within 15 and 30 minutes of the target |
| Caffeine cut-off, morning daylight, phone, protein, fruit and veg, steps, strength, cardio, people, alcohol-free nights | The day's log field |

## Limits

- **The book wasn't read in full.** Its exact doses and wording may differ from the public summaries
  used here.
- **Popular protocols move fast.** Grades should be revisited as the trials on breathwork, deep rest
  and cold exposure grow.
- **The app explains; it doesn't diagnose.** Cold exposure and sauna carry real risks for people with
  heart conditions.
