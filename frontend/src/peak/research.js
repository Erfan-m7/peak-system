// Built by scripts/map/build.py from docs/research/performance: do not edit by hand.
export default {
 "groups": {
  "body": {
   "t": "Body",
   "c": "#64b5f6"
  },
  "mind": {
   "t": "Mind",
   "c": "#c792ea"
  },
  "exec": {
   "t": "Execution",
   "c": "#ffd166"
  },
  "world": {
   "t": "Surroundings",
   "c": "#a5d6a7"
  }
 },
 "elements": [
  {
   "id": "sleep",
   "t": "Sleep & recovery",
   "g": "body"
  },
  {
   "id": "food",
   "t": "Nutrition",
   "g": "body"
  },
  {
   "id": "train",
   "t": "Training",
   "g": "body"
  },
  {
   "id": "health",
   "t": "Health markers",
   "g": "body"
  },
  {
   "id": "psych",
   "t": "Psychology",
   "g": "mind"
  },
  {
   "id": "focus",
   "t": "Focus",
   "g": "mind"
  },
  {
   "id": "drive",
   "t": "Drive",
   "g": "exec"
  },
  {
   "id": "habits",
   "t": "Habits",
   "g": "exec"
  },
  {
   "id": "skill",
   "t": "Skill",
   "g": "exec"
  },
  {
   "id": "people",
   "t": "People",
   "g": "world"
  },
  {
   "id": "env",
   "t": "Environment",
   "g": "world"
  }
 ],
 "nodes": [
  {
   "id": "sleephours",
   "layer": "do",
   "s": "8 h in bed",
   "t": "8 h in bed every night",
   "el": "sleep",
   "area": "sleep",
   "d": "Give yourself about 8 hours in bed, every night. In the trial, 8 h a night caused no build-up of attention lapses over two weeks; 6 h did."
  },
  {
   "id": "allnighter",
   "layer": "do",
   "s": "No all-nighters",
   "t": "No all-nighters",
   "el": "sleep",
   "area": "sleep",
   "d": "Avoid a full night without sleep, above all before a day that needs your head."
  },
  {
   "id": "regular",
   "layer": "do",
   "s": "Sleep times",
   "t": "Same sleep and wake times",
   "el": "sleep",
   "area": "sleep",
   "d": "Go to bed and get up at about the same times every day, weekends included."
  },
  {
   "id": "extend",
   "layer": "do",
   "s": "Sleep longer",
   "t": "Extend sleep (athletes)",
   "el": "sleep",
   "area": "sleep",
   "d": "Aim for about 10 h in bed for several weeks; tested in athletes who were sleeping too little."
  },
  {
   "id": "nap",
   "layer": "do",
   "s": "Short nap",
   "t": "Nap 10–20 min, afternoon",
   "el": "sleep",
   "area": "sleep",
   "d": "A 10–20 minute nap in the early afternoon. 10 min helps at once; 20 min helps after about half an hour."
  },
  {
   "id": "longnap",
   "layer": "do",
   "s": "Long nap first",
   "t": "Nap 30+ min before a task",
   "el": "sleep",
   "area": "sleep",
   "d": "A nap of 30 minutes or more right before you need to perform: you wake groggy before it helps."
  },
  {
   "id": "dailynap",
   "layer": "do",
   "s": "Hour-long naps",
   "t": "Napping 1 h+ every day",
   "el": "sleep",
   "area": "sleep",
   "d": "Napping an hour or more every day, out of habit."
  },
  {
   "id": "screens",
   "layer": "do",
   "s": "Screens in bed",
   "t": "Screens before sleep",
   "el": "sleep",
   "area": "sleep",
   "d": "A bright phone or tablet in the last 90 minutes before sleep."
  },
  {
   "id": "light",
   "layer": "do",
   "s": "Daylight",
   "t": "Bright days, dim evenings",
   "el": "sleep",
   "area": "sleep",
   "d": "Bright light through the day (outdoors if you can), dim light in the 3 hours before bed, dark while you sleep."
  },
  {
   "id": "bedroom",
   "layer": "do",
   "s": "Cool bedroom",
   "t": "Bedroom at 20–25 °C",
   "el": "sleep",
   "area": "sleep",
   "d": "Night-time indoor temperature of 20-25 °C (68-77 °F)"
  },
  {
   "id": "bath",
   "layer": "do",
   "s": "Warm bath",
   "t": "Warm bath 1–2 h before bed",
   "el": "sleep",
   "area": "sleep",
   "d": "Bath or shower at 40-42.5 °C, about 10 min, 1-2 h before bedtime"
  },
  {
   "id": "sleepbefore",
   "layer": "do",
   "s": "Sleep before",
   "t": "Sleep before learning",
   "el": "sleep",
   "area": "sleep",
   "d": "A normal night of sleep before you learn something new."
  },
  {
   "id": "sleepafter",
   "layer": "do",
   "s": "Sleep after",
   "t": "Sleep after learning",
   "el": "sleep",
   "area": "sleep",
   "d": "A normal night of sleep after you learn something new."
  },
  {
   "id": "apnoea",
   "layer": "do",
   "s": "Treat apnoea",
   "t": "Treat sleep apnoea (CPAP)",
   "el": "sleep",
   "area": "sleep",
   "d": "If you snore and are sleepy in the day, ask for a sleep study; if it shows apnoea, use CPAP every night."
  },
  {
   "id": "coffee",
   "layer": "do",
   "s": "Morning coffee",
   "t": "Coffee in the morning",
   "el": "food",
   "area": "fuel",
   "d": "About 1–2 coffees (roughly 100–200 mg caffeine) in the morning. Rested people get sharper attention and reaction time at about 40–300 mg; daily drinkers mostly get back to their normal level."
  },
  {
   "id": "cafshort",
   "layer": "do",
   "s": "Coffee if short",
   "t": "Caffeine after a short night",
   "el": "food",
   "area": "fuel",
   "d": "Caffeine when you have slept badly or too little, early enough in the day not to spoil the next night."
  },
  {
   "id": "cafpre",
   "layer": "do",
   "s": "Pre-workout caf",
   "t": "Caffeine 3–6 mg/kg pre-training",
   "el": "food",
   "area": "fuel",
   "d": "3–6 mg/kg body mass (about 200–400 mg for a 70 kg adult), most often taken 60 min before exercise; the minimal effective dose may be as low as ~2 mg/kg"
  },
  {
   "id": "cafrare",
   "layer": "do",
   "s": "Rare caffeine",
   "t": "Caffeine if you rarely have it",
   "el": "food",
   "area": "fuel",
   "d": "A dose of caffeine when you are not used to it."
  },
  {
   "id": "caffeine",
   "layer": "do",
   "s": "Late caffeine",
   "t": "Caffeine within 9 h of bed",
   "el": "food",
   "area": "fuel",
   "d": "A regular coffee (about 100 mg) less than ~9 hours before bed, or a pre-workout (about 220 mg) less than ~13 hours before."
  },
  {
   "id": "alcohol",
   "layer": "do",
   "s": "Evening drinks",
   "t": "Alcohol in the evening",
   "el": "food",
   "area": "limits",
   "d": "Even about two drinks in the evening."
  },
  {
   "id": "binge",
   "layer": "do",
   "s": "Heavy night",
   "t": "A heavy drinking night",
   "el": "food",
   "area": "limits",
   "d": "A night of heavy drinking; the effects carry into the next day after the alcohol has cleared."
  },
  {
   "id": "drinks",
   "layer": "do",
   "s": "7+ drinks/wk",
   "t": "More than 7 drinks a week",
   "el": "food",
   "area": "limits",
   "d": "More than about 100 g of alcohol a week (7 US or 12 UK standard drinks)."
  },
  {
   "id": "protein",
   "layer": "do",
   "s": "Protein",
   "t": "Protein ~1.6 g/kg a day",
   "el": "food",
   "area": "fuel",
   "d": "About 1.6 g of protein per kg of body weight a day while you train, in 3–4 servings of 20–40 g."
  },
  {
   "id": "creatine",
   "layer": "do",
   "s": "Creatine",
   "t": "Creatine 3–5 g a day",
   "el": "food",
   "area": "fuel",
   "d": "Creatine monohydrate, 3–5 g every day, alongside training."
  },
  {
   "id": "carbslong",
   "layer": "do",
   "s": "Carbs on the go",
   "t": "Carbs 60–90 g/h in long efforts",
   "el": "food",
   "area": "fuel",
   "d": "During exercise over an hour: about 60 g of carbohydrate an hour for 2–3 h, up to 90 g/h of glucose plus fructose beyond 2.5 h."
  },
  {
   "id": "carbs",
   "layer": "do",
   "s": "Training carbs",
   "t": "Carbs matched to training",
   "el": "food",
   "area": "fuel",
   "d": "Daily carbohydrate scaled to training: 3–5 g/kg/day light; 5–7 g/kg/day moderate (~1 h/day); more for high volume"
  },
  {
   "id": "water",
   "layer": "do",
   "s": "Water",
   "t": "Drink enough to lose <2%",
   "el": "food",
   "area": "fuel",
   "d": "Drink enough that you lose less than 2% of your body weight in sweat (1.4 kg for a 70 kg person); thirst covers most office days."
  },
  {
   "id": "food",
   "layer": "do",
   "s": "Whole food",
   "t": "Mostly whole, unprocessed food",
   "el": "food",
   "area": "fuel",
   "d": "Most of what you eat is food, not ultra-processed products."
  },
  {
   "id": "volume",
   "layer": "do",
   "s": "10+ sets/week",
   "t": "Lift 10+ sets/muscle/week",
   "el": "train",
   "area": "train",
   "d": "About 10 or more hard sets for each muscle group every week."
  },
  {
   "id": "minlift",
   "layer": "do",
   "s": "Minimal lifting",
   "t": "1 hard set, 1–3× a week",
   "el": "train",
   "area": "train",
   "d": "A single set of 6-12 reps at 70-85% of 1RM, performed 1-3 times per week"
  },
  {
   "id": "strength",
   "layer": "do",
   "s": "Strength",
   "t": "Strength train 30–60 min/wk",
   "el": "train",
   "area": "train",
   "d": "Muscle-strengthening work totalling 30–60 minutes a week."
  },
  {
   "id": "walkjog",
   "layer": "do",
   "s": "Brisk walk/jog",
   "t": "Brisk walk or jog",
   "el": "train",
   "area": "train",
   "d": "Walking or jogging at a pace that feels hard; harder sessions worked better."
  },
  {
   "id": "cardio",
   "layer": "do",
   "s": "Cardio",
   "t": "Steady cardio",
   "el": "train",
   "area": "train",
   "d": "Continuous moderate-intensity endurance training (weeks to months)"
  },
  {
   "id": "intervals",
   "layer": "do",
   "s": "Intervals",
   "t": "Hard intervals of 2+ min",
   "el": "train",
   "area": "train",
   "d": "Long intervals (≥2 min), high volume (≥15 min of intervals per session), 4-12+ weeks"
  },
  {
   "id": "sprints",
   "layer": "do",
   "s": "Sprints",
   "t": "Sprint intervals",
   "el": "train",
   "area": "train",
   "d": "Repeated brief all-out sprint efforts (sprint interval training)"
  },
  {
   "id": "preexercise",
   "layer": "do",
   "s": "Move first",
   "t": "Exercise before hard thinking",
   "el": "train",
   "area": "train",
   "d": "A single bout of exercise before or during a task that needs your head."
  },
  {
   "id": "dailyex",
   "layer": "do",
   "s": "Exercise daily",
   "t": "Exercise most days",
   "el": "train",
   "area": "train",
   "d": "45–60 minutes of at least moderate exercise, as many days a week as you can."
  },
  {
   "id": "sitbreak",
   "layer": "do",
   "s": "Sitting breaks",
   "t": "Walk 2 min every 20 min",
   "el": "train",
   "area": "train",
   "d": "Break up long sitting with a 2-minute walk every 20 minutes."
  },
  {
   "id": "move",
   "layer": "do",
   "s": "Steps",
   "t": "7–10k steps a day",
   "el": "train",
   "area": "train",
   "d": "About 8,000–10,000 steps a day under 60, 6,000–8,000 from 60."
  },
  {
   "id": "iron",
   "layer": "do",
   "s": "Iron if low",
   "t": "Iron, only if ferritin is low",
   "el": "health",
   "area": "health",
   "d": "Test ferritin first. If it is low (below about 30 µg/L, or 50 if you are tired), take iron as one dose every other day and retest. Not for normal ferritin."
  },
  {
   "id": "bp",
   "layer": "do",
   "s": "Blood pressure",
   "t": "Treat raised blood pressure",
   "el": "health",
   "area": "health",
   "d": "If repeated readings are high, treat it with your doctor; each 10 mmHg lower systolic counts."
  },
  {
   "id": "ldl",
   "layer": "do",
   "s": "LDL",
   "t": "Treat high LDL cholesterol",
   "el": "health",
   "area": "health",
   "d": "If LDL is high for your overall risk, lower it with your doctor (statins in the trials)."
  },
  {
   "id": "depression",
   "layer": "do",
   "s": "Treat depression",
   "t": "Get depression treated",
   "el": "health",
   "area": "health",
   "d": "If low mood lasts, get assessed and treated; screening questionnaires (PHQ-9) flag it, a clinician diagnoses it."
  },
  {
   "id": "smoke",
   "layer": "do",
   "s": "Smoking",
   "t": "Smoking or vaping",
   "el": "health",
   "area": "limits",
   "d": "Smoking cigarettes, or vaping nicotine. Stopping at any age gains years; stopping by 30 avoids almost all of the loss."
  },
  {
   "id": "confidence",
   "layer": "do",
   "s": "Small wins",
   "t": "Build confidence (small wins)",
   "el": "psych",
   "area": "mood",
   "d": "Build belief in a specific task through small wins, watching similar people succeed, and specific feedback."
  },
  {
   "id": "selftalk",
   "layer": "do",
   "s": "Self-talk",
   "t": "Cue-word self-talk",
   "el": "psych",
   "area": "mood",
   "d": "Practise short cue words during training: technique cues (“elbow high”) or motivational ones (“I can do this”)."
  },
  {
   "id": "imagery",
   "layer": "do",
   "s": "Rehearsal",
   "t": "Mental rehearsal",
   "el": "psych",
   "area": "mood",
   "d": "Imagine performing the task step by step, vividly, alongside real practice."
  },
  {
   "id": "reframe",
   "layer": "do",
   "s": "Nerves as fuel",
   "t": "Reframe nerves as fuel",
   "el": "psych",
   "area": "mood",
   "d": "Before a stressful task, tell yourself a racing heart is your body getting ready to perform."
  },
  {
   "id": "reappraise",
   "layer": "do",
   "s": "Reappraise",
   "t": "Reappraise the situation",
   "el": "psych",
   "area": "mood",
   "d": "In the moment, reinterpret what the event means (“feedback, not a verdict”) or take the other person’s view."
  },
  {
   "id": "suppress",
   "layer": "do",
   "s": "Suppressing",
   "t": "Push upsetting thoughts away",
   "el": "psych",
   "area": "mood",
   "d": "Trying not to think about an upsetting event or not to feel the emotion."
  },
  {
   "id": "mindful",
   "layer": "do",
   "s": "Mindfulness",
   "t": "Mindfulness course, 8 weeks",
   "el": "psych",
   "area": "mood",
   "d": "Structured programme (e.g. MBSR-type), about 8 weeks, typically weekly group sessions plus daily home practice"
  },
  {
   "id": "unwind",
   "layer": "do",
   "s": "Slow breathing",
   "t": "Slow breathing, 5 min a day",
   "el": "psych",
   "area": "mood",
   "d": "Five minutes a day of slow breathing with long exhales (e.g. two inhales through the nose, one long exhale)."
  },
  {
   "id": "writing",
   "layer": "do",
   "s": "Writing it out",
   "t": "Expressive writing",
   "el": "psych",
   "area": "mood",
   "d": "Writing about deepest thoughts and feelings on a stressful experience, typically 15-20 min on 3-5 occasions"
  },
  {
   "id": "cbt",
   "layer": "do",
   "s": "CBT",
   "t": "CBT-based programme",
   "el": "psych",
   "area": "mood",
   "d": "Web-based psychological programmes (mostly CBT, stress management, mindfulness) delivered through the workplace over several weeks"
  },
  {
   "id": "selfcrit",
   "layer": "do",
   "s": "Self-criticism",
   "t": "Harsh self-criticism",
   "el": "psych",
   "area": "mood",
   "d": "Fear of mistakes and harsh self-criticism (not the same as high standards, which were not linked to burnout)."
  },
  {
   "id": "switching",
   "layer": "do",
   "s": "Task switching",
   "t": "Switching between tasks",
   "el": "focus",
   "area": "focus",
   "d": "Going back and forth between tasks instead of finishing one block first."
  },
  {
   "id": "interrupt",
   "layer": "do",
   "s": "Interruptions",
   "t": "Interruptions mid-task",
   "el": "focus",
   "area": "focus",
   "d": "Being interrupted part-way through a task, even for a few seconds."
  },
  {
   "id": "notifs",
   "layer": "do",
   "s": "Notifications",
   "t": "Phone notifications on",
   "el": "focus",
   "area": "focus",
   "d": "Calls and messages buzzing during focused work, even unanswered."
  },
  {
   "id": "batch",
   "layer": "do",
   "s": "Alerts batched",
   "t": "Alerts off or batched 3× a day",
   "el": "focus",
   "area": "focus",
   "d": "Notifications off with the phone out of sight, or delivered in three batches a day."
  },
  {
   "id": "social",
   "layer": "do",
   "s": "Less socials",
   "t": "Cut back social media",
   "el": "focus",
   "area": "focus",
   "d": "Cut social media to a set limit (e.g. 10 min per app a day) rather than quitting outright."
  },
  {
   "id": "microbreak",
   "layer": "do",
   "s": "Microbreaks",
   "t": "Microbreaks of up to 10 min",
   "el": "focus",
   "area": "focus",
   "d": "Short breaks of 10 minutes or less taken during work (stretching, walking, relaxing, snacks)"
  },
  {
   "id": "breaks",
   "layer": "do",
   "s": "Set breaks",
   "t": "Scheduled breaks",
   "el": "focus",
   "area": "focus",
   "d": "Breaks at fixed times (e.g. 6 minutes after every 24 minutes of work) instead of when you feel like it."
  },
  {
   "id": "hardgoal",
   "layer": "do",
   "s": "Hard goal",
   "t": "Set a specific, hard goal",
   "el": "drive",
   "area": "direction",
   "d": "A specific, difficult target (e.g. 'draft 1,500 words by Friday 5pm') instead of 'do your best'; works best paired with progress feedback and genuine commitment"
  },
  {
   "id": "teamgoal",
   "layer": "do",
   "s": "Team goal",
   "t": "Set a shared, hard team goal",
   "el": "drive",
   "area": "direction",
   "d": "A specific, difficult goal set for the whole group's output (e.g. 'ship 12 tickets this sprint'), not individual 'beat your colleagues' goals"
  },
  {
   "id": "learngoal",
   "layer": "do",
   "s": "Learning goal",
   "t": "Learning goal on new tasks",
   "el": "drive",
   "area": "direction",
   "d": "When the task is new and complex, set a specific goal for strategies to master (e.g. 'find 3 ways to cut cost per unit') instead of an outcome target"
  },
  {
   "id": "pay",
   "layer": "do",
   "s": "Pay for output",
   "t": "Pay tied to output",
   "el": "drive",
   "area": "direction",
   "d": "Extrinsic incentives directly contingent on performance (piece rates, bonuses per unit)"
  },
  {
   "id": "reward",
   "layer": "do",
   "s": "Rewards",
   "t": "Rewards for enjoyable tasks",
   "el": "drive",
   "area": "direction",
   "d": "Expected tangible rewards given for doing, completing or performing well on an already-interesting task"
  },
  {
   "id": "ifthen",
   "layer": "do",
   "s": "If-then plans",
   "t": "Write if-then plans",
   "el": "habits",
   "area": "direction",
   "d": "Implementation intention: 'If situation X occurs (time/place/cue), then I will do Y', written for the specific goal behaviour"
  },
  {
   "id": "track",
   "layer": "do",
   "s": "Track progress",
   "t": "Track progress in writing",
   "el": "habits",
   "area": "direction",
   "d": "Regularly record progress toward a goal (e.g. weekly log of output, weight, steps); larger effect when progress is physically written down or shared with others"
  },
  {
   "id": "cue",
   "layer": "do",
   "s": "Same cue",
   "t": "Same cue, every day",
   "el": "habits",
   "area": "direction",
   "d": "Repeat one simple behaviour once a day in response to the same daily cue (e.g. after breakfast, drink a glass of water) for ~2–8 months"
  },
  {
   "id": "bundle",
   "layer": "do",
   "s": "Chore + treat",
   "t": "Pair a chore with a treat",
   "el": "habits",
   "area": "direction",
   "d": "Keep a treat (e.g. a gripping audiobook) for when you do the thing you put off."
  },
  {
   "id": "stake",
   "layer": "do",
   "s": "Money on it",
   "t": "Put money on the line",
   "el": "habits",
   "area": "direction",
   "d": "Put down your own money, lost if you don’t follow through."
  },
  {
   "id": "learn",
   "layer": "do",
   "s": "Practice",
   "t": "Deliberate practice",
   "el": "skill",
   "area": "learning",
   "d": "Accumulated hours of effortful, goal-directed practice designed to improve, in rule-bound domains (chess, music, sport)"
  },
  {
   "id": "selftest",
   "layer": "do",
   "s": "Self-testing",
   "t": "Self-test, don’t reread",
   "el": "skill",
   "area": "learning",
   "d": "Retrieval practice: recall answers from memory (flashcards, practice questions, blank-page recall) instead of restudying, ideally with correct-answer feedback"
  },
  {
   "id": "spacing",
   "layer": "do",
   "s": "Spaced review",
   "t": "Space out your reviews",
   "el": "skill",
   "area": "learning",
   "d": "Review material again after a gap; best gap ≈ 20–40% of the time until you need it if that is 1 week, ≈ 5–10% if it is 1 year (e.g. review after ~3–5 weeks to remember for a year)"
  },
  {
   "id": "mixing",
   "layer": "do",
   "s": "Mixed practice",
   "t": "Mix problem types",
   "el": "skill",
   "area": "learning",
   "d": "Mix different problem types or categories within one session (ABCABC) instead of blocking (AAABBB)"
  },
  {
   "id": "feedback",
   "layer": "do",
   "s": "Feedback",
   "t": "Get task-focused feedback",
   "el": "skill",
   "area": "learning",
   "d": "Feedback interventions on performance; helpful when focused on the task and how to improve, harmful when attention shifts to the self (praise, criticism, comparison)"
  },
  {
   "id": "examples",
   "layer": "do",
   "s": "Worked examples",
   "t": "Study worked examples",
   "el": "skill",
   "area": "learning",
   "d": "Study fully worked, correct step-by-step solutions before or alongside solving problems, when new to a topic"
  },
  {
   "id": "mentor",
   "layer": "do",
   "s": "Mentor",
   "t": "Have a mentor",
   "el": "people",
   "area": "people",
   "d": "An ongoing mentoring relationship providing career help (sponsorship, coaching, exposure) and psychosocial support"
  },
  {
   "id": "coach",
   "layer": "do",
   "s": "Coach",
   "t": "Work with a coach",
   "el": "people",
   "area": "people",
   "d": "One-to-one coaching by an internal or external professional coach (not your manager), typically several sessions"
  },
  {
   "id": "ties",
   "layer": "do",
   "s": "Work ties",
   "t": "Build supportive work ties",
   "el": "people",
   "area": "people",
   "d": "Colleagues who help with tasks and offer support; giving help back."
  },
  {
   "id": "lonely",
   "layer": "do",
   "s": "Lonely at work",
   "t": "Loneliness at work",
   "el": "people",
   "area": "people",
   "d": "Feeling disconnected from colleagues."
  },
  {
   "id": "safety",
   "layer": "do",
   "s": "Safe to speak",
   "t": "Make it safe to speak up",
   "el": "people",
   "area": "people",
   "d": "Shared team belief it is safe to speak up, ask questions and admit mistakes"
  },
  {
   "id": "people",
   "layer": "do",
   "s": "People",
   "t": "Time with friends and family",
   "el": "people",
   "area": "people",
   "d": "Seeing or talking with people close to you, most weeks."
  },
  {
   "id": "roomtemp",
   "layer": "do",
   "s": "Room at 22 °C",
   "t": "Keep the room near 22 °C",
   "el": "env",
   "area": "leisure",
   "d": "Indoor air temperature around 21–22 °C; performance falls above 23–24 °C"
  },
  {
   "id": "air",
   "layer": "do",
   "s": "Fresh air",
   "t": "Fresh, well-ventilated air",
   "el": "env",
   "area": "leisure",
   "d": "Office with high outdoor-air ventilation and low CO2 and volatile organic compounds ('Green+') vs conventional high-VOC office"
  },
  {
   "id": "plants",
   "layer": "do",
   "s": "Plants",
   "t": "Plants in your workspace",
   "el": "env",
   "area": "leisure",
   "d": "Adding real plants to a previously bare ('lean') office"
  },
  {
   "id": "nature",
   "layer": "do",
   "s": "Nature",
   "t": "Time in nature, 2 h a week",
   "el": "env",
   "area": "leisure",
   "d": "At least 2 hours a week in green space, in one visit or several."
  },
  {
   "id": "longhours",
   "layer": "do",
   "s": "50+ h weeks",
   "t": "Working 50+ hours a week",
   "el": "env",
   "area": "leisure",
   "d": "Working more than about 50 hours a week, especially with no day off."
  },
  {
   "id": "wfh",
   "layer": "do",
   "s": "Work from home",
   "t": "Work from home",
   "el": "env",
   "area": "leisure",
   "d": "Call-centre employees who volunteered randomly assigned to work from home for 9 months"
  },
  {
   "id": "money",
   "layer": "do",
   "s": "Money buffer",
   "t": "Ease money worries",
   "el": "env",
   "area": "leisure",
   "d": "A cash buffer, so money worry stops taking up your head."
  },
  {
   "id": "sleep",
   "layer": "feel",
   "s": "Sleep",
   "t": "Sleep",
   "el": "sleep",
   "area": "sleep",
   "d": "Hours asleep, how deep and unbroken the sleep is, and whether it falls at a steady time of night."
  },
  {
   "id": "focus",
   "layer": "feel",
   "s": "Attention",
   "t": "Alertness & attention",
   "el": "focus",
   "area": "focus",
   "d": "Staying alert and on task: fewer lapses, quicker reactions, less daytime tiredness."
  },
  {
   "id": "workmem",
   "layer": "feel",
   "s": "Working memory",
   "t": "Working memory",
   "el": "focus",
   "area": "focus",
   "d": "Holding and working with information in mind: planning, reasoning, switching, keeping several things straight."
  },
  {
   "id": "memory",
   "layer": "feel",
   "s": "Memory",
   "t": "Memory",
   "el": "skill",
   "area": "learning",
   "d": "Keeping what you learned and recalling it later."
  },
  {
   "id": "mood",
   "layer": "feel",
   "s": "Mood",
   "t": "Mood",
   "el": "psych",
   "area": "mood",
   "d": "Day-to-day emotional state: more positive feeling, fewer depressive symptoms."
  },
  {
   "id": "anxiety",
   "layer": "feel",
   "s": "Anxiety",
   "t": "Anxiety",
   "el": "psych",
   "area": "mood",
   "d": "Worry and nervous tension. Higher is worse.",
   "bad": true
  },
  {
   "id": "stress",
   "layer": "feel",
   "s": "Stress",
   "t": "Stress",
   "el": "psych",
   "area": "mood",
   "d": "Feeling strained, overloaded or upset by demands. Higher is worse.",
   "bad": true
  },
  {
   "id": "burnout",
   "layer": "feel",
   "s": "Burnout",
   "t": "Burnout",
   "el": "psych",
   "area": "mood",
   "d": "Emotional exhaustion from long-running strain at work. Higher is worse.",
   "bad": true
  },
  {
   "id": "motivation",
   "layer": "feel",
   "s": "Motivation",
   "t": "Intrinsic motivation",
   "el": "drive",
   "area": "direction",
   "d": "Doing the work because it is interesting or meaningful in itself."
  },
  {
   "id": "followthrough",
   "layer": "feel",
   "s": "Follow-through",
   "t": "Follow-through",
   "el": "habits",
   "area": "direction",
   "d": "Actually doing what you planned, day after day, until it runs on its own."
  },
  {
   "id": "skill",
   "layer": "feel",
   "s": "Skill",
   "t": "Skill",
   "el": "skill",
   "area": "learning",
   "d": "How well you perform the specific task: technique, accuracy, fluency."
  },
  {
   "id": "muscle",
   "layer": "feel",
   "s": "Muscle",
   "t": "Muscle mass",
   "el": "train",
   "area": "train",
   "d": "Lean muscle tissue."
  },
  {
   "id": "maxstrength",
   "layer": "feel",
   "s": "Strength",
   "t": "Strength",
   "el": "train",
   "area": "train",
   "d": "Maximal force: the heaviest weight you can move."
  },
  {
   "id": "fitness",
   "layer": "feel",
   "s": "Fitness",
   "t": "Aerobic fitness",
   "el": "train",
   "area": "train",
   "d": "VO2max and endurance: how much oxygen you can use and how long you can keep going."
  },
  {
   "id": "sugar",
   "layer": "feel",
   "s": "Blood sugar",
   "t": "Blood sugar",
   "el": "health",
   "area": "health",
   "d": "Blood glucose after meals and over months (HbA1c). Higher is worse.",
   "bad": true
  },
  {
   "id": "work",
   "layer": "life",
   "s": "Work",
   "t": "Work",
   "el": "",
   "area": "career",
   "d": ""
  },
  {
   "id": "physical",
   "layer": "life",
   "s": "Physical",
   "t": "Physical",
   "el": "",
   "area": "train",
   "d": ""
  },
  {
   "id": "learning",
   "layer": "life",
   "s": "Learning",
   "t": "Learning",
   "el": "",
   "area": "learning",
   "d": ""
  },
  {
   "id": "health",
   "layer": "life",
   "s": "Health",
   "t": "Health",
   "el": "",
   "area": "health",
   "d": ""
  }
 ],
 "edges": [
  {
   "a": "cafpre",
   "b": "physical",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "guest2021"
   ],
   "t": "About 3–6 mg of caffeine per kg of body weight, taken about an hour before exercise, reliably improves performance; higher doses mostly add side-effects.",
   "verb": "helps",
   "effect": "Consistently improves exercise performance at 3–6 mg/kg; 9 mg/kg brings frequent side-effects and is not needed for the benefit",
   "pop": "Trained and recreationally active adults, mostly young men",
   "study": "position stand",
   "limits": "Ceiling: no extra gain above ~6 mg/kg, and 9 mg/kg causes frequent side-effects. Women and older adults are less studied. A dose taken for late-day training costs sleep (see sleep entries).",
   "also": [
    {
     "t": "Caffeine gives a small boost to maximal strength and jump power, around 3% on a one-rep max, clearer for the upper body.",
     "effect": "Maximal strength SMD 0.20 (95% CI 0.03–0.36); power (vertical jump) SMD 0.17 (0.00–0.34); significant for upper body (SMD 0.21), not for lower body (SMD 0.15); roughly 3% on 1RM",
     "sure": "moderate",
     "src": "grgic2018"
    },
    {
     "t": "A moderate caffeine dose makes endurance time trials about 2–3% faster, which matters in competition.",
     "effect": "Time-trial completion time improved ~2.2% (ES 0.41); mean power output +3.0% (ES 0.23) vs placebo; 46 studies",
     "sure": "strong",
     "src": "southward2018"
    },
    {
     "t": "Across 21 meta-analyses, caffeine improves almost every type of exercise tested, most clearly endurance.",
     "effect": "Ergogenic for aerobic endurance, muscle strength, muscular endurance, power, jumping and sprint speed; larger effect for aerobic than anaerobic exercise; evidence quality mostly moderate (GRADE)",
     "sure": "strong",
     "src": "grgic2020"
    },
    {
     "t": "Regular coffee drinkers still get the performance boost from a pre-race caffeine dose.",
     "effect": "Time-trial performance improved similarly in all three habitual-intake tertiles; no relation between habitual intake and the benefit (P = 0.524); n = 40",
     "sure": "moderate",
     "src": "gonalves2017"
    }
   ]
  },
  {
   "a": "cafshort",
   "b": "focus",
   "sign": 1,
   "sure": "strong",
   "size": "large",
   "src": [
    "irwin2020"
   ],
   "t": "When you are short on sleep, caffeine strongly restores reaction speed on attention tasks.",
   "verb": "raises",
   "effect": "Attention response time improved g = 0.86 (44 effect estimates); executive function g = 0.35; 45 publications, 327 effect estimates",
   "pop": "Healthy sleep-deprived adults",
   "study": "meta-analysis",
   "limits": "A counter-measure, not a replacement for sleep. Memory, physical and occupational outcomes were not pooled (only narratively positive). Doses and tests varied widely."
  },
  {
   "a": "coffee",
   "b": "focus",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "mclellan2016"
   ],
   "t": "After a low (about 40 mg, half a cup) to moderate (about 300 mg, 3 cups) dose, alertness, vigilance, attention and reaction time improve; memory and complex reasoning less consistently.",
   "verb": "raises",
   "effect": "Consistent gains in vigilance, attention and reaction time at ~40–300 mg (≈0.5–4 mg/kg)",
   "pop": "Healthy adults, rested and sleep-deprived; military and occupational studies included",
   "study": "review",
   "limits": "If you drink coffee daily, part of the morning lift is undoing overnight withdrawal (Rogers 2010). The effect is larger when you are short of sleep. Stop by early afternoon: a regular coffee needs about 9 h to clear before bed.",
   "also": [
    {
     "t": "Caffeine taken around waking removed the post-waking grogginess dip in attention in a controlled trial.",
     "effect": "Eliminated the psychomotor vigilance (PVT) deficits seen just after waking (sleep inertia) under placebo; only modest effects on the nap sleep itself",
     "sure": "emerging",
     "src": "vandongen2001"
    },
    {
     "t": "If you drink coffee every day, your morning cup mostly just brings you back to normal alertness rather than above it.",
     "effect": "In habitual users, caffeine restored alertness only to the level of non/low consumers on placebo, so no net gain; on placebo, habitual users had lower alertness and more headache (217 medium/high vs 162 non/low consumers)",
     "sure": "moderate",
     "src": "rogers2010"
    }
   ]
  },
  {
   "a": "cafrare",
   "b": "anxiety",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "rogers2010"
   ],
   "t": "In people who rarely have caffeine, a dose can raise anxiety, especially in a genetically sensitive group; regular users become tolerant.",
   "verb": "raises",
   "effect": "Caffeine increased anxiety in non/low consumers, especially carriers of the ADORA2A rs5751876 variant; substantial tolerance to the anxiety effect developed with frequent use",
   "pop": "Healthy adults, n = 379",
   "study": "RCT",
   "limits": "The anxiety effect fades with regular use, but so does the net alertness gain. Genetic association rests on one main variant."
  },
  {
   "a": "caffeine",
   "b": "sleep",
   "sign": -1,
   "sure": "strong",
   "size": null,
   "src": [
    "gardiner2023"
   ],
   "t": "Caffeine costs about 45 minutes of sleep on average; a regular coffee should be finished about 9 hours before bed, a pre-workout about 13 hours before.",
   "verb": "lowers",
   "effect": "Pooled: total sleep time −45 min, sleep efficiency −7%, sleep-onset latency +9 min, wake after sleep onset +12 min; to avoid TST loss, coffee ≥8.8 h and a pre-workout serving ≥13.2 h before bed",
   "pop": "Healthy adults, 24 studies",
   "study": "meta-analysis",
   "limits": "Cut-offs are modelled estimates. Caffeine half-life ranges about 2–10 h between people. Black tea (47 mg) had no cut-off. By these cut-offs, a regular coffee in the morning to early afternoon is low risk for most people.",
   "also": [
    {
     "t": "A strong caffeine dose (400 mg) even 6 hours before bed cut sleep by over an hour, and people did not realise it.",
     "effect": "Taken 6 h before bed, objective total sleep time fell by more than 1 h; all three timings disrupted sleep vs placebo; participants did not notice the loss",
     "sure": "moderate",
     "src": "drake2013"
    },
    {
     "t": "Dose matters: one small coffee (100 mg) 4 hours before bed did not measurably harm sleep, but 400 mg disrupted sleep even 12 hours later.",
     "effect": "400 mg disrupted sleep even when taken 12 h before bed; 100 mg taken 4 h before bed had no significant effect",
     "sure": "emerging",
     "src": "gardiner2025"
    }
   ]
  },
  {
   "a": "alcohol",
   "b": "sleep",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "gardiner2025b"
   ],
   "t": "Even about two drinks in the evening reduces REM sleep, and more alcohol reduces it further, even if it helps you nod off.",
   "verb": "lowers",
   "effect": "REM sleep reduced already at ≤0.5 g/kg, with larger reductions at higher doses (dose-response); high doses may shorten sleep-onset latency; effects on total sleep time, efficiency and WASO too uncertain to quantify",
   "pop": "Healthy adults",
   "study": "meta-analysis",
   "limits": "Faster sleep onset at high doses is offset by worse REM disruption later in the night. Total sleep time effect not established.",
   "also": [
    {
     "t": "Drinking in the evening reduced overnight recovery (by heart-rate variability) in a dose-dependent way, by about 9 percentage points after a little and nearly 40 after a lot.",
     "effect": "HRV-derived physiological recovery in the first 3 h of sleep fell by 9.3, 24.0 and 39.2 percentage units after low, moderate and high intake; n = 4,098",
     "sure": "moderate",
     "src": "pietil2018"
    }
   ]
  },
  {
   "a": "binge",
   "b": "muscle",
   "sign": -1,
   "sure": "emerging",
   "size": null,
   "src": [
    "parr2014"
   ],
   "t": "Heavy drinking after a workout cut the muscle-building response by about a quarter even with protein, and by over a third without it.",
   "verb": "lowers",
   "effect": "Myofibrillar protein synthesis 24% lower with alcohol + protein and 37% lower with alcohol + carbohydrate vs protein alone",
   "pop": "8 physically active men",
   "study": "RCT",
   "limits": "Small crossover, single session, binge-level dose; long-term muscle gain not measured. Protein co-ingestion partly offsets the effect."
  },
  {
   "a": "binge",
   "b": "focus",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "gunn2018"
   ],
   "t": "The day after heavy drinking, even with alcohol cleared, attention and memory are measurably worse.",
   "verb": "lowers",
   "effect": "Next-day sustained attention impaired g = 0.47 (0.07–0.87); short-term memory g = 0.64; long-term memory g = 0.59; driving impaired",
   "pop": "1,163 participants across 19 studies (11 meta-analysed)",
   "study": "meta-analysis",
   "limits": "Small, methodologically variable literature with wide confidence intervals; memory findings mixed in narrative synthesis."
  },
  {
   "a": "drinks",
   "b": "health",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "zhao2023"
   ],
   "t": "Light drinking does not lower death risk, and risk rises clearly above about 2 drinks a day for women and 3 for men.",
   "verb": "hurts",
   "effect": "All-cause mortality significantly higher at ≥25 g/day in women and ≥45 g/day in men; occasional/low-volume drinking showed no protective effect (RR 0.96, 0.86–1.06); 107 cohorts, 4.8 M people",
   "pop": "Adults in 107 cohort studies",
   "study": "meta-analysis",
   "limits": "Observational. Corrects for the 'sick quitter' bias that made light drinking look protective in older studies.",
   "also": [
    {
     "t": "Death risk is lowest at no more than about 7 drinks a week; above that it climbs.",
     "effect": "All-cause mortality lowest at or below ~100 g/week; stroke risk rose roughly linearly with intake, with no clear threshold",
     "sure": "moderate",
     "src": "wood2018"
    }
   ]
  },
  {
   "a": "protein",
   "b": "muscle",
   "sign": 1,
   "sure": "strong",
   "size": "small",
   "src": [
    "morton2018"
   ],
   "t": "Eating about 1.6 g of protein per kg body weight a day while lifting adds a little more muscle; going higher gives little extra.",
   "verb": "raises",
   "effect": "Protein supplementation added 0.30 kg fat-free mass (0.09–0.52); gains plateaued at total intake of ~1.62 g/kg/day; 49 RCTs, n = 1,863",
   "pop": "Adults doing resistance training",
   "study": "meta-analysis",
   "limits": "Little extra gain above ~1.6 g/kg/day. Smaller effect with age, larger in trained lifters (0.75 kg).",
   "also": [
    {
     "t": "Sports nutrition experts recommend 1.4–2.0 g protein per kg daily, in doses of about 20–40 g every 3–4 hours.",
     "effect": "Recommended to keep muscle protein balance positive; pre-sleep 30–40 g casein raises overnight muscle protein synthesis",
     "sure": "moderate",
     "src": "jger2017"
    },
    {
     "t": "Spreading protein evenly across meals raised daily muscle-building by 25% in a small study, but total protein matters more.",
     "effect": "24-h muscle protein synthesis 25% higher with even distribution (0.075 vs 0.056 %/h)",
     "sure": "emerging",
     "src": "mamerow2014"
    }
   ]
  },
  {
   "a": "protein",
   "b": "maxstrength",
   "sign": 1,
   "sure": "strong",
   "size": "small",
   "src": [
    "morton2018"
   ],
   "t": "Extra protein during training adds about 2.5 kg to one-rep-max strength gains.",
   "verb": "raises",
   "effect": "1RM strength increased by 2.49 kg more (0.64–4.33) than training without supplementation",
   "pop": "49 RCTs, n = 1,863 adults",
   "study": "meta-analysis",
   "limits": "Small effect, mainly relevant once total intake is below ~1.6 g/kg/day."
  },
  {
   "a": "creatine",
   "b": "maxstrength",
   "sign": 1,
   "sure": "strong",
   "size": "small",
   "src": [
    "lanhers2017"
   ],
   "t": "Daily creatine makes upper-body strength gains reliably bigger, a small-to-moderate effect.",
   "verb": "raises",
   "effect": "Bench press ES 0.27 (0.13–0.40); global upper-limb strength ES 0.32; 53 RCTs, ~1,140 people; no moderation by population or dose",
   "pop": "Adults, trained and untrained",
   "study": "meta-analysis",
   "limits": "Small-to-moderate effect, for efforts under ~3 min. Safe in healthy people up to 30 g/day for 5 years (ISSN 2017)."
  },
  {
   "a": "creatine",
   "b": "muscle",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "chilibeck2017"
   ],
   "t": "In older adults who lift weights, creatine adds about 1.4 kg more lean mass.",
   "verb": "raises",
   "effect": "Lean tissue mass +1.37 kg (0.97–1.76) vs placebo plus training; 22 RCTs, n = 721",
   "pop": "Older adults",
   "study": "meta-analysis",
   "limits": "Part of early gain is water in muscle. Needs training alongside."
  },
  {
   "a": "creatine",
   "b": "memory",
   "sign": 1,
   "sure": "moderate",
   "size": "small",
   "src": [
    "xu2024"
   ],
   "t": "Creatine gives a small, fairly consistent memory boost.",
   "verb": "raises",
   "effect": "Memory SMD 0.31 (0.18–0.44), moderate certainty; 16 RCTs, n = 492",
   "pop": "Adults 20–76 y, healthy and with disease",
   "study": "meta-analysis",
   "limits": "Attention and processing speed results are low certainty and were corrected in 2025. Larger effects in people with disease, ages 18–60, and women."
  },
  {
   "a": "carbslong",
   "b": "physical",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "stellingwerff2014"
   ],
   "t": "Taking carbohydrate during long exercise improved performance in over 80% of studies, more so the longer the session.",
   "verb": "helps",
   "effect": "82% of 61 studies (n = 679) showed significant performance benefit; benefit grows with exercise duration (p = 0.0036)",
   "pop": "Endurance-trained adults",
   "study": "review",
   "limits": "Benefit larger the longer the event. For >2 h, the benefit is linked to high delivery (>90 g/h).",
   "also": [
    {
     "t": "In 2–3 hour sessions, about 60 g of carbohydrate per hour is the useful ceiling for a single sugar.",
     "effect": "Single-source carbohydrate is oxidised at up to ~60 g/h, the recommended rate for 2–3 h exercise",
     "sure": "strong",
     "src": "jeukendrup2014"
    },
    {
     "t": "For events over 2.5 hours, mixing glucose and fructose lets trained athletes use up to 90 g of carbohydrate an hour.",
     "effect": "Well-trained athletes can metabolise up to 90 g/h when multiple transportable carbohydrates are used (different gut transporters SGLT1 and GLUT5)",
     "sure": "strong",
     "src": "cermak2013"
    }
   ]
  },
  {
   "a": "carbs",
   "b": "physical",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "thomas2016"
   ],
   "t": "Experts advise matching daily carbohydrate to training: about 3–5 g/kg on light days and 5–7 g/kg on moderate days.",
   "verb": "helps",
   "effect": "Consensus daily targets to match fuel to training load; periodise intake to training demands",
   "pop": "Athletes",
   "study": "position stand",
   "limits": "Targets, not outcome effect sizes. Non-athletes and light exercisers do not need high intakes."
  },
  {
   "a": "water",
   "b": "focus",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "wittbrodt2018"
   ],
   "t": "Losing 2% or more of body weight as fluid starts to impair attention and coordination.",
   "verb": "raises",
   "effect": "Impairment became significant from ~2% body-mass loss; attention, motor coordination and complex problem-solving most affected; simple reaction time little affected",
   "pop": "Adults in experimental dehydration studies",
   "study": "meta-analysis",
   "limits": "Other reviews find effects less consistent below 2% and clearer at 3–5%. Thirst usually prevents this in daily office life."
  },
  {
   "a": "water",
   "b": "physical",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "sawka2007"
   ],
   "t": "During exercise, aim to lose no more than 2% of body weight in sweat; beyond that, endurance suffers.",
   "verb": "helps",
   "effect": "Drink during exercise to prevent >2% body-weight loss and large electrolyte changes to avoid compromised performance; sweat rates vary widely between people",
   "pop": "Exercising adults",
   "study": "position stand",
   "limits": "Some studies find drinking to thirst is enough for up to ~4% loss in time trials. Drinking more than you sweat is not better."
  },
  {
   "a": "food",
   "b": "health",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "lane2024"
   ],
   "t": "People who eat the most ultra-processed food have about 50% higher risk of dying from heart disease.",
   "verb": "helps",
   "effect": "About 50% higher risk of cardiovascular-disease death (convincing evidence); 45 pooled analyses, ~9.9 M participants",
   "pop": "Adults in cohort studies",
   "study": "meta-analysis",
   "limits": "Umbrella review of observational studies; residual confounding and varying UPF definitions possible."
  },
  {
   "a": "food",
   "b": "anxiety",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "lane2024"
   ],
   "t": "High ultra-processed food intake is linked to about 50% higher odds of anxiety and common mental disorders.",
   "verb": "lowers",
   "effect": "48–53% higher risk of anxiety and common mental disorders (convincing evidence grade)",
   "pop": "Adults in cohort and cross-sectional studies",
   "study": "meta-analysis",
   "limits": "Observational; reverse causation (low mood leading to poor diet) possible."
  },
  {
   "a": "food",
   "b": "mood",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "lane2024"
   ],
   "t": "High ultra-processed food intake is linked to about 22% higher risk of depression, though the evidence is weaker.",
   "verb": "raises",
   "effect": "Depression HR 1.22 (1.16–1.28), graded low certainty",
   "pop": "Adults in prospective cohorts",
   "study": "meta-analysis",
   "limits": "Low-certainty grade; observational; does not prove diet causes depression."
  },
  {
   "a": "sleephours",
   "b": "focus",
   "sign": 1,
   "sure": "moderate",
   "size": "large",
   "src": [
    "vandongen2003"
   ],
   "t": "Sleeping 6 hours a night for two weeks hurt attention as much as staying awake for up to two nights in a row.",
   "verb": "raises",
   "effect": "Psychomotor vigilance lapses rose steadily across the 14 days; 6 h or less per night produced deficits equivalent to up to 2 nights of total sleep deprivation; wakefulness beyond about 15.84 h/day predicted lapses",
   "pop": "Healthy young adults in a controlled lab",
   "study": "RCT",
   "limits": "8 h/night produced no build-up of deficits. Deficits accumulate night after night and do not level off within 2 weeks. Single lab study, but widely replicated"
  },
  {
   "a": "allnighter",
   "b": "focus",
   "sign": 1,
   "sure": "strong",
   "size": "large",
   "src": [
    "lim2010"
   ],
   "t": "Missing a night's sleep causes a large rise in attention lapses, more than in any other mental ability tested.",
   "verb": "raises",
   "effect": "Lapses on simple attention tasks: g = -0.78 (95% CI -0.96 to -0.60), the largest effect of any domain; reasoning accuracy only -0.13 (not significant)",
   "pop": "70 articles, 147 cognitive tests, healthy adults",
   "study": "meta-analysis",
   "limits": "Simple, boring vigilance tasks suffer most; complex reasoning is relatively spared in short tests"
  },
  {
   "a": "allnighter",
   "b": "workmem",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "lim2010"
   ],
   "t": "A night without sleep slows and worsens working memory and complex attention, though less dramatically than simple alertness.",
   "verb": "raises",
   "effect": "Significant deficits in both speed and accuracy across complex attention, working memory and processing speed (smaller than the simple-attention effect; exact domain g values not verified here)",
   "pop": "70 articles, 147 cognitive tests, healthy adults",
   "study": "meta-analysis",
   "limits": "Effect sizes for working memory are smaller than for vigilance; reasoning showed no significant accuracy loss"
  },
  {
   "a": "sleephours",
   "b": "mood",
   "sign": 1,
   "sure": "strong",
   "size": "large",
   "src": [
    "tomaso2021"
   ],
   "t": "Losing sleep sharply reduces positive mood and moderately increases negative mood.",
   "verb": "raises",
   "effect": "Positive mood: g = -0.94 (large drop); negative mood: g = +0.45 (moderate rise); negative mood effect larger after total deprivation than partial restriction and larger in younger samples",
   "pop": "64 experimental studies, 241 effect sizes",
   "study": "meta-analysis",
   "limits": "Effect on emotion processing small after bias correction (g = -0.11); acute lab studies, so long-term mood effects are inferred"
  },
  {
   "a": "sleephours",
   "b": "anxiety",
   "sign": -1,
   "sure": "strong",
   "size": null,
   "src": [
    "palmer2024"
   ],
   "t": "Going without sleep produces a moderate rise in anxiety the next day.",
   "verb": "lowers",
   "effect": "After sleep deprivation: anxiety SMD = 0.63, positive affect SMD = -0.86, mood disturbance SMD = 0.71",
   "pop": "Over 50 years of experimental studies (k = 599 effects for deprivation)",
   "study": "meta-analysis",
   "limits": "Short-term lab effects; restriction and fragmentation give smaller effects than full deprivation"
  },
  {
   "a": "regular",
   "b": "health",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "windred2024"
   ],
   "t": "People with the most regular sleep schedules had a 20-48% lower risk of dying during follow-up, and regularity mattered more than total hours.",
   "verb": "helps",
   "effect": "Most vs least regular sleepers: 20-48% lower all-cause mortality; regularity predicted mortality better than sleep duration; also lower cancer and cardiometabolic mortality",
   "pop": "60,977 UK Biobank adults",
   "study": "cohort",
   "limits": "Observational: irregular sleep may be a marker of poor health rather than a cause; mostly white, healthier-than-average UK sample"
  },
  {
   "a": "extend",
   "b": "physical",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "mah2011"
   ],
   "t": "Basketball players who slept more for several weeks sprinted faster and shot about 9% more accurately.",
   "verb": "helps",
   "effect": "Free-throw accuracy +9% (7.9 to 8.8 of 10), 3-point accuracy +9.2%, 282-ft sprint 16.2 s to 15.5 s",
   "pop": "11 male Stanford varsity basketball players",
   "study": "cohort",
   "limits": "Tiny uncontrolled within-subject intervention (no control group, so listed as cohort); benefit likely largest in athletes who were sleeping too little to begin with"
  },
  {
   "a": "nap",
   "b": "focus",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "brooks2006"
   ],
   "t": "A 10-minute afternoon nap was the best length for restoring alertness after a short night, while 5 minutes did little.",
   "verb": "raises",
   "effect": "Most effective nap length of 5, 10, 20 and 30 min overall; a 5-min nap gave few benefits compared with no nap",
   "pop": "24 healthy young adults, not habitual nappers",
   "study": "RCT",
   "limits": "Tested after one night of restriction; 5 min too short to help; longer naps bring grogginess",
   "also": [
    {
     "t": "Short naps reliably boost alertness for up to about two hours.",
     "effect": "Alertness improved most after napping (executive function and memory also measured); benefits clearest up to about 120 min after the nap; naps before 1 pm trended better (CI crossed zero)",
     "sure": "moderate",
     "src": "dutheil2021"
    }
   ]
  },
  {
   "a": "longnap",
   "b": "focus",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "brooks2006"
   ],
   "t": "A 30-minute nap leaves you groggy and worse at first before it starts to help.",
   "verb": "lowers",
   "effect": "Immediately after waking: impaired alertness and performance (sleep inertia), followed by improvements lasting up to 155 min",
   "pop": "24 healthy young adults",
   "study": "RCT",
   "limits": "The sign is negative only for the first period after waking; later the nap helps. Avoid before tasks that start immediately"
  },
  {
   "a": "dailynap",
   "b": "health",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "yamada2015"
   ],
   "t": "People who habitually nap an hour or more a day have about 27% higher death rates, likely partly because long napping signals poor health.",
   "verb": "hurts",
   "effect": "All-cause mortality RR 1.27 (95% CI 1.11-1.45)",
   "pop": "Pooled prospective cohorts (dose-response meta-analysis)",
   "study": "meta-analysis",
   "limits": "Observational; long naps may signal underlying illness or poor night sleep (reverse causation); says nothing about short planned naps"
  },
  {
   "a": "screens",
   "b": "sleep",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "carter2016"
   ],
   "t": "Young people who use devices at bedtime are about twice as likely to get too little sleep.",
   "verb": "lowers",
   "effect": "Inadequate sleep OR 2.17 (95% CI 1.42-3.32); poor sleep quality OR 1.46; excessive daytime sleepiness OR 2.72; device access alone OR about 1.79",
   "pop": "20 studies, 125,198 children and adolescents (mean age 14.5)",
   "study": "meta-analysis",
   "limits": "Observational, high heterogeneity (I² = 90%); children only; cannot separate light from content and displaced sleep time",
   "also": [
    {
     "t": "Reading on a bright tablet before bed pushed the body clock back by over an hour and made people take about 10 minutes longer to fall asleep.",
     "effect": "Melatonin rhythm delayed by more than 1 h, melatonin suppressed, sleep onset about 10 min slower, less REM sleep",
     "sure": "emerging",
     "src": "chang2015"
    }
   ]
  },
  {
   "a": "screens",
   "b": "focus",
   "sign": -1,
   "sure": "emerging",
   "size": null,
   "src": [
    "chang2015"
   ],
   "t": "Evening tablet use left people less alert the next morning.",
   "verb": "lowers",
   "effect": "Reduced alertness the following morning compared with reading a printed book",
   "pop": "12 healthy young adults",
   "study": "RCT",
   "limits": "Small sample; effect size of next-day alertness drop not verified here"
  },
  {
   "a": "light",
   "b": "sleep",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "brown2022"
   ],
   "t": "Experts recommend bright light during the day and dim light in the evening to keep the body clock aligned and support sleep.",
   "verb": "raises",
   "effect": "Consensus recommendation (no pooled effect size); based on melanopsin-driven effects of light on melatonin, circadian phase and alertness",
   "pop": "Healthy adults (expert consensus)",
   "study": "position stand",
   "limits": "Recommendations, not an outcome trial; thresholds should be checked against the paper before display"
  },
  {
   "a": "bedroom",
   "b": "sleep",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "baniassadi2023"
   ],
   "t": "Older adults slept best at 20-25 °C, and sleep efficiency fell 5-10% when the bedroom warmed to 30 °C.",
   "verb": "raises",
   "effect": "Sleep efficiency highest at 20-25 °C; a clinically relevant 5-10% drop in sleep efficiency as temperature rose from 25 to 30 °C",
   "pop": "50 adults aged 65+, about 11,000 nights measured at home",
   "study": "cohort",
   "limits": "Older adults only; observational; large individual differences; relation is non-linear, so no single ideal temperature"
  },
  {
   "a": "bath",
   "b": "sleep",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "haghayegh2019"
   ],
   "t": "A warm bath or shower 1-2 hours before bed helped people fall asleep about 10 minutes faster.",
   "verb": "raises",
   "effect": "Sleep onset about 10 min faster; better self-rated sleep quality and sleep efficiency (pooled from 13 studies)",
   "pop": "17 studies of adults",
   "study": "meta-analysis",
   "limits": "Too close to bedtime (about 15 min) loses the effect; temperature and timing figures from secondary summaries of the paper; small studies"
  },
  {
   "a": "sleepbefore",
   "b": "learning",
   "sign": 1,
   "sure": "strong",
   "size": "large",
   "src": [
    "newbury2021"
   ],
   "t": "Skipping sleep before learning makes you remember the material noticeably worse.",
   "verb": "helps",
   "effect": "Memory for material learned while sleep-deprived worse: g = 0.62 (95% CI 0.47-0.77); bias-adjusted estimate closer to g ≈ 0.46",
   "pop": "Experimental studies of healthy participants",
   "study": "meta-analysis",
   "limits": "Mostly total deprivation; partial restriction effects smaller; publication bias inflates raw estimate",
   "also": [
    {
     "t": "Going without sleep before learning cuts how well new material goes in by over half a standard deviation.",
     "effect": "Sleep deprivation before learning impaired encoding g = 0.621 (95% CI 0.473–0.769); ~0.46 after publication-bias adjustment",
     "sure": "moderate",
     "src": "newbury2021b"
    }
   ]
  },
  {
   "a": "sleepafter",
   "b": "memory",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "newbury2021"
   ],
   "t": "Sleeping after learning helps lock in memories, especially for skills, though the effect is smaller than sleeping before learning.",
   "verb": "raises",
   "effect": "Deprivation after learning impaired retention: g = 0.28 (95% CI 0.18-0.38); larger for procedural (skill) than declarative memory, smaller once recovery sleep is allowed",
   "pop": "Experimental studies of healthy participants",
   "study": "meta-analysis",
   "limits": "Smaller effect than sleep before learning; bias-adjusted estimate about g = 0.17",
   "also": [
    {
     "t": "Pulling an all-nighter after learning reduces how much you remember by a small amount (about a quarter of a standard deviation).",
     "effect": "Sleep deprivation after learning impaired memory g = 0.277 (95% CI 0.177–0.377); ~0.17 after publication-bias adjustment; larger for procedural than declarative memory",
     "sure": "moderate",
     "src": "newbury2021b"
    }
   ]
  },
  {
   "a": "volume",
   "b": "muscle",
   "sign": 1,
   "sure": "strong",
   "size": "large",
   "src": [
    "schoenfeld2017"
   ],
   "t": "Each extra weekly set per muscle adds a little more muscle growth, at least up to about 10 sets.",
   "verb": "raises",
   "effect": "Each extra weekly set adds about 0.37% to muscle growth (ES +0.023 per set); graded dose-response (p = 0.002)",
   "pop": "15 studies, 34 treatment groups",
   "study": "meta-analysis",
   "limits": "Data sparse beyond 10 sets/week; later work shows diminishing returns at higher volumes"
  },
  {
   "a": "volume",
   "b": "maxstrength",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "pelland2024"
   ],
   "t": "More sets build more strength, but the extra benefit shrinks quickly, so moderate volume gets most of the gain.",
   "verb": "raises",
   "effect": "Volume increased both hypertrophy and strength (probability slope > 0 = 100%), but strength showed more pronounced diminishing returns; frequency had identifiable effects on strength but not hypertrophy",
   "pop": "67 studies, meta-regression",
   "study": "meta-analysis",
   "limits": "Preprint (not peer reviewed at time of retrieval); beyond moderate volumes extra sets add little strength"
  },
  {
   "a": "minlift",
   "b": "maxstrength",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "androulakiskorakakis2020"
   ],
   "t": "Even one hard set per exercise, done one to three times a week, makes trained lifters stronger.",
   "verb": "raises",
   "effect": "All 6 included studies showed significant 1RM strength gains from a single set 1-3×/week",
   "pop": "Resistance-trained men",
   "study": "meta-analysis",
   "limits": "Minimum dose, not optimal; more volume gives more strength; only 6 studies"
  },
  {
   "a": "strength",
   "b": "health",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "momma2022"
   ],
   "t": "Adults who do 30-60 minutes of strength training a week have about 10-20% lower risk of early death, with no clear extra benefit beyond that.",
   "verb": "helps",
   "effect": "About 10-20% lower risk of all-cause mortality, cardiovascular disease and total cancer at 30-60 min/week (J-shaped curve); diabetes risk lower up to 60 min/week; combined with aerobic activity risk lower still",
   "pop": "16 prospective cohorts, over 500,000 adults",
   "study": "meta-analysis",
   "limits": "Benefit unclear above about 60 min/week (J-shape); self-reported activity; observational"
  },
  {
   "a": "strength",
   "b": "mood",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "gordon2018"
   ],
   "t": "Strength training produced a moderate reduction in depressive symptoms, regardless of how much was done or how much stronger people got.",
   "verb": "raises",
   "effect": "Reduction in depressive symptoms Δ = 0.66 (95% CI 0.48-0.83), moderate",
   "pop": "33 RCTs, 1,877 participants",
   "study": "meta-analysis",
   "limits": "Smaller effect in trials with blinded allocation/assessment; benefit not related to total volume or to strength gained"
  },
  {
   "a": "walkjog",
   "b": "mood",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "noetel2024"
   ],
   "t": "Walking or jogging cut depression symptoms by a moderate amount, and harder sessions worked better.",
   "verb": "raises",
   "effect": "Depressive symptoms vs active controls: walking/jogging g = -0.62; yoga g = -0.55; strength training g = -0.49; effects proportional to prescribed intensity",
   "pop": "218 RCTs, 14,170 people with depression",
   "study": "meta-analysis",
   "limits": "Certainty rated low (walking/jogging) to very low (others) under CINeMA; people with diagnosed depression"
  },
  {
   "a": "cardio",
   "b": "fitness",
   "sign": 1,
   "sure": "strong",
   "size": "large",
   "src": [
    "milanovi2015"
   ],
   "t": "Regular steady endurance training raised VO2max by about 5 mL/kg/min, and interval training raised it a bit more.",
   "verb": "raises",
   "effect": "+4.9 mL/kg/min (±1.4) vs no-exercise controls; HIIT produced larger gains than endurance training",
   "pop": "28 studies, healthy adults 18-45",
   "study": "meta-analysis",
   "limits": "Gains are largest in untrained people and shrink as fitness rises"
  },
  {
   "a": "intervals",
   "b": "fitness",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "wen2019"
   ],
   "t": "Interval training with longer intervals of 2 minutes or more, done for several weeks, gives the biggest VO2max gains.",
   "verb": "raises",
   "effect": "These HIIT formats showed significantly larger VO2max gains than comparison protocols (SMD 0.50-2.48)",
   "pop": "RCTs in healthy, overweight and athletic adults",
   "study": "meta-analysis",
   "limits": "Short-interval, low-volume or very short programmes gave smaller gains; standardized effects, not mL/kg/min"
  },
  {
   "a": "sprints",
   "b": "fitness",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "gist2014"
   ],
   "t": "Short all-out sprint sessions raised fitness about as much as longer steady training.",
   "verb": "raises",
   "effect": "Moderate-to-large VO2max improvement vs no-exercise controls; not different from endurance training",
   "pop": "Healthy young adults",
   "study": "meta-analysis",
   "limits": "Very demanding; offers time efficiency but not superior gains over endurance training"
  },
  {
   "a": "fitness",
   "b": "health",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "kodama2009"
   ],
   "t": "Each step up in aerobic fitness (1 MET) is linked to about 13% lower risk of death.",
   "verb": "helps",
   "effect": "All-cause mortality RR 0.87 (13% lower); CHD/CVD events RR 0.85 (15% lower) per MET; about 7.9 METs suggested as a minimum protective level",
   "pop": "33 cohort studies, 102,980 adults",
   "study": "meta-analysis",
   "limits": "Observational; fitness partly genetic",
   "also": [
    {
     "t": "The fittest people had an 80% lower risk of death than the least fit, with no point where more fitness stopped helping.",
     "effect": "Elite vs low fitness: adjusted HR 0.20 for all-cause mortality; elite vs high HR 0.77; no upper limit of benefit observed",
     "sure": "moderate",
     "src": "mandsager2018"
    }
   ]
  },
  {
   "a": "preexercise",
   "b": "workmem",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "chang2025"
   ],
   "t": "Across dozens of reviews, one bout of exercise reliably gives a small, temporary lift in thinking performance.",
   "verb": "raises",
   "effect": "Positive acute effect on cognitive function across 30 meta-analyses; not moderated by age, cognitive status, intensity, type or duration; size varies with timing of assessment after exercise",
   "pop": "Meta-review of 30 systematic reviews with meta-analyses",
   "study": "review",
   "limits": "Effect is short-lived and depends on when you test; earlier work suggested intensity and duration mattered",
   "also": [
    {
     "t": "A single workout gives a small short-term boost to thinking, which depends on how long, how hard and how soon before the task you exercise.",
     "effect": "Overall effect small; larger for some cognitive outcomes and specific exercise parameters; moderated by duration, intensity, test timing after exercise and fitness",
     "sure": "moderate",
     "src": "chang2012"
    }
   ]
  },
  {
   "a": "dailyex",
   "b": "workmem",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "northey2018"
   ],
   "t": "In people over 50, regular 45-60 minute exercise sessions produced a small improvement in thinking skills.",
   "verb": "raises",
   "effect": "Improved cognitive function: 0.29 (95% CI 0.17-0.41)",
   "pop": "36 RCTs, community-dwelling adults over 50",
   "study": "meta-analysis",
   "limits": "Adults over 50 only; small effect"
  },
  {
   "a": "dailyex",
   "b": "sleep",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "kredlow2015"
   ],
   "t": "Exercising regularly moderately improves how well you sleep.",
   "verb": "raises",
   "effect": "Moderate improvement in sleep quality; small gains in total sleep time and sleep efficiency; small-to-medium reduction in sleep onset latency",
   "pop": "66 studies",
   "study": "meta-analysis",
   "limits": "Moderated by sex, age, baseline activity, exercise type, time of day, duration and adherence; numeric g values not verified here"
  },
  {
   "a": "sitbreak",
   "b": "sugar",
   "sign": -1,
   "sure": "emerging",
   "size": null,
   "src": [
    "dunstan2012"
   ],
   "t": "Taking 2-minute walking breaks every 20 minutes lowered blood sugar after a meal by about a quarter compared with sitting still.",
   "verb": "lowers",
   "effect": "Post-drink glucose iAUC 5.2 (light) and 4.9 (moderate) vs 6.9 mmol/L·h for uninterrupted sitting (about 24-30% lower); insulin about 634-638 vs 829 pmol/L·h (about 23% lower)",
   "pop": "19 overweight/obese adults aged 45-65",
   "study": "RCT",
   "limits": "Single small acute crossover trial; long-term effects not shown; benefit likely largest in people with poor glucose control"
  },
  {
   "a": "move",
   "b": "health",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "paluch2022"
   ],
   "t": "More daily steps meant lower risk of death up to about 6,000-8,000 steps for older adults and 8,000-10,000 for younger adults, after which the benefit levelled off.",
   "verb": "helps",
   "effect": "Progressively lower all-cause mortality with more steps until a plateau at about 6,000-8,000 steps/day in adults 60+ and 8,000-10,000 in adults under 60",
   "pop": "15 international cohorts (Steps for Health Collaborative)",
   "study": "meta-analysis",
   "limits": "Plateau: little extra mortality benefit beyond these counts; observational"
  },
  {
   "a": "confidence",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "stajkovic1998"
   ],
   "t": "People who believe they can do a specific task tend to do it better (r = .38), but much of that overlap reflects ability and past experience.",
   "verb": "helps",
   "effect": "Weighted mean r = .38 between self-efficacy and work-related performance (114 studies, k = 157, N = 21,616); stronger for low-complexity tasks",
   "pop": "Employees and adults doing work-type tasks, field and lab",
   "study": "meta-analysis",
   "limits": "Correlational and two-way (good performance raises efficacy). Judge et al. 2007 (J Appl Psychol, https://pubmed.ncbi.nlm.nih.gov/17227155/) found self-efficacy adds relatively little once personality, intelligence and experience are controlled. Weaker for complex tasks."
  },
  {
   "a": "confidence",
   "b": "physical",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "moritz2000"
   ],
   "t": "Athletes who feel more capable of a specific skill tend to perform it better (r = .38).",
   "verb": "helps",
   "effect": "Mean r = .38 between self-efficacy and sport performance (45 studies, 102 correlations); concordance of measures explained 12.6% of variance",
   "pop": "Athletes and motor-task participants",
   "study": "meta-analysis",
   "limits": "Correlational; included some non-sport samples and post-performance efficacy ratings (criticised by Lochbaum et al. 2023). Does not show that boosting confidence alone causes better performance."
  },
  {
   "a": "selftalk",
   "b": "physical",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "hatzigeorgiadis2011"
   ],
   "t": "Practising short cue phrases during training improved motor performance by about half a standard deviation, more for precise and newly learned skills.",
   "verb": "helps",
   "effect": "ES = .48 (95% CI .38 to .58) on sport/motor task performance; 32 studies, 62 effect sizes; larger for fine-motor tasks, novel tasks, and when self-talk was practised beforehand",
   "pop": "Athletes, students on motor tasks",
   "study": "meta-analysis",
   "limits": "Mostly small lab trials with short-term outcomes. A Bayesian update covering 2011 onward (Corcoran & Steele 2023/2024 preprint, not peer reviewed; https://sportrxiv.org/index.php/server/preprint/view/348) still found a positive effect. Little evidence for cognitive or office work."
  },
  {
   "a": "selftalk",
   "b": "skill",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "tod2011"
   ],
   "t": "Talking yourself through technique helps, but the common rule about which type of self-talk suits which task is not consistently supported.",
   "verb": "raises",
   "effect": "Systematic review of 47 studies: positive self-talk helped; negative self-talk did NOT impair performance; inconsistent support for matching instructional cues to fine tasks and motivational cues to gross tasks",
   "pop": "Athletes and motor-task participants",
   "study": "review",
   "limits": "The popular 'instructional for skill, motivational for power' rule is only partly supported (Hatzigeorgiadis 2011 found larger effects for fine tasks overall, not a clean interaction)."
  },
  {
   "a": "imagery",
   "b": "skill",
   "sign": 1,
   "sure": "moderate",
   "size": "small",
   "src": [
    "toth2020"
   ],
   "t": "Rehearsing a skill in your head gives a small but reliable boost (about a quarter of a standard deviation), largest for tasks with planning or sequencing.",
   "verb": "raises",
   "effect": "r = 0.131 (about d = 0.26) for mental practice vs no practice; 37 studies 1995-2018. Driskell et al. 1994 earlier found larger effects for tasks with cognitive components and shorter retention intervals",
   "pop": "Adults learning motor and cognitive tasks",
   "study": "meta-analysis",
   "limits": "Small effect; compared against no practice, so it supplements rather than replaces physical practice. Benefit fades as the gap between rehearsal and performance grows (Driskell 1994). Weaker for purely physical tasks."
  },
  {
   "a": "reframe",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": "small",
   "src": [
    "bosshard2024"
   ],
   "t": "Telling yourself that pre-task nerves are helpful improves performance a little (d = 0.23), more for public tasks like speaking.",
   "verb": "helps",
   "effect": "d = 0.23 on task performance (44 effect sizes from RCTs); reappraisal-only d = 0.22 (k = 33); combined with extra content d = 0.45 (k = 5); tended to be larger for public performance than written cognitive tasks",
   "pop": "Students and adults in lab and field stressors (exams, speeches)",
   "study": "meta-analysis",
   "limits": "Authors say 'not silver bullets'. Combined-content estimate rests on 5 studies. Mostly one-off lab tasks; long-term work effects untested."
  },
  {
   "a": "reframe",
   "b": "stress",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "liu2019"
   ],
   "t": "Reframing stress as helpful lowers how stressed people feel (about 0.4 SD) but not their body's stress response.",
   "verb": "lowers",
   "effect": "Standardised difference 0.429 (95% CI 0.067 to 0.791) less subjective stress; no advantage on physiological stress measures (14 articles, 36 samples)",
   "pop": "Mostly students in lab stressors",
   "study": "meta-analysis",
   "limits": "Feels less stressful but body (cortisol, heart rate) largely unchanged; high heterogeneity.",
   "also": [
    {
     "t": "A half-hour online lesson on growth and stress mindsets reduced stress responses in teenagers across several randomised trials.",
     "effect": "Across 5-6 double-blind RCTs (total N about 4,000): less negative appraisal of stressors, better cardiovascular stress profile (lab study) and fewer daily internalising symptoms; exact standardised sizes not verified here",
     "sure": "moderate",
     "src": "yeager2022"
    }
   ]
  },
  {
   "a": "reappraise",
   "b": "stress",
   "sign": -1,
   "sure": "strong",
   "size": null,
   "src": [
    "webb2012"
   ],
   "t": "Changing how you interpret a situation reduces unwanted emotion moderately (d = 0.36, 0.45 with perspective taking).",
   "verb": "lowers",
   "effect": "Reappraising the stimulus d+ = 0.36; perspective taking d+ = 0.45; reappraising your emotional response d+ = 0.23 on emotional outcomes (306 experimental comparisons)",
   "pop": "Adults in lab emotion-induction experiments",
   "study": "meta-analysis",
   "limits": "Short-term lab emotions; effect smaller when reappraising the feeling rather than the situation."
  },
  {
   "a": "suppress",
   "b": "stress",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "webb2012"
   ],
   "t": "Trying to push upsetting thoughts or feelings away does not help and slightly backfires (d = -0.12).",
   "verb": "raises",
   "effect": "Suppressing thoughts d+ = -0.12; suppressing the experience d+ = -0.04 (no help); by contrast hiding the facial/vocal expression d+ = 0.32",
   "pop": "Adults in lab experiments",
   "study": "meta-analysis",
   "limits": "Hiding expression changes outward display more than inner feeling; long-term costs were outside this meta-analysis."
  },
  {
   "a": "mindful",
   "b": "anxiety",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "goyal2014"
   ],
   "t": "An 8-week mindfulness course modestly lowers anxiety (0.38 SD at 8 weeks, fading to 0.22 by 3-6 months).",
   "verb": "lowers",
   "effect": "Effect size 0.38 (95% CI 0.12-0.64) less anxiety at 8 weeks and 0.22 at 3-6 months vs non-specific active control; depression similar; 47 trials, 3,515 people",
   "pop": "Adults, mostly with a clinical or stress-related condition",
   "study": "meta-analysis",
   "limits": "Low evidence of NO effect, or insufficient evidence, on attention, positive mood, sleep. Effects shrink by 3-6 months. Not better than other active treatments (exercise, CBT)."
  },
  {
   "a": "mindful",
   "b": "stress",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "galante2021"
   ],
   "t": "Mindfulness programmes reduce distress by about half a standard deviation versus doing nothing, but are no better than other active options.",
   "verb": "lowers",
   "effect": "vs no intervention: distress SMD -0.45, anxiety -0.56, depression -0.53, well-being +0.33. vs non-specific active controls only depression held (-0.46); vs specific active controls (e.g. exercise) no superiority; 136 trials, N = 11,605",
   "pop": "Healthy adults in community, workplace and university settings",
   "study": "meta-analysis",
   "limits": "Trials often poor quality; in the higher-quality subset only stress improved. Works no better than other active wellbeing practices; unlikely to work for everyone."
  },
  {
   "a": "mindful",
   "b": "focus",
   "sign": 1,
   "sure": "moderate",
   "size": "small",
   "src": [
    "yakobi2021"
   ],
   "t": "Mindfulness training gives only a small improvement in attention (g = 0.18) and none reliably in working memory.",
   "verb": "raises",
   "effect": "Attention g = 0.18, executive control g = 0.18, working memory no significant effect (27 RCTs, N = 1,632)",
   "pop": "Healthy adults",
   "study": "meta-analysis",
   "limits": "Small; earlier meta-analyses may have overestimated. Zainal & Newman 2024 (111 RCTs, https://pubmed.ncbi.nlm.nih.gov/37578065/) found small-to-moderate gains in sustained attention and working memory vs waitlist, but effects vs active controls are weaker."
  },
  {
   "a": "unwind",
   "b": "mood",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "balban2023"
   ],
   "t": "Five minutes a day of slow, long-exhale 'cyclic sighing' lifted mood more than the same time spent meditating in a one-month trial.",
   "verb": "raises",
   "effect": "Greater increase in daily positive affect and greater drop in resting breathing rate than 5 min/day mindfulness meditation (p < 0.05); heart rate unchanged in all groups; n = 111",
   "pop": "Healthy adults, remote trial",
   "study": "RCT",
   "limits": "Single small remote trial; self-report mood; comparator was meditation, not a no-practice control; no work-performance outcome."
  },
  {
   "a": "unwind",
   "b": "stress",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "fincham2023"
   ],
   "t": "Breathing exercises reduce felt stress by about a third of a standard deviation.",
   "verb": "lowers",
   "effect": "g = -0.35 (95% CI -0.55 to -0.14) on self-reported stress vs control; 12 RCTs, 785 adults",
   "pop": "Adults, mostly non-clinical",
   "study": "meta-analysis",
   "limits": "Few, small trials at moderate risk of bias; moderate heterogeneity; no performance outcomes."
  },
  {
   "a": "writing",
   "b": "health",
   "sign": 1,
   "sure": "moderate",
   "size": "small",
   "src": [
    "frattaroli2006"
   ],
   "t": "Writing about stressful experiences gives a real but very small health and wellbeing benefit (r = .075).",
   "verb": "helps",
   "effect": "Average r = .075 across psychological, physical and functional outcomes (146 randomised studies)",
   "pop": "Students, patients, general adults",
   "study": "meta-analysis",
   "limits": "Very small average effect; varies with moderators (setting, dose, follow-up). Not a substitute for treatment."
  },
  {
   "a": "cbt",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": "small",
   "src": [
    "carolan2017"
   ],
   "t": "Online psychological programmes at work modestly improve wellbeing (g = 0.37) and self-rated work effectiveness (g = 0.25).",
   "verb": "helps",
   "effect": "Work effectiveness g = 0.25; psychological well-being g = 0.37 vs controls",
   "pop": "Employees",
   "study": "meta-analysis",
   "limits": "Small effects, mostly self-reported work effectiveness; return-to-work trials for work-related mental health conditions show no clear absenteeism benefit."
  },
  {
   "a": "burnout",
   "b": "work",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "taris2006"
   ],
   "t": "Exhausted employees perform somewhat worse (r of about -.2), and their customers are noticeably less satisfied.",
   "verb": "hurts",
   "effect": "Exhaustion vs in-role performance r = -.22 (5 studies); vs citizenship behaviour r = -.19; vs customer satisfaction r = -.55 (2 studies). A 2023 meta-analysis found exhaustion r = -.19 (MBI) and -.10 (OLBI)",
   "pop": "Employees, objective or other-rated performance",
   "study": "review",
   "limits": "Few studies with objective performance; depersonalisation and accomplishment links inconclusive. 2023 meta-analysis: European Journal of Work and Organizational Psychology, doi 10.1080/1359432X.2023.2209320."
  },
  {
   "a": "selfcrit",
   "b": "burnout",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "hill2016"
   ],
   "t": "Worrying about mistakes and others' judgement is strongly tied to burnout, while simply having high standards is not.",
   "verb": "raises",
   "effect": "Medium-to-large positive relation with overall burnout (43 studies, N = 9,838); strivings showed small negative or null relations; concerns more harmful in work settings",
   "pop": "Employees, athletes, students",
   "study": "meta-analysis",
   "limits": "Correlational, mostly cross-sectional. Harari et al. 2018 (J Appl Psychol, https://pubmed.ncbi.nlm.nih.gov/29927262/) found perfectionism linked to burnout, stress, anxiety and depression at work but no clear link to job performance."
  },
  {
   "a": "switching",
   "b": "work",
   "sign": -1,
   "sure": "strong",
   "size": null,
   "src": [
    "monsell2003"
   ],
   "t": "Every switch between tasks makes you slower and more error-prone for a moment, and preparing in advance only partly removes the cost.",
   "verb": "hurts",
   "effect": "Responses are substantially slower and usually more error-prone right after a switch; preparation time shrinks but never removes the cost (a residual cost remains beyond about 1 s of preparation)",
   "pop": "Adults in lab paradigms",
   "study": "review",
   "limits": "Lab costs are fractions of a second per switch; how they add up across a real workday is less well measured. See also Kiesel et al. 2010, Psychological Bulletin."
  },
  {
   "a": "interrupt",
   "b": "work",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "altmann2014"
   ],
   "t": "Even a 3-second interruption doubled the chance of losing your place in a step-by-step task.",
   "verb": "hurts",
   "effect": "Doubled the rate of sequence errors (losing your place); non-sequence errors unaffected; about 4.4 s interruptions roughly tripled them (press reports)",
   "pop": "US undergraduates, procedural lab task",
   "study": "RCT",
   "limits": "Lab task; matters most for step-by-step procedures (checklists, code, medicine)."
  },
  {
   "a": "interrupt",
   "b": "stress",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "mark2008"
   ],
   "t": "When interrupted, people work faster to catch up, but at the cost of more stress and frustration.",
   "verb": "raises",
   "effect": "Interrupted participants finished faster with the same quality but reported higher stress, frustration, effort and time pressure (NASA-TLX)",
   "pop": "Small sample of adults, lab simulation",
   "study": "RCT",
   "limits": "Single small study; shows people compensate by speeding up, paying in stress rather than output."
  },
  {
   "a": "notifs",
   "b": "focus",
   "sign": -1,
   "sure": "emerging",
   "size": null,
   "src": [
    "stothart2015"
   ],
   "t": "Just hearing your phone buzz during a task disrupted attention about as much as using the phone.",
   "verb": "lowers",
   "effect": "More errors on the Sustained Attention to Response Task; the disruption was comparable in size to actually using the phone",
   "pop": "US undergraduates (about 200)",
   "study": "RCT",
   "limits": "Single lab study; short task."
  },
  {
   "a": "batch",
   "b": "focus",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "kushlev2016"
   ],
   "t": "Turning notifications off and keeping the phone away for a week reduced day-to-day feelings of distraction.",
   "verb": "raises",
   "effect": "Alerts-on week produced higher self-reported inattention and hyperactivity symptoms; inattention predicted lower productivity and well-being (exact sizes not verified here)",
   "pop": "Adults, within-person field experiment",
   "study": "RCT",
   "limits": "Self-report; single study; one week each condition."
  },
  {
   "a": "batch",
   "b": "stress",
   "sign": -1,
   "sure": "emerging",
   "size": null,
   "src": [
    "fitz2019"
   ],
   "t": "Getting phone notifications in three batches a day lowered stress and improved concentration compared with getting them as they arrived.",
   "verb": "lowers",
   "effect": "3x/day batching: less stress, more concentration, more sense of control and well-being, fewer phone unlocks; more fear of missing out. Hourly batching had few benefits; no notifications at all raised anxiety/FOMO",
   "pop": "Adults in India, field RCT, n = 237",
   "study": "RCT",
   "limits": "Single trial; self-report; no objective work-output measure."
  },
  {
   "a": "social",
   "b": "mood",
   "sign": 1,
   "sure": "moderate",
   "size": "small",
   "src": [
    "metaanalysisofrcts2025"
   ],
   "t": "Cutting back on social media modestly reduces depressive symptoms (g = 0.25), while complete breaks show weaker or no benefit.",
   "verb": "raises",
   "effect": "Depressive symptoms reduced, g = 0.25 (95% CI 0.10-0.41) after publication-bias adjustment; 10 RCTs, N = 1,491. A separate restriction meta-analysis found well-being g = 0.17",
   "pop": "Mostly young adults and students",
   "study": "meta-analysis",
   "limits": "Small effect; few good-quality trials. A preregistered 2025 meta-analysis of full abstinence found no effect on positive affect, negative affect or life satisfaction. Reduction seems to work better than quitting. Authors of the 2025 meta-analysis not verified here.",
   "also": [
    {
     "t": "Quitting Facebook for four weeks slightly improved well-being in a large randomised trial.",
     "effect": "Small but significant improvement in a pooled subjective well-being index; freed about an hour a day of screen time; reduced news knowledge and political polarisation",
     "sure": "moderate",
     "src": "allcott2020"
    }
   ]
  },
  {
   "a": "microbreak",
   "b": "focus",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "albulescu2022"
   ],
   "t": "Short breaks of up to 10 minutes reduce fatigue and raise energy by about a third of a standard deviation.",
   "verb": "raises",
   "effect": "Fatigue reduced d = .35 (k = 9, n = 803); vigour increased d = .36 (k = 9, n = 913)",
   "pop": "Workers and students, 22 samples, N = 2,335",
   "study": "meta-analysis",
   "limits": "Few studies; small effects; recovery from very depleting tasks may need breaks longer than 10 min."
  },
  {
   "a": "microbreak",
   "b": "work",
   "sign": 1,
   "sure": "emerging",
   "size": "small",
   "src": [
    "albulescu2022"
   ],
   "t": "Microbreaks make you feel better but only reliably improve output on simple, routine tasks.",
   "verb": "helps",
   "effect": "Overall performance d = .16, not significant (p = .116, k = 15); significant only for tasks with low cognitive demand (e.g. clerical/data entry); longer breaks linked to larger performance gains",
   "pop": "Workers and students",
   "study": "meta-analysis",
   "limits": "No reliable performance gain on cognitively demanding tasks such as complex analysis or writing."
  },
  {
   "a": "breaks",
   "b": "mood",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "biwer2023"
   ],
   "t": "Taking short, scheduled breaks while studying improved mood and got the same work done in less time than taking breaks ad hoc.",
   "verb": "raises",
   "effect": "Systematic breaks gave better mood and similar task completion in less total time than self-regulated breaks; self-regulators had longer sessions and longer breaks",
   "pop": "University students, real study sessions",
   "study": "RCT",
   "limits": "Single study, one day, students; no evidence that 25/5 timings specifically are optimal."
  },
  {
   "a": "hardgoal",
   "b": "work",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "mento1987"
   ],
   "t": "Setting a specific, hard target instead of 'do your best' raises task performance by roughly half to four-fifths of a standard deviation on average.",
   "verb": "helps",
   "effect": "Difficult vs easy and specific-hard vs do-your-best goals: d ≈ 0.44 to 0.82 across goal-setting meta-analyses; Mento et al. found setting (lab vs field) moderated the effect, and adding feedback to specific hard goals helped further",
   "pop": "Adults in lab and field studies, mostly simple-to-moderate tasks, published 1966–1984",
   "study": "meta-analysis",
   "limits": "Smaller in field than lab settings. On novel, complex tasks a performance target can hurt; use a learning goal instead (see below). Narrow targets can encourage corner-cutting and neglect of work that is not measured. Needs commitment and feedback."
  },
  {
   "a": "teamgoal",
   "b": "work",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "kleingeld2011"
   ],
   "t": "Teams given a specific, hard shared goal perform about 0.8 standard deviations better, but individual 'look after yourself' goals inside a team badly backfire.",
   "verb": "helps",
   "effect": "Group goals overall d = 0.56 (k = 49); specific difficult group goals d = 0.80 (k = 23); egocentric individual goals inside a team d = −1.75 (k = 6) while group-centric individual goals d = 1.20",
   "pop": "Work and lab groups across 49 effect sizes",
   "study": "meta-analysis",
   "limits": "Individual goals that reward personal output at the group's expense sharply lower team performance. Task interdependence, complexity and participation did not change the effect. Small k for some subgroups."
  },
  {
   "a": "learngoal",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "seijts2004"
   ],
   "t": "When you are learning something complex, aiming to discover good strategies beats aiming for a number; the learning-goal group outperformed the outcome-goal group.",
   "verb": "helps",
   "effect": "In a complex business simulation, a specific learning goal produced higher performance than a specific performance goal or a vague goal; earlier Winters & Latham (1996, n = 114) found the same on a complex scheduling task (exact effect sizes not verified)",
   "pop": "Business students (MBA and undergraduate) on complex lab simulations",
   "study": "RCT",
   "limits": "Mostly small lab experiments from one research group. On simple or well-learned tasks, a performance goal works as well or better. When both goals are given, people tend to treat performance as dominant."
  },
  {
   "a": "track",
   "b": "followthrough",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "harkin2016"
   ],
   "t": "Regularly tracking your progress makes you about 0.4 standard deviations more likely to reach your goal, especially if you write it down or share it.",
   "verb": "raises",
   "effect": "Interventions that increased progress monitoring improved goal attainment d = 0.40 (95% CI 0.32–0.48); they raised monitoring frequency itself d = 1.98; 138 studies, N = 19,951",
   "pop": "Randomised studies across health, academic and other goals",
   "study": "meta-analysis",
   "limits": "Monitoring the behaviour changed the behaviour but not the related outcome, and monitoring the outcome changed the outcome but not the behaviour: track the thing you want to change. Effects larger when progress was recorded or made public."
  },
  {
   "a": "ifthen",
   "b": "followthrough",
   "sign": 1,
   "sure": "strong",
   "size": "large",
   "src": [
    "gollwitzer2006"
   ],
   "t": "Writing an 'if X, then I will Y' plan helps people act on their goals, with a medium-to-large effect (d = 0.65) over just intending.",
   "verb": "raises",
   "effect": "Goal attainment d = 0.65 beyond goal intentions alone; 94 independent tests, >8,000 participants",
   "pop": "Mostly students and adults in health, academic and lab tasks",
   "study": "meta-analysis",
   "limits": "Pooled estimate is from 2006 and may be inflated by publication bias. Adds to an existing goal intention, so it helps only if the person is already committed to the goal."
  },
  {
   "a": "cue",
   "b": "followthrough",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "lally2010"
   ],
   "t": "A new daily habit tied to a cue took a median of 66 days to become automatic, with huge variation from 18 to over 250 days.",
   "verb": "raises",
   "effect": "Median time to reach maximum automaticity 66 days; individual range 18 days to a predicted 254 days; about half had not plateaued by day 84",
   "pop": "96 UK volunteers (mean age 27) choosing an eating, drinking or exercise habit",
   "study": "cohort",
   "limits": "Small sample; the 254-day upper figure is extrapolated beyond the 84-day study. Simpler behaviours became automatic faster than complex ones."
  },
  {
   "a": "bundle",
   "b": "followthrough",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "kirgios2020"
   ],
   "t": "In a large trial, pairing exercise with audiobooks raised weekly workouts by about 10–14%, much less than the 51% seen in the small first study.",
   "verb": "raises",
   "effect": "Likelihood of a weekly workout +10–14% and average weekly workouts +10–12%, during and up to 17 weeks after the intervention; encouragement added only a modest effect over free audiobooks alone",
   "pop": "Gym members in a field trial ~15× larger than the 2014 study",
   "study": "RCT",
   "limits": "Most of the benefit came from simply getting the audiobooks; the bundling instruction itself added little."
  },
  {
   "a": "stake",
   "b": "followthrough",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "gin2010"
   ],
   "t": "Offering smokers a contract where they forfeit their own money if they fail raised quitting by about 3–6 percentage points, lasting to 12 months.",
   "verb": "raises",
   "effect": "Smokers offered the account were 3.3–5.8 percentage points more likely to pass the urine test; effect persisted in surprise tests at 12 months",
   "pop": "Smokers in the Philippines",
   "study": "field experiment",
   "limits": "Voluntary product, so only those who take it up are affected and the effect across everyone offered is diluted. People who fail lose their deposit. Single trial in one country."
  },
  {
   "a": "motivation",
   "b": "work",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "cerasoli2014"
   ],
   "t": "People who find their work interesting perform better, especially on quality, with correlations of about 0.2 to 0.45.",
   "verb": "helps",
   "effect": "Intrinsic motivation predicted performance ρ = .21 to .45; it predicted more unique variance in quality of performance; 183 studies, N = 212,468",
   "pop": "School, work and physical performance settings over 40 years",
   "study": "meta-analysis",
   "limits": "Correlational; mattered less when incentives were directly tied to performance (crowding out)."
  },
  {
   "a": "pay",
   "b": "work",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "cerasoli2014"
   ],
   "t": "Paying for output mainly raises how much people produce, while intrinsic interest mainly raises how well they do it.",
   "verb": "helps",
   "effect": "Incentives were the better predictor of quantity of performance, while intrinsic motivation better predicted quality; the two were not necessarily antagonistic",
   "pop": "School, work and physical performance settings (183 studies)",
   "study": "meta-analysis",
   "limits": "Boosts quantity more than quality. Directly performance-tied incentives reduce how much intrinsic motivation drives performance."
  },
  {
   "a": "reward",
   "b": "motivation",
   "sign": -1,
   "sure": "strong",
   "size": null,
   "src": [
    "deci1999"
   ],
   "t": "Offering tangible rewards for an activity people already enjoy reduces their later free-time interest in it by about a third of a standard deviation.",
   "verb": "lowers",
   "effect": "Free-choice intrinsic motivation reduced: engagement-contingent d = −0.40, completion-contingent d = −0.36, performance-contingent d = −0.28; 128 experiments",
   "pop": "Children and adults in lab experiments on interesting tasks",
   "study": "meta-analysis",
   "limits": "Applies to tasks people already find interesting. An earlier meta-analysis (Cameron & Pierce 1994) concluded the undermining was small. Effects on actual performance are separate (see Cerasoli)."
  },
  {
   "a": "learn",
   "b": "skill",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "macnamara2014"
   ],
   "t": "Practice hours explain about a fifth to a quarter of skill differences in games, music and sport, leaving most of the variance to other factors.",
   "verb": "raises",
   "effect": "Deliberate practice explained 26% of variance in performance in games, 21% in music, 18% in sports, 4% in education; 157 effect sizes, N > 11,000",
   "pop": "Musicians, chess/game players, athletes, students",
   "study": "meta-analysis",
   "limits": "Practice matters but leaves most variance unexplained. Among elite athletes it explained only ~1% (Macnamara et al. 2016). Inclusion criteria disputed for music."
  },
  {
   "a": "selftest",
   "b": "memory",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "rowland2014"
   ],
   "t": "Quizzing yourself instead of rereading improves later recall by about half a standard deviation.",
   "verb": "raises",
   "effect": "Testing vs restudy on later retention g = 0.50 (as reported in secondary sources); later Adesope et al. 2017 meta-analysis (272 effect sizes) also found practice tests beat restudying and all other comparisons",
   "pop": "Students and adults in lab and classroom studies",
   "study": "meta-analysis",
   "limits": "Benefit grows with success on the initial test; little or no benefit when initial recall is below ~50% unless feedback/restudy follows. Effect size figure not confirmed from primary text in this check."
  },
  {
   "a": "spacing",
   "b": "memory",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "cepeda2008"
   ],
   "t": "Spacing reviews out helps memory most when the gap is about 5–40% of how long you need to remember, with a smaller share for longer horizons.",
   "verb": "raises",
   "effect": "Retention rose then fell as the study gap grew; the optimal gap scaled with the retention interval (20–40% of a 1-week delay, 5–10% of a 1-year delay); N > 1,350",
   "pop": "Adults learning obscure facts online, tested up to 1 year later",
   "study": "RCT",
   "limits": "Gaps that are too long reduce retention; most evidence is for facts and vocabulary. Spacing feels harder and is often judged less effective by learners."
  },
  {
   "a": "mixing",
   "b": "learning",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "brunmair2019"
   ],
   "t": "Mixing similar types of problems in one session improves learning by about 0.4 standard deviations compared with practising one type at a time.",
   "verb": "helps",
   "effect": "Overall g = 0.42 (59 studies, 238 effect sizes); paintings/visual materials g = 0.67; small effect for maths tasks",
   "pop": "Students and adults in category-learning and problem-solving studies",
   "study": "meta-analysis",
   "limits": "Works best when categories are similar to each other and hard to tell apart; caution for words and expository texts, where it can be neutral or harmful."
  },
  {
   "a": "feedback",
   "b": "work",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "kluger1996"
   ],
   "t": "Feedback improves performance on average, but more than one in three feedback interventions actually made performance worse.",
   "verb": "helps",
   "effect": "Average d = 0.41, but over one-third of feedback interventions decreased performance; 607 effect sizes, 23,663 observations",
   "pop": "Lab and field studies across tasks",
   "study": "meta-analysis",
   "limits": "Feedback that directs attention to the self (ego, praise, normative comparison) rather than the task tends to reduce performance."
  },
  {
   "a": "examples",
   "b": "learning",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "barbieri2023"
   ],
   "t": "Studying worked solutions improved maths performance by about half a standard deviation for novices.",
   "verb": "helps",
   "effect": "Mathematics performance g = 0.48; correct-only examples beat incorrect or mixed examples; adding self-explanation prompts reduced the effect",
   "pop": "Mostly middle- and high-school maths learners",
   "study": "meta-analysis",
   "limits": "Mainly maths; benefit shrinks or reverses as learners gain expertise (expertise reversal effect)."
  },
  {
   "a": "mentor",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "allen2004"
   ],
   "t": "People with mentors report more satisfying careers, but the boost to pay and promotions is small.",
   "verb": "helps",
   "effect": "Mentored protégés reported more compensation, promotions, career and job satisfaction, but effect sizes for objective outcomes (pay, promotion) were small (exact values not verified)",
   "pop": "Employees in published studies comparing mentored and non-mentored groups",
   "study": "meta-analysis",
   "limits": "Mostly cross-sectional; people who are already high performers may attract mentors. Subjective outcomes stronger than objective ones."
  },
  {
   "a": "coach",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "jones2016"
   ],
   "t": "Workplace coaching improves work outcomes by about a third of a standard deviation overall.",
   "verb": "helps",
   "effect": "Overall δ = 0.36 on organisational outcomes; skill-based δ = 0.28; affective δ = 0.51; individual-level results δ = 1.24; k = 17",
   "pop": "Employees in organisations",
   "study": "meta-analysis",
   "limits": "Only 17 studies; effects stronger with internal than external coaches; session number and format did not matter."
  },
  {
   "a": "coach",
   "b": "motivation",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "theeboom2014"
   ],
   "t": "Coaching improved people's goal-directed self-regulation by up to 0.74 standard deviations, though weaker study designs inflate this.",
   "verb": "raises",
   "effect": "Goal-directed self-regulation g = 0.74; coping g = 0.43; significant positive effects on all five outcomes (performance/skills, well-being, coping, work attitudes, self-regulation); 18 studies",
   "pop": "Employees in organisations",
   "study": "meta-analysis",
   "limits": "Within-subjects-only studies gave much larger effects than controlled studies; a later RCT-only meta-analysis found smaller effects."
  },
  {
   "a": "ties",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "chiaburu2008"
   ],
   "t": "People with supportive co-workers tend to perform better and feel less role stress, across almost 78,000 employees.",
   "verb": "helps",
   "effect": "Co-worker support moderately associated with task performance, citizenship behaviour, satisfaction and lower role stress; co-worker antagonism associated with poorer task performance (161 samples, N = 77,954; exact ρ not verified)",
   "pop": "Employees across 161 independent samples",
   "study": "meta-analysis",
   "limits": "Correlational, mostly single-source self-report; support only modestly associated with actual turnover."
  },
  {
   "a": "ties",
   "b": "stress",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "viswesvaran1999"
   ],
   "t": "People with more support at work report less strain, though support only weakly cushions the impact of specific stressors.",
   "verb": "lowers",
   "effect": "Social support reduced strains and perceived stressors; only weak evidence that it buffers (moderates) the stressor–strain link (exact correlations not verified)",
   "pop": "Employees across pooled studies",
   "study": "meta-analysis",
   "limits": "Buffering effect weak; correlational."
  },
  {
   "a": "lonely",
   "b": "work",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "ozcelik2018"
   ],
   "t": "Lonelier employees received lower performance ratings from their supervisors, partly because colleagues saw them as less approachable.",
   "verb": "hurts",
   "effect": "Greater loneliness predicted lower supervisor-rated job performance, via being seen as less approachable and showing reduced affiliation (672 employees, 114 supervisors; exact coefficient not verified)",
   "pop": "672 employees and their 114 supervisors in two organisations",
   "study": "cohort",
   "limits": "Two organisations, time-lagged but not experimental."
  },
  {
   "a": "safety",
   "b": "learning",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "edmondson1999"
   ],
   "t": "Teams where people felt safe to speak up learned more from mistakes, and that learning drove better team performance.",
   "verb": "helps",
   "effect": "Team psychological safety predicted team learning behaviour (asking for feedback, discussing errors), which mediated team performance; team efficacy did not predict learning once safety was controlled (51 teams)",
   "pop": "51 work teams in one manufacturing company",
   "study": "cohort",
   "limits": "Single company, cross-sectional."
  },
  {
   "a": "safety",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "frazier2017"
   ],
   "t": "Feeling safe to speak up at work is moderately linked to better task performance across over 22,000 people.",
   "verb": "helps",
   "effect": "Moderately predictive of task performance and citizenship behaviour, over and beyond leader relations and engagement; 136 samples, >22,000 individuals, ~5,000 groups (exact ρ not verified)",
   "pop": "Employees and teams across 136 samples",
   "study": "meta-analysis",
   "limits": "Mostly cross-sectional correlations; strongest links are with engagement and satisfaction rather than performance."
  },
  {
   "a": "roomtemp",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "seppnen2006"
   ],
   "t": "Office work output peaks around 22 °C and is about 9% lower at 30 °C.",
   "verb": "helps",
   "effect": "Performance highest at ~22 °C; at 30 °C performance was 91.1% of maximum (−8.9%); earlier analysis: ~2% decrement per °C between 25 and 32 °C, little effect 21–25 °C",
   "pop": "Office-type tasks from pooled lab and field studies",
   "study": "review",
   "limits": "Curve fitted across heterogeneous studies; individual comfort differs (e.g. by sex and clothing). Applies to warm, not cold, offices."
  },
  {
   "a": "air",
   "b": "work",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "allen2016"
   ],
   "t": "Office workers scored about 60–100% higher on a decision-making test in well-ventilated, low-pollutant air.",
   "verb": "helps",
   "effect": "Decision-making test scores 61% higher on Green days and 101% higher on Green+ days vs conventional; VOCs and CO2 independently associated with scores",
   "pop": "24 office workers, 6 days in a controlled office, blinded",
   "study": "RCT",
   "limits": "Small sample; one cognitive test battery; pure CO2 at typical levels has not consistently impaired cognition (next line)."
  },
  {
   "a": "plants",
   "b": "work",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "nieuwenhuis2014"
   ],
   "t": "Adding plants to a bare office raised productivity by about 15% in field experiments.",
   "verb": "helps",
   "effect": "Productivity about 15% higher in field work; higher satisfaction, concentration and perceived air quality",
   "pop": "Office workers in large commercial offices in the Netherlands and UK (three field experiments)",
   "study": "field experiment",
   "limits": "One research group; not all productivity measures improved (call-centre productivity showed no significant difference)."
  },
  {
   "a": "nature",
   "b": "workmem",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "stevenson2018"
   ],
   "t": "Time in nature gives small-to-moderate boosts to working memory and mental flexibility.",
   "verb": "raises",
   "effect": "Working memory, cognitive flexibility and (less reliably) attentional control improved, with low-to-moderate effect sizes; 49 outcome measures across 8 domains",
   "pop": "Adults and children in experimental and quasi-experimental studies",
   "study": "meta-analysis",
   "limits": "Real nature appears better than virtual, possibly due to longer exposures; heterogeneous, small studies."
  },
  {
   "a": "nature",
   "b": "health",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "white2019"
   ],
   "t": "Adults spending at least two hours a week in nature were about 60% more likely to report good health.",
   "verb": "helps",
   "effect": "Good health OR 1.59 (95% CI 1.31–1.92) and high well-being OR 1.23 (1.08–1.40) for 120–179 min vs none; no benefit seen under 120 min; plateau ~200–300 min",
   "pop": "19,806 adults in England",
   "study": "cohort",
   "limits": "Cross-sectional; reverse causation possible (healthier people go outside more)."
  },
  {
   "a": "longhours",
   "b": "work",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "pencavel2015"
   ],
   "t": "In munitions work, output barely rose after ~50 hours a week, and working 70 hours produced about the same as 56.",
   "verb": "hurts",
   "effect": "Output proportional to hours below ~49 h/week; above that output rises at a diminishing rate; output at 70 h differs little from output at 56 h; no weekly rest day was particularly damaging",
   "pop": "British WWI munitions workers (mostly women)",
   "study": "cohort",
   "limits": "Historical manual work; may differ for knowledge work."
  },
  {
   "a": "longhours",
   "b": "health",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "kivimki2015"
   ],
   "t": "People working 55+ hours a week had about a third higher stroke risk than those working standard hours.",
   "verb": "hurts",
   "effect": "Stroke RR 1.33 (95% CI 1.11–1.61) with dose-response (41–48 h RR 1.10; 49–54 h RR 1.27); coronary heart disease RR 1.13",
   "pop": "603,838 men and women (CHD) and 528,908 (stroke) in 25 studies, Europe/USA/Australia",
   "study": "meta-analysis",
   "limits": "Observational; residual confounding possible."
  },
  {
   "a": "wfh",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "bloom2015"
   ],
   "t": "Call-centre staff working from home were 13% more productive and half as likely to quit.",
   "verb": "helps",
   "effect": "Performance +13% (9% from more minutes worked, 4% from more calls per minute); attrition halved; promotion rate conditional on performance fell",
   "pop": "Call-centre staff at a Chinese travel company",
   "study": "RCT",
   "limits": "Simple measurable task; volunteers only; co-author was company chairman."
  },
  {
   "a": "money",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "kaur2025"
   ],
   "t": "Reducing workers' money worries by paying them earlier raised productivity by about 7%.",
   "verb": "helps",
   "effect": "Productivity +7% (also reported as 6.2%, 0.11 SD); fewer costly mistakes; effects concentrated among more financially constrained",
   "pop": "408 low-income male piece-rate workers in rural India",
   "study": "RCT",
   "limits": "Low-income setting; may not generalise to salaried workers."
  },
  {
   "a": "iron",
   "b": "focus",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "houston2018"
   ],
   "t": "In iron-deficient people without anaemia, iron reduced tiredness modestly (SMD -0.38) but did not measurably improve physical capacity.",
   "verb": "raises",
   "effect": "Self-reported fatigue SMD -0.38 (95% CI -0.52 to -0.23; 4 trials, I2 0%); no improvement in objective physical capacity; Hb and ferritin rose",
   "pop": "18 RCTs, 1,170 iron-deficient non-anaemic adults",
   "study": "meta-analysis",
   "limits": "Fatigue result rests on only 4 trials; no objective exercise benefit; does not apply to people with normal iron stores",
   "also": [
    {
     "t": "In tired women without anaemia, a month of iron eased fatigue a little, but only in those whose ferritin was 50 µg/L or lower.",
     "effect": "Fatigue improved about 1 point more on a 10-point scale with iron than placebo; benefit confined to women with ferritin ≤50 µg/L",
     "sure": "emerging",
     "src": "verdon2003"
    },
    {
     "t": "Iron supplements improved attention and concentration moderately (SMD 0.59) in women and young people, but not memory.",
     "effect": "Attention/concentration SMD +0.59 (0.29 to 0.90) irrespective of baseline iron status; no effect on memory, psychomotor skills or school achievement",
     "sure": "moderate",
     "src": "falkingham2010"
    }
   ]
  },
  {
   "a": "iron",
   "b": "fitness",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "burden2015"
   ],
   "t": "In endurance athletes with low iron but no anaemia, iron strongly raised iron stores and improved aerobic capacity on average, though later reviews call the performance gain uncertain.",
   "verb": "raises",
   "effect": "Large rise in serum ferritin (Hedges g 1.09); pooled improvement in aerobic capacity (VO2max)",
   "pop": "Iron-deficient non-anaemic endurance athletes (pooled controlled trials)",
   "study": "meta-analysis",
   "limits": "Pooled different routes (oral vs injected); later reviews call the performance evidence equivocal; no benefit expected if ferritin is normal"
  },
  {
   "a": "iron",
   "b": "physical",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "rubeor2018"
   ],
   "t": "Whether iron improves performance in iron-deficient athletes without anaemia is uncertain; the clearest case is when ferritin is below 20 µg/L.",
   "verb": "helps",
   "effect": "Evidence equivocal overall; athletes starting with ferritin <20 µg/L appeared to benefit more than those with higher ferritin",
   "pop": "Iron-deficient non-anaemic athletes",
   "study": "review",
   "limits": "Small heterogeneous trials; benefit unlikely in athletes with ferritin well above 20 µg/L"
  },
  {
   "a": "iron",
   "b": "learning",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "falkingham2010"
   ],
   "t": "Treating iron-deficiency anaemia raised IQ by about 2.5 points, but iron did nothing for IQ in people who were not anaemic.",
   "verb": "helps",
   "effect": "IQ +2.5 points (1.24 to 3.76) in anaemic participants; no effect in non-anaemic participants",
   "pop": "Anaemic children ≥6, adolescents and women (subgroup of 14 RCTs)",
   "study": "meta-analysis",
   "limits": "No IQ benefit without anaemia; small, short trials"
  },
  {
   "a": "sugar",
   "b": "health",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "rawlings2014"
   ],
   "t": "People with diabetes in midlife lost thinking ability about 19% faster over 20 years, and those with prediabetes also declined faster.",
   "verb": "hurts",
   "effect": "Diabetes: 19% greater 20-year cognitive decline (global z -0.15, -0.22 to -0.08); prediabetes also associated with greater decline",
   "pop": "13,351 US adults aged 48-67 (ARIC)",
   "study": "cohort",
   "limits": "Observational; does not show that lowering HbA1c prevents decline; HbA1c ≥7% vs better-controlled difference not significant (P=.071)"
  },
  {
   "a": "bp",
   "b": "health",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "ettehad2016"
   ],
   "t": "Each 10 mmHg drop in systolic blood pressure cut major heart and stroke events by about 20% and deaths by about 13%.",
   "verb": "helps",
   "effect": "Per 10 mmHg: major CV events RR 0.80 (0.77-0.83), stroke 0.73, coronary disease 0.83, all-cause mortality 0.87 (0.84-0.91)",
   "pop": "613,815 participants in BP-lowering RCTs",
   "study": "meta-analysis",
   "limits": "Standardisation method criticised as possibly exaggerating effects; a 2021 individual-patient meta-analysis found ~10% fewer major CV events per 5 mmHg regardless of baseline BP (Lancet 2021, PMID 33933205)",
   "also": [
    {
     "t": "Lowering blood pressure to below 120 cut the risk of mild cognitive impairment by about 19%, though the effect on dementia itself was not proven.",
     "effect": "Mild cognitive impairment 14.6 vs 18.3 per 1,000 person-years (HR 0.81, 0.69-0.95); probable dementia (primary outcome) not significantly reduced",
     "sure": "moderate",
     "src": "sprintmindinvestigators2019"
    }
   ]
  },
  {
   "a": "ldl",
   "b": "health",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "cholesteroltreatmenttrialistscollaboration2010"
   ],
   "t": "Every 1 mmol/L reduction in LDL cholesterol cut heart attacks, strokes and related events by about 22%.",
   "verb": "helps",
   "effect": "Major vascular events rate ratio 0.78 (0.76-0.80) per 1 mmol/L; no threshold within range studied; 2-3 mmol/L lower ≈ 40-50% fewer events",
   "pop": "170,000 participants in 26 RCTs",
   "study": "meta-analysis",
   "limits": "Absolute benefit depends on baseline risk; low-risk young adults gain little absolute benefit in the short term"
  },
  {
   "a": "apnoea",
   "b": "health",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "tregear2010"
   ],
   "t": "After starting CPAP, drivers with sleep apnoea had about 70% fewer crashes than before treatment.",
   "verb": "helps",
   "effect": "Crash risk ratio 0.28 (0.22-0.35) after vs before CPAP (9 observational studies)",
   "pop": "Drivers with OSA",
   "study": "meta-analysis",
   "limits": "Pre-post observational studies without control groups; regression to the mean possible"
  },
  {
   "a": "apnoea",
   "b": "focus",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "patel2003"
   ],
   "t": "CPAP reduced daytime sleepiness by about 3 points on the 24-point Epworth scale, and by nearly 5 in severe, sleepy patients.",
   "verb": "raises",
   "effect": "Epworth Sleepiness Scale -2.94 points vs placebo; -4.75 in severe OSA with sleepiness vs -1.10 in other trials",
   "pop": "11 RCTs with Epworth data",
   "study": "meta-analysis",
   "limits": "Benefit much smaller in mild OSA or people who are not sleepy",
   "also": [
    {
     "t": "CPAP made people with sleep apnoea measurably more alert, staying awake about 1.6 minutes longer on an objective wakefulness test and feeling less sleepy.",
     "effect": "ESS -2.14; Multiple Sleep Latency Test +1.23 min; Maintenance of Wakefulness Test +1.6 min",
     "sure": "strong",
     "src": "li2022"
    },
    {
     "t": "CPAP gave only a small improvement in attention and little measurable gain in memory or other thinking skills.",
     "effect": "Small effect restricted to attention; no reliable gain in other domains including working memory; sleepiness effects d 0.30-0.53",
     "sure": "moderate",
     "src": "kylstra2013"
    }
   ]
  },
  {
   "a": "depression",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "wang2007"
   ],
   "t": "Helping depressed employees get proper treatment kept more of them in work and added about 2 working hours a week.",
   "verb": "helps",
   "effect": "Job retention 92.6% vs 88.0% (OR 1.7, 1.1-3.3); +2.0 hours worked per week; self-rated job performance no different; better depression recovery (OR 1.4)",
   "pop": "604 US employees with significant depression",
   "study": "RCT",
   "limits": "Single trial; no change in self-rated job performance"
  },
  {
   "a": "mood",
   "b": "workmem",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "rock2014"
   ],
   "t": "Depression is linked to moderate problems with attention, memory and planning (d around -0.3 to -0.65) that can linger after mood improves.",
   "verb": "raises",
   "effect": "Cognitive deficits d about -0.34 to -0.65 in executive function, memory and attention; deficits persist after mood remits",
   "pop": "Studies of depressed and remitted patients vs controls",
   "study": "meta-analysis",
   "limits": "Cross-sectional comparisons; effect size range taken from the PubMed abstract; treatment of mood does not fully restore cognition"
  },
  {
   "a": "sleep",
   "b": "focus",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "vandongen2003"
   ],
   "t": "Two weeks of 6 h in bed a night hurt attention as much as up to two nights without sleep; 8 h a night caused no build-up.",
   "verb": "raises",
   "effect": "Attention lapses rose night after night at 6 h; deficits equal to up to 2 nights of total deprivation",
   "pop": "Healthy young adults, controlled lab",
   "study": "RCT",
   "limits": "People stopped feeling sleepier after a few nights even though performance kept falling."
  },
  {
   "a": "sleep",
   "b": "mood",
   "sign": 1,
   "sure": "strong",
   "size": null,
   "src": [
    "tomaso2021"
   ],
   "t": "Losing sleep sharply lowers positive mood and moderately raises negative mood.",
   "verb": "raises",
   "effect": "Positive mood g = −0.94; negative mood g = +0.45 after sleep loss",
   "pop": "64 experimental studies",
   "study": "meta-analysis",
   "limits": "Short-term lab effects; long-term mood effects are inferred."
  },
  {
   "a": "sleep",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "ford2011"
   ],
   "t": "Across 111 samples, sleep problems were moderately linked with worse work performance.",
   "verb": "helps",
   "effect": "Sleep problems moderately associated with performance problems (pooled correlations)",
   "pop": "111 independent samples of employees",
   "study": "meta-analysis",
   "limits": "Correlational: poor performance and stress can also cost sleep."
  },
  {
   "a": "focus",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "landrigan2004"
   ],
   "t": "When interns’ 24-hour-plus shifts were removed, they made 36% fewer serious medical errors and far fewer diagnostic errors.",
   "verb": "helps",
   "effect": "Serious errors 136 vs 100 per 1,000 patient-days (35.9% more on the long-shift schedule); 5.6× the serious diagnostic errors",
   "pop": "Interns in two intensive care units, randomised schedules",
   "study": "RCT",
   "limits": "Tests a schedule change; tiredness is the presumed route. Intensive care, so error rates elsewhere are likely lower."
  },
  {
   "a": "workmem",
   "b": "work",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "sackett2022"
   ],
   "t": "Thinking ability predicts job performance, though less strongly than older estimates said.",
   "verb": "helps",
   "effect": "General mental ability validity revised down by about .10–.20 from the older r = .51",
   "pop": "Personnel-selection studies across jobs",
   "study": "meta-analysis",
   "limits": "Measures stable ability, not your day-to-day state, so it is only indirect evidence that a sharper day means better work; graded early for that reason. The size of the revision is disputed."
  },
  {
   "a": "workmem",
   "b": "learning",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "peng2016"
   ],
   "t": "Working memory is moderately linked with mathematics performance across 110 studies.",
   "verb": "helps",
   "effect": "r = .35 (95% CI .32–.37), 829 effect sizes",
   "pop": "Children and adults, 110 studies",
   "study": "meta-analysis",
   "limits": "Correlational and about stable ability, not day-to-day state; working-memory training does not reliably transfer to maths."
  },
  {
   "a": "anxiety",
   "b": "workmem",
   "sign": -1,
   "sure": "strong",
   "size": null,
   "src": [
    "moran2016"
   ],
   "t": "Higher anxiety goes with lower working memory performance, a moderate and reliable link.",
   "verb": "lowers",
   "effect": "Hedges’ g = −0.33 across 177 samples",
   "pop": "Children and adults",
   "study": "meta-analysis",
   "limits": "Mostly correlational; clearer for verbal and spatial than purely visual tasks."
  },
  {
   "a": "mood",
   "b": "work",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "ford2011"
   ],
   "t": "Psychological health (well-being, less depression and anxiety) was a moderate-to-strong predictor of work performance.",
   "verb": "helps",
   "effect": "Moderate-to-strong pooled relation, 111 independent samples",
   "pop": "Employees",
   "study": "meta-analysis",
   "limits": "Correlational, two-way: doing well at work also lifts mood."
  },
  {
   "a": "stress",
   "b": "work",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "lepine2005"
   ],
   "t": "Hindering stress (hassles, red tape, role conflict) lowers performance directly and through strain and lost motivation.",
   "verb": "hurts",
   "effect": "Negative direct and indirect paths from hindrance stressors to performance; challenge stressors near zero in a later re-analysis",
   "pop": "Employees, pooled studies",
   "study": "meta-analysis",
   "limits": "About demands that get in the way; stretching challenges do not show the same harm."
  },
  {
   "a": "stress",
   "b": "health",
   "sign": -1,
   "sure": "moderate",
   "size": null,
   "src": [
    "kivimki2012"
   ],
   "t": "People with high job strain had about 23% higher risk of coronary heart disease.",
   "verb": "hurts",
   "effect": "HR 1.23 (95% CI 1.10–1.37); 13 European cohorts, 197,000 people",
   "pop": "European working adults",
   "study": "meta-analysis",
   "limits": "Observational; job strain is one kind of work stress. Only 3.4% of heart disease attributable to it."
  },
  {
   "a": "maxstrength",
   "b": "health",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "leong2015"
   ],
   "t": "Each 5 kg weaker grip went with a 16% higher risk of death.",
   "verb": "helps",
   "effect": "All-cause mortality HR 1.16 (1.13–1.20) per 5 kg lower grip strength",
   "pop": "139,691 adults in 17 countries",
   "study": "cohort",
   "limits": "Observational; grip strength may partly mark illness."
  },
  {
   "a": "maxstrength",
   "b": "physical",
   "sign": 1,
   "sure": "part",
   "size": null,
   "src": [],
   "t": "",
   "verb": "is part of"
  },
  {
   "a": "muscle",
   "b": "physical",
   "sign": 1,
   "sure": "part",
   "size": null,
   "src": [],
   "t": "",
   "verb": "is part of"
  },
  {
   "a": "fitness",
   "b": "physical",
   "sign": 1,
   "sure": "part",
   "size": null,
   "src": [],
   "t": "",
   "verb": "is part of"
  },
  {
   "a": "memory",
   "b": "learning",
   "sign": 1,
   "sure": "part",
   "size": null,
   "src": [],
   "t": "",
   "verb": "is part of"
  },
  {
   "a": "skill",
   "b": "learning",
   "sign": 1,
   "sure": "part",
   "size": null,
   "src": [],
   "t": "",
   "verb": "is part of"
  },
  {
   "a": "followthrough",
   "b": "work",
   "sign": 1,
   "sure": "reasoned",
   "size": null,
   "src": [],
   "t": "The habit tools work by making your other behaviours actually happen. Their studies measured goal attainment in general, not this goal.",
   "verb": "helps"
  },
  {
   "a": "followthrough",
   "b": "physical",
   "sign": 1,
   "sure": "reasoned",
   "size": null,
   "src": [],
   "t": "The habit tools work by making your other behaviours actually happen. Their studies measured goal attainment in general, not this goal.",
   "verb": "helps"
  },
  {
   "a": "followthrough",
   "b": "learning",
   "sign": 1,
   "sure": "reasoned",
   "size": null,
   "src": [],
   "t": "The habit tools work by making your other behaviours actually happen. Their studies measured goal attainment in general, not this goal.",
   "verb": "helps"
  },
  {
   "a": "followthrough",
   "b": "health",
   "sign": 1,
   "sure": "reasoned",
   "size": null,
   "src": [],
   "t": "The habit tools work by making your other behaviours actually happen. Their studies measured goal attainment in general, not this goal.",
   "verb": "helps"
  },
  {
   "a": "skill",
   "b": "work",
   "sign": 1,
   "sure": "reasoned",
   "size": null,
   "src": [],
   "t": "Job knowledge and skill are direct parts of job performance in the standard models of work performance (e.g. Campbell’s), but the practice studies did not measure work output.",
   "verb": "helps"
  },
  {
   "a": "smoke",
   "b": "health",
   "sign": -1,
   "sure": "strong",
   "size": null,
   "src": [
    "doll2004"
   ],
   "t": "Lifelong smokers died about 10 years earlier than non-smokers; stopping at 30 gained back about 10 years, at 40 about 9, at 50 about 6.",
   "verb": "hurts",
   "effect": "About 10 years of life lost; stopping by 30 avoided almost all of it",
   "pop": "34,439 British male doctors followed for 50 years",
   "study": "cohort",
   "limits": "Observational, but the dose-response, the gains from stopping and the mechanisms make the cause clear. Vaping is newer and far less studied; it delivers the same nicotine."
  },
  {
   "a": "people",
   "b": "health",
   "sign": 1,
   "sure": "moderate",
   "size": null,
   "src": [
    "holtlunstad2010"
   ],
   "t": "People with stronger social ties had 50% better odds of survival over the follow-up, on a par with not smoking.",
   "verb": "helps",
   "effect": "OR 1.50 for survival (95% CI 1.42–1.59)",
   "pop": "148 studies, 308,849 people followed for 7.5 years on average",
   "study": "meta-analysis",
   "limits": "Observational: healthier people may also see more people. Measures of ties varied across studies."
  },
  {
   "a": "people",
   "b": "mood",
   "sign": 1,
   "sure": "emerging",
   "size": null,
   "src": [
    "sun2020"
   ],
   "t": "Moments with more conversation, and more substantive conversation, were happier moments, measured from audio recordings rather than only by asking.",
   "verb": "raises",
   "effect": "Within-person: more time talking went with higher momentary happiness",
   "pop": "Adults, about one week of recordings and check-ins",
   "study": "cohort",
   "limits": "Observational and short; happier moments may invite more talk."
  }
 ],
 "sources": {
  "guest2021": {
   "cite": "Guest et al. 2021, J Int Soc Sports Nutr",
   "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7777221/"
  },
  "grgic2018": {
   "cite": "Grgic et al. 2018, J Int Soc Sports Nutr",
   "url": "https://pubmed.ncbi.nlm.nih.gov/29527137/"
  },
  "southward2018": {
   "cite": "Southward et al. 2018, Sports Med",
   "url": "https://pubmed.ncbi.nlm.nih.gov/29876876/"
  },
  "grgic2020": {
   "cite": "Grgic et al. 2020 (online 2019), Br J Sports Med",
   "url": "https://pubmed.ncbi.nlm.nih.gov/30926628/"
  },
  "gonalves2017": {
   "cite": "Gonçalves et al. 2017, J Appl Physiol",
   "url": "https://pubmed.ncbi.nlm.nih.gov/28495846/"
  },
  "irwin2020": {
   "cite": "Irwin et al. 2020, Neurosci Biobehav Rev",
   "url": "https://acquire.cqu.edu.au/articles/journal_contribution/Effects_of_acute_caffeine_consumption_following_sleep_loss_on_cognitive_physical_occupational_and_driving_performance_A_systematic_review_and_meta-analysis/13449632/1"
  },
  "mclellan2016": {
   "cite": "McLellan, Caldwell & Lieberman 2016, Neuroscience & Biobehavioral Reviews",
   "url": "https://pubmed.ncbi.nlm.nih.gov/27612937/"
  },
  "vandongen2001": {
   "cite": "Van Dongen et al. 2001, Sleep",
   "url": "https://pubmed.ncbi.nlm.nih.gov/11683484/"
  },
  "rogers2010": {
   "cite": "Rogers et al. 2010, Neuropsychopharmacology",
   "url": "https://pubmed.ncbi.nlm.nih.gov/20520601/"
  },
  "gardiner2023": {
   "cite": "Gardiner et al. 2023, Sleep Med Rev",
   "url": "https://doi.org/10.1016/j.smrv.2023.101764"
  },
  "drake2013": {
   "cite": "Drake et al. 2013, J Clin Sleep Med",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24235903/"
  },
  "gardiner2025": {
   "cite": "Gardiner et al. 2025, Sleep",
   "url": ""
  },
  "gardiner2025b": {
   "cite": "Gardiner et al. 2025, Sleep Med Rev",
   "url": "https://research.monash.edu/en/publications/the-effect-of-alcohol-on-subsequent-sleep-in-healthy-adults-a-sys/"
  },
  "pietil2018": {
   "cite": "Pietilä et al. 2018, JMIR Ment Health",
   "url": "https://pubmed.ncbi.nlm.nih.gov/29549064/"
  },
  "parr2014": {
   "cite": "Parr et al. 2014, PLoS One",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24533082/"
  },
  "gunn2018": {
   "cite": "Gunn et al. 2018, Addiction",
   "url": "https://pubmed.ncbi.nlm.nih.gov/30144191/"
  },
  "zhao2023": {
   "cite": "Zhao et al. 2023, JAMA Netw Open",
   "url": "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2802963"
  },
  "wood2018": {
   "cite": "Wood et al. 2018, Lancet",
   "url": "https://pubmed.ncbi.nlm.nih.gov/29676281/"
  },
  "morton2018": {
   "cite": "Morton et al. 2018, Br J Sports Med",
   "url": "https://pubmed.ncbi.nlm.nih.gov/28698222/"
  },
  "jger2017": {
   "cite": "Jäger et al. 2017, J Int Soc Sports Nutr",
   "url": "https://pubmed.ncbi.nlm.nih.gov/28642676/"
  },
  "mamerow2014": {
   "cite": "Mamerow et al. 2014, J Nutr",
   "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4018950/"
  },
  "lanhers2017": {
   "cite": "Lanhers et al. 2017, Sports Med",
   "url": "https://pubmed.ncbi.nlm.nih.gov/27328852/"
  },
  "chilibeck2017": {
   "cite": "Chilibeck et al. 2017, Open Access J Sports Med",
   "url": "https://doi.org/10.2147/OAJSM.S123529"
  },
  "xu2024": {
   "cite": "Xu et al. 2024, Front Nutr",
   "url": "https://pubmed.ncbi.nlm.nih.gov/39070254/"
  },
  "stellingwerff2014": {
   "cite": "Stellingwerff & Cox 2014, Appl Physiol Nutr Metab",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24951297/"
  },
  "jeukendrup2014": {
   "cite": "Jeukendrup 2014, Sports Med",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24791914/"
  },
  "cermak2013": {
   "cite": "Cermak & van Loon 2013, Sports Med",
   "url": "https://pubmed.ncbi.nlm.nih.gov/23846824/"
  },
  "thomas2016": {
   "cite": "Thomas, Erdman & Burke 2016, J Acad Nutr Diet / Med Sci Sports Exerc",
   "url": "https://pubmed.ncbi.nlm.nih.gov/26917108/"
  },
  "wittbrodt2018": {
   "cite": "Wittbrodt & Millard-Stafford 2018, Med Sci Sports Exerc",
   "url": "https://news.gatech.edu/news/2018/07/16/we-get-parched-cognition-can-sputter-dehydration-study-says"
  },
  "sawka2007": {
   "cite": "Sawka et al. 2007, Med Sci Sports Exerc (ACSM)",
   "url": "https://pubmed.ncbi.nlm.nih.gov/17277604/"
  },
  "lane2024": {
   "cite": "Lane et al. 2024, BMJ",
   "url": "https://doi.org/10.1136/bmj-2023-077310"
  },
  "vandongen2003": {
   "cite": "Van Dongen et al. 2003, Sleep",
   "url": "https://pubmed.ncbi.nlm.nih.gov/12683469/"
  },
  "lim2010": {
   "cite": "Lim & Dinges 2010, Psychological Bulletin",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3290659"
  },
  "tomaso2021": {
   "cite": "Tomaso, Johnson & Nelson 2021, Sleep",
   "url": "https://pubmed.ncbi.nlm.nih.gov/33367799/"
  },
  "palmer2024": {
   "cite": "Palmer et al. 2024, Psychological Bulletin",
   "url": "https://pubmed.ncbi.nlm.nih.gov/38127505/"
  },
  "windred2024": {
   "cite": "Windred et al. 2024, Sleep",
   "url": "https://pubmed.ncbi.nlm.nih.gov/37995126/"
  },
  "mah2011": {
   "cite": "Mah et al. 2011, Sleep",
   "url": "https://pubmed.ncbi.nlm.nih.gov/21731144/"
  },
  "brooks2006": {
   "cite": "Brooks & Lack 2006, Sleep",
   "url": "https://pubmed.ncbi.nlm.nih.gov/16796222/"
  },
  "dutheil2021": {
   "cite": "Dutheil et al. 2021, Int J Environ Res Public Health",
   "url": "https://pubmed.ncbi.nlm.nih.gov/34639511/"
  },
  "yamada2015": {
   "cite": "Yamada et al. 2015, Sleep",
   "url": ""
  },
  "carter2016": {
   "cite": "Carter et al. 2016, JAMA Pediatrics",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5380441"
  },
  "chang2015": {
   "cite": "Chang et al. 2015, PNAS",
   "url": "https://pubmed.ncbi.nlm.nih.gov/25535358/"
  },
  "brown2022": {
   "cite": "Brown et al. 2022, PLoS Biology",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8929548"
  },
  "baniassadi2023": {
   "cite": "Baniassadi et al. 2023, Science of the Total Environment",
   "url": "https://pubmed.ncbi.nlm.nih.gov/37474050/"
  },
  "haghayegh2019": {
   "cite": "Haghayegh et al. 2019, Sleep Medicine Reviews",
   "url": "https://pubmed.ncbi.nlm.nih.gov/31102877/"
  },
  "newbury2021": {
   "cite": "Newbury et al. 2021, Psychological Bulletin",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8893218/"
  },
  "newbury2021b": {
   "cite": "Newbury, Crowley, Rastle & Tamminen 2021, Psychological Bulletin",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8893218/"
  },
  "schoenfeld2017": {
   "cite": "Schoenfeld, Ogborn & Krieger 2017, Journal of Sports Sciences",
   "url": "https://www.pubmed.gov/27433992/"
  },
  "pelland2024": {
   "cite": "Pelland et al. 2024, SportRxiv (preprint)",
   "url": "https://sportrxiv.org/index.php/server/preprint/view/460"
  },
  "androulakiskorakakis2020": {
   "cite": "Androulakis-Korakakis et al. 2020, Sports Medicine",
   "url": "https://link.springer.com/doi/10.1007/s40279-019-01236-0"
  },
  "momma2022": {
   "cite": "Momma et al. 2022, British Journal of Sports Medicine",
   "url": "https://pubmed.ncbi.nlm.nih.gov/35228201/"
  },
  "gordon2018": {
   "cite": "Gordon et al. 2018, JAMA Psychiatry",
   "url": "https://pubmed.ncbi.nlm.nih.gov/29800984/"
  },
  "noetel2024": {
   "cite": "Noetel et al. 2024, BMJ",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10870815/"
  },
  "milanovi2015": {
   "cite": "Milanović, Sporiš & Weston 2015, Sports Medicine",
   "url": "https://link.springer.com/10.1007/s40279-015-0365-0"
  },
  "wen2019": {
   "cite": "Wen et al. 2019, Journal of Science and Medicine in Sport",
   "url": "https://pubmed.ncbi.nlm.nih.gov/30733142/"
  },
  "gist2014": {
   "cite": "Gist et al. 2014, Sports Medicine",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24129784/"
  },
  "kodama2009": {
   "cite": "Kodama et al. 2009, JAMA",
   "url": "https://pubmed.ncbi.nlm.nih.gov/19454641/"
  },
  "mandsager2018": {
   "cite": "Mandsager et al. 2018, JAMA Network Open",
   "url": "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2707428"
  },
  "chang2025": {
   "cite": "Chang et al. 2025, Psychological Bulletin",
   "url": "https://pubmed.ncbi.nlm.nih.gov/39883421/"
  },
  "chang2012": {
   "cite": "Chang et al. 2012, Brain Research",
   "url": "https://pubmed.ncbi.nlm.nih.gov/22480735/"
  },
  "northey2018": {
   "cite": "Northey et al. 2018, British Journal of Sports Medicine",
   "url": "https://pubmed.ncbi.nlm.nih.gov/28438770/"
  },
  "kredlow2015": {
   "cite": "Kredlow et al. 2015, Journal of Behavioral Medicine",
   "url": "https://pubmed.ncbi.nlm.nih.gov/25596964/"
  },
  "dunstan2012": {
   "cite": "Dunstan et al. 2012, Diabetes Care",
   "url": "https://pubmed.ncbi.nlm.nih.gov/22374636/"
  },
  "paluch2022": {
   "cite": "Paluch et al. 2022, Lancet Public Health",
   "url": "https://pubmed.ncbi.nlm.nih.gov/35247352/"
  },
  "stajkovic1998": {
   "cite": "Stajkovic & Luthans 1998, Psychological Bulletin",
   "url": ""
  },
  "moritz2000": {
   "cite": "Moritz, Feltz, Fahrbach & Mack 2000, Research Quarterly for Exercise and Sport",
   "url": "https://informahealthcare.com/doi/full/10.1080/02701367.2000.10608908"
  },
  "hatzigeorgiadis2011": {
   "cite": "Hatzigeorgiadis, Zourbanos, Galanis & Theodorakis 2011, Perspectives on Psychological Science",
   "url": "https://www.psychologicalscience.org/journals/perspectives/1745691611413136/"
  },
  "tod2011": {
   "cite": "Tod, Hardy & Oliver 2011, Journal of Sport & Exercise Psychology",
   "url": "https://pubmed.ncbi.nlm.nih.gov/21984641/"
  },
  "toth2020": {
   "cite": "Toth, McNeill, Hayes, Moran & Campbell 2020, Psychology of Sport and Exercise",
   "url": "https://pure.ul.ie/en/publications/does-mental-practice-still-enhance-performance-a-24-year-follow-u/"
  },
  "bosshard2024": {
   "cite": "Bosshard & Gomez 2024, Scientific Reports",
   "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10994935/"
  },
  "liu2019": {
   "cite": "Liu, Vickers-Jones, Bianchi et al. 2019, PLOS ONE",
   "url": "https://pubmed.ncbi.nlm.nih.gov/30811484/"
  },
  "yeager2022": {
   "cite": "Yeager, Bryan, Gross, Jamieson et al. 2022, Nature",
   "url": "https://ideas.repec.org/a/nat/nature/v607y2022i7919d10.1038_s41586-022-04907-7.html"
  },
  "webb2012": {
   "cite": "Webb, Miles & Sheeran 2012, Psychological Bulletin",
   "url": "https://sussex.figshare.com/articles/journal_contribution/Dealing_with_feeling_a_meta-analysis_of_the_effectiveness_of_strategies_derived_from_the_process_model_of_emotion_regulation/23396432"
  },
  "goyal2014": {
   "cite": "Goyal et al. 2014, JAMA Internal Medicine",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24395196/"
  },
  "galante2021": {
   "cite": "Galante et al. 2021, PLOS Medicine",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7799763"
  },
  "yakobi2021": {
   "cite": "Yakobi, Smilek & Danckert 2021, Cognitive Therapy and Research",
   "url": "https://link.springer.com/doi/10.1007/s10608-020-10177-2"
  },
  "balban2023": {
   "cite": "Balban et al. 2023, Cell Reports Medicine",
   "url": "https://pubmed.ncbi.nlm.nih.gov/36630953/"
  },
  "fincham2023": {
   "cite": "Fincham, Strauss, Montero-Marin & Cavanagh 2023, Scientific Reports",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9828383/"
  },
  "frattaroli2006": {
   "cite": "Frattaroli 2006, Psychological Bulletin",
   "url": "https://pubmed.ncbi.nlm.nih.gov/17073523/"
  },
  "carolan2017": {
   "cite": "Carolan, Harris & Cavanagh 2017, Journal of Medical Internet Research",
   "url": "https://www.jmir.org/2017/7/e271"
  },
  "taris2006": {
   "cite": "Taris 2006, Work & Stress",
   "url": "https://research-portal.uu.nl/en/publications/is-there-a-relationship-between-burnout-and-objective-performance/"
  },
  "hill2016": {
   "cite": "Hill & Curran 2016, Personality and Social Psychology Review",
   "url": "https://pubmed.ncbi.nlm.nih.gov/26231736/"
  },
  "monsell2003": {
   "cite": "Monsell 2003, Trends in Cognitive Sciences",
   "url": "https://pubmed.ncbi.nlm.nih.gov/12639695/"
  },
  "altmann2014": {
   "cite": "Altmann, Trafton & Hambrick 2014, Journal of Experimental Psychology: General",
   "url": "https://www.sciencedaily.com/releases/2013/01/130107100059.htm"
  },
  "mark2008": {
   "cite": "Mark, Gudith & Klocke 2008, CHI Proceedings",
   "url": "https://www.interruptions.net/literature/Mark-CHI08.pdf"
  },
  "stothart2015": {
   "cite": "Stothart, Mitchum & Yehnert 2015, Journal of Experimental Psychology: Human Perception and Performance",
   "url": "https://www.ovid.com/journals/jephp/pdf/10.1037/xhp0000100~the-attentional-cost-of-receiving-a-cell-phone-notification"
  },
  "kushlev2016": {
   "cite": "Kushlev, Proulx & Dunn 2016, CHI Proceedings",
   "url": "https://www.interruptions.net/literature/Kushlev-CHI16.pdf"
  },
  "fitz2019": {
   "cite": "Fitz, Kushlev, Jagannathan, Lewis, Paliwal & Ariely 2019, Computers in Human Behavior",
   "url": "https://scholars.duke.edu/publication/1402953"
  },
  "metaanalysisofrcts2025": {
   "cite": "Meta-analysis of RCTs 2025, European Journal of Investigation in Health, Psychology and Education",
   "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12651081/"
  },
  "allcott2020": {
   "cite": "Allcott, Braghieri, Eichmeyer & Gentzkow 2020, American Economic Review",
   "url": "https://www.aeaweb.org/doi/10.1257/aer.20190658"
  },
  "albulescu2022": {
   "cite": "Albulescu, Macsinga, Rusu et al. 2022, PLOS ONE",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9432722/"
  },
  "biwer2023": {
   "cite": "Biwer, Wiradhany, oude Egbrink & de Bruin 2023, British Journal of Educational Psychology",
   "url": "https://pubmed.ncbi.nlm.nih.gov/36859717/"
  },
  "mento1987": {
   "cite": "Mento, Steel & Karren 1987, Organizational Behavior and Human Decision Processes",
   "url": "https://doi.org/10.1016/0749-5978(87)90045-8"
  },
  "kleingeld2011": {
   "cite": "Kleingeld, van Mierlo & Arends 2011, Journal of Applied Psychology",
   "url": "https://doi.org/10.1037/a0024315"
  },
  "seijts2004": {
   "cite": "Seijts, Latham, Tasa & Latham 2004, Academy of Management Journal",
   "url": "https://leeds-faculty.colorado.edu/dahe7472/Sejits%202004.pdf"
  },
  "harkin2016": {
   "cite": "Harkin et al. 2016, Psychological Bulletin",
   "url": "https://doi.org/10.1037/bul0000025"
  },
  "gollwitzer2006": {
   "cite": "Gollwitzer & Sheeran 2006, Advances in Experimental Social Psychology",
   "url": "https://doi.org/10.1016/S0065-2601(06)38002-1"
  },
  "lally2010": {
   "cite": "Lally, van Jaarsveld, Potts & Wardle 2010, European Journal of Social Psychology",
   "url": "https://doi.org/10.1002/ejsp.674"
  },
  "kirgios2020": {
   "cite": "Kirgios et al. 2020, Organizational Behavior and Human Decision Processes",
   "url": "https://doi.org/10.1016/j.obhdp.2020.09.003"
  },
  "gin2010": {
   "cite": "Giné, Karlan & Zinman 2010, American Economic Journal: Applied Economics",
   "url": "https://www.povertyactionlab.org/print/pdf/node/1468"
  },
  "cerasoli2014": {
   "cite": "Cerasoli, Nicklin & Ford 2014, Psychological Bulletin",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24491020/"
  },
  "deci1999": {
   "cite": "Deci, Koestner & Ryan 1999, Psychological Bulletin",
   "url": "https://pubmed.ncbi.nlm.nih.gov/10589297/"
  },
  "macnamara2014": {
   "cite": "Macnamara, Hambrick & Oswald 2014, Psychological Science",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24986855/"
  },
  "rowland2014": {
   "cite": "Rowland 2014, Psychological Bulletin",
   "url": "https://pubmed.ncbi.nlm.nih.gov/25150680/"
  },
  "cepeda2008": {
   "cite": "Cepeda, Vul, Rohrer, Wixted & Pashler 2008, Psychological Science",
   "url": "https://pubmed.ncbi.nlm.nih.gov/19076480/"
  },
  "brunmair2019": {
   "cite": "Brunmair & Richter 2019, Psychological Bulletin",
   "url": "https://pubmed.ncbi.nlm.nih.gov/31556629/"
  },
  "kluger1996": {
   "cite": "Kluger & DeNisi 1996, Psychological Bulletin",
   "url": "https://cris.huji.ac.il/en/publications/the-effects-of-feedback-interventions-on-performance-a-historical/"
  },
  "barbieri2023": {
   "cite": "Barbieri, Miller-Cotto, Clerjuste & Chawla 2023, Educational Psychology Review",
   "url": "https://doi.org/10.1007/s10648-023-09745-1"
  },
  "allen2004": {
   "cite": "Allen, Eby, Poteet, Lentz & Lima 2004, Journal of Applied Psychology",
   "url": "https://pubmed.ncbi.nlm.nih.gov/14769125/"
  },
  "jones2016": {
   "cite": "Jones, Woods & Guillaume 2016, Journal of Occupational and Organizational Psychology",
   "url": "https://doi.org/10.1111/joop.12119"
  },
  "theeboom2014": {
   "cite": "Theeboom, Beersma & van Vianen 2014, Journal of Positive Psychology",
   "url": "https://research.vu.nl/en/publications/does-coaching-work-a-meta-analysis-on-the-effects-of-coaching-on-/"
  },
  "chiaburu2008": {
   "cite": "Chiaburu & Harrison 2008, Journal of Applied Psychology",
   "url": "https://pubmed.ncbi.nlm.nih.gov/18808227/"
  },
  "viswesvaran1999": {
   "cite": "Viswesvaran, Sanchez & Fisher 1999, Journal of Vocational Behavior",
   "url": "https://doi.org/10.1006/jvbe.1998.1661"
  },
  "ozcelik2018": {
   "cite": "Ozcelik & Barsade 2018, Academy of Management Journal",
   "url": "https://doi.org/10.5465/amj.2015.1066"
  },
  "edmondson1999": {
   "cite": "Edmondson 1999, Administrative Science Quarterly",
   "url": "https://doi.org/10.2307/2666999"
  },
  "frazier2017": {
   "cite": "Frazier, Fainshmidt, Klinger, Pezeshkan & Vracheva 2017, Personnel Psychology",
   "url": "https://doi.org/10.1111/peps.12183"
  },
  "seppnen2006": {
   "cite": "Seppänen, Fisk & Lei 2006, Lawrence Berkeley National Laboratory",
   "url": "https://iaqscience.lbl.gov/node/48"
  },
  "allen2016": {
   "cite": "Allen et al. 2016, Environmental Health Perspectives",
   "url": "https://pubmed.ncbi.nlm.nih.gov/26502459/"
  },
  "nieuwenhuis2014": {
   "cite": "Nieuwenhuis, Knight, Postmes & Haslam 2014, Journal of Experimental Psychology: Applied",
   "url": "https://doi.org/10.1037/xap0000024"
  },
  "stevenson2018": {
   "cite": "Stevenson, Schilhab & Bentsen 2018, Journal of Toxicology and Environmental Health Part B",
   "url": "https://pubmed.ncbi.nlm.nih.gov/30130463/"
  },
  "white2019": {
   "cite": "White et al. 2019, Scientific Reports",
   "url": "https://ore.exeter.ac.uk/repository/handle/10871/37706"
  },
  "pencavel2015": {
   "cite": "Pencavel 2015, Economic Journal",
   "url": "https://docs.iza.org/dp8129.pdf"
  },
  "kivimki2015": {
   "cite": "Kivimäki et al. 2015, The Lancet",
   "url": "https://pubmed.ncbi.nlm.nih.gov/26298822"
  },
  "bloom2015": {
   "cite": "Bloom, Liang, Roberts & Ying 2015, Quarterly Journal of Economics",
   "url": "https://www.nber.org/papers/w18871"
  },
  "kaur2025": {
   "cite": "Kaur, Mullainathan, Oh & Schilbach 2025, Quarterly Journal of Economics",
   "url": "https://www.nber.org/papers/w28338"
  },
  "houston2018": {
   "cite": "Houston et al. 2018, BMJ Open",
   "url": "https://pubmed.ncbi.nlm.nih.gov/29626044/"
  },
  "verdon2003": {
   "cite": "Verdon et al. 2003, BMJ",
   "url": "https://pubmed.ncbi.nlm.nih.gov/12763985/"
  },
  "falkingham2010": {
   "cite": "Falkingham et al. 2010, Nutrition Journal",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2831810"
  },
  "burden2015": {
   "cite": "Burden et al. 2015, Br J Sports Med",
   "url": "https://bjsm.bmj.com/content/49/21/1389.full"
  },
  "rubeor2018": {
   "cite": "Rubeor et al. 2018, Sports Health",
   "url": "https://journals.sagepub.com/doi/10.1177/1941738118777488"
  },
  "rawlings2014": {
   "cite": "Rawlings et al. 2014, Ann Intern Med",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4432464/"
  },
  "ettehad2016": {
   "cite": "Ettehad et al. 2016, Lancet",
   "url": "https://pubmed.ncbi.nlm.nih.gov/26724178/"
  },
  "sprintmindinvestigators2019": {
   "cite": "SPRINT MIND Investigators (Williamson et al.) 2019, JAMA",
   "url": "https://pubmed.ncbi.nlm.nih.gov/30688979/"
  },
  "cholesteroltreatmenttrialistscollaboration2010": {
   "cite": "Cholesterol Treatment Trialists' Collaboration 2010, Lancet",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2988224"
  },
  "tregear2010": {
   "cite": "Tregear et al. 2010, Sleep",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2941424"
  },
  "patel2003": {
   "cite": "Patel et al. 2003, Arch Intern Med",
   "url": "https://pubmed.ncbi.nlm.nih.gov/12622603/"
  },
  "li2022": {
   "cite": "Li et al. 2022, Front Neurol",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9271709/"
  },
  "kylstra2013": {
   "cite": "Kylstra et al. 2013, Sleep Med Rev",
   "url": "https://doi.org/10.1016/j.smrv.2012.09.002"
  },
  "wang2007": {
   "cite": "Wang et al. 2007, JAMA",
   "url": "https://pubmed.ncbi.nlm.nih.gov/17895456/"
  },
  "rock2014": {
   "cite": "Rock et al. 2014, Psychol Med",
   "url": "https://www.pubmed.gov/24168753/"
  },
  "ford2011": {
   "cite": "Ford, Cerasoli, Higgins & Decesare 2011, Work & Stress",
   "url": "https://doi.org/10.1080/02678373.2011.609035"
  },
  "landrigan2004": {
   "cite": "Landrigan et al. 2004, New England Journal of Medicine",
   "url": "https://pubmed.ncbi.nlm.nih.gov/15509817/"
  },
  "sackett2022": {
   "cite": "Sackett, Zhang, Berry & Lievens 2022, Journal of Applied Psychology",
   "url": "https://doi.org/10.1037/apl0000994"
  },
  "peng2016": {
   "cite": "Peng, Namkung, Barnes & Sun 2016, Journal of Educational Psychology",
   "url": "https://doi.org/10.1037/edu0000079"
  },
  "moran2016": {
   "cite": "Moran 2016, Psychological Bulletin",
   "url": "https://doi.org/10.1037/bul0000051"
  },
  "lepine2005": {
   "cite": "LePine, Podsakoff & LePine 2005, Academy of Management Journal",
   "url": "https://doi.org/10.5465/amj.2005.18803921"
  },
  "kivimki2012": {
   "cite": "Kivimäki et al. 2012, Lancet",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3486012"
  },
  "leong2015": {
   "cite": "Leong et al. 2015, Lancet",
   "url": "https://pubmed.ncbi.nlm.nih.gov/25982160/"
  },
  "doll2004": {
   "cite": "Doll et al. 2004, BMJ",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC437139"
  },
  "holtlunstad2010": {
   "cite": "Holt-Lunstad, Smith & Layton 2010, PLoS Medicine",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2910600"
  },
  "sun2020": {
   "cite": "Sun, Harris & Vazire 2020, J Personality and Social Psychology",
   "url": "https://pubmed.ncbi.nlm.nih.gov/31647273/"
  }
 },
 "myths": [
  {
   "claim": "Wait 90–120 min after waking before coffee (to avoid a crash / cortisol clash)",
   "t": "No trial tests this; caffeine on board at waking removed sleep-inertia attention deficits in a controlled trial.",
   "cite": "Van Dongen et al. 2001, Sleep",
   "url": "https://pubmed.ncbi.nlm.nih.gov/11683484/"
  },
  {
   "claim": "Afternoon coffee is fine if you can still fall asleep",
   "t": "Caffeine cuts sleep by ~45 min on average and a 107 mg coffee needs ~8.8 h to clear for sleep; in Drake 2013 people did not notice losing over an hour.",
   "cite": "Gardiner et al. 2023, Sleep Med Rev",
   "url": "https://doi.org/10.1016/j.smrv.2023.101764"
  },
  {
   "claim": "Habitual coffee drinkers get no performance boost from caffeine",
   "t": "A 6 mg/kg dose improved time trials equally in low, moderate and high habitual users.",
   "cite": "Gonçalves et al. 2017, J Appl Physiol",
   "url": "https://pubmed.ncbi.nlm.nih.gov/28495846/"
  },
  {
   "claim": "More caffeine = more performance (e.g. 9 mg/kg)",
   "t": "9 mg/kg causes frequent side-effects and is not needed; 3–6 mg/kg is enough.",
   "cite": "Guest et al. 2021, JISSN",
   "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7777221/"
  },
  {
   "claim": "A nightcap helps you sleep",
   "t": "Alcohol may speed sleep onset at high doses but reduces REM from about two drinks upward and worsens overnight recovery dose-dependently.",
   "cite": "Gardiner et al. 2025, Sleep Med Rev",
   "url": "https://research.monash.edu/en/publications/the-effect-of-alcohol-on-subsequent-sleep-in-healthy-adults-a-sys/"
  },
  {
   "claim": "A drink a day is good for longevity",
   "t": "Low-volume drinking shows no mortality benefit once study biases are corrected.",
   "cite": "Zhao et al. 2023, JAMA Netw Open",
   "url": "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2802963"
  },
  {
   "claim": "Your body can only use 20–30 g of protein per meal; the rest is wasted",
   "t": "100 g produced a larger and longer (>12 h) anabolic response than 25 g.",
   "cite": "Trommelen et al. 2023, Cell Rep Med",
   "url": "https://pubmed.ncbi.nlm.nih.gov/38118410/"
  },
  {
   "claim": "You must have protein within 30–60 min after training (anabolic window)",
   "t": "The timing effect disappears once total daily protein is controlled.",
   "cite": "Schoenfeld et al. 2013, JISSN",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24299050/"
  },
  {
   "claim": "More protein is always better for muscle",
   "t": "Extra gains in fat-free mass plateau around 1.6 g/kg/day.",
   "cite": "Morton et al. 2018, BJSM",
   "url": "https://pubmed.ncbi.nlm.nih.gov/28698222/"
  },
  {
   "claim": "Creatine is dangerous for healthy kidneys / only for young bodybuilders",
   "t": "Up to 30 g/day for 5 years was safe and well tolerated in healthy people, and it adds lean mass in older adults.",
   "cite": "Kreider et al. 2017, JISSN",
   "url": "https://pubmed.ncbi.nlm.nih.gov/28615996/"
  },
  {
   "claim": "Even 1% dehydration ruins focus",
   "t": "Cognitive impairments become significant from about 2% body-mass loss.",
   "cite": "Wittbrodt & Millard-Stafford 2018, MSSE (via Georgia Tech summary)",
   "url": "https://news.gatech.edu/news/2018/07/16/we-get-parched-cognition-can-sputter-dehydration-study-says"
  },
  {
   "claim": "10,000 steps a day is the threshold for health benefits",
   "t": "Mortality benefit levels off at about 6,000-8,000 steps (age 60+) and 8,000-10,000 (under 60), and gains start well below 10,000.",
   "cite": "Paluch et al. 2022, Lancet Public Health",
   "url": "https://pubmed.ncbi.nlm.nih.gov/35247352/"
  },
  {
   "claim": "You adapt to short sleep and can tell when you are impaired",
   "t": "On 6 h/night, attention kept getting worse for 14 days while sleepiness ratings levelled off.",
   "cite": "Van Dongen et al. 2003, Sleep",
   "url": "https://pubmed.ncbi.nlm.nih.gov/12683469/"
  },
  {
   "claim": "A longer power nap is better",
   "t": "10 min was the best overall; 30 min caused grogginess before helping; 5 min did little.",
   "cite": "Brooks & Lack 2006, Sleep",
   "url": "https://pubmed.ncbi.nlm.nih.gov/16796222/"
  },
  {
   "claim": "Exercising in the evening ruins your sleep",
   "t": "Evening exercise did not impair sleep unless it was vigorous and ended within about 1 h of bedtime.",
   "cite": "Stutz et al. 2019, Sports Medicine",
   "url": "https://pubmed.ncbi.nlm.nih.gov/30374942/"
  },
  {
   "claim": "You need long gym sessions to get stronger",
   "t": "A single set 1-3×/week produced significant strength gains in trained men, and extra volume gives diminishing returns for strength.",
   "cite": "Androulakis-Korakakis et al. 2020, Sports Medicine",
   "url": "https://link.springer.com/doi/10.1007/s40279-019-01236-0"
  },
  {
   "claim": "More strength training always means a longer life",
   "t": "The lowest mortality was at about 30-60 min/week, with an unclear (J-shaped) picture above that.",
   "cite": "Momma et al. 2022, BJSM",
   "url": "https://pubmed.ncbi.nlm.nih.gov/35228201/"
  },
  {
   "claim": "Only HIIT (or only zone 2) improves VO2max",
   "t": "Both continuous training and intervals give large gains; HIIT gives somewhat more, and sprint intervals matched endurance training.",
   "cite": "Milanović et al. 2015, Sports Medicine",
   "url": "https://link.springer.com/10.1007/s40279-015-0365-0"
  },
  {
   "claim": "You need lots of volume (or big strength gains) for the mood benefit of lifting",
   "t": "The antidepressant effect of resistance training was not related to total volume or to strength gained.",
   "cite": "Gordon et al. 2018, JAMA Psychiatry",
   "url": "https://pubmed.ncbi.nlm.nih.gov/29800984/"
  },
  {
   "claim": "Colder is always better for sleep (one ideal temperature)",
   "t": "In older adults, sleep was best across 20-25 °C with large individual variation and a non-linear curve.",
   "cite": "Baniassadi et al. 2023",
   "url": "https://pubmed.ncbi.nlm.nih.gov/37474050/"
  },
  {
   "claim": "Having your phone on the desk drains your brain",
   "t": "The largest meta-analysis finds d = -0.02 (null) and the Ward et al. 2017 study failed a preregistered replication",
   "cite": "Hartanto et al. 2024, Technology, Mind, and Behavior",
   "url": "https://researchonline.jcu.edu.au/91280/"
  },
  {
   "claim": "Growth mindset interventions transform achievement",
   "t": "Average d = 0.05, non-significant after bias correction",
   "cite": "Macnamara & Burgoyne 2023, Psychological Bulletin",
   "url": "https://pubmed.ncbi.nlm.nih.gov/36326645/"
  },
  {
   "claim": "Just say 'I am excited' and you will perform better",
   "t": "The feeling replicates, the observer-rated performance gain did not",
   "cite": "Poynter & Pasqualini 2025 replication of Brooks 2014",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24364682/"
  },
  {
   "claim": "Writing down worries before an exam reliably raises scores",
   "t": "A 2021 classroom study found no benefit on anxiety or scores",
   "cite": "Classroom replication 2021, Cognitive Research: Principles and Implications",
   "url": "https://link.springer.com/10.1186/s41235-021-00309-x"
  },
  {
   "claim": "Perfectionism makes you a better performer",
   "t": "Perfectionism shows no clear relation to job performance but is consistently linked to burnout, stress and anxiety",
   "cite": "Harari et al. 2018, Journal of Applied Psychology",
   "url": "https://pubmed.ncbi.nlm.nih.gov/29927262/"
  },
  {
   "claim": "Just stop thinking about it",
   "t": "Suppressing thoughts slightly worsens emotional outcomes, d = -0.12",
   "cite": "Webb, Miles & Sheeran 2012, Psychological Bulletin",
   "url": ""
  },
  {
   "claim": "Meditation dramatically sharpens focus",
   "t": "RCTs in healthy adults show g = 0.18 for attention and no reliable working-memory gain; Goyal 2014 found low evidence of an attention effect",
   "cite": "Yakobi et al. 2021",
   "url": "https://link.springer.com/doi/10.1007/s10608-020-10177-2"
  },
  {
   "claim": "You can multitask without cost",
   "t": "Every task switch carries a time and error cost that preparation cannot fully remove",
   "cite": "Monsell 2003",
   "url": "https://pubmed.ncbi.nlm.nih.gov/12639695/"
  },
  {
   "claim": "Heavy media multitaskers have broken attention",
   "t": "The effect is about d = .17 and disappears after small-study correction",
   "cite": "Wiradhany & Nieuwenstein 2017",
   "url": "https://link.springer.com/article/10.3758/s13414-017-1408-4"
  },
  {
   "claim": "It takes 23 minutes to refocus after an interruption",
   "t": "This figure is widely misquoted; in the controlled Mark et al. 2008 experiment interrupted workers kept the same quality and finished faster, paying instead with higher stress.",
   "cite": "Mark, Gudith & Klocke 2008, CHI Proceedings",
   "url": "https://www.interruptions.net/literature/Mark-CHI08.pdf"
  },
  {
   "claim": "Breaks always boost productivity",
   "t": "Microbreaks reduce fatigue but the overall performance effect was not significant (d = .16), and appeared only on simple tasks",
   "cite": "Albulescu et al. 2022",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9432722/"
  },
  {
   "claim": "Quitting social media entirely is the fix",
   "t": "A preregistered 2025 meta-analysis found no effect of abstinence on affect or life satisfaction; reducing use did better (g = 0.25 for depression)",
   "cite": "Meta-analysis of RCTs 2025, Eur J Investig Health Psychol Educ",
   "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12651081/"
  },
  {
   "claim": "It takes 21 days to form a habit",
   "t": "Median was 66 days, range 18–254",
   "cite": "Lally et al. 2010",
   "url": "https://doi.org/10.1002/ejsp.674"
  },
  {
   "claim": "10,000 hours of practice makes an expert",
   "t": "Practice explained 26% (games), 21% (music), 18% (sport), 4% (education), <1% (professions) of performance variance",
   "cite": "Macnamara et al. 2014",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24986855/"
  },
  {
   "claim": "Feedback always helps",
   "t": "Over a third of feedback interventions reduced performance",
   "cite": "Kluger & DeNisi 1996",
   "url": ""
  },
  {
   "claim": "Rewards always kill motivation",
   "t": "Incentives boost quantity, intrinsic motivation boosts quality",
   "cite": "Cerasoli et al. 2014",
   "url": "https://pubmed.ncbi.nlm.nih.gov/24491020/"
  },
  {
   "claim": "Open-plan offices increase collaboration",
   "t": "Face-to-face interaction fell ~70%",
   "cite": "Bernstein & Turban 2018",
   "url": ""
  },
  {
   "claim": "Any CO2 above 1,000 ppm makes you dumber",
   "t": "Pure CO2 at 1,000–3,000 ppm showed no significant effect",
   "cite": "Zhang et al. 2017",
   "url": "https://doi.org/10.1111/ina.12284"
  },
  {
   "claim": "Longer hours mean more output",
   "t": "Output at 70 h/week ≈ output at 56 h",
   "cite": "Pencavel 2015",
   "url": "https://docs.iza.org/dp8129.pdf"
  },
  {
   "claim": "Coaching has huge effects",
   "t": "Within-subject designs inflate estimates",
   "cite": "Theeboom et al. 2014",
   "url": ""
  },
  {
   "claim": "Vitamin D lifts mood for everyone",
   "t": "2,000 IU/day for 5 years did not change depression or PHQ-8 scores",
   "cite": "Okereke et al. 2020, JAMA",
   "url": ""
  },
  {
   "claim": "Vitamin D builds muscle and strength",
   "t": "54 placebo-controlled RCTs found no benefit",
   "cite": "Bislev et al. 2021, J Bone Miner Res",
   "url": ""
  },
  {
   "claim": "B12 shots or pills boost energy and brain power",
   "t": "No effect on cognition or mood without deficiency",
   "cite": "Markun et al. 2021, Nutrients",
   "url": ""
  },
  {
   "claim": "A borderline-high TSH explains your tiredness and thyroid pills will fix it",
   "t": "No symptom benefit",
   "cite": "Feller et al. 2018, JAMA",
   "url": ""
  },
  {
   "claim": "Testosterone restores energy",
   "t": "No vitality benefit even in older men with low T",
   "cite": "Snyder et al. 2016, NEJM",
   "url": ""
  },
  {
   "claim": "Iron helps anyone who is tired",
   "t": "Benefit only with low iron stores, and only for subjective fatigue",
   "cite": "Houston et al. 2018, BMJ Open",
   "url": ""
  },
  {
   "claim": "Taking iron twice a day works better",
   "t": "Daily or split doses raise hepcidin and reduce absorption; single alternate-day doses are absorbed better",
   "cite": "Stoffel et al. 2017, Lancet Haematol",
   "url": ""
  },
  {
   "claim": "An annual full check-up makes you live longer",
   "t": "Total mortality RR 1.00",
   "cite": "Krogsbøll et al. 2019, Cochrane",
   "url": ""
  },
  {
   "claim": "CPAP prevents heart attacks",
   "t": "No reduction in CV events (McEvoy et al. 2016, NEJM); its proven benefits are less sleepiness, better mood and fewer crashes.",
   "cite": "McEvoy et al. 2016, New England Journal of Medicine",
   "url": ""
  },
  {
   "claim": "Fixing sleep apnoea will sharpen memory",
   "t": "Cognitive gains are small and limited to attention",
   "cite": "Kylstra et al. 2013, Sleep Med Rev",
   "url": ""
  }
 ],
 "panel": [
  {
   "m": "Ferritin and haemoglobin (full blood count)",
   "why": "Low iron stores without anaemia are common, especially in women who menstruate (39% of females 12–21 had ferritin under 25 µg/L). Treating them eases tiredness a little; treating anaemia helps attention.",
   "act": "Ferritin below about 30 µg/L, or below 50 if you are tired; below 45 if anaemic. Iron as one dose every other day, then retest. Inflammation can make ferritin look normal."
  },
  {
   "m": "HbA1c",
   "why": "Diabetes and prediabetes in midlife went with about 19% faster decline in thinking over 20 years.",
   "act": "5.7% or higher (prediabetes 5.7–6.4%): see your doctor and change what you eat and how much you move."
  },
  {
   "m": "Blood pressure (a cuff, not a blood test)",
   "why": "Each 10 mmHg lower systolic cut major heart and stroke events by about 20%.",
   "act": "Raised on repeated readings: see your doctor."
  },
  {
   "m": "LDL cholesterol (ApoB if available)",
   "why": "Each 1 mmol/L lower LDL cut major vascular events by about 22%. ApoB adds most when it disagrees with LDL.",
   "act": "High for your overall risk, by your country’s lipid guideline."
  },
  {
   "m": "Vitamin B12: only if vegan, vegetarian or on metformin",
   "why": "Deficiency is common in these groups. In everyone else B12 pills do nothing for energy, memory or mood.",
   "act": "Low (≤203 pg/mL) or borderline (≤298 pg/mL): supplement or treat."
  },
  {
   "m": "TSH: only with symptoms",
   "why": "Treating a mildly raised TSH fixed the number but not the tiredness in 21 trials.",
   "act": "Raised TSH with normal free T4 (TSH up to 20): retest rather than treat. Low free T4, or trying to conceive: see your doctor."
  },
  {
   "m": "Testosterone (men): only with symptoms",
   "why": "One week of 5-hour nights lowered it 10–15%. Testosterone did not restore energy even in older men with low levels.",
   "act": "Low on a repeated morning test plus symptoms. Fix sleep first."
  },
  {
   "m": "Vitamin D: not routinely",
   "why": "The Endocrine Society (2024) advises healthy adults under 75 not to test; supplements did not lift mood or strength in large trials.",
   "act": "Meet the daily intake; test only in risk situations (e.g. malabsorption, osteoporosis)."
  },
  {
   "m": "Two questionnaires alongside",
   "why": "Snoring plus daytime sleepiness (Epworth) can mean sleep apnoea, which more than doubles crash risk. PHQ-9 and GAD-7 flag depression and anxiety.",
   "act": "Sleepy and snoring: ask for a sleep study. High PHQ-9 or GAD-7: see a clinician."
  }
 ]
}
