# Performance research behind the Peak System map

Five files, one per area. Each line is one link from a behaviour (or state) to a state or goal, with its
effect size, who was studied, the study type, an evidence grade, its limits and its source.

| File | Covers |
| --- | --- |
| `nutrition.txt` | caffeine (dose and timing), alcohol, protein, creatine, carbohydrate, hydration, ultra-processed food |
| `sleep-training.txt` | sleep amount, regularity, naps, light, temperature, lifting volume, cardio, intervals, steps, exercise and thinking |
| `psychology-focus.txt` | confidence, self-talk, imagery, reappraisal, mindfulness, breathing, burnout, task switching, interruptions, phones, breaks |
| `drive-skill-people-environment.txt` | goals, habits, rewards, practice and study methods, mentors, coaching, safety, temperature, air, nature, hours, money worry |
| `health-markers.txt` | iron, vitamin D, B12, thyroid, HbA1c, blood pressure, LDL/ApoB, testosterone, sleep apnoea, depression; a baseline panel |

After the links each file has `MYTHS` (popular claims the studies contradict) and `GAPS` (what could not be checked).

## Grades

- **strong**: consistent meta-analyses of trials, or a large trial
- **moderate**: large observational studies, smaller meta-analyses or single good trials
- **early**: one small study, or results that did not replicate cleanly

## How it was checked, and its limits

Every number was matched to the paper's abstract or an official summary found by search. Full texts could not be
opened from the research environment, so a few figures marked in the files rest on secondary summaries. Null results
are kept as myths rather than links. Most studies are of groups, often students, patients or older adults, so they
say what tends to happen rather than what will happen to one person.

## Building the map

`scripts/map/model.py` maps each researcher's wording onto one set of behaviours, states and goals, adds the few
state-to-goal links the map needs (each with its own source), and flags small and large effects.
`python3 scripts/map/build.py` writes `docs/peak-system-map.html` (from these files and `scripts/map/template.html`) and the app's copy of the map, `frontend/src/peak/research.js`, which `frontend/src/peak/lifemodel.js` reads. Edit the research or `scripts/map/model.py`, never the generated files.
