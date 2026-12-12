# Changelog

Peak System is a fork of openGym. For openGym's own history (up to v1.2.3 at the point of the
fork), see the changelog in the [upstream repository](https://github.com/DuarteSantos8/openGym).

## Unreleased

- **The map makes sense at a glance: your path to your goal** (`components/peak/GoalMap.jsx`,
  `goalView` and `routeEdges` in `peak/lifemodel.js`). The whole map (31 nodes, about 80 links)
  was too much to read, and a goal such as a leaner body sat in the middle column. The default view
  now cuts it down to the goal:
  - **Columns:** the goal on the right, the parts of how you are that carry the most to it in the
    middle, and the 5–6 habits that reach it most for you on the left, lever first.
  - **Links:** only the ones along those routes, with thickness for how sure and how big each is.
  - **A plain lead:** "Start with alcohol. It reaches work and career through your sleep."
  - **What moves your goal most:** a ranked list; tap one for its chain of links with findings and
    sources.
  - **Where it shows:** Home has the compact view (top three). The map page has the goal picker
    and a "Your goal / Whole map" switch; links naming a node open the whole map.

- **The Peak System: set a goal and everything follows it.** The map page is now "The Peak System:
  how your whole life fits together, set around your goal". Home shows "Your Peak System" with your
  goal.
  - **14 goals:** the six parts of life plus energy, a leaner body, more muscle, fitness, sleep,
    mood, focus and less stress. Stored as `person.mapGoal`; it defaults to your first objective.
  - **A goal-specific lever.** The lever is the habit pulling the wrong way that reaches the goal
    hardest: every route there, weighted by how sure and how big each link is, discounted 0.6 per
    step. Where nothing reaches the goal, it's the habit that reaches most of your life. The lever
    says how it reaches the goal ("through your sleep").
  - **Protocols rank for the goal** ("Ranked for your goal: a leaner body"), and the goal node is
    outlined on the map.
  - **A new research link:** time with people → relationships is now sourced. It takes about 50
    hours to make a casual friend, 90 a friend and 200 or more a close friend (Hall 2018).

- **Protocols: an operating manual, ranked by your life map** (`peak/habit.js`, `ProtocolsCard`,
  `views/Protocols.jsx`, `/protocols`; `/habit` redirects). It's shaped by a review of the popular
  protocols, from Huberman's *Protocols*, against the primary research
  ([docs/research/protocols-review.md](docs/research/protocols-review.md)).
  - **The library:** 25 protocols in seven areas, each with dose, mechanism, evidence grade,
    sources and a ready-made cue.
  - **Caveats where the popular dose outruns the research:** delaying morning caffeine (no
    trials), 11 minutes of cold a week (observed, not tested; never straight after strength
    training), sauna (observational). Time-restricted eating is left out, since it was no better
    than calorie restriction over 12 months.
  - **Ranked by the map:** lever first, then what pulls the wrong way, off-map protocols last.
  - **Up to three run at once** (`person.protocols`; an older single habit moves over). Wake and bed
    protocols fill in from the sleep log; ten others from the day's log. Home shows "Your
    protocols" and the next one to start. The Coach's note lists them.

- **A habit builder replaces "This week's focus"** (`peak/habit.js`, `HabitCard`,
  `views/Habit.jsx`, `/habit`).
  - **One habit at a time:** a preset (wake up at 5 am, in bed by, phone out of the bedroom, 10
    minutes outside, a walk after lunch, cook dinner, no caffeine after 1 pm and more) or your own.
  - **A plan for each:** a "when, then what" cue.
  - **Ramped sleep times:** a wake or bed time is reached 15 minutes every two days. A wake habit
    begun after the morning's alarm starts tomorrow, and says the bedtime it needs.
  - **Marking days:** wake and bed habits fill in from the sleep log (within 15 or 30 minutes);
    others are one tap. Days kept count toward ~66, and a miss never resets.
  - **Suggested from the map:** with no habit, Home offers the life map's lever as a habit. The
    Coach's note is about the habit.
  - Stored as `person.build`.
  - The sample person is ten days into "In bed by 11:00 pm".
- **Regular sleep times on the life map**: a new habit, "Sleep times", with its own question
  (bedtime from night to night). It has links to health (Windred 2024), sleep and grades
  (Phillips 2017), mental health (Fang 2021) and body fat (Roenneberg 2012). Sleep length's link
  to health is now the RAND figure. "In bed on time" in the logs measures it.
- **The logs' pull scales with how much they show**: three quarters of a step at 8 nights or more.

- **The life map is the backbone of the app.**
  - The map itself:
    - **What if:** pick a habit to improve and see which parts of life move, how much (relative
      to the biggest change) and through which chain.
    - **Chains:** the strongest paths from your habits into any part of life, each as sure as its
      least sure link.
    - **Your numbers:** your last 7 days colour a dot on each node you log, and the panel says them
      ("7.8 h a night").
    - **Answers checked against logs:** where your logs disagree with an answer, the panel offers
      the answer they point to.
    - **Levers from logs:** a habit the logs show pulling the wrong way can be the lever even when
      its answer looks fine.
    - **Its own page** (`/life`) with an evidence filter (all, strong only, your habits) and how
      the way you live has changed (`person.lifeLog`, one dated entry a day). Home shows a compact
      map with "Open map".
  - Around it:
    - This week's focus is the map's lever, with your logs as the second sentence.
    - The step on now says what it feeds ("Feeds your health, metabolism and cravings").
    - Each area's page has "On your life map".
    - The Coach answers "What's holding my … back?" from the map.
    - Progress opens with your life map: habits working and pulling, your lever, what changed.
  - Shorter labels: Screens, Outdoors, People, Movement. A habit's answer is now the colour of its
    outline.

- **The life graph now maps a human life, not the app.** The first research pass followed the
  app's own areas (deep work, study technique, a career-first column). It is rebuilt from the
  pillars of lifestyle medicine and the major risk-factor studies (GBD diet, the Lancet dementia
  commission, DASH, the Diabetes Prevention Program, the Harvard adult development study and more).
  - What you do (15): food quality, protein, water, alcohol, smoking, caffeine, phone and
    screens, daylight and nature, switching off, time with people, purpose, learning, daily
    movement, cardio, strength.
  - How you are (10): cravings, body fat, metabolic health, sleep, energy, stress, mood, focus,
    cardio fitness, muscle.
  - Your life (6): health and lifespan, mental health, learning and memory, work, relationships,
    life satisfaction.
  - 80 links from 62 sources. Food reaches 8 parts of life (health, metabolism, cravings, body
    fat, mental health, sleep, memory, life satisfaction), sleep 11. Nodes that are worse when
    high (stress, cravings, body fat) say "lowers" and "raises".
  - The start asks 16 questions in five groups (food; alcohol, smoking, caffeine; moving; sleep
    and stress; people, outdoors, meaning), adding water, cardio, strength, stress, switching off,
    learning and purpose.
  - Removed: deep work, how you study, recovery, appetite control, and Career and Learning as the
    only life outcomes.

- **The life graph is now a causal map built on research** (`peak/lifemodel.js`,
  `components/peak/LifeGraph.jsx`, [docs/research/life-graph.md](docs/research/life-graph.md)).
  Three columns: what you do (12 habits), how you are (sleep, energy, focus, mood, appetite,
  recovery, body) and your life (learning, career, relationships, health). 43 links, each helping
  or harming, graded strong, moderate, early or reasoned, sized small, medium or large, with one
  plain sentence and its source (33 studies: Van Dongen 2003, Palmer 2024, Gardiner 2023 and 2025,
  Doll 2004, Noetel 2024, Morton 2018, Hall 2019, Holt-Lunstad 2010, Dunlosky 2013 and more). Links
  your own logs show are drawn in gold, with your numbers. The **biggest lever** leads: the habit
  pulling the wrong way whose links reach furthest into your goals (daily smoking always, as the
  largest single health gain). Tap a node for what it changes and what changes it.
- **The start asks how you live** (Setup step 3 of 4, and Settings › How you live): smoking or
  vaping, alcohol a week, last caffeine, sleep on a work night, a normal day's movement, most
  meals, phone in bed, daylight, time with people. One tap each, all optional, stored as
  `person.life`. The graph is drawn from them: a habit you don't have is left out, one that pulls
  the wrong way is marked. The sample person answered too.
- The old area-and-satellite graph, its "serves" links and its force layout are gone.

- **Your life as a graph** on Home (`components/peak/LifeGraph.jsx`, `lifeGraph` in
  `peak/domains.js`). The main areas are large nodes, the first goal's area at the centre; around
  each, small nodes for what it holds today: its planned steps (filled once done), what it tracks,
  and for Career your dated goals. Links between areas say why they are joined: lined up today
  (Training and Food around the session), from your logs (late nights and Energy and mood), or
  how the goal areas serve each other (Learning and Focus serve Career). Tap an area to ring it:
  what is not connected fades, and the panel below lists each link with its reason, today's steps,
  the goals, and a way into the area. The layout is a small force simulation, the same every time.

- **Every step says which part of your life it serves.** Your three, the timeline and Home's Now
  card show the step's category with its time ("Career · 11:30 am", "Learning · 9:00 pm",
  "Training · 5:30 pm"). The career goal's step is named after the goal itself where you gave one
  ("The weekly note"), not "Time on your goal".
- **Water on Home**: the water tracker sits under the greeting.

- **Busy is not productive: a planned day holds blocks, not rules.** With a plan running, the day
  shown (Home, Your day, your three) leaves out what is a rule or a fragment of another block: the
  caffeine cut-off, daylight, the afternoon dip, winding down, phone down, the drink limit, the
  daily AI task, a second focus block, Stop work, and the study block's recall, hard problem and
  weekly review. They stay in the plan, marked `quiet`, for the engine. A training Friday goes from
  22 steps to 11. The caffeine alignment is gone: training is just training.
- **The study block follows the plan's week.** Learning takes a session for each weekday
  (`areas.learning.sessions`, Sunday first); the block is **Study** and says what that day is for.
  The sample's week is its real study plan: read the sources and write a summary (Monday,
  Tuesday), problems by hand (Wednesday), explain it to AI (Thursday), find it in the system at
  work (Friday), the AI build (Saturday) and the Python build (Sunday). "Goal hours" is "Time on
  your goal".

- **The coach builds the day from your goals, and lines up the parts that depend on each other.**
  With a plan running, the day is lined up where body, food and sleep meet (`lineUp` in
  `peak/char.js`): the meal 1.5 to 3 hours before training is marked as its fuel, or a snack is
  added when the gap is longer; the first meal after the session becomes the recovery meal (moved
  to 30 to 45 minutes after it ends when needed, with about 10 g more protein and carbs); a
  session after the caffeine cut-off is caffeine-free; the study block moves clear of training.
  Each moved step is tagged on the timeline and on Home's Now card ("after training"). **Your
  day** opens with **Built around your goals** (each part of life: its goal and what it asks of
  today) and **How it fits together** (each link in a sentence); `dayBuild` in `peak/daybuild.js`.
  Coach says the same in its **Today** message. Without a plan the day is as it always was.

- **Designed around how people behave, not around what the engine knows.**
  - **Home is one thing at a time.** The first card is the one thing to do now, with Done, Not
    today and the whole day a tap away; in the evening it is the two-tap check-in. Then your
    three. Then **this week's focus**: the one habit that most lowered a part of your life in your
    own logs and slipped lately ("Be in bed by 11:00 pm. Late nights drag your energy and mood
    down. 9 of your last 9 late nights were followed by a low-energy day."), with the week as
    dots. Then **your life** as calm rows: what each is measured on and its last seven days as
    dots. No grade words. `weekFocus`, `domainDays` in `peak/domains.js`.
  - **Coach is a conversation.** Oldest first like any chat: what you talked about, the change
    the coach suggests as a message with Accept and Decline, this week's note, then your own
    questions with their answers in the thread. A composer stays at the bottom with things worth
    asking; your plan, where it leads and ideas are links under the title.

- **The sample runs on a real career plan** (with made-up logs): 22, an eTrading engineer at a bank
  in Perth working toward a quant developer role. Five dated goals from the plan (a trade's full
  path through the system from memory, the WorldQuant MScFE entrance exam, the 33-week fixed
  income plan, the Macquarie Financial Markets Certificate, and a quant developer role as the
  stretch), an hour of fixed income study a day that opens with recall and one hard problem, a
  2-hour Saturday AI engineering build, outreach once a week and an hour for the weekly note,
  four training days, all within a 10 to 12 hour study cap. The coach proposes outreach twice a
  week until the plan's actions are done (certificate funding, unit coverage, time with a trader).
  Reseeded for every viewer (`peak-demo-v6`).
- "Applications" are **outreach**: an application, a cold email, a pitch or a request to someone
  who can help each count as one. The daily number reads done or not yet.

- **A new sample person**: 24, a physics graduate working toward a quant developer role. Goals:
  career, a sharper mind and general fitness; who he is becoming: intellectual, builder, athlete.
  His mission, three dated goals (a quant developer offer, 300 probability and brainteaser
  problems, 24 books), a daily study block on probability, statistics and C++ that opens with one
  hard problem, 30 minutes of reading each evening, five hours a week on the goal, two
  applications a week (the coach proposes three) and four training days. The recorded
  conversation and the welcome card follow him. Every viewer is reseeded (`peak-demo-v4`).
- Home fills its eight domains from the ones being tracked, so a domain with nothing logged no
  longer takes a place another one could use.

- **A calmer pass: one thing per card.** Home's strip is one sentence (the evening keeps its
  two-tap check-in); a domain card is its name, its word and one short line ("Late nights" when
  something pulls it down, else "Focus blocks 5 of 5"); domains with nothing tracked wait under
  All domains; your three show only their times; the extra "change from your coach" row is gone
  (the Coach tab's dot says it). Coach drops its hint text, offers four questions, folds the
  conversation and lists the plan's pages without subtitles. A domain page drops its subtitle,
  keeps the data line and puts the guide's quotation behind "Where this comes from"; water logs in
  one row of numbers; magnesium, vitamin D and omega-3 are one question each with Yes and No;
  sources sit behind a tap.

- **Review round 3: answers that fit the question, statuses that explain themselves.**
  - A what-if on Coach leads with what was asked ("+16 hours of study and reading by March 5,
    40 hours now → 56"), shows how it builds week by week with values, and lists only the other
    rows that move. A change the plan's limits refuse says so; one the plan already makes says
    nothing moves. `scenarioModel().lead`.
  - Plain questions beside the what-ifs, answered from the logs (`peak/coachq.js`): Why am I tired
    today? (last night against the usual, bedtime against the plan, drinks, caffeine, stress,
    training, and the strongest energy link), What should I eat tonight? (protein left from the
    meals ticked, vegetables, training), How is my week going? Each gives reasons with numbers,
    one thing to do and the guide's source.
  - Each domain card says what its word is measured on, then the cause pulling it down, shown
    only when a link lowered that domain's own outcome (focus blocks for Focus, protein days for
    Food, the area's tracked number for Career and Learning) and the cause came on 2 or more of
    the last 7 days. **Energy and mood** is a domain of its own, second on Home: most links point
    to it.
  - A proposal on Coach is one line with Accept and Decline; what it changes is behind a tap.
  - Food's advice uses the person's own protein target and days hit, not national figures. An
    empty "What's moving this" is hidden. Magnesium, vitamin D and omega-3 each take a yes or
    no for today, and their status follows.
  - Energy and mood answers sit on one row of equal segments; the 1 pm strip shows the focus
    block, caffeine and your three (energy is asked once, below); the settings gear stays on the
    title's line whatever the subtitle does.

- **Three tabs, Domains first (review round 2).** Home, Coach and Progress.
  - **Home** follows the clock: a one-line morning outlook (last night's sleep, a steady, push or
    recover day, best focus time); in working hours energy, the next focus block and how long
    caffeine is still fine; in the evening a ten-second check-in (energy and mood, two taps).
    Then **Your life**: six to eight domains, the goals' first, each with a status word and which
    other domain pulls it down or helps it, from the person's own logs. Then a change waiting
    from the coach, and your three for today with Rough day. The whole day is a tap away (Your
    day, `/today`); all domains at `/domains`.
  - **A domain's page** opens with its status and why, **What's moving this** (two or three links
    counted plainly from the logs: "A late night → lower energy that day: 9 of 9 times", each
    opening that domain), **Not checked** (what it depends on that is not logged, with a one-tap
    log for today), and one advice line citing the person's data and the guide's source. Food
    adds what a diet most often misses: fibre, magnesium, vitamin D, omega-3 and creatine.
    Training opens the Gym (`/gym`). The area's own page is folded below. Model: `peak/domains.js`.
  - **Coach** is a tab: one box to ask anything; a what-if is forecast from the logs beside the
    plan and answered there. Then the changes waiting for a yes, where the plan leads in one
    line (opening the forecast, `/coach/forecast`), the conversation, and the plan with what it is
    built from (`/coach/plan`, `/coach/ideas`, `/coach/identity`, `/coach/evidence`,
    `/coach/answers`). The Forecast and Plan tabs are gone; old paths redirect.
  - **No floating button, an opaque tab bar**: the Mentor button is gone (Coach is the tab, with
    a dot while a change waits), and page text no longer shows through the bar.
  - **Plainer words**: "career shots" are applications, "lead measures" are daily numbers, the
    season is this quarter, the playbook is ideas to try, "the engine" is the plan in headings;
    the forecast headline names two things, not three; the mission headline is smaller.

- **Used as a new person would, and fixed what got in the way:**
  - The sample person now has a believable week: most of the plan's steps ticked, some
    skipped, weekends looser. So the career shots, focus and study blocks they ranked first show
    real streaks instead of "Nothing logged" (the sample is reseeded for every viewer).
  - Your numbers on Today read "5 in a row" instead of an unexplained "5/13", and a number not
    logged yet reads "Not yet · aim for 1 shot".
  - Today's header no longer says "11 still due" beside a ring that counts your three.
  - Plan: before a mission is written, the head of the page shows your goals ("Sharper mind and
    better sleep.") with "Write your mission ›", instead of a paragraph of instructions. Tile
    values are plain text, not link blue, and values that are not set are left out.
  - Ask the forecast reads study time ("study 2 hours a day", "30 minutes of study") as the
    plan's study and reading time, and a longer reading block keeps its end time, so it is no
    longer refused for running past phone-down.
  - Since you started says "Same" for a change that rounds to nothing, instead of a red "−0.0".
  - The sample person works on Sleep, which their plan already sets.
  - Wording that assumed a man ("His day", "His rules", "What he won’t do", "He needs 7 to 9")
    now speaks to you.
  - Smaller fixes: the sleep trade row on the Sleep page stacks instead of squeezing its text,
    More for today has one chevron, an asked question no longer runs off the screen, seeding the
    sample shows no toast.

- **One home for everything: four tabs, each answering one question.** Today (what do I do
  now?), Plan (what am I doing and why?), Forecast (where does it lead?) and Progress (how is it
  going?). The System tab and its hub are gone:
  - **Plan** holds everything about the plan: the mission and who you are becoming, the changes
    waiting for you, the plan as tiles that open their area or the Gym, **Worth starting next**
    (the playbook's first three plays, each with Start), and **Everything in your plan**, linking
    to Life areas, Gym, Playbook, Identity, Evidence and Your answers. Each of those pages has a
    back link to Plan. Engine settings, forms and history are folded under Settings and history.
  - **Progress** has two views under one switch: This week (the scorecard, the week's KPIs, the
    plan for the week, the experiment, the review) and Overall (the system score, links in your
    data, the season, trends).
  - New paths: `/plan`, `/plan/areas`, `/plan/gym`, `/plan/playbook`, `/plan/identity`,
    `/plan/evidence`, `/plan/profile`, `/progress`, `/progress/overall`. Every `/mentor/…` and
    `/system/…` path redirects to its new place.
  - Removed: `SystemHub.jsx`, `peak/hub.js`, `MentorNav.jsx`, `ChipNav.jsx`.
- A sample build (`npm run build:demo`): the app with no server, as a guest, on a made-up
  person, for sharing a preview. AI calls are off and the Mentor shows a recorded conversation.
  A guide explains each page and walks through a short tour; "Start again" restores the sample.
- `npm run pack:media` packs the exercise stills into sprite sheets for hosts that limit the
  number of files; builds with `VITE_MEDIA_PACK=1` cut the stills out in the browser.
- An exercise animation that fails to load falls back to its still.
- The Mentor is a round button above the tab bar on every page; it opens the conversation over
  the page and tells Claude which page you are on. A badge counts changes waiting for you.
- The middle tab is now Plan: what waits for a decision, then the plan as four tiles (Food,
  Sleep, Training, Your day). Identity, area values, engine settings, layout and history are
  folded under More.
- The System tab opens on a hub with one tile per page and its number now; each page has a back
  link instead of the row of chips. Overview is now Progress (`/system/progress`), Him is
  Identity and Know is Evidence.
- Rehearsal is now **Forecast**, a tab of its own (`/forecast`; `/system/simulate` redirects).
  It leads with one sentence and a date ("By March 5: about 66.6 kg (−4.3), 12–25% stronger,
  more energy"), assumes your likely share of the plan kept and lets you pick another (50% to
  95%) to see every number move, shows the weeks with what arrives in each, and has Try a change:
  changes to the plan itself (calories, bedtime, steps) simulated beside the forecast at the same
  share, with "Make this part of my plan". `simulate()` takes `opts.follow`. The research-only
  what-if model, whose numbers ignored the plan, now shows only before a plan exists. The
  rehearsal's wording is forecast and preview throughout.
- **From market research** (docs/research/market.md): people leave habit and coaching apps in the
  first days, over overwhelm, logging effort and streak shame. So:
  - **A 60-second start**: three short questions (what matters most, your day, about you) build,
    forecast and start the plan; Today opens on it. The tab bar waits until there is a plan.
  - **Your three for today**: Today leads with the three steps that carry the day for your goals,
    picked from your ranked goals; the ring counts them instead of every step.
  - **Rough day**: one tap shrinks the day to your three, folds the rest away, and nothing else
    counts against you; tomorrow runs as normal.
  - The sample build offers "Build your own plan in a minute" on its welcome card and "Start fresh
    as yourself" in its guide.
- **The whole life, not the gym**: the Forecast leads with your own goals ("By March 5: 18
  career shots, 40 hours of study and 135 hours of deep work") and shows what the plan builds in
  each part of your life, your goals' parts first: deep work, study and reading, career shots
  and hours on your goal, building with AI, body, energy and mood, sleep. Week by week tracks
  what has built up. Ask the forecast and Try a change cover reading, career shots, hours on a
  goal and starting a life area, and the examples and changes offered follow your goals. Plan's
  tiles include every life area you work on, your goals first, each showing its key values. The
  System hub puts Areas first. The sample person is now career-first.
- The Human system map on Progress is gone (with its model and component); Links in your data
  says the same in words.
- **A new look, in the spirit of Apple's product pages**: light by default (a dark theme stays
  in Settings), near-white backgrounds, near-black text and one blue accent spent on actions and
  links; big tight headlines; section titles as headings; more space between sections; softer,
  larger rounded cards; pill buttons and chips. Existing choices of theme and accent are kept.
- Less on every screen: no page subtitles; Today is titled Today, shows the timeline and your
  numbers, and folds the rest under More for today; Your numbers drops its rows of daily ticks
  and missed days are grey rather than red; the Plan page leads with the mission as a headline
  and one line of state; a waiting change shows its title, what it changes and its four weeks,
  with the rest under Details; the Forecast's question box is a pill with three examples, and
  its answer is a headline over a segmented "how much you keep" control; the System hub's lines
  are a few words each; the Mentor button's badge is a dot; the sample build's guide is one
  slim line, with the detail on a tap.
- **Ask the forecast**: a question box at the top of the Forecast tab. A question in your own
  words is read into a scenario (calories, protein, steps, sleep and bedtime, training days,
  session length, how much of the plan is kept, how far ahead, up to 26 weeks) and simulated on
  your data beside the plan as it is, with what the plan's limits refuse and what the forecast
  cannot model said plainly, and "Make this part of my plan". Claude reads the question where it
  is available (fast tier); the app's own reader (`engine/scenario.js`) handles the common
  phrasings without it, and when Claude fails. Claude never supplies a number.
- Quieter pages: plan and area rows are one line each, with why a value is set that way in the
  sheet a tap opens; play cards show one line and fold the evidence under "Why this"; the
  rehearsal leads with its outcome and folds its workings; a finished Profile is a list of its
  parts, each summed up in a line of your answers.

## 0.2.0 — The engine

The app is now built around an engine that holds one plan per person, rehearses it in simulation
before it changes anything, and is changed only through its commands. The Mentor is its
interface. With no plan started the app behaves as 0.1.0 did. Design: [docs/ENGINE_PLAN.md](docs/ENGINE_PLAN.md);
reference: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

### Added

- **The engine** (`frontend/src/peak/engine/`): a person model from the intake; a planner that
  turns it into one definition (food targets, sleep times, training split and program, focus and
  reading blocks around work, rules, season, which areas to work on, page layout) from published
  formulas inside fixed limits; a schema of every changeable value with its bounds and check,
  including the engine's own settings (deload size, stall length, follow-through assumed, new
  habits a week, a sleep floor) and sleep trades above that floor; a weekly schedule and a
  168-hour budget; commands as the only way to change anything, with a history in which every
  accepted change can be reverted; and a projection of the running plan onto the fields the rest
  of the app reads.
- **Rehearsal.** A plan is simulated for 12 weeks (the week hour by hour, energy balance and weight
  range, training load, follow-through, outcomes, returns over time, goal gaps) and adjusted
  within its limits before it can start; a plan with a blocking problem cannot start. Every
  proposed change is simulated over four weeks before and after.
- **Calibration and the weekly engine review.** After 14 logged days the engine learns the
  person's own follow-through, bedtime drift, training rate and energy need; the review compares
  last week with the simulation and proposes up to three changes.
- **Eighteen life areas in six groups** behind one interface: the original eight, with Skin and
  looks widened into Presentation, and ten new ones: Health, Learning, Communication, AI
  leverage, Career, Money, Home, Community, Direction and Leisure. The new areas run on a plan
  and each starts off. Each area has its questions, values, hours in the week, Today steps,
  check-in fields, simulation, review rules, plays, KPIs and limits, and one page model serves
  all eighteen.
- **The playbook** (System → Playbook): every area's plays ranked by cost, size of benefit, time
  to first benefit, how long it lasts and evidence, and staggered by pace.
- **A daily KPI tracker** on Today (up to five lead measures) and its week on the Week page.
- **Mission, goals, stretch goals and shots** in Direction and Career. Rehearsal never changes a
  goal.
- **The Mentor** (new Mentor tab): the intake, Mentor home (mission, the engine's state,
  proposals with their simulated before and after, the plan editable row by row, history with
  revert), re-plan from changed answers, and "start from what the app already knows".
- **The Mentor conversation** with Claude, acting only through fourteen engine tools that read,
  simulate and file proposals; there is no tool to accept, decline or revert. Prepared questions
  for tailoring the plan, reverse-engineering a goal, weighing a course, choosing what to study,
  reviewing the week and trading sleep for a deadline.
- **Forms for everything the conversation can file.** Every value of the plan that holds an object
  or a list of objects (courses, goals, goal paths, health routines, AI tasks, home tasks and the
  admin slot, what is coming up, cardio, focus and reading blocks, a sleep trade) declares its
  editor as data on its path; one editor draws it on the area pages and in the Mentor's plan, and
  every save still goes through the value's own check. A sleep trade made this way is filed as a
  proposal with its price, like one from the conversation; a course shows the worth-it arithmetic
  as it is filled in; a goal path always carries the survivorship line. Without Claude, nothing
  the Mentor can do is out of reach.
- **Optional web lookup** for course questions: with `AI_WEB_SEARCH=1` the relay adds Anthropic's
  web search tool (three searches a call at most) and returns the pages used. Off by default.
- Settings: an Engine section with the status and Stop.
- Tests for every engine, area and Mentor module, and smoke-run cases for every new route,
  every area page and every redirect; the browser kit can stub Claude replies that call tools.

### Changed

- **Three tabs: Today · Mentor · System.** Week moved under Mentor (`/mentor/week`); Gym
  (`/system/gym`), Areas, the Playbook, Rehearsal, Him and Know (`/system/know`) are System's
  pages. The old paths (`/week`, `/gym`, `/gym/workout`, `/know`, `/know/claims`) redirect.
- Simulate is now the Rehearsal page: the rehearsal of the plan (or the running plan simulated
  from today) above the quick model and the AI twin.
- Today's setup screen offers "Set up with your Mentor" above the quick-start form.
- While a plan runs, Today's day plan takes its bedtime (a traded one included), meals, focus and
  reading blocks from the plan; the Gym runs a program generated for the plan's split (full body
  2 or 3 days, upper/lower 4, upper/lower plus a fifth day, push/pull/legs 6); and the edits
  Settings, Him, "Arrange this page", the Gym choices, the season and the area switches already
  allowed are recorded as the person's own changes in the engine's history.
- Double progression's deload size and stall length are read from the engine's settings
  (unchanged defaults: 10%, three sessions).
- Plan sharing also carries the running plan's settings and which areas are on, never the food
  numbers, a sleep trade or anything inside an area; an import onto a running plan is checked
  against the receiver's own limits.
- The Claude relay accepts up to 16 tools per request (was 8) and an optional `web` flag.
- The stored state gains `engine`, `mentor`, `targets` and `layout`. A 0.1.0 state loads
  unchanged, with the engine not started.

### Removed

- The five-tab bar (Today, Week, System, Gym, Know).
- `docs/MENTOR_PLAN.md`, an earlier plan superseded by `docs/ENGINE_PLAN.md` and folded into
  `docs/ARCHITECTURE.md`.

### Not verified in this version

- No request has been made to the real Anthropic API; the Mentor conversation, web lookup and all
  other AI features are tested against stubbed replies only.
- Docker Compose was not run end to end; the Docker images were not built in the development
  environment.
- Importers are tested with fixtures using each app's documented headers, not real exports.

## 0.1.0 — Peak System

The first version of Peak System as an app of its own: a self-hosted personal life-system with
five sections.

- **Today** runs the day as a timeline that adapts to last night's sleep, energy, drinks and
  stress, with a daily capacity label (Recover, Steady, Push), a water counter, lifting targets
  and a day note that becomes a check-in.
- **Week** has a scorecard, next week's plan, one 7-day experiment, the weekly review and a
  calendar file of the plan.
- **Gym** has an A/B program with double progression, guided workouts, exercise recommendations
  by goal, a 1,324-exercise library with animated demos, and history import.
- **System** has the overview (scores, season, links found in your own data), the simulator
  with the AI twin, the character page and eight life areas.
- **Know** has the ranked protocol and the claim checker.

Accounts are passkeys; data is JSON files on your own server; guest mode keeps everything on one
device. With an Anthropic API key on the server, signed-in users get the Claude features (day-note
parsing, AI twin and simulations, claim check, skin check, people planner); without one each of
them falls back or shows that it needs Claude.

The product logic was ported from a vanilla-JS prototype ([docs/HISTORY.md](docs/HISTORY.md))
into ES modules under `frontend/src/peak/`, and its pages were rebuilt on openGym's React
components.

### Changed from openGym

**Kept**

- The React + Vite frontend shell and its design system: controls, icons, line chart, heatmap,
  body map, exercise media, sheets and toast.
- The exercise library (1,324 exercises with images, animated demos, step instructions and
  muscle data) and the exercise detail sheet.
- The framework-less Node API: passkey (WebAuthn) accounts, signed session cookies, "sign out
  everywhere", per-user JSON state with atomic writes, invite-only signup.
- Guest mode.
- Docker Compose, the nginx image, the one-time media download.
- The AGPL-3.0 licence and attribution.

**Adapted**

- The guided workout (set-by-set logging with the demo on screen, rest timer, screen wake lock)
  now runs Peak System's program and writes to its lift log.
- History import (FitNotes, Strong, Hevy, generic CSV, Apple Health body weight) now writes
  Peak System's state and never overwrites what is already logged.
- Plan sharing now covers the whole system (rules, goals, if-then plans, training days, program
  picks) instead of gym routines, still without logs or measurements, and adds a printable page.
- The state synced to the server is Peak System's (`peak-system-v1`), not openGym's. The API
  stores it as an opaque blob. An openGym state is not migrated.
- The session cookie is now `peaksid`; openGym sessions are not carried over.
- Invite-only signup now uses shared codes from `INVITE_CODE` in `.env` instead of single-use
  codes generated in an admin dashboard.
- The interface is English only.

**Added**

- A constrained Claude relay in the API (`/api/ai/limits`, `/api/ai/messages`) using a
  server-side `ANTHROPIC_API_KEY`, with per-user and instance-wide daily budgets.
- Goal-based exercise recommendations, and a link from every program lift to its tutorial.
- A calendar export of the plan as an `.ics` file.
- A Playwright smoke run over every route (`frontend/e2e/`).

**Removed**

- The AI Coach added earlier in this fork (provider CLIs, OAuth and token flows, consent and
  admin cards), with its setup guides and planning documents.
- User-built routines, the weekly plan and day overrides, supersets, openGym's progression
  policies, 1RM estimates and RIR/RPE effort tracking. Peak System's program and double
  progression replace them.
- The body-weight sheets, stats and history views (weight, sleep and lifts are logged through
  Peak System's check-ins and charts).
- The admin dashboard, presence, account disabling and generated invite codes.
- Web push notifications and reminders.
- The Capacitor Android and iOS projects.
- The demo build and its GitHub Pages workflow, the marketing website, and the prebuilt
  container images and their publish workflow (the app is built from source by
  `docker compose up --build`).
- The locale packs (eleven languages besides English) and the translated instruction packs.

### Not verified in this version

- The Docker images were not built in the development environment.
- No request has been made to the real Anthropic API; AI features are tested against stubs.
- Importers are tested with fixtures using each app's documented headers, not real exports.
