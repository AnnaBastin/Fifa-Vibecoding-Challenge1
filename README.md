# World Cup 26 Predictor

A one-mistake-and-you're-out predictor game built on the **real, final results**
of the 2026 FIFA World Cup (Canada · Mexico · United States, June 11 – July 19,
2026). One match at a time, you're shown two teams and asked to pick the
winner before the score is revealed. Guess right and you move on with more
points than the last. Guess wrong once — including missing a draw, since
draws can't be "won" by either side — and the run is over.

No build step, no framework, no bundler. Open `index.html` in a browser and
it runs.

## Live demo

Open `index.html` directly, or serve the folder locally:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Folder structure

```
world-cup-26-predictor/
├── index.html            # Markup only — no logic, no styling
├── package.json
├── README.md
├── css/
│   └── style.css         # All visual design (design tokens, layout, animation)
└── js/
    ├── match-data.js     # The 104-match dataset. Data only — no logic, no DOM.
    ├── audio.js           # Web Audio API sound effects (synthesized, no audio files)
    ├── game-logic.js      # Pure state machine: scoring, streaks, localStorage. No DOM.
    └── ui.js               # DOM rendering + event wiring. Talks to game-logic and audio.
```

### Why split it this way

The brief called for separating data, UI, and game logic, so the boundary is
enforced at the file level, not just by convention:

- **`match-data.js`** exports one frozen array, `MATCHES`. It has no
  functions, no event listeners, and no knowledge that a game exists.
- **`game-logic.js`** is a pure state machine — every exported function
  either reads `MATCHES` or takes a state object and returns a new one. It
  never touches `document` or `window` except to read/write `localStorage`.
  You could unit-test this file with zero setup.
- **`ui.js`** is the only file allowed to touch the DOM. It renders
  whatever `game-logic.js` gives it and calls back into it on every user
  action.
- **`audio.js`** is a self-contained sound module with its own mute state.
  Nothing else in the app knows or cares that its sounds are synthesized
  rather than sample-based.

## Data sourcing

All 104 results — teams, scores, stages, and dates — are the real, final
results of the completed 2026 FIFA World Cup, cross-referenced across
FIFA.com, Wikipedia's official match pages, and wire-service recaps (Yahoo
Sports, ESPN, AP). Flags load live from [flagcdn.com](https://flagcdn.com)
by ISO code, with a text fallback if a flag image fails to load.

A small number of group-stage venues, where no single source independently
confirmed the exact host stadium, use that group's known regional host
cluster rather than a specific citation — see the sourcing note at the top
of `js/match-data.js` for the full disclosure.

## Features

- **Three challenge modes** — Full Tournament (all 104 matches), Group
  Stage Only, or Knockout Stage Only.
- **Streak-scaling score** — each correct pick is worth more than the last
  unbroken one (`10 + streak × 2` points).
- **Persistent state** — high score, leaderboard, and an in-progress game
  all survive a page refresh via `localStorage`.
- **Leaderboard** — top 10 scores with name, mode, and date.
- **Shareable result** — copies a plain-text result summary to the
  clipboard (or opens the native share sheet where supported).
- **Sound design** — every effect (click, correct, wrong, final whistle,
  high-score fanfare) is synthesized in-browser with the Web Audio API, so
  there's nothing to download and nothing that can 404.
- **Accessibility** — visible focus rings throughout, a skip link, live
  regions for score/draw updates, `prefers-reduced-motion` support, and
  focus is moved to the new screen heading on every transition.
- **Loading/error states** — a fatal-data-error screen if `match-data.js`
  fails to load, and a graceful per-flag fallback (country code text) if a
  flag image 404s.

## Design direction

Nike-editorial: an ink-black ground, one oversized condensed display face
(Anton) used as a graphic element rather than just a headline font,
diagonal-cut "slab" cards in place of rounded boxes, and a restrained
two-accent palette (signal red for action, volt for momentum/success) so
the color has meaning rather than just decoration.

## Browser support

Any evergreen browser (Chrome, Firefox, Safari, Edge). Sound requires the
Web Audio API, supported everywhere except very old browsers; the game is
fully playable muted if it's unavailable.

## License

MIT
