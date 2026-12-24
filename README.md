# MVP Scope Steroid

![MVP Scope Steroid hero](assets/hero.svg)

**Cut scope, keep the signal.**

> Proof: RICE ranking against real capacity, a greedy cut line that still slots in small features, and a validation experiment for everything that survives.
> **Try it: open `index.html`, score your features, read the cut line.**

## The problem
Every MVP scope meeting ends the same way: everything is "essential", capacity is a vibe, and the launch slips a quarter. Features are argued by volume, not by reach, impact, confidence or effort.

## The result
A defensible cut line. RICE ranks every feature, capacity decides what is in, the rest is visibly cut (not deleted), and each surviving feature gets a hypothesis, metric, pass threshold and test duration — plus a prioritised experiment backlog to raise confidence before you build.

## Try it in 10 seconds
Open `index.html` in any modern browser — or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Click **Load sample**, tweak the numbers, and watch every total, ranking and
recommendation update instantly. No sign-up, no build step, no CDN.

## What it does
- **RICE engine** — Reach × Impact × Confidence ÷ Effort, ranked live as you type.
- **Greedy scope cut** — fills capacity in rank order and still slots in a small feature that fits the gap.
- **Experiment backlog** — priority-scored tests to de-risk low-confidence bets.
- **Auto validation plan** — hypothesis, metric, threshold and duration per in-scope feature.
- **Local-first:** data lives in `localStorage`; export/import JSON any time.
- **Accessible & mobile:** labelled controls, keyboard focus, live status,
  responsive layout.
- **Tested pure logic:** `node tests/test.js` extracts the engine between
  `//PURE_START` / `//PURE_END` in `index.html` and runs its assertions.

## Honest limits
RICE is a prioritisation heuristic, not a forecast: garbage reach estimates give confident-looking garbage. The greedy cut does not solve dependencies between features, and validation thresholds are starting points to adapt, not statistical guarantees.

Estimates are only as good as the numbers you type in. This is a planning
aid, not financial, legal or HR advice.

## Privacy
Nothing leaves your device. No analytics, no network calls, no personal data
required — the sample data is fictional.
