# BodyRefine

A phone workout coach that runs offline: warm-up, dumbbell and pull-up strength work, cool-down.

- **Plans:** full body (A, B), body part (chest, back, shoulders, arms, legs, core) and combo sets (push, pull, chest + back, biceps + triceps, shoulders + arms, legs + core), each in a shorter and a longer version.
- **东方功法:** 八段锦 (8 moves), 五禽戏 (10), 易筋经 (12), 武当太极 (forms 1 to 11 of 28) and tai chi basics (4), each with a breathing guide; moves without a video show an animated figure. Two 刚柔并济 plans use them as warm-up and cool-down around the weights.
- **Weekly plan:** full body A and B in turn for 2 to 3 days a week, or push, pull, legs in turn. Missed days just move along.
- **Styles and blocks:** build muscle, get stronger or save time. Every 6 weeks the app suggests a fresh mix of support exercises and keeps the main lifts.
- **Is it working?** counts sets per muscle over 7 days and flags lifts that have stopped improving.
- **Combos:** two exercises back to back, then rest.
- **Posture:** every lift opens with three points numbered on the photo, how to get set, what to avoid and where you should feel it.
- **Tempo:** paced sets count each rep (lower, hold, lift), with breathing cues, beeps and a voice. The photo moves with the count.
- **Progress:** logs weight and reps, then suggests the next weight. History stays in the phone's browser. Back it up from Settings in the app.

## Put it on your phone

1. In this repo, open Settings > Pages. Under "Deploy from a branch", choose `main` and `/ (root)`, then Save.
2. After a minute or two, open the Pages address in Chrome on your phone.
3. Menu > Add to Home screen.

## Keep the plans up to date

Edit `exercises.js` only: `PLANS` (exercises and sets), `STYLES` (rep ranges and rests), `MIXES` (swaps for each block) and `TARGET`. After checking them against current guidance, update `REVIEW`, then run `tools/build.py`. Keep the short names of existing exercises, because saved history uses them.

Current basis: [ACSM 2026 position stand](https://acsm.org/resistance-training-guidelines-update-2026/) and [a 2022 review of exercise variation](https://pubmed.ncbi.nlm.nih.gov/35438660/).

## Demonstration videos

The 八段锦, 五禽戏, 易筋经 and 武当太极 clips are built in (`clips/`, listed in `bundle.js`), supplied by the app owner. Other moves can play videos imported in the app (Settings, 导入影片包, or one at a time from a move's guide) which stay in the phone's browser. This repo is public, so only add footage here that you own or may publish.

## Change it

| File | What is in it |
|---|---|
| `exercises.js` | Exercises, posture points, tempo, warm-ups and all the plans (`PLANS`) |
| `flow.js` | 东方功法: keyframes, cues, plans and the figure |
| `clips.js` | Demonstration videos: import, storage on the phone, playback |
| `app.js` | Timers, paced sets, logging, weight suggestions |
| `style.css` | Look |
| `tools/build.py` | Run after every change. It rewrites `sw.js` so phones pick up the new version |

No build step or packages are needed. To try it on a computer: `python3 -m http.server`, then open http://localhost:8000.

General fitness guidance, not medical advice. Exercise photos: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (public domain).

Eastern movement sources, described in our own words: [八段锦 group standard, 2026](https://cj.sina.com.cn/articles/view/2748597475/a3d444e301901kvs2), [五禽戏 illustrated guide](https://www.sohu.com/a/319973997_488226), [24-form tai chi notes](https://nwafu.edu.cn/docs/2013-05/20130523153157881809.doc), [waitankung instructions](http://orgbackup.tankung.com/keelung/orgindex/taiwan-areaindex/kaohsiung-district/wtk12m-oral2.html). Seconds and repeats are this app's own choice.
