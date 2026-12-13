"""How the research lines become one map.

FROM and TO turn the words each researcher used into one node name.
  "Name"   use this node
  "!Name"  use this node with the sign flipped (e.g. "Sleep 6 h a night" lowers attention
           becomes "8 h in bed every night" raises it; the study compared the two)
  "-"      leave the line out (a population fact, a test cut-off, a null result shown as a myth,
           or a finding too small or unreplicated to draw)
Any line whose effect starts with NULL is left out: those findings live in the myths list.
"""

# ── the states in the middle column, and whether more of them is bad ──
STATES = {
    'Sleep': {'el': 'sleep', 'd': 'Hours asleep, how deep and unbroken the sleep is, and whether it falls at a steady time of night.'},
    'Alertness & attention': {'el': 'focus', 'd': 'Staying alert and on task: fewer lapses, quicker reactions, less daytime tiredness.'},
    'Working memory': {'el': 'focus', 'd': 'Holding and working with information in mind: planning, reasoning, switching, keeping several things straight.'},
    'Memory': {'el': 'skill', 'd': 'Keeping what you learned and recalling it later.'},
    'Mood': {'el': 'psych', 'd': 'Day-to-day emotional state: more positive feeling, fewer depressive symptoms.'},
    'Anxiety': {'el': 'psych', 'bad': True, 'd': 'Worry and nervous tension. Higher is worse.'},
    'Stress': {'el': 'psych', 'bad': True, 'd': 'Feeling strained, overloaded or upset by demands. Higher is worse.'},
    'Burnout': {'el': 'psych', 'bad': True, 'd': 'Emotional exhaustion from long-running strain at work. Higher is worse.'},
    'Intrinsic motivation': {'el': 'drive', 'd': 'Doing the work because it is interesting or meaningful in itself.'},
    'Follow-through': {'el': 'habits', 'd': 'Actually doing what you planned, day after day, until it runs on its own.'},
    'Skill': {'el': 'skill', 'd': 'How well you perform the specific task: technique, accuracy, fluency.'},
    'Muscle mass': {'el': 'train', 'd': 'Lean muscle tissue.'},
    'Strength': {'el': 'train', 'd': 'Maximal force: the heaviest weight you can move.'},
    'Aerobic fitness': {'el': 'train', 'd': 'VO2max and endurance: how much oxygen you can use and how long you can keep going.'},
    'Blood sugar': {'el': 'health', 'bad': True, 'd': 'Blood glucose after meals and over months (HbA1c). Higher is worse.'},
}

GOAL_NAMES = {'Work': 'work', 'Physical': 'physical', 'Learning': 'learning', 'Health': 'health'}

TO = {
    'work performance': 'Work', 'career success': 'Work', 'task-switching cost': '!Work',
    'physical performance': 'Physical', 'learning': 'Learning',
    'long-term health': 'Health', 'cognitive decline (new)': '!Health', 'accident risk (new)': '!Health',
    'sustained attention': 'Alertness & attention', 'alertness': 'Alertness & attention',
    'attention (new)': 'Alertness & attention', 'reaction time': 'Alertness & attention',
    'fatigue': '!Alertness & attention', 'daytime sleepiness': '!Alertness & attention',
    'working memory': 'Working memory', 'executive function (acute)': 'Working memory',
    'executive function (long-term)': 'Working memory',
    'memory': 'Memory', 'memory retention': 'Memory', 'memory consolidation': 'Memory',
    'mood': 'Mood', 'anxiety': 'Anxiety', 'stress': 'Stress', 'emotion control': '!Stress', 'burnout': 'Burnout',
    'motivation': 'Intrinsic motivation', 'consistency': 'Follow-through', 'skill': 'Skill',
    'muscle mass': 'Muscle mass', 'strength': 'Strength', 'endurance': 'Aerobic fitness', 'VO2max': 'Aerobic fitness',
    'sleep quality': 'Sleep', 'sleep duration': 'Sleep', 'circadian timing (body clock)': 'Sleep', 'recovery': 'Sleep',
    'glucose control': '!Blood sugar',
    'iron status': '-', 'B12 status (new)': '-', 'testosterone (new)': '-', 'sleep apnoea (new)': '-',
    'social support': '-', 'self-assessed impairment (accuracy)': '-',
}

FROM = {
    # drive, habits, skill, people, environment
    'Specific, hard goal': 'Set a specific, hard goal',
    'Specific, hard team goal': 'Set a shared, hard team goal',
    'Learning goal on new task': 'Learning goal on new tasks',
    'Track goal progress': 'Track progress in writing',
    'If-then plan': 'Write if-then plans',
    'Daily repetition, same cue': 'Same cue, every day',
    'Missing a single day': '-',
    'Temptation bundling': '-',
    'Temptation bundling (large)': 'Pair a chore with a treat',
    'Money-at-stake commitment': 'Put money on the line',
    'Enjoying the work itself': 'Intrinsic motivation',
    'Pay tied to output': 'Pay tied to output',
    'Tangible task rewards': 'Rewards for enjoyable tasks',
    'Deliberate practice hours': 'Deliberate practice',
    'Practice hours at work': '-',
    'Self-testing vs rereading': 'Self-test, don’t reread',
    'Spaced review sessions': 'Space out your reviews',
    'Interleaved practice': 'Mix problem types',
    'Task-focused feedback': 'Get task-focused feedback',
    'Study worked examples': 'Study worked examples',
    'Sleep the night after study': 'Sleep after learning',
    'Sleep the night before study': 'Sleep before learning',
    'Having a mentor': 'Have a mentor',
    'Workplace coaching': 'Work with a coach',
    'Supportive co-workers': 'Build supportive work ties',
    'Social support at work': 'Build supportive work ties',
    'Workplace loneliness': 'Loneliness at work',
    'Psychological safety': 'Make it safe to speak up',
    'Office at ~22 °C': 'Keep the room near 22 °C',
    'Well-ventilated, low-VOC air': 'Fresh, well-ventilated air',
    'Pure CO2 1,000–3,000 ppm': '-',
    'Move to open-plan office': '-',
    'Plants in the office': 'Plants in your workspace',
    'Time in nature': 'Time in nature, 2 h a week',
    '≥120 min/week in nature': 'Time in nature, 2 h a week',
    'Hours beyond ~50/week': 'Working 50+ hours a week',
    'Working ≥55 hours/week': 'Working 50+ hours a week',
    'Full-time work from home': 'Work from home',
    'Hybrid: 2 days WFH/week': '-',
    'Money worry relieved': 'Ease money worries',
    # sleep and training
    'Sleep 6 h/night, 2 weeks': '!8 h in bed every night',
    'Total sleep loss ≤48 h': '!No all-nighters',
    'Sleep loss (any)': '!8 h in bed every night',
    'Regular sleep/wake times': 'Same sleep and wake times',
    'Sleep extension to ~10 h': 'Extend sleep (athletes)',
    'Nap 10 min, mid-afternoon': 'Nap 10–20 min, afternoon',
    'Nap 20 min, mid-afternoon': 'Nap 10–20 min, afternoon',
    'Short daytime nap': 'Nap 10–20 min, afternoon',
    'Nap 30 min, mid-afternoon': 'Nap 30+ min before a task',
    'Habitual naps ≥60 min/day': 'Napping 1 h+ every day',
    'Screen reading 4 h pre-bed': 'Screens before sleep',
    'Device use ≤90 min pre-bed': 'Screens before sleep',
    'Bright days, dim evenings': 'Bright days, dim evenings',
    'Bedroom 20-25 °C at night': 'Bedroom at 20–25 °C',
    'Warm bath 1-2 h before bed': 'Warm bath 1–2 h before bed',
    'No sleep night before study': '!Sleep before learning',
    'Weekly lifting sets/muscle ↑': 'Lift 10+ sets/muscle/week',
    '1 hard set, 1-3×/week': '1 hard set, 1–3× a week',
    'Lifting 30-60 min/week': 'Strength train 30–60 min/wk',
    'Resistance training program': 'Strength train 30–60 min/wk',
    'Walk/jog, vigorous': 'Brisk walk or jog',
    'Steady endurance training': 'Steady cardio',
    'HIIT: ≥2-min intervals': 'Hard intervals of 2+ min',
    'Sprint intervals (all-out)': 'Sprint intervals',
    'VO2max (fitness) +1 MET': 'Aerobic fitness',
    'Elite VO2max for age': 'Aerobic fitness',
    'Single exercise bout': 'Exercise before hard thinking',
    'Exercise 45-60 min, mod+': 'Exercise most days',
    'Regular exercise (weeks)': 'Exercise most days',
    'Evening exercise >1h pre-bed': '-',
    'Evening HIIT 2-4 h pre-bed': '-',
    '2-min walk every 20 min sit': 'Walk 2 min every 20 min',
    'Daily steps to 6-10k': '7–10k steps a day',
    # psychology and focus
    'Confidence (self-efficacy)': 'Build confidence (small wins)',
    'Trained cue-word self-talk': 'Cue-word self-talk',
    'Instructional self-talk': 'Cue-word self-talk',
    'Mental rehearsal (imagery)': 'Mental rehearsal',
    'Reframe arousal as fuel': 'Reframe nerves as fuel',
    "Say 'I am excited' pre-task": '-',
    'Brief stress reappraisal': 'Reframe nerves as fuel',
    '30-min stress+growth module': 'Reframe nerves as fuel',
    'Reappraise the situation': 'Reappraise the situation',
    'Push thoughts away': 'Push upsetting thoughts away',
    '8-wk mindfulness course': 'Mindfulness course, 8 weeks',
    'Mindfulness programme': 'Mindfulness course, 8 weeks',
    'Mindfulness practice': 'Mindfulness course, 8 weeks',
    'Cyclic sighing 5 min/day': 'Slow breathing, 5 min a day',
    'Structured breathwork': 'Slow breathing, 5 min a day',
    'Expressive writing 15-20 min': 'Expressive writing',
    'Write worries 10 min pre-exam': '-',
    'Online CBT-type programme': 'CBT-based programme',
    'Burnout (exhaustion)': 'Burnout',
    'Perfectionistic concerns': 'Harsh self-criticism',
    'Growth-mindset lesson': '-',
    'Switch between tasks': 'Switching between tasks',
    'Brief interruption (~3 s)': 'Interruptions mid-task',
    'Being interrupted at work': 'Interruptions mid-task',
    'Phone notification arrives': 'Phone notifications on',
    'Alerts off, phone away 1 wk': 'Alerts off or batched 3× a day',
    'Batch notifications 3x/day': 'Alerts off or batched 3× a day',
    'Phone face-down on desk': '-',
    'Heavy media multitasking': '-',
    'Cut social media use': 'Cut back social media',
    'Deactivate Facebook 4 wks': 'Cut back social media',
    'Microbreaks up to 10 min': 'Microbreaks of up to 10 min',
    'Fixed breaks (Pomodoro)': 'Scheduled breaks',
    # nutrition
    'Caffeine 3–6 mg/kg pre-train': 'Caffeine 3–6 mg/kg pre-training',
    'Caffeine before lifting': 'Caffeine 3–6 mg/kg pre-training',
    'Caffeine 3–6 mg/kg endurance': 'Caffeine 3–6 mg/kg pre-training',
    'Caffeine before training': 'Caffeine 3–6 mg/kg pre-training',
    'Caffeine 6 mg/kg, daily user': 'Caffeine 3–6 mg/kg pre-training',
    'Caffeine during sleep loss': 'Caffeine after a short night',
    'Caffeine on waking': 'Coffee in the morning',
    'Daily caffeine habit': 'Coffee in the morning',
    'Caffeine, low habitual use': 'Caffeine if you rarely have it',
    '400 mg caffeine ≤6 h pre-bed': 'Caffeine within 9 h of bed',
    'Caffeine within 9 h of bed': 'Caffeine within 9 h of bed',
    '400 mg caffeine 12 h pre-bed': 'Caffeine within 9 h of bed',
    'Caffeine >400 mg/day': '-',
    'Alcohol ≤0.5 g/kg evening': 'Alcohol in the evening',
    'Alcohol in the evening': 'Alcohol in the evening',
    'Alcohol after training': 'A heavy drinking night',
    'Heavy drinking night before': 'A heavy drinking night',
    'Alcohol ≥25 g/d F, ≥45 g/d M': 'More than 7 drinks a week',
    'Alcohol >100 g/week': 'More than 7 drinks a week',
    'Nicotine, non-deprived': '-',
    'Protein ~1.6 g/kg/day': 'Protein ~1.6 g/kg a day',
    'Protein + resistance train': 'Protein ~1.6 g/kg a day',
    'Protein 20–40 g per meal': 'Protein ~1.6 g/kg a day',
    'Protein spread 3×~30 g': 'Protein ~1.6 g/kg a day',
    '100 g protein after training': '-',
    'Creatine 3–5 g/day': 'Creatine 3–5 g a day',
    'Creatine + resistance train': 'Creatine 3–5 g a day',
    'Creatine daily (cognition)': 'Creatine 3–5 g a day',
    'Creatine 0.35 g/kg, no sleep': '-',
    'Carbs during >1 h exercise': 'Carbs 60–90 g/h in long efforts',
    'Carbs ~60 g/h, 2–3 h effort': 'Carbs 60–90 g/h in long efforts',
    'Carbs 90 g/h gluc+fructose': 'Carbs 60–90 g/h in long efforts',
    'Carbs 5–7 g/kg/day training': 'Carbs matched to training',
    'Fluid loss ≥2% body mass': '!Drink enough to lose <2%',
    'Fluid loss >2% in exercise': '!Drink enough to lose <2%',
    'High ultra-processed diet': '!Mostly whole, unprocessed food',
    # health markers
    'Iron for low ferritin, Hb OK': 'Iron, only if ferritin is low',
    'Iron if tired, ferritin ≤50': 'Iron, only if ferritin is low',
    'Iron: iron-deficient athlete': 'Iron, only if ferritin is low',
    'Iron: athlete, ferritin <20': 'Iron, only if ferritin is low',
    'Iron supplement, women/teens': 'Iron, only if ferritin is low',
    'Treat iron-defic. anaemia': 'Iron, only if ferritin is low',
    'HbA1c ≥5.7% in midlife': 'Blood sugar',
    'Lower systolic BP to <120': 'Treat raised blood pressure',
    'Lower systolic BP 10 mmHg': 'Treat raised blood pressure',
    'Lower LDL 1 mmol/L (statin)': 'Treat high LDL cholesterol',
    'CPAP for sleep apnoea': 'Treat sleep apnoea (CPAP)',
    'Depression care management': 'Get depression treated',
    'Untreated depression': '!Mood',
}
for k in ['Oral iron when ferritin OK', 'Female, age 12-21', 'Ferritin <45 with anaemia', 'Ferritin <15 / <70 inflamed',
          'Iron on alternate days', 'Vitamin D3 2000 IU/day', 'Vitamin D supplement', 'Vitamin D, not deficient',
          'Vit D if 25(OH)D <50 nmol/L', 'Routine vitamin D test', 'B12 pills, not deficient', 'Metformin use (years)',
          'Vegan/vegetarian diet', 'Levothyroxine, mild high TSH', 'Levothyroxine, age 65+', 'Recheck mild high TSH',
          'Sleep 5 h/night for 1 week', 'Testosterone gel, low T, 65+', 'Treat low T only if symptoms',
          'Annual general health check', 'Untreated sleep apnoea', 'Adult aged 30-69', 'Measure ApoB', 'Screen mood (PHQ/GAD)']:
    FROM[k] = '-'

# ── the behaviours: element, and the dose shown on tap (the first study's detail is used when none is given) ──
DO = {
    'sleep': {
        '8 h in bed every night': 'Give yourself about 8 hours in bed, every night. In the trial, 8 h a night caused no build-up of attention lapses over two weeks; 6 h did.',
        'No all-nighters': 'Avoid a full night without sleep, above all before a day that needs your head.',
        'Same sleep and wake times': 'Go to bed and get up at about the same times every day, weekends included.',
        'Extend sleep (athletes)': 'Aim for about 10 h in bed for several weeks; tested in athletes who were sleeping too little.',
        'Nap 10–20 min, afternoon': 'A 10–20 minute nap in the early afternoon. 10 min helps at once; 20 min helps after about half an hour.',
        'Nap 30+ min before a task': 'A nap of 30 minutes or more right before you need to perform: you wake groggy before it helps.',
        'Napping 1 h+ every day': 'Napping an hour or more every day, out of habit.',
        'Screens before sleep': 'A bright phone or tablet in the last 90 minutes before sleep.',
        'Bright days, dim evenings': 'Bright light through the day (outdoors if you can), dim light in the 3 hours before bed, dark while you sleep.',
        'Bedroom at 20–25 °C': None,
        'Warm bath 1–2 h before bed': None,
        'Sleep before learning': 'A normal night of sleep before you learn something new.',
        'Sleep after learning': 'A normal night of sleep after you learn something new.',
        'Treat sleep apnoea (CPAP)': 'If you snore and are sleepy in the day, ask for a sleep study; if it shows apnoea, use CPAP every night.',
    },
    'food': {
        'Coffee in the morning': 'About 1–2 coffees (roughly 100–200 mg caffeine) in the morning. Rested people get sharper attention and reaction time at about 40–300 mg; daily drinkers mostly get back to their normal level.',
        'Caffeine after a short night': 'Caffeine when you have slept badly or too little, early enough in the day not to spoil the next night.',
        'Caffeine 3–6 mg/kg pre-training': None,
        'Caffeine if you rarely have it': 'A dose of caffeine when you are not used to it.',
        'Caffeine within 9 h of bed': 'A regular coffee (about 100 mg) less than ~9 hours before bed, or a pre-workout (about 220 mg) less than ~13 hours before.',
        'Alcohol in the evening': 'Even about two drinks in the evening.',
        'A heavy drinking night': 'A night of heavy drinking; the effects carry into the next day after the alcohol has cleared.',
        'More than 7 drinks a week': 'More than about 100 g of alcohol a week (7 US or 12 UK standard drinks).',
        'Protein ~1.6 g/kg a day': 'About 1.6 g of protein per kg of body weight a day while you train, in 3–4 servings of 20–40 g.',
        'Creatine 3–5 g a day': 'Creatine monohydrate, 3–5 g every day, alongside training.',
        'Carbs 60–90 g/h in long efforts': 'During exercise over an hour: about 60 g of carbohydrate an hour for 2–3 h, up to 90 g/h of glucose plus fructose beyond 2.5 h.',
        'Carbs matched to training': None,
        'Drink enough to lose <2%': 'Drink enough that you lose less than 2% of your body weight in sweat (1.4 kg for a 70 kg person); thirst covers most office days.',
        'Mostly whole, unprocessed food': 'Most of what you eat is food, not ultra-processed products.',
    },
    'train': {
        'Lift 10+ sets/muscle/week': 'About 10 or more hard sets for each muscle group every week.',
        '1 hard set, 1–3× a week': None,
        'Strength train 30–60 min/wk': 'Muscle-strengthening work totalling 30–60 minutes a week.',
        'Brisk walk or jog': 'Walking or jogging at a pace that feels hard; harder sessions worked better.',
        'Steady cardio': None,
        'Hard intervals of 2+ min': None,
        'Sprint intervals': None,
        'Exercise before hard thinking': 'A single bout of exercise before or during a task that needs your head.',
        'Exercise most days': '45–60 minutes of at least moderate exercise, as many days a week as you can.',
        'Walk 2 min every 20 min': 'Break up long sitting with a 2-minute walk every 20 minutes.',
        '7–10k steps a day': 'About 8,000–10,000 steps a day under 60, 6,000–8,000 from 60.',
    },
    'health': {
        'Iron, only if ferritin is low': 'Test ferritin first. If it is low (below about 30 µg/L, or 50 if you are tired), take iron as one dose every other day and retest. Not for normal ferritin.',
        'Treat raised blood pressure': 'If repeated readings are high, treat it with your doctor; each 10 mmHg lower systolic counts.',
        'Treat high LDL cholesterol': 'If LDL is high for your overall risk, lower it with your doctor (statins in the trials).',
        'Get depression treated': 'If low mood lasts, get assessed and treated; screening questionnaires (PHQ-9) flag it, a clinician diagnoses it.',
    },
    'psych': {
        'Build confidence (small wins)': 'Build belief in a specific task through small wins, watching similar people succeed, and specific feedback.',
        'Cue-word self-talk': 'Practise short cue words during training: technique cues (“elbow high”) or motivational ones (“I can do this”).',
        'Mental rehearsal': 'Imagine performing the task step by step, vividly, alongside real practice.',
        'Reframe nerves as fuel': 'Before a stressful task, tell yourself a racing heart is your body getting ready to perform.',
        'Reappraise the situation': 'In the moment, reinterpret what the event means (“feedback, not a verdict”) or take the other person’s view.',
        'Push upsetting thoughts away': 'Trying not to think about an upsetting event or not to feel the emotion.',
        'Mindfulness course, 8 weeks': None,
        'Slow breathing, 5 min a day': 'Five minutes a day of slow breathing with long exhales (e.g. two inhales through the nose, one long exhale).',
        'Expressive writing': None,
        'CBT-based programme': None,
        'Harsh self-criticism': 'Fear of mistakes and harsh self-criticism (not the same as high standards, which were not linked to burnout).',
    },
    'focus': {
        'Switching between tasks': 'Going back and forth between tasks instead of finishing one block first.',
        'Interruptions mid-task': 'Being interrupted part-way through a task, even for a few seconds.',
        'Phone notifications on': 'Calls and messages buzzing during focused work, even unanswered.',
        'Alerts off or batched 3× a day': 'Notifications off with the phone out of sight, or delivered in three batches a day.',
        'Cut back social media': 'Cut social media to a set limit (e.g. 10 min per app a day) rather than quitting outright.',
        'Microbreaks of up to 10 min': None,
        'Scheduled breaks': 'Breaks at fixed times (e.g. 6 minutes after every 24 minutes of work) instead of when you feel like it.',
    },
    'drive': {
        'Set a specific, hard goal': None,
        'Set a shared, hard team goal': None,
        'Learning goal on new tasks': None,
        'Pay tied to output': None,
        'Rewards for enjoyable tasks': None,
    },
    'habits': {
        'Write if-then plans': None,
        'Track progress in writing': None,
        'Same cue, every day': None,
        'Pair a chore with a treat': 'Keep a treat (e.g. a gripping audiobook) for when you do the thing you put off.',
        'Put money on the line': 'Put down your own money, lost if you don’t follow through.',
    },
    'skill': {
        'Deliberate practice': None,
        'Self-test, don’t reread': None,
        'Space out your reviews': None,
        'Mix problem types': None,
        'Get task-focused feedback': None,
        'Study worked examples': None,
    },
    'people': {
        'Have a mentor': None,
        'Work with a coach': None,
        'Build supportive work ties': 'Colleagues who help with tasks and offer support; giving help back.',
        'Loneliness at work': 'Feeling disconnected from colleagues.',
        'Make it safe to speak up': None,
    },
    'env': {
        'Keep the room near 22 °C': None,
        'Fresh, well-ventilated air': None,
        'Plants in your workspace': None,
        'Time in nature, 2 h a week': 'At least 2 hours a week in green space, in one visit or several.',
        'Working 50+ hours a week': 'Working more than about 50 hours a week, especially with no day off.',
        'Work from home': None,
        'Ease money worries': 'A cash buffer, so money worry stops taking up your head.',
    },
}

# ── links the research did not supply but the map needs: from a state to a goal, checked by me ──
EXTRA = [
    {'a': 'Coffee in the morning', 'b': 'Alertness & attention', 'up': True, 'grade': 'moderate', 'primary': True,
     't': 'After a low (about 40 mg, half a cup) to moderate (about 300 mg, 3 cups) dose, alertness, vigilance, attention and reaction time improve; memory and complex reasoning less consistently.',
     'effect': 'Consistent gains in vigilance, attention and reaction time at ~40–300 mg (≈0.5–4 mg/kg)', 'pop': 'Healthy adults, rested and sleep-deprived; military and occupational studies included', 'study': 'review',
     'limits': 'If you drink coffee daily, part of the morning lift is undoing overnight withdrawal (Rogers 2010). The effect is larger when you are short of sleep. Stop by early afternoon: a regular coffee needs about 9 h to clear before bed.',
     'cite': 'McLellan, Caldwell & Lieberman 2016, Neuroscience & Biobehavioral Reviews', 'url': 'https://pubmed.ncbi.nlm.nih.gov/27612937/'},
    {'a': 'Sleep', 'b': 'Alertness & attention', 'up': True, 'grade': 'moderate',
     't': 'Two weeks of 6 h in bed a night hurt attention as much as up to two nights without sleep; 8 h a night caused no build-up.',
     'effect': 'Attention lapses rose night after night at 6 h; deficits equal to up to 2 nights of total deprivation', 'pop': 'Healthy young adults, controlled lab', 'study': 'RCT',
     'limits': 'People stopped feeling sleepier after a few nights even though performance kept falling.', 'cite': 'Van Dongen et al. 2003, Sleep', 'url': 'https://pubmed.ncbi.nlm.nih.gov/12683469/'},
    {'a': 'Sleep', 'b': 'Mood', 'up': True, 'grade': 'strong',
     't': 'Losing sleep sharply lowers positive mood and moderately raises negative mood.',
     'effect': 'Positive mood g = −0.94; negative mood g = +0.45 after sleep loss', 'pop': '64 experimental studies', 'study': 'meta-analysis',
     'limits': 'Short-term lab effects; long-term mood effects are inferred.', 'cite': 'Tomaso, Johnson & Nelson 2021, Sleep', 'url': 'https://pubmed.ncbi.nlm.nih.gov/33367799/'},
    {'a': 'Sleep', 'b': 'Work', 'up': True, 'grade': 'moderate',
     't': 'Across 111 samples, sleep problems were moderately linked with worse work performance.',
     'effect': 'Sleep problems moderately associated with performance problems (pooled correlations)', 'pop': '111 independent samples of employees', 'study': 'meta-analysis',
     'limits': 'Correlational: poor performance and stress can also cost sleep.', 'cite': 'Ford, Cerasoli, Higgins & Decesare 2011, Work & Stress', 'url': 'https://doi.org/10.1080/02678373.2011.609035'},
    {'a': 'Alertness & attention', 'b': 'Work', 'up': True, 'grade': 'moderate',
     't': 'When interns’ 24-hour-plus shifts were removed, they made 36% fewer serious medical errors and far fewer diagnostic errors.',
     'effect': 'Serious errors 136 vs 100 per 1,000 patient-days (35.9% more on the long-shift schedule); 5.6× the serious diagnostic errors', 'pop': 'Interns in two intensive care units, randomised schedules', 'study': 'RCT',
     'limits': 'Tests a schedule change; tiredness is the presumed route. Intensive care, so error rates elsewhere are likely lower.', 'cite': 'Landrigan et al. 2004, New England Journal of Medicine', 'url': 'https://pubmed.ncbi.nlm.nih.gov/15509817/'},
    {'a': 'Working memory', 'b': 'Work', 'up': True, 'grade': 'early',
     't': 'Thinking ability predicts job performance, though less strongly than older estimates said.',
     'effect': 'General mental ability validity revised down by about .10–.20 from the older r = .51', 'pop': 'Personnel-selection studies across jobs', 'study': 'meta-analysis',
     'limits': 'Measures stable ability, not your day-to-day state, so it is only indirect evidence that a sharper day means better work; graded early for that reason. The size of the revision is disputed.', 'cite': 'Sackett, Zhang, Berry & Lievens 2022, Journal of Applied Psychology', 'url': 'https://doi.org/10.1037/apl0000994'},
    {'a': 'Working memory', 'b': 'Learning', 'up': True, 'grade': 'moderate',
     't': 'Working memory is moderately linked with mathematics performance across 110 studies.',
     'effect': 'r = .35 (95% CI .32–.37), 829 effect sizes', 'pop': 'Children and adults, 110 studies', 'study': 'meta-analysis',
     'limits': 'Correlational and about stable ability, not day-to-day state; working-memory training does not reliably transfer to maths.', 'cite': 'Peng, Namkung, Barnes & Sun 2016, Journal of Educational Psychology', 'url': 'https://doi.org/10.1037/edu0000079'},
    {'a': 'Anxiety', 'b': 'Working memory', 'up': False, 'grade': 'strong',
     't': 'Higher anxiety goes with lower working memory performance, a moderate and reliable link.',
     'effect': 'Hedges’ g = −0.33 across 177 samples', 'pop': 'Children and adults', 'study': 'meta-analysis',
     'limits': 'Mostly correlational; clearer for verbal and spatial than purely visual tasks.', 'cite': 'Moran 2016, Psychological Bulletin', 'url': 'https://doi.org/10.1037/bul0000051'},
    {'a': 'Mood', 'b': 'Work', 'up': True, 'grade': 'moderate',
     't': 'Psychological health (well-being, less depression and anxiety) was a moderate-to-strong predictor of work performance.',
     'effect': 'Moderate-to-strong pooled relation, 111 independent samples', 'pop': 'Employees', 'study': 'meta-analysis',
     'limits': 'Correlational, two-way: doing well at work also lifts mood.', 'cite': 'Ford, Cerasoli, Higgins & Decesare 2011, Work & Stress', 'url': 'https://doi.org/10.1080/02678373.2011.609035'},
    {'a': 'Stress', 'b': 'Work', 'up': False, 'grade': 'moderate',
     't': 'Hindering stress (hassles, red tape, role conflict) lowers performance directly and through strain and lost motivation.',
     'effect': 'Negative direct and indirect paths from hindrance stressors to performance; challenge stressors near zero in a later re-analysis', 'pop': 'Employees, pooled studies', 'study': 'meta-analysis',
     'limits': 'About demands that get in the way; stretching challenges do not show the same harm.', 'cite': 'LePine, Podsakoff & LePine 2005, Academy of Management Journal', 'url': 'https://doi.org/10.5465/amj.2005.18803921'},
    {'a': 'Stress', 'b': 'Health', 'up': False, 'grade': 'moderate',
     't': 'People with high job strain had about 23% higher risk of coronary heart disease.',
     'effect': 'HR 1.23 (95% CI 1.10–1.37); 13 European cohorts, 197,000 people', 'pop': 'European working adults', 'study': 'meta-analysis',
     'limits': 'Observational; job strain is one kind of work stress. Only 3.4% of heart disease attributable to it.', 'cite': 'Kivimäki et al. 2012, Lancet', 'url': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3486012'},
    {'a': 'Strength', 'b': 'Health', 'up': True, 'grade': 'moderate',
     't': 'Each 5 kg weaker grip went with a 16% higher risk of death.',
     'effect': 'All-cause mortality HR 1.16 (1.13–1.20) per 5 kg lower grip strength', 'pop': '139,691 adults in 17 countries', 'study': 'cohort',
     'limits': 'Observational; grip strength may partly mark illness.', 'cite': 'Leong et al. 2015, Lancet', 'url': 'https://pubmed.ncbi.nlm.nih.gov/25982160/'},
    # parts of a goal: true by definition, no study needed
    {'a': 'Strength', 'b': 'Physical', 'kind': 'part'},
    {'a': 'Muscle mass', 'b': 'Physical', 'kind': 'part'},
    {'a': 'Aerobic fitness', 'b': 'Physical', 'kind': 'part'},
    {'a': 'Memory', 'b': 'Learning', 'kind': 'part'},
    {'a': 'Skill', 'b': 'Learning', 'kind': 'part'},
    # reasoned: the route is sound but no study measured it
    *[{'a': 'Follow-through', 'b': g, 'kind': 'reasoned',
       't': 'The habit tools work by making your other behaviours actually happen. Their studies measured goal attainment in general, not this goal.'} for g in ['Work', 'Physical', 'Learning', 'Health']],
    {'a': 'Skill', 'b': 'Work', 'kind': 'reasoned', 't': 'Job knowledge and skill are direct parts of job performance in the standard models of work performance (e.g. Campbell’s), but the practice studies did not measure work output.'},
]

PANEL = [
    {'m': 'Ferritin and haemoglobin (full blood count)', 'why': 'Low iron stores without anaemia are common, especially in women who menstruate (39% of females 12–21 had ferritin under 25 µg/L). Treating them eases tiredness a little; treating anaemia helps attention.', 'act': 'Ferritin below about 30 µg/L, or below 50 if you are tired; below 45 if anaemic. Iron as one dose every other day, then retest. Inflammation can make ferritin look normal.'},
    {'m': 'HbA1c', 'why': 'Diabetes and prediabetes in midlife went with about 19% faster decline in thinking over 20 years.', 'act': '5.7% or higher (prediabetes 5.7–6.4%): see your doctor and change what you eat and how much you move.'},
    {'m': 'Blood pressure (a cuff, not a blood test)', 'why': 'Each 10 mmHg lower systolic cut major heart and stroke events by about 20%.', 'act': 'Raised on repeated readings: see your doctor.'},
    {'m': 'LDL cholesterol (ApoB if available)', 'why': 'Each 1 mmol/L lower LDL cut major vascular events by about 22%. ApoB adds most when it disagrees with LDL.', 'act': 'High for your overall risk, by your country’s lipid guideline.'},
    {'m': 'Vitamin B12: only if vegan, vegetarian or on metformin', 'why': 'Deficiency is common in these groups. In everyone else B12 pills do nothing for energy, memory or mood.', 'act': 'Low (≤203 pg/mL) or borderline (≤298 pg/mL): supplement or treat.'},
    {'m': 'TSH: only with symptoms', 'why': 'Treating a mildly raised TSH fixed the number but not the tiredness in 21 trials.', 'act': 'Raised TSH with normal free T4 (TSH up to 20): retest rather than treat. Low free T4, or trying to conceive: see your doctor.'},
    {'m': 'Testosterone (men): only with symptoms', 'why': 'One week of 5-hour nights lowered it 10–15%. Testosterone did not restore energy even in older men with low levels.', 'act': 'Low on a repeated morning test plus symptoms. Fix sleep first.'},
    {'m': 'Vitamin D: not routinely', 'why': 'The Endocrine Society (2024) advises healthy adults under 75 not to test; supplements did not lift mood or strength in large trials.', 'act': 'Meet the daily intake; test only in risk situations (e.g. malabsorption, osteoporosis).'},
    {'m': 'Two questionnaires alongside', 'why': 'Snoring plus daytime sleepiness (Epworth) can mean sleep apnoea, which more than doubles crash risk. PHQ-9 and GAD-7 flag depression and anxiety.', 'act': 'Sleepy and snoring: ask for a sleep study. High PHQ-9 or GAD-7: see a clinician.'},
]

# myths repeated across files, or not checked: left out by the start of their claim
MYTH_SKIP = ['Missing one day ruins', 'Learning styles', 'Static stretching before exercise', 'Short static stretching', 'Ego depletion']

# sources the myth lines name in passing rather than in a citation
MYTH_CITE = {
    'Having your phone on the desk': 'Hartanto et al. 2024, Technology, Mind, and Behavior',
    'Writing down worries': 'Classroom replication 2021, Cognitive Research: Principles and Implications',
    'It takes 23 minutes': 'Mark, Gudith & Klocke 2008, CHI Proceedings',
    'Quitting social media': 'Meta-analysis of RCTs 2025, Eur J Investig Health Psychol Educ',
    'CPAP prevents heart attacks': 'McEvoy et al. 2016, New England Journal of Medicine',
}

# boosts measured on the day (a dose before a session) go straight to the goal, not into lasting fitness
ACUTE = {'Caffeine 3–6 mg/kg pre-training', 'Carbs 60–90 g/h in long efforts', 'Drink enough to lose <2%'}

# how big the effect is, where the study says so plainly: small effects count half in the ranking,
# large ones 1.4 times. Read off the effect field of the link (d/g ≈ 0.2 small, 0.5 medium, 0.8 large).
SIZE = {
    ('Protein ~1.6 g/kg a day', 'Muscle mass'): 'small',        # +0.30 kg fat-free mass
    ('Protein ~1.6 g/kg a day', 'Strength'): 'small',           # +2.5 kg 1RM
    ('Creatine 3–5 g a day', 'Strength'): 'small',              # ES 0.27
    ('Creatine 3–5 g a day', 'Memory'): 'small',                # SMD 0.31
    ('Mindfulness course, 8 weeks', 'Alertness & attention'): 'small',  # g 0.18
    ('Expressive writing', 'Health'): 'small',                  # r .075
    ('Microbreaks of up to 10 min', 'Work'): 'small',           # d .16, not significant
    ('Reframe nerves as fuel', 'Work'): 'small',                # d .23
    ('Mental rehearsal', 'Skill'): 'small',                     # d ≈ .26
    ('CBT-based programme', 'Work'): 'small',                   # g .25
    ('Cut back social media', 'Mood'): 'small',                 # g .25
    ('Practice hours at work', 'Work'): 'small',
    ('8 h in bed every night', 'Alertness & attention'): 'large',  # 6 h ≈ up to 2 nights' total loss
    ('8 h in bed every night', 'Mood'): 'large',                # g −0.94 positive mood
    ('No all-nighters', 'Alertness & attention'): 'large',      # g −0.78
    ('Caffeine after a short night', 'Alertness & attention'): 'large',  # g 0.86
    ('Steady cardio', 'Aerobic fitness'): 'large',              # +4.9 mL/kg/min
    ('Lift 10+ sets/muscle/week', 'Muscle mass'): 'large',      # graded dose-response
    ('Write if-then plans', 'Follow-through'): 'large',         # d 0.65
    ('Sleep before learning', 'Learning'): 'large',             # g 0.62
}


# ── two habits the app asks about that the performance research left out; their links are below ──
DO['health']['Smoking or vaping'] = 'Smoking cigarettes, or vaping nicotine. Stopping at any age gains years; stopping by 30 avoids almost all of the loss.'
DO['people']['Time with friends and family'] = 'Seeing or talking with people close to you, most weeks.'
EXTRA += [
    {'a': 'Smoking or vaping', 'b': 'Health', 'up': False, 'grade': 'strong',
     't': 'Lifelong smokers died about 10 years earlier than non-smokers; stopping at 30 gained back about 10 years, at 40 about 9, at 50 about 6.',
     'effect': 'About 10 years of life lost; stopping by 30 avoided almost all of it', 'pop': '34,439 British male doctors followed for 50 years', 'study': 'cohort',
     'limits': 'Observational, but the dose-response, the gains from stopping and the mechanisms make the cause clear. Vaping is newer and far less studied; it delivers the same nicotine.',
     'cite': 'Doll et al. 2004, BMJ', 'url': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC437139'},
    {'a': 'Time with friends and family', 'b': 'Health', 'up': True, 'grade': 'moderate',
     't': 'People with stronger social ties had 50% better odds of survival over the follow-up, on a par with not smoking.',
     'effect': 'OR 1.50 for survival (95% CI 1.42–1.59)', 'pop': '148 studies, 308,849 people followed for 7.5 years on average', 'study': 'meta-analysis',
     'limits': 'Observational: healthier people may also see more people. Measures of ties varied across studies.',
     'cite': 'Holt-Lunstad, Smith & Layton 2010, PLoS Medicine', 'url': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2910600'},
    {'a': 'Time with friends and family', 'b': 'Mood', 'up': True, 'grade': 'early',
     't': 'Moments with more conversation, and more substantive conversation, were happier moments, measured from audio recordings rather than only by asking.',
     'effect': 'Within-person: more time talking went with higher momentary happiness', 'pop': 'Adults, about one week of recordings and check-ins', 'study': 'cohort',
     'limits': 'Observational and short; happier moments may invite more talk.',
     'cite': 'Sun, Harris & Vazire 2020, J Personality and Social Psychology', 'url': 'https://pubmed.ncbi.nlm.nih.gov/31647273/'},
]

# ── the app: each node's id (the app's own ids where it had one, so saved plans keep working) and
# the short label drawn on its map. Nodes not listed get an id from their name and their full name.
APP = {
    # states and goals
    'Sleep': ('sleep', 'Sleep'), 'Alertness & attention': ('focus', 'Attention'), 'Working memory': ('workmem', 'Working memory'),
    'Memory': ('memory', 'Memory'), 'Mood': ('mood', 'Mood'), 'Anxiety': ('anxiety', 'Anxiety'), 'Stress': ('stress', 'Stress'),
    'Burnout': ('burnout', 'Burnout'), 'Intrinsic motivation': ('motivation', 'Motivation'), 'Follow-through': ('followthrough', 'Follow-through'),
    'Skill': ('skill', 'Skill'), 'Muscle mass': ('muscle', 'Muscle'), 'Strength': ('maxstrength', 'Strength'),
    'Aerobic fitness': ('fitness', 'Fitness'), 'Blood sugar': ('sugar', 'Blood sugar'),
    # sleep
    '8 h in bed every night': ('sleephours', '8 h in bed'), 'No all-nighters': ('allnighter', 'No all-nighters'),
    'Same sleep and wake times': ('regular', 'Sleep times'), 'Extend sleep (athletes)': ('extend', 'Sleep longer'),
    'Nap 10–20 min, afternoon': ('nap', 'Short nap'), 'Nap 30+ min before a task': ('longnap', 'Long nap first'),
    'Napping 1 h+ every day': ('dailynap', 'Hour-long naps'), 'Screens before sleep': ('screens', 'Screens in bed'),
    'Bright days, dim evenings': ('light', 'Daylight'), 'Bedroom at 20–25 °C': ('bedroom', 'Cool bedroom'),
    'Warm bath 1–2 h before bed': ('bath', 'Warm bath'), 'Sleep before learning': ('sleepbefore', 'Sleep before'),
    'Sleep after learning': ('sleepafter', 'Sleep after'), 'Treat sleep apnoea (CPAP)': ('apnoea', 'Treat apnoea'),
    # food
    'Coffee in the morning': ('coffee', 'Morning coffee'), 'Caffeine after a short night': ('cafshort', 'Coffee if short'),
    'Caffeine 3–6 mg/kg pre-training': ('cafpre', 'Pre-workout caf'), 'Caffeine if you rarely have it': ('cafrare', 'Rare caffeine'),
    'Caffeine within 9 h of bed': ('caffeine', 'Late caffeine'), 'Alcohol in the evening': ('alcohol', 'Evening drinks'),
    'A heavy drinking night': ('binge', 'Heavy night'), 'More than 7 drinks a week': ('drinks', '7+ drinks/wk'),
    'Protein ~1.6 g/kg a day': ('protein', 'Protein'), 'Creatine 3–5 g a day': ('creatine', 'Creatine'),
    'Carbs 60–90 g/h in long efforts': ('carbslong', 'Carbs on the go'), 'Carbs matched to training': ('carbs', 'Training carbs'),
    'Drink enough to lose <2%': ('water', 'Water'), 'Mostly whole, unprocessed food': ('food', 'Whole food'),
    # training
    'Lift 10+ sets/muscle/week': ('volume', '10+ sets/week'), '1 hard set, 1–3× a week': ('minlift', 'Minimal lifting'),
    'Strength train 30–60 min/wk': ('strength', 'Strength'), 'Brisk walk or jog': ('walkjog', 'Brisk walk/jog'),
    'Steady cardio': ('cardio', 'Cardio'), 'Hard intervals of 2+ min': ('intervals', 'Intervals'),
    'Sprint intervals': ('sprints', 'Sprints'), 'Exercise before hard thinking': ('preexercise', 'Move first'),
    'Exercise most days': ('dailyex', 'Exercise daily'), 'Walk 2 min every 20 min': ('sitbreak', 'Sitting breaks'),
    '7–10k steps a day': ('move', 'Steps'),
    # health
    'Iron, only if ferritin is low': ('iron', 'Iron if low'), 'Treat raised blood pressure': ('bp', 'Blood pressure'),
    'Treat high LDL cholesterol': ('ldl', 'LDL'), 'Get depression treated': ('depression', 'Treat depression'),
    'Smoking or vaping': ('smoke', 'Smoking'),
    # psychology
    'Build confidence (small wins)': ('confidence', 'Small wins'), 'Cue-word self-talk': ('selftalk', 'Self-talk'),
    'Mental rehearsal': ('imagery', 'Rehearsal'), 'Reframe nerves as fuel': ('reframe', 'Nerves as fuel'),
    'Reappraise the situation': ('reappraise', 'Reappraise'), 'Push upsetting thoughts away': ('suppress', 'Suppressing'),
    'Mindfulness course, 8 weeks': ('mindful', 'Mindfulness'), 'Slow breathing, 5 min a day': ('unwind', 'Slow breathing'),
    'Expressive writing': ('writing', 'Writing it out'), 'CBT-based programme': ('cbt', 'CBT'),
    'Harsh self-criticism': ('selfcrit', 'Self-criticism'),
    # focus
    'Switching between tasks': ('switching', 'Task switching'), 'Interruptions mid-task': ('interrupt', 'Interruptions'),
    'Phone notifications on': ('notifs', 'Notifications'), 'Alerts off or batched 3× a day': ('batch', 'Alerts batched'),
    'Cut back social media': ('social', 'Less socials'), 'Microbreaks of up to 10 min': ('microbreak', 'Microbreaks'),
    'Scheduled breaks': ('breaks', 'Set breaks'),
    # drive
    'Set a specific, hard goal': ('hardgoal', 'Hard goal'), 'Set a shared, hard team goal': ('teamgoal', 'Team goal'),
    'Learning goal on new tasks': ('learngoal', 'Learning goal'), 'Pay tied to output': ('pay', 'Pay for output'),
    'Rewards for enjoyable tasks': ('reward', 'Rewards'),
    # habits
    'Write if-then plans': ('ifthen', 'If-then plans'), 'Track progress in writing': ('track', 'Track progress'),
    'Same cue, every day': ('cue', 'Same cue'), 'Pair a chore with a treat': ('bundle', 'Chore + treat'),
    'Put money on the line': ('stake', 'Money on it'),
    # skill
    'Deliberate practice': ('learn', 'Practice'), 'Self-test, don’t reread': ('selftest', 'Self-testing'),
    'Space out your reviews': ('spacing', 'Spaced review'), 'Mix problem types': ('mixing', 'Mixed practice'),
    'Get task-focused feedback': ('feedback', 'Feedback'), 'Study worked examples': ('examples', 'Worked examples'),
    # people
    'Have a mentor': ('mentor', 'Mentor'), 'Work with a coach': ('coach', 'Coach'),
    'Build supportive work ties': ('ties', 'Work ties'), 'Loneliness at work': ('lonely', 'Lonely at work'),
    'Make it safe to speak up': ('safety', 'Safe to speak'), 'Time with friends and family': ('people', 'People'),
    # environment
    'Keep the room near 22 °C': ('roomtemp', 'Room at 22 °C'), 'Fresh, well-ventilated air': ('air', 'Fresh air'),
    'Plants in your workspace': ('plants', 'Plants'), 'Time in nature, 2 h a week': ('nature', 'Nature'),
    'Working 50+ hours a week': ('longhours', '50+ h weeks'), 'Work from home': ('wfh', 'Work from home'),
    'Ease money worries': ('money', 'Money buffer'),
}
# the app page each element, state and goal opens
APP_AREA = {'sleep': 'sleep', 'food': 'fuel', 'train': 'train', 'health': 'health', 'psych': 'mood', 'focus': 'focus',
            'drive': 'direction', 'habits': 'direction', 'skill': 'learning', 'people': 'people', 'env': 'leisure',
            'work': 'career', 'physical': 'train', 'learning': 'learning'}
# drinking and smoking open the app's Limits page, as they always have
APP_AREA.update({'alcohol': 'limits', 'drinks': 'limits', 'binge': 'limits', 'smoke': 'limits'})
