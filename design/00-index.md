# Vimtasy — Design Index

This folder contains the complete design specification for Vimtasy, a browser-based vim
challenge game with a Node.js + xterm.js backend. Read these documents before implementing.

---

## Documents

| File | What it covers |
|---|---|
| [01-overview.md](./01-overview.md) | Vision, target audience, design pillars, player journey, scope |
| [02-curriculum.md](./02-curriculum.md) | All 14 chapters, 160 levels — titles, flavor text, concepts, par values |
| [03-mechanics.md](./03-mechanics.md) | Challenge loop, vim spawning, keystroke scoring, stars, hints, progress |
| [04-ui-design.md](./04-ui-design.md) | Browser UI: every screen mocked up, color palette, visual identity |
| [05-technical-architecture.md](./05-technical-architecture.md) | Node.js server, xterm.js, node-pty, WebSocket, file structure, full API |
| [06-level-schema.md](./06-level-schema.md) | Exact JS object shape for every level, authoring rules, par counting |
| [07-achievements.md](./07-achievements.md) | 98 achievements across 7 categories, XP ranks, trigger system |
| [08-branding.md](./08-branding.md) | Logo, wordmark, color palette, tone of voice, npm/GitHub identity |
| [09-neovim-distros.md](./09-neovim-distros.md) | Chapter 14: Neovim Base, LazyVim, AstroNvim, NvChad, Kickstart.nvim |
| [10-advanced-learning.md](./10-advanced-learning.md) | Solution replay, keystroke annotator, spaced repetition, sandbox, interactive tutorials, smarter fail states, onboarding diagnostic |
| [11-social-community.md](./11-social-community.md) | Daily challenges, global leaderboards, community level creator, shareable profile card, vim fingerprint analytics |
| [12-sound-and-themes.md](./12-sound-and-themes.md) | Full sound design spec, 14 unlockable themes with unlock conditions |

---

## Key Design Decisions

### Real vim, always
Every challenge spawns an actual `vim` or `nvim` process via `node-pty`. No emulation.
Muscle memory transfers directly to real-world usage.

### Browser UI wrapping a real terminal
Game menus/score/tutorial/achievements are rich HTML/CSS. The challenge screen is an
`xterm.js` terminal connected to the vim process via WebSocket. `npm start` opens the
browser automatically.

### Arrow keys disabled by default
The game vimrc remaps arrow keys to warning messages. Forces hjkl from lesson 1.

### Personal vimrc bypassed
`vim -u <generated-vimrc>` for vim, `NVIM_APPNAME=vimtasy-*` for nvim. Player's config
never touched.

### Keystroke log via `vim -W`
Vim's built-in `-W scriptfile` records every keystroke. Honest scoring with no plugins.
The same log powers the solution replay and the keystroke annotator.

### Experience layer: achievements + XP + narrative + analytics
80+ achievements, 9 XP ranks, story flavor per level, vim fingerprint analytics, daily
challenges, unlockable themes, sound design. None of it blocks progression — it all
enriches the experience.

### Teaching layer: replay + annotator + SRS + sandbox + interactive tutorials
After every level: watch the optimal solution, see what your keystrokes revealed about
your habits, get a nudge toward the right technique. Spaced repetition surfaces weak
concepts before they're forgotten. The sandbox is a judgment-free space to experiment.

### No build step (server)
Raw ESM Node.js backend. Frontend uses Vite. `npm install && npm start`.

### Open source, community-owned
MIT license. Community level creator built in. Designed to grow beyond the 160 official
levels through player contributions.

---

## Implementation Order (recommended)

1. **Scaffold** — `package.json`, folder structure, Vite config
2. **Backend engine** — `runner.js` (node-pty + vim), `validator.js`, `scorer.js`
3. **Progress** — `progress.js`
4. **WebSocket bridge** — `server/index.js`, `client/js/ws.js`, `client/js/terminal.js`
5. **Frontend skeleton** — router, title screen, chapter select (HTML/CSS, no data)
6. **Wire data** — REST API → populate chapter/level select
7. **Full challenge loop** — level intro → challenge → score screen (chapters 1–3)
8. **Achievements engine** — definitions + trigger checker + popup UI
9. **Solution replay** — replay engine + replay screen
10. **Keystroke annotator** — rule engine + score screen integration
11. **Onboarding diagnostic** — skill assessment + chapter skip
12. **Sandbox** — free-form terminal + command explorer
13. **Interactive tutorials** — tutorial screen → guided keypress flow
14. **Spaced repetition** — weakness tracking + review session
15. **Sound design** — audio.js + all sound files
16. **Themes** — CSS variables + theme selector UI
17. **Daily challenge** — calendar + local leaderboard + cloud submission
18. **Global leaderboards** — per-level score submission + display
19. **Vim fingerprint** — analytics computation + dashboard screen
20. **Community levels** — creator UI + level store + in-game browser
21. **Shareable profile card** — card-generator.js + PNG endpoint
22. **All remaining levels** — chapters 4–14
23. **Speed run mode** — timed gauntlet + personal best
24. **Polish** — animations, sound tuning, branding assets, README

Start with steps 1–7 as the MVP — a working game loop for Chapter 1. Everything
else layers on top.

---

## Stats at a Glance

| | |
|---|---|
| Total levels | 160 (140 core + 20 ch14 Neovim) |
| Boss levels | 13 (one per chapter 1–13) |
| Total chapters | 14 |
| Achievements | 98 |
| Unlockable themes | 14 |
| XP Ranks | 9 |
| Runtime | Node.js 18+ |
| External binary | `vim` or `nvim` |
| Frontend | xterm.js + HTML/CSS/JS (Vite) |
| Platforms | macOS, Linux, WSL |
| Install | `npm install && npm start` |
| Progress storage | `~/.vimtasy/progress.json` |
| License | MIT (open source, community-owned) |
