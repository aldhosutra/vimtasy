# Vimtasy — Technical Architecture

## Runtime Requirements

- Node.js 18+ (ESM, `fs/promises`, `child_process`)
- `vim` or `nvim` installed and on PATH
- A modern browser (Chrome 90+, Firefox 88+, Safari 15+)
- macOS, Linux, or WSL (Windows native terminal: not supported)

---

## System Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│  Browser                                                         │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  Game UI  (HTML/CSS/JS)                                    │  │
│  │  ┌──────────────────┐   ┌──────────────────────────────┐  │  │
│  │  │  Menu / Score /  │   │  xterm.js terminal           │  │  │
│  │  │  Tutorial screens│   │  (visible during challenge)  │  │  │
│  │  └──────────────────┘   └──────────────┬───────────────┘  │  │
│  └────────────────────────────────────────│───────────────────┘  │
│                                    WebSocket (PTY I/O)           │
└───────────────────────────────────────────│──────────────────────┘
                                            │
┌───────────────────────────────────────────│──────────────────────┐
│  Node.js Server (:3000)                   │                      │
│  ┌────────────────────┐  ┌────────────────┴──────────────────┐  │
│  │  Express           │  │  WebSocket Server (ws)            │  │
│  │  - static files    │  │  - receives keystrokes from xterm  │  │
│  │  - /api/level/:id  │  │  - writes to node-pty (vim stdin)  │  │
│  │  - /api/progress   │  │  - reads node-pty (vim stdout)     │  │
│  └────────────────────┘  └────────────────┬──────────────────┘  │
│                                           │                      │
│  ┌────────────────────────────────────────┴──────────────────┐  │
│  │  node-pty  →  vim process  (real vim, real PTY)           │  │
│  │  - spawns vim with game vimrc                             │  │
│  │  - captures -W keylog                                     │  │
│  │  - detects exit, reads result file                        │  │
│  └───────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Package Dependencies

### Backend (Node.js)

| Package | Purpose |
|---|---|
| `express` | HTTP server — serves static frontend, REST API |
| `ws` | WebSocket server — streams PTY I/O to/from browser |
| `node-pty` | Real pseudo-terminal — vim needs a PTY to render correctly |
| `open` | Auto-opens browser when `npm start` runs |
| `diff` | Compute diffs for score screen (incorrect result display) |
| `conf` | Typed persistent config at `~/.vimtasy/` |

### Frontend (browser)

| Package | Purpose |
|---|---|
| `xterm` | Terminal emulator in the browser |
| `xterm-addon-fit` | Resizes xterm to fill its container |
| `xterm-addon-web-links` | Clickable links in terminal output |

### Build

| Package | Purpose |
|---|---|
| `vite` | Frontend bundler — dev server + production build |

### Dev Only

| Package | Purpose |
|---|---|
| `vitest` | Unit tests |
| `eslint` | Linting |
| `prettier` | Formatting |
| `@napi-rs/canvas` | Server-side canvas rendering for profile card PNG generation |

---

## Project File Structure

```
vimtasy/
├── package.json
├── vite.config.js
├── bin/
│   └── vimtasy.js              ← CLI entry: starts server + opens browser
├── server/
│   ├── index.js                ← Express + WebSocket setup
│   ├── engine/
│   │   ├── runner.js           ← Spawns vim via node-pty, manages session
│   │   ├── validator.js        ← Validates result vs expected
│   │   ├── scorer.js           ← Parses keystroke log, computes grade/stars
│   │   └── progress.js         ← Reads/writes ~/.vimtasy/progress.json
│   ├── levels/
│   │   ├── index.js            ← Level registry
│   │   ├── chapter-01.js       ← 7 levels
│   │   ├── chapter-02.js       ← 14 levels
│   │   ├── chapter-03.js       ← 12 levels
│   │   ├── chapter-04.js       ← 12 levels
│   │   ├── chapter-05.js       ← 12 levels
│   │   ├── chapter-06.js       ← 12 levels
│   │   ├── chapter-07.js       ← 9 levels
│   │   ├── chapter-08.js       ← 10 levels
│   │   ├── chapter-09.js       ← 10 levels
│   │   ├── chapter-10.js       ← 9 levels
│   │   ├── chapter-11.js       ← 11 levels
│   │   ├── chapter-12.js       ← 12 levels (Navigator's Workshop: Splits/Buffers/Tabs)
│   │   ├── chapter-13.js       ← 10 levels (Grandmaster Gauntlet)
│   │   └── chapter-14.js       ← 20 levels (Neovim & Distros)
│   ├── achievements/
│   │   ├── index.js            ← Achievement registry + check engine
│   │   └── definitions.js      ← All 98 achievement definitions
│   ├── replay/
│   │   └── replay-engine.js    ← Converts parSolution string to timed keystroke sequence
│   ├── annotator/
│   │   └── keystroke-annotator.js  ← Rule engine: analyzes keylog, produces observations
│   ├── srs/
│   │   └── spaced-repetition.js    ← Weakness tracking + review session selection
│   ├── daily/
│   │   ├── calendar.js         ← 28-day rotating challenge calendar
│   │   └── leaderboard.js      ← Score submission + retrieval (local + cloud)
│   ├── community/
│   │   ├── level-store.js      ← Read/write community levels (local JSON + cloud sync)
│   │   └── review.js           ← Automated community level validation
│   ├── profile/
│   │   ├── card-generator.js   ← Renders profile card PNG via @napi-rs/canvas
│   │   └── analytics.js        ← Computes vim fingerprint stats from progress.json
│   └── diagnostic/
│       └── onboarding.js       ← Skill assessment flow, chapter skip logic
│   └── config/
│       ├── options.js           ← CLI flag parsing
│       └── vimrc.js             ← Vimrc generator
├── client/
│   ├── index.html
│   ├── main.js                 ← Frontend entry point
│   ├── styles/
│   │   ├── global.css          ← CSS variables, resets, fonts
│   │   ├── layout.css          ← Page structure
│   │   ├── themes/             ← One CSS file per theme (variable overrides)
│   │   │   ├── dark-fantasy.css
│   │   │   ├── scholar.css
│   │   │   ├── hunter.css
│   │   │   ├── grandmaster-gold.css
│   │   │   └── ...             ← one per theme in 12-sound-and-themes.md
│   │   ├── screens/
│   │   │   ├── title.css
│   │   │   ├── chapter-select.css
│   │   │   ├── level-select.css
│   │   │   ├── level-intro.css
│   │   │   ├── challenge.css   ← Terminal overlay styles
│   │   │   ├── score.css
│   │   │   ├── achievements.css
│   │   │   ├── options.css
│   │   │   ├── daily.css
│   │   │   ├── leaderboard.css
│   │   │   ├── sandbox.css
│   │   │   ├── fingerprint.css ← Analytics / vim fingerprint
│   │   │   ├── community.css   ← Community level browser + creator
│   │   │   ├── diagnostic.css  ← Onboarding diagnostic
│   │   │   └── replay.css      ← Solution replay overlay
│   │   └── components/
│   │       ├── stars.css
│   │       ├── achievement-popup.css
│   │       ├── progress-bar.css
│   │       ├── boss-badge.css
│   │       ├── command-explorer.css ← Sandbox command reference panel
│   │       ├── keyboard-heatmap.css
│   │       └── streak-badge.css
│   └── js/
│       ├── router.js           ← Client-side screen router
│       ├── ws.js               ← WebSocket client (PTY bridge)
│       ├── terminal.js         ← xterm.js setup + fit addon
│       ├── audio.js            ← Web Audio API wrapper (see 12-sound-and-themes.md)
│       ├── themes.js           ← Theme loader (injects CSS, saves preference)
│       ├── screens/
│       │   ├── title.js
│       │   ├── chapter-select.js
│       │   ├── level-select.js
│       │   ├── level-intro.js
│       │   ├── challenge.js        ← Mounts/unmounts terminal
│       │   ├── score.js            ← Score + annotator display
│       │   ├── replay.js           ← Solution replay player + annotations
│       │   ├── achievements.js
│       │   ├── tutorial.js         ← Interactive tutorial mode
│       │   ├── sandbox.js          ← Sandbox + command explorer
│       │   ├── daily.js            ← Daily challenge screen
│       │   ├── leaderboard.js
│       │   ├── community.js        ← Community level browser
│       │   ├── level-creator.js    ← Community level editor
│       │   ├── fingerprint.js      ← Vim analytics dashboard
│       │   └── diagnostic.js       ← Onboarding diagnostic flow
│       ├── components/
│       │   ├── stars.js
│       │   ├── achievement-popup.js
│       │   ├── progress-bar.js
│       │   ├── keyboard-heatmap.js ← Renders SVG keyboard heatmap
│       │   ├── command-explorer.js ← Searchable command reference panel
│       │   └── streak-badge.js
│       └── store.js            ← Client-side state (current level, progress cache)
├── assets/
│   ├── fonts/                  ← Bundled web fonts (offline play)
│   └── sounds/                 ← UI sounds (see 12-sound-and-themes.md)
│       ├── menu-click.ogg
│       ├── menu-select.ogg
│       ├── star-1.ogg
│       ├── star-2.ogg
│       ├── star-3.ogg
│       ├── grade-s.ogg
│       ├── correct.ogg
│       ├── incorrect.ogg
│       ├── achievement.ogg
│       ├── chapter-complete.ogg
│       └── boss-start.ogg
└── test/
    ├── validator.test.js
    ├── scorer.test.js
    ├── achievements.test.js
    ├── annotator.test.js
    ├── srs.test.js
    ├── replay-engine.test.js
    ├── card-generator.test.js
    └── levels/
        └── level-integrity.test.js
```

---

## The Challenge Session: End-to-End Flow

### 1. Player clicks "Start Challenge" in browser

```
browser → POST /api/session/start  { levelId: "3.3" }
server  → creates tmp dir, writes challenge file + vimrc
server  → responds { sessionId: "abc123" }
browser → opens WebSocket: ws://localhost:3000/pty?session=abc123
```

### 2. WebSocket connects — vim spawns

```js
// server/engine/runner.js
const pty = require('node-pty');

const vimProcess = pty.spawn('vim', [
  '-u', vimrcPath,
  '-W', keylogPath,
  challengeFilePath
], {
  name: 'xterm-256color',
  cols: 220,
  rows: 50,
  cwd: tmpDir,
});

// Stream vim output → WebSocket → xterm.js in browser
vimProcess.onData((data) => ws.send(JSON.stringify({ type: 'output', data })));

// Stream keystrokes from browser → WebSocket → vim stdin
ws.on('message', (msg) => {
  const { type, data } = JSON.parse(msg);
  if (type === 'input') vimProcess.write(data);
  if (type === 'resize') vimProcess.resize(data.cols, data.rows);
});
```

### 3. Vim exits (player types `:wq`)

```
vim process exits
→ runner detects exit
→ reads challenge file (actual output)
→ reads keylog file (keystroke count)
→ runs validator → { isCorrect, diff }
→ runs scorer → { keystrokes, grade, stars }
→ checks achievements → [ list of newly unlocked ]
→ saves progress
→ sends WebSocket message: { type: 'complete', result: { ... } }
browser receives 'complete' → fades out terminal → shows score screen
```

### 4. Browser renders score screen

The result payload sent over WebSocket:

```js
{
  type: 'complete',
  result: {
    levelId: '3.3',
    isCorrect: true,
    diff: null,                  // or unified diff string if wrong
    keystrokes: 7,
    par: 9,
    grade: 'S',
    stars: 3,
    time: 23,                    // seconds
    newAchievements: [
      { id: 'under-par-10', title: 'Under Par', description: '...' }
    ]
  }
}
```

---

## The Vimrc Generator (`server/config/vimrc.js`)

Every session gets a freshly generated vimrc. The player's personal `~/.vimrc` is NOT
loaded (we use `vim -u <path>`). This is intentional — consistent behavior for all players.

```js
export function generateVimrc(options, level) {
  const lines = [
    'set nocompatible',
    'set mouse=',
    'set noundofile noswapfile nobackup',
    'set number',
    `set statusline=\\ Vimtasy\\ ${level.id}:\\ ${level.title}\\ \\ %m\\ \\ %=\\ %l,%c`,
  ];

  if (!options.allowArrows) {
    lines.push(
      'nnoremap <Up>    :echom "Use k — hjkl only!"<CR>',
      'nnoremap <Down>  :echom "Use j — hjkl only!"<CR>',
      'nnoremap <Left>  :echom "Use h — hjkl only!"<CR>',
      'nnoremap <Right> :echom "Use l — hjkl only!"<CR>',
      'inoremap <Up>    <Nop>',
      'inoremap <Down>  <Nop>',
      'inoremap <Left>  <Nop>',
      'inoremap <Right> <Nop>',
    );
  }

  if (level.vimrcExtra) {
    lines.push(level.vimrcExtra);
  }

  return lines.join('\n');
}
```

For neovim chapter levels (Chapter 13), the vimrc generator switches to a `init.lua`
generator, and the session spawns `nvim` instead of `vim`.

---

## Progress Storage (`server/engine/progress.js`)

Stored via `conf` at the OS config path (typically `~/.vimtasy/`):

```js
{
  schemaVersion: 2,
  levels: {
    "3.3": {
      stars: 3,
      bestKeystrokes: 7,
      bestTime: 23,
      attempts: 4,
      firstCompletedAt: "2024-01-15T10:32:00Z",
      lastPlayedAt:     "2024-01-16T09:12:00Z"
    }
  },
  achievements: {
    "under-par-10": { unlockedAt: "2024-01-16T09:12:00Z" }
  },
  stats: {
    totalKeystrokes: 8832,
    totalTime: 14400,
    totalAttempts: 312,
    totalSessions: 18
  },
  options: {
    allowArrows: false,
    useNvim: false,
    skipTutorials: false,
    unlockAll: false,
    soundEnabled: false,
    theme: 'dark'
  }
}
```

---

## REST API

### Core Game
| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/levels` | All levels (id, title, chapter, par, concepts) |
| `GET` | `/api/level/:id` | Full level definition |
| `GET` | `/api/progress` | Full progress.json |
| `POST` | `/api/session/start` | Create session, return sessionId |
| `POST` | `/api/session/:id/complete` | Record result, trigger achievement check |
| `GET` | `/api/achievements` | All achievement definitions + unlock status |
| `GET` | `/api/options` | Current options |
| `POST` | `/api/options` | Update options |

### Replay
| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/level/:id/replay` | Return timed replay sequence for the level's parSolution |
| `POST` | `/api/session/replay/start` | Start a replay vim session (read-only, annotated) |

### Learning Features
| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/srs/review` | Get current review session (list of 3–5 level IDs) |
| `POST` | `/api/srs/complete` | Record review result, update weakness scores |
| `GET` | `/api/analytics/fingerprint` | Compute and return vim fingerprint stats |
| `GET` | `/api/diagnostic/questions` | Return onboarding diagnostic questions |
| `POST` | `/api/diagnostic/submit` | Submit diagnostic answers, return recommended chapter |

### Daily Challenge
| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/daily` | Today's daily challenge definition |
| `GET` | `/api/daily/leaderboard` | Today's leaderboard (local + cloud) |
| `POST` | `/api/daily/score` | Submit daily score (proxied to cloud if online) |

### Community Levels
| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/community/levels` | Paginated community level list |
| `GET` | `/api/community/level/:id` | Full community level definition |
| `POST` | `/api/community/levels` | Publish a new community level |
| `POST` | `/api/community/level/:id/vote` | Upvote or downvote |

### Social & Profile
| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/profile/card.png` | Generate and return profile card PNG |
| `GET` | `/api/leaderboard/:levelId` | Global leaderboard for a specific level |
| `POST` | `/api/leaderboard/:levelId/score` | Submit score to global leaderboard |

WebSocket: `ws://localhost:3000/pty?session=<sessionId>`

---

## Entry Point (`bin/vimtasy.js`)

```js
#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { startServer } from '../server/index.js';
import open from 'open';

const { values: flags } = parseArgs({
  options: {
    'port':          { type: 'string',  default: '3000' },
    'no-open':       { type: 'boolean', default: false },
    'allow-arrows':  { type: 'boolean', default: false },
    'nvim':          { type: 'boolean', default: false },
    'unlock-all':    { type: 'boolean', default: false },
  }
});

const port = parseInt(flags.port);
await startServer(port, flags);

console.log(`Vimtasy running at http://localhost:${port}`);
if (!flags['no-open']) {
  await open(`http://localhost:${port}`);
}
```

---

## package.json

```json
{
  "name": "vimtasy",
  "version": "1.0.0",
  "description": "Master vim through hands-on challenges — beginner to grandmaster",
  "type": "module",
  "bin": { "vimtasy": "./bin/vimtasy.js" },
  "scripts": {
    "start":   "node bin/vimtasy.js",
    "dev":     "concurrently \"vite\" \"node bin/vimtasy.js --no-open\"",
    "build":   "vite build",
    "test":    "vitest run",
    "lint":    "eslint server/ client/"
  },
  "engines": { "node": ">=18" }
}
```

---

## Error Handling

| Scenario | Behavior |
|---|---|
| `vim` / `nvim` not on PATH | Friendly page: "vim not found — install it with `brew install vim`" |
| Port 3000 already in use | Try 3001, 3002, up to 3010, then error clearly |
| node-pty build failure | Clear error with link to node-pty native build docs |
| Browser < min size | Warning banner: "Please resize to at least 1024×768" |
| WebSocket drops mid-session | Auto-reconnect × 3, then show "Connection lost — retry" |
| Progress file corrupt | Back up corrupt file, start fresh, show one-time warning |
| vim crashes (non-zero exit) | Treated as abandon — "Vim exited unexpectedly. Try again." |

---

## Testing Strategy

### Unit Tests
- `validator.js` — exact match, fn-based, whitespace normalization
- `scorer.js` — keystroke log parsing, grade/star math
- `achievements/index.js` — trigger conditions, unlock deduplication
- `progress.js` — read/write/merge, schema migration

### Level Integrity Tests
Validates all level definitions: required fields, non-empty strings, unique IDs,
par as positive integer, `initial`/`expected` end with `\n`.

### Integration Tests (manual)
- Play level start to finish in browser
- Verify WebSocket reconnect behavior
- Verify terminal resize propagates to vim
- Verify achievement popups queue correctly

### Accessibility
- All screens keyboard-navigable
- No information conveyed by color alone
- `--no-color` flag tested in terminal mode
