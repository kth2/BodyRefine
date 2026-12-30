# BodyRefine

A phone workout coach that runs offline: warm-up, dumbbell and pull-up strength work, cool-down.

- **Plans:** full body (A, B), body part (chest, back, shoulders, arms, legs, core) and combo sets (push, pull, chest + back, biceps + triceps, shoulders + arms, legs + core), each in a shorter and a longer version.
- **Weekly plan:** full body A and B in turn for 2 to 3 days a week, or push, pull, legs in turn. Missed days just move along.
- **Combos:** two exercises back to back, then rest.
- **Posture:** every lift opens with three points numbered on the photo, how to get set, what to avoid and where you should feel it.
- **Tempo:** paced sets count each rep (lower, hold, lift), with breathing cues, beeps and a voice. The photo moves with the count.
- **Progress:** logs weight and reps, then suggests the next weight. History stays in the phone's browser. Back it up from Settings in the app.

## Put it on your phone

1. In this repo, open Settings > Pages. Under "Deploy from a branch", choose `main` and `/ (root)`, then Save.
2. After a minute or two, open the Pages address in Chrome on your phone.
3. Menu > Add to Home screen.

## Change it

| File | What is in it |
|---|---|
| `exercises.js` | Exercises, posture points, tempo, warm-ups and all the plans (`PLANS`) |
| `app.js` | Timers, paced sets, logging, weight suggestions |
| `style.css` | Look |
| `tools/build.py` | Run after every change. It rewrites `sw.js` so phones pick up the new version |

No build step or packages are needed. To try it on a computer: `python3 -m http.server`, then open http://localhost:8000.

General fitness guidance, not medical advice. Exercise photos: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (public domain).
