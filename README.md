# Peak System

Peak System is a self-hosted personal life-system app. At its centre is an engine that holds a
model of you and one plan for your week (sleep, food, training, work, focus, reading and up to
eighteen life areas), forecasts that plan in simulation before it changes anything, and then runs
your day as a timeline, reviews your week against what it expected, and proposes changes. You talk
to it through the Mentor. It also shows how sleep, training, food, focus, mood and people affect
each other in your own logs, and keeps a gym section with a program, guided workouts and an
exercise library. It is one React app and a small Node API that you run with `docker compose`;
data is stored as JSON files on your server, sign-in is by passkey, and it also works without an
account, on one device. The Claude features are optional and need your own Anthropic API key.

It is built on [openGym](https://github.com/DuarteSantos8/openGym), which survives here as the
Gym section. See [Licence and attribution](#licence-and-attribution).

<p>
  <img src="assets/screenshots/home.png" alt="Home: the time-of-day strip, then each part of life with how it is going and what pulls it down" width="195">
  <img src="assets/screenshots/review/life-graph.png" alt="Your life: what you do, how you are and your life as a graph from research, with the biggest lever first" width="195">
  <img src="assets/screenshots/focus.png" alt="A domain: Focus, with its status, what moves it in your own logs and one line of advice" width="195">
  <img src="assets/screenshots/food.png" alt="A domain: Food, with what is not checked yet" width="195">
  <img src="assets/screenshots/coach.png" alt="Coach: ask anything, what-ifs included, and the change waiting for your yes" width="195">
</p>

<p>
  <img src="assets/screenshots/coach-whatif.png" alt="Coach: a what-if forecast from your own logs, beside your plan" width="195">
  <img src="assets/screenshots/week.png" alt="Progress, This week: your daily numbers and the scorecard" width="195">
  <img src="assets/screenshots/system.png" alt="Progress, Overall: the score, links in your data and this quarter" width="195">
  <img src="assets/screenshots/today.png" alt="Your day: your three, then the day as a timeline" width="195">
</p>

<p>
  <img src="assets/screenshots/forecast.png" alt="The forecast: where the plan lands in 12 weeks, at the share of it you keep" width="195">
  <img src="assets/screenshots/plan.png" alt="Your plan: the mission and the plan, part by part" width="195">
  <img src="assets/screenshots/areas.png" alt="All domains: eighteen parts of life in six groups" width="195">
  <img src="assets/screenshots/gym.png" alt="Gym, inside Training: the next session and the generated program" width="195">
</p>

<p>
  <img src="assets/screenshots/for-you.png" alt="Gym, For you: exercises picked for your goal" width="195">
  <img src="assets/screenshots/workout.png" alt="A guided workout with the animated demo" width="195">
  <img src="assets/screenshots/playbook.png" alt="Ideas to try: what to do first, ranked by cost and how soon it pays" width="195">
  <img src="assets/screenshots/profile.png" alt="Your answers: the intake, each part summed up in a line" width="195">
</p>

<p>
  <img src="assets/screenshots/desktop-home.png" alt="Home on a desktop, light theme" width="266">
  <img src="assets/screenshots/desktop-coach.png" alt="Coach on a desktop, light theme" width="266">
  <img src="assets/screenshots/desktop-forecast.png" alt="The forecast on a desktop, light theme" width="266">
</p>

The review set in `assets/screenshots/review/` shows the same person at 390 × 844: the first run, Home
at 8 am, 1 pm and 8 pm and scrolled to your three, Food and what it may be missing, Focus, Energy
and mood, Career, Coach (a plain question, a what-if and the proposal), Progress and Settings.

The screenshots show a plan running for the made-up person of the sample build
(`npm run build:demo`, seeded by `frontend/src/peak/demo.js` from a three-week test fixture), not a
real person's data: phones at 390 × 844 and desktop at 1280 wide, in the light theme (the default; a dark theme is in Settings).
The coach's reply in them is a recorded example. The workout screenshot is from an earlier layout.

## What is in it

The tab bar has three tabs. **Home** is your day and your life: what matters at this time of day,
then each part of life (a domain) with how it is going and what pulls it up or down, then your three
for today. **Coach** is where you ask, what-ifs included, and say yes or no to changes. **Progress** is
how it is going. Everything else lives inside one of them: the whole day, all domains and the Gym
under Home; your plan, the forecast, ideas to try, who you are becoming, the evidence and your answers
under Coach. The tab bar is opaque and nothing floats over the page. Settings is behind the gear in
every page header.

| Tab | What it does |
| --- | --- |
| **Home** | One thing at a time. The first visit is a 60-second start (goals, your day, how you live now: 16 one-tap questions on food, water, smoking, alcohol, caffeine, movement, cardio, strength, sleep, stress, switching off, phone, daylight, people, learning and purpose; then about you) that builds, forecasts and starts your plan. After that the first card is **the one thing to do now**, with Done and Not today (in the evening, a two-tap check-in for energy and mood). Then **your three for today** with Rough day. Then **your protocols** (`/protocols`): an operating manual for the body and the day, ranked by your life map. It's shaped by a review of the popular protocols against the research ([docs/research/protocols-review.md](docs/research/protocols-review.md)).
  - **The library:** 25 protocols in seven areas (sleep, light, movement, stress, food and drink, focus and learning, people and purpose). Examples: wake at 5 am, daylight within an hour of waking, last caffeine 9 hours before bed, cyclic sighing, strength training, test yourself.
  - **Each one** has the dose, the mechanism, an evidence grade with sources, and a "Careful" note where a popular dose goes beyond the research.
  - **Ranked for you:** your biggest lever first.
  - **Up to three at once**, each built as a habit: a "when, then what" plan, days kept toward ~66, and no reset after a miss.
  - **Wake and bed times move 15 minutes every two days.** Many protocols mark themselves from your logs.

Then **the Peak System**: the map of how your whole life fits together, set around a goal you choose ([docs/research/life-graph.md](docs/research/life-graph.md)). The rest of the app is built around it. Pick a goal (work and career, health and lifespan, mental health, learning and memory, relationships, life satisfaction, more energy, a leaner body, more muscle, fitness, better sleep, a better mood, focus or less stress). The map then marks it, works out the habit that reaches it hardest as your biggest lever, and ranks the protocols for it. Different goals start in different places: food for health, strength training for muscle, time with people for relationships. By default the map shows **your path to the goal**: the goal on the right, the few parts of how you are that carry most to it in the middle, the 5–6 habits that reach it most for you on the left (lever first), and only the links along those routes, thicker where the research is surer and the effect bigger. Under it, **what moves your goal most**, in order, in words; tap one to see its chain of links with findings and sources. **Whole map** shows all 31 nodes and 80 links. It's a causal map of a human life, built from research on how people live, not from what the app tracks:
  - **Three columns.** What you do on the left: the lifestyle-medicine pillars and the big modifiable risks (food quality, protein, water, alcohol, smoking, caffeine, screens, outdoors, switching off, people, purpose, learning, movement, cardio, strength). How you are in the middle: cravings, body fat, metabolism, sleep, energy, stress, mood, focus, fitness, muscle. Your life on the right: health, mental health, memory, work, relationships, satisfaction.
  - **80 links from 62 sources.** Each link helps or harms, is graded by how sure the research is and how big the effect is, and carries its finding and source. Food reaches 8 parts of life, sleep 11.
  - **You over it.** Your answers set which habits are drawn and how hard each pulls. Your last 7 days colour a dot on each node you log. Links your logs show are gold. Where your logs disagree with an answer, the map offers the answer they point to. A habit the logs show pulling the wrong way can be your lever even when the answer looks fine.
  - **Home** shows the map compact.
  - **The map page** (`/life`) adds an evidence filter, **What if** (pick a habit to improve and see which parts of life move, how much and through what), the chains from your habits into any part of life, and how the way you live has changed since you first answered.

**Built around the map:**
  - Protocols are ranked by the map, its biggest lever first.
  - The step on now says which parts of life it feeds.
  - Each area's page shows where it sits on the map.
  - The Coach answers "What's holding my work back?" with chains from your habits.
  - Progress shows your habits and how they changed.

**A domain's page** opens with its status, what moves it in your logs, what is not checked yet (one tap to log today), and one line of advice with its source behind a tap; Food adds what a diet most often misses, and Training opens the Gym. **Your day** shows how the coach built it: **Built around your goals** (each part of life, its goal, and what it asks of today) and **How it fits together**, where the parts that depend on each other are lined up (the meal before training as its fuel, the next one as the recovery meal with carbs and more protein, the study block clear of training), then the timeline: blocks only, since rules such as the caffeine cut-off belong to your rules, not your day. The study block says what that weekday's session is for, from your plan. |
| **Coach** | A conversation, oldest first: what you have talked about, the change the coach suggests as a message with Accept and Decline (what it changes is a tap away), this week's note, then your questions and their answers. A composer stays at the bottom with things worth asking: **Why am I tired today?**, **What should I eat tonight?** and **How is my week going?** are answered from your logs with their numbers, one thing to do and a source; a what-if ("What if I read 90 minutes a day?") is forecast beside your plan and leads with what you asked ("+32 hours of study and reading by March 5"), week by week, with Make this part of my plan. With Claude on, anything else goes to the conversation. Under the title: **your plan** (mission, the plan part by part, settings and history), **where it leads** (the 12-week forecast) and **ideas** to try. |
| **Progress** | Two views under one switch. **This week**: the week's KPIs, a scorecard of the last seven days per area, the plan for the week (training days and time, bedtime, drinks, one priority) prefilled for one-tap confirmation, one 7-day experiment measured against your previous two weeks, the weekly review (with a plan running, also the engine's review), the plan as a downloadable calendar file (`.ics`) and an optional weekly money check. **Overall**: a system score, links found in your own days ("goes with, not causes"), experiments, this quarter's focus and its three priorities, energy rhythm, then-versus-now, momentum, a score per domain and a balance radar. |

Settings holds the profile numbers, theme, accent colour and body diagram, the account, the
engine's status (with Stop), whether Claude is available, and the data tools: full backup and
restore, plan sharing, training-history import and reset.

The guide content and the wording were written for the app's first user, a man in his early
twenties. That shows in places: the character page is called "Him", and the AI prompts describe
the user as a young man.

## The engine and the coach

Without a plan the app runs on its defaults, as it always has: that is what Quick start gives
you. The engine takes over when you start a plan, and only then.

1. **Set up.** Use the 60-second start, or answer the full intake (Coach → Your answers): age, sex, height, weight, what you
   want (up to three ranked objectives), who you are becoming, your work or study hours and
   commute, training days, length, equipment and experience, how you eat, how much sleep you
   need, reading, and a pace (gentle, steady or hard). Each area can ask a few questions of its
   own, and you can write a mission and goals. "Start from what the app already knows" fills in
   what your existing data can answer.
2. **Forecast.** "Build my plan" turns the answers into one plan for the whole week: wake and bed
   times, calories, protein and water, a training split and program, focus and reading blocks
   around your work, rules and a season, and which areas to work on first. The engine then runs
   it forward 12 weeks in simulation, adjusts what does not fit within fixed limits, and shows
   the result in the forecast (Coach → Where your plan leads): the first week hour by hour, where your 168 hours go, what it
   found, what it changed and why, projected ranges, and a readiness score. A plan with a problem
   it could not fix cannot start.
3. **Start.** The rest of the app follows the plan: Home and your day, the targets, the Gym
   program, the areas you work on, the layout of the pages.
4. **Follow your day.** Tick steps and log as before; the areas that are on add their own steps and
   check-in questions, and up to five KPIs are tracked each day.
5. **Review the week.** On Progress the engine's review compares last week with what it
   simulated, learns from your logs once there are 14 logged days (how often you really do each
   step, when you really go to bed, how your weight responds), and proposes up to three changes.
6. **Ask your coach.** With Claude, you can write to the coach (the Mentor in the code) in plain language or use its
   prepared questions (tailor my plan, reverse-engineer a goal, is this course worth it, what
   should I study, review my week, trade sleep for a deadline). It reads your plan and logs,
   simulates changes and files them as proposals. It cannot accept anything.

Every change is a proposal you accept or decline, with its simulated before and after; a value
you edit yourself on the Plan page is applied at once and recorded as yours. Every accepted
change can be reverted. "Re-plan" on the Profile page compares your plan with a fresh one from
your answers and proposes the differences, leaving alone what you set by hand and your goals.
Settings → Engine → "Stop the engine" stops following the plan: Today goes back to its fixed
day and your edits are written directly again. The values the plan had set (times, targets,
program, layout) stay as they were until you change them, and your logs, answers and history
stay.

The ten areas beyond the original eight (Health, Learning, Communication, AI leverage, Career,
Money, Home, Community, Direction, Leisure) need a running plan, and each starts off.

## Gym

The Gym page (Home → Training → Gym) has four parts: Today, For you, Library and History.

- **Program with double progression.** Without a plan, two full-body sessions, A (squat, bench
  press, row) and B (Romanian deadlift, overhead press, pull-up), alternate on your lifting days.
  With a plan running, the program is generated from your training days, goal, equipment, level
  and session length: full body over two or three days, upper / lower over four, upper / lower
  plus a fifth day, or push / pull / legs over six. Each main lift has a rep range. The next
  target comes from the last logged session of that lift: one more rep at the same weight until
  the top of the range, then more weight and back to the bottom; 10% lighter after two sessions
  below the range or three stalled sessions (with a plan running, the 10% and the three sessions
  are engine settings you can change). With no history the first weight is estimated from body
  weight. A Recover day drops a set, a Push day adds a rep to the first lift.
- **Guided workouts.** `/gym/workout` walks the session exercise by exercise with the animated
  demo on screen, set rows to tick, a rest timer and the screen kept awake (Wake Lock API, where
  the browser has it). Finishing writes the session to the Gym history and to the lift log that
  the progression reads.
- **Goal-based recommendations.** "For you" asks for a goal (build muscle, get stronger, lose fat
  and keep muscle, general fitness, move better), equipment (full gym, dumbbells and a bench,
  bodyweight and bands) and level, and returns groups of two or three exercises each with a
  prescription and a reason. Muscles with no sets in the last seven days get their own group, a
  Recover day puts lighter options first, and a stalled lift brings in close variations. Picks
  can be added to a session of the program.
- **Exercise library.** 1,324 exercises, each with a still image, an animated demo, step
  instructions and the muscles it works drawn on a body map. Every program lift links to its
  tutorial.
- **History import.** Training history from FitNotes, Strong, Hevy or a generic CSV, and body
  weight from an Apple Health export. Imported sessions go to the Gym history and, for days that
  have no lift row yet, to the lift log; nothing already logged is overwritten.

## AI features

With `ANTHROPIC_API_KEY` set on the server, signed-in users get:

| Feature | Where | Without Claude |
| --- | --- | --- |
| Day-note parsing | Today, close-the-day box | A rule-based reader in the browser logs the fields it reads reliably |
| Coach conversation | Coach | The conversation box shows one line saying it needs Claude. Everything else on the Mentor works through forms and buttons: the intake, building and forecasting, starting, editing values, accepting, declining and reverting, re-planning, the weekly review. A sleep trade, a course to weigh and a reverse-engineered goal path can only be filed from the conversation. |
| Course lookup on the web (also needs `AI_WEB_SEARCH=1` on the server) | Mentor conversation, course questions | Off by default, and without it Claude gives prices and dates as estimates that may be out of date, and puts the current price, the dates and the recognition on the list of what to verify before paying. |
| AI twin (a profile built from text or screenshots you choose to give it) | Forecast, before a plan exists | A "Needs Claude" note in its place |
| "Simulate anything" on the twin | Forecast, before a plan exists | The quick model still works; free-text simulation needs Claude |
| Claim check with tools | Coach → Why the plan looks this way → Claims | The closest entries in the built-in guide are shown |
| Skin check from photos | Home → All domains → Presentation | A "Needs Claude" note in its place |
| "Plan with Claude" for the week's people | Home → People | Not shown; the rule-based "who to see" list still works |

Claude is unavailable when the server has no key, when the server cannot be reached, and always
in guest mode (the relay only answers signed-in users). In those cases every feature above falls
back as listed and the rest of the app is unaffected; the engine, the rehearsal and the weekly
review never need Claude. Settings → Assistant shows which case applies. Dictation is separate:
it uses the browser's own speech recognition (Web Speech API) and the microphone button is hidden
where the browser has none.

## Quick start

Needs Docker with the Compose plugin.

```bash
git clone https://github.com/Erfan-m7/peak-system
cd peak-system
cp .env.example .env
docker compose up -d --build
```

Open <http://localhost:8080>. The first run downloads about 140 MB of exercise images and
animations into `./media`, once. Create a profile with a passkey, or choose "Continue without an
account".

Passkeys only work on `http://localhost` or over HTTPS on a real hostname. To use the app from a
phone, to turn on invite-only signup or to enable the AI features, read
[docs/SELF_HOSTING.md](docs/SELF_HOSTING.md).

## Local development

```bash
# API on :3000
cd api && npm i && DATA_DIR=./data node server.js

# frontend with hot reload on :5173, proxying /api to :3000
cd frontend && npm i && npm run dev
```

- In development the exercise media comes from a CDN (`frontend/.env.development` sets
  `VITE_IMG_BASE` and `VITE_GIF_BASE`), so the 140 MB media folder is not needed.
- Guest mode needs no API at all.
- To create a passkey profile against the dev server, start the API with
  `ORIGIN=http://localhost:5173` (the origin is checked on every passkey ceremony and defaults to
  `http://localhost:8080`).
- To try the AI features, also pass `ANTHROPIC_API_KEY=…` to the API.

## Tests

```bash
cd frontend
npm test          # vitest: src/peak (the engine, the areas, the Mentor), the libs and the session store
npm run lint      # eslint src
npm run build     # production build into dist/

cd api
npm test          # node --test: auth, storage, the Claude relay and the browser AI client
```

The API tests stub the Anthropic client and need no key and no network.

There is also a browser smoke run in `frontend/e2e/`. It needs Playwright with Chromium, which is
not a dependency in `package.json`: the kit loads it with `require()`, so install it where Node
can resolve it, for example `npm i --no-save playwright && npx playwright install chromium` in
`frontend/`.

```bash
cd frontend
npm run build && npm run e2e                       # e2e/smoke.mjs: every route, seeded state
node e2e/shot.mjs --route /progress --seed 3weeks --out /tmp/week.png   # one screenshot (needs a dev server on :5173)
```

The smoke run loads every route, all eighteen area pages included, with the seeded three-week
state (dark at phone width, light at 1280 px), plus a fresh state and a stubbed signed-in profile
on a few routes, checks that the paths from before the three tabs redirect to their new places,
and fails on a console error, an error screen, a nearly empty page, a wrong route or sideways
overflow. `e2e/kit.mjs` is the same thing as a library: it seeds a state, can freeze the clock,
and can stub the API as a signed-in profile with canned Claude replies, including replies that
call tools, which is how the Mentor's conversation is exercised in a browser. See
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#tests).

## Data and privacy

- **Where data lives.** A signed-in profile's state is one JSON file on your server,
  `data/state-<user id>.json`, next to `data/db.json` (profile names and passkey public keys) and
  `data/secret` (the session-signing key). Nothing in that folder is encrypted. A copy of the
  state also sits in the browser's `localStorage`; signing out removes that copy.
- **Guest mode stays on the device.** Without an account the state exists only in that browser's
  `localStorage`. Nothing is sent to the server, and the AI features are off.
- **No telemetry.** The app makes no requests to third parties, with two exceptions you control:
  the Claude relay below, and exercise media if you point `VITE_IMG_BASE` / `VITE_GIF_BASE` at a
  CDN (the development default; the Docker build serves media from your own server).
- **Backup.** Settings → "Back up everything" downloads the whole state as JSON; "Restore a
  backup" replaces what is there.
- **Plan sharing.** Settings → "Share your plan" writes a small file (or a printable page) meant
  for someone else. It contains what you intend to do: the who-statement, rules, wake, bed and
  training times and days, the areas, the goal chosen per area, if-then plans, the season and its
  priorities, this week's priority, the lifting goal, and the Gym goal, equipment, level and
  picked exercises and the program. While a plan is running it also carries the plan's settings:
  sleep and training settings, your work hours and the focus and reading blocks, identity, the
  engine settings, the layout, and which areas are on; never the food numbers (they come from your
  body), a sleep trade, or anything inside an area (amounts in Money, courses, your mission and
  goals). It leaves out everything that records what you did or who you are: all logs and
  measurements (check-ins, sleep, weight, waist, lifts, notes), workout history, weight and
  height, the Mentor's answers about you and its conversation, the history of changes, the AI
  twin, skin checks, people's names, claims history, experiment dates and results, and
  preferences. Importing a plan merges it into yours without changing anything you already have,
  unless you choose "Replace my plan instead". With a plan running on the receiving side, what
  the plan owns is imported as one change of yours, checked against your own limits; values your
  limits refuse are listed and not applied. The full table is at the top of
  `frontend/src/peak/share.js`.

### What is sent to Claude

Requests go from the browser to your server's relay (`/api/ai/messages`), which adds your API
key and forwards them to Anthropic. The server logs the user id, model, token counts and timing
of each call, never the prompt or the answer (when Anthropic rejects a request, the first 200 characters of its error message are logged). What each feature puts in the prompt:

| Feature | Sent |
| --- | --- |
| Day-note parsing | The note you typed (up to 2,000 characters), the date, your usual bed and wake times and the targets derived from your profile; if you already wrote a note that day, that earlier note and the values logged for the day. |
| AI twin, build | The text you paste or the files you pick (posts are trimmed to about 90,000 characters, newest first) and any screenshots, plus a summary of your app data: areas, plan times, 14-day averages (sleep, energy, mood, drinks, sessions, body weight), estimated maxes, the system score, your links and up to eight of your rules. Only the resulting profile, the posting-time statistics and the source counts are saved; the source text and images are not. |
| Simulation | Your question (up to 500 characters), the saved twin profile, the same data summary, the research ranges the app computed for matching changes and matching entries from the built-in guide. |
| Claim check | The claim (up to 300 characters). Claude can then call two tools that run in your browser: a search of the built-in guide, and a summary of your numbers (goal text, areas, weight, training days and sessions per week, your strongest personal link, sleep hours, drinks per week, sunscreen and skincare days, protein days, high-stress days, water). Without tool support the same two things are put in the prompt directly. |
| Skin check | The photos (up to four slots; redrawn in the browser at about 1.2 megapixels, which drops the file's metadata, where the browser supports it) and your note (up to 600 characters). Through tools: guide entries, your earlier skin-check results and the 14-day lifestyle summary above. The photos are sent for analysis and are not saved, in the browser or on the server; the result and the number of photos are. |
| Mentor conversation | Your message (up to 1,500 characters), the last eight turns of this conversation, the Mentor's instructions, the list of what a proposal may change, and today's date and whether a plan is running. Claude then reads through tools that run in your browser, as it needs them: the person model (everything you answered in the intake and on the area pages, including free text such as injuries and, if you entered them, amounts such as income, savings and debts); your plan's values and the reason beside each; the engine's status (readiness, flags, goal gaps, a running sleep trade, what it has learned, last week against what was simulated, open proposals); up to 28 days of logs as numbers and ids (sleep times, weight, check-in fields, lifts, steps ticked or skipped); the playbook; the KPI tracker; guide entries; and one area at a time, where People gives first names, roles and days since contact only. Never sent: photos, day notes, surnames, the twin, or the conversations of the other features. If the server has web lookup on (`AI_WEB_SEARCH`), a question about a course or qualification may also make Claude search the web; the searches are Claude's own queries, run by Anthropic, and the pages it returns are shown with the answer. The tools can file proposals and nothing else: none of them can accept, decline or revert a change. |
| People planner | For each person in your circle: first name only, their role, how often you aim to see them, days since you last did, and whether plans with them usually involve drinks. Plus your goal text, season name, who-statement, areas, training days and time, a 14-day social and mood summary, today's capacity label, and parts of the twin profile if you built one. Surnames are not sent. |

What Anthropic does with API requests is governed by its own terms, not by this app.

## Known limits

- The Docker images were not built, and Docker Compose was not run end to end, in the environment
  this version was developed in. The compose file, Dockerfiles and nginx config are adapted from
  openGym's; the CI workflow (`.github/workflows/test.yml`) has a job that builds both images.
- No call has been made to the real Anthropic API from that environment. The relay, the Mentor's
  conversation and every other AI feature are tested against a stubbed client and stubbed replies
  only, including stubbed tool calls and web-search results. The default model ids, the request
  options and the web search tool in `api/ai.js` have therefore not been exercised against the
  live service, and how well Claude uses the Mentor's tools is untested.
- The plays of the ten newer areas are mostly graded "Partly" on the guide's scale, on purpose:
  the evidence behind them is thinner than for sleep, training or food. Their simulations are
  arithmetic on your own numbers (hours, amounts, counts), not models of outcomes.
- The engine's weights (how plays are ranked, readiness, the adherence prior) are stated
  judgement, not findings. Projections are ranges from research averages and arithmetic, not
  promises.
- The importers are tested with fixtures that use the documented column headers of FitNotes,
  Strong, Hevy and Apple Health, not with real exports from those apps.
- The passkey ceremonies themselves (registering and signing in with a real authenticator) are
  not covered by automated tests; sessions, invite codes and error paths are.
- English only.
- One passkey per profile and no account recovery: losing the passkey loses access to the
  profile (the data stays in `./data`).
- The engine keeps 400 days of daily logs (check-ins, weight, sleep, lifts); older days are pruned
  on save. Workout history in the Gym section is kept.

## Documentation

- [docs/SELF_HOSTING.md](docs/SELF_HOSTING.md): HTTPS and passkeys, every setting, invite-only
  signup, enabling AI, backups, updating.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): layout, routes, the engine, its areas and the
  Mentor, state, the backend contract, how to add things, tests.
- [docs/ENGINE_PLAN.md](docs/ENGINE_PLAN.md): the requirement and design reasoning behind the
  engine.
- [SECURITY.md](SECURITY.md): the security model and how to report a problem.
- [CONTRIBUTING.md](CONTRIBUTING.md), [CHANGELOG.md](CHANGELOG.md).
- [docs/HISTORY.md](docs/HISTORY.md) and [docs/research/](docs/research/): the prototype that
  preceded this app, the research behind its layout, and the research behind the engine's life
  areas and plays (`life-areas.md`, `high-performer.md`).

## Licence and attribution

Peak System is free software under the [GNU AGPL v3.0](LICENSE).

It is a fork of [openGym](https://github.com/DuarteSantos8/openGym) by Duarte Santos, a
self-hosted gym tracker. The fork first added an "AI Coach" to openGym; a Peak System prototype
(one vanilla-JS page) was then developed alongside it, and this version rebuilt the prototype on
openGym's React components, API and deployment, keeping openGym's exercise library, guided
workout, importers and passkey accounts and removing the rest. [CHANGELOG.md](CHANGELOG.md)
lists what was kept, adapted and removed.

Exercise names, instructions, images and animations come from
[hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset) and keep that
dataset's own terms. The body-map outlines derive from
[MuscleMap](https://github.com/melihcolpan/MuscleMap) by Melih Colpan (MIT). Details are in
[NOTICE.md](NOTICE.md).
