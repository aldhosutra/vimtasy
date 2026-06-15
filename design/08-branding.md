# Vimtasy — Branding & Visual Identity

## Brand Purpose

Vimtasy is designed to be a **community resource**, not a private tool.
The branding should communicate:

- **Accessible** — anyone can start, no vim experience required
- **Serious** — this is real mastery, not a toy tutorial
- **Atmospheric** — the fantasy frame is present but never silly
- **Open** — feels like a project the community owns, not a corporate product

Vimtasy should sit comfortably alongside tools like `oh-my-zsh`, `asdf`, `tldr` —
tools that are genuinely useful, look like someone cared, and feel like they belong
to the broader developer community.

---

## Name

**Vimtasy**

Pronunciation: *vim-ta-zee* (rhymes with "fantasy")

Do not stylize as: VIMtasy, vimTasy, VIMTASY
The correct styling is always: **Vimtasy** — capital V, lowercase rest.

Tagline (primary): **"Master Vim. One Level at a Time."**
Tagline (alt, for shorter placements): **"Vim mastery, earned."**

---

## Logo Concept

The logo has two forms:

### Wordmark (horizontal)
```
⚔ Vimtasy
```
The sword emoji (⚔) or a custom monoline sword glyph sits to the left of the wordmark.
The word "Vimtasy" is set in **Cinzel** (the heading font from the game UI).
The "V" is slightly larger than the rest (natural with Cinzel's caps styling).

Colorway — on dark background (primary):
- Sword: gold (`#c9a84c`)
- "Vim": gold (`#c9a84c`)
- "tasy": off-white (`#e8e8f0`) — creates a visual split

Colorway — on light background (README, npm page):
- Sword: dark gold (`#8b6914`)
- "Vim": dark gold (`#8b6914`)
- "tasy": near-black (`#1a1a2e`)

### Icon / Badge (square)
A minimal dark square with the letter **V** inside a sword shape.

```
┌──────────┐
│          │
│    /|    │
│   / |    │
│  /  |    │
│ /   |    │
│/    |    │
│   ──┴──  │
│          │
└──────────┘
```

The icon is used:
- As the npm package icon
- As the GitHub repo avatar
- As the favicon (`favicon.ico`) served by the game's Express server
- As the macOS/Linux terminal window icon when the game runs

### ASCII Banner (used in terminal context / README)

```
 ██╗   ██╗██╗███╗   ███╗████████╗ █████╗ ███████╗██╗   ██╗
 ██║   ██║██║████╗ ████║╚══██╔══╝██╔══██╗██╔════╝╚██╗ ██╔╝
 ╚██╗ ██╔╝██║██╔████╔██║   ██║   ███████║███████╗ ╚████╔╝
  ╚████╔╝ ██║██║╚██╔╝██║   ██║   ██╔══██║╚════██║  ╚██╔╝
   ╚═══╝  ╚═╝╚═╝ ╚═╝ ╚═╝   ╚═╝   ╚═╝  ╚═╝███████║   ██║
                                          ╚══════╝   ╚═╝
             Master Vim. One Level at a Time.
```

---

## Typography

All fonts are available via Google Fonts, loaded with `<link rel="preconnect">`.
The game also ships the WOFF2 files in `assets/fonts/` so it works fully offline.

| Use | Font | Weight | Style |
|---|---|---|---|
| Game title, chapter names | Cinzel | 700 (Bold) | Serif, Roman |
| Level titles, UI labels | Share Tech Mono | 400 | Monospace |
| Tutorial body text | Share Tech Mono | 400 | Monospace |
| Vim terminal | JetBrains Mono | 400 | Monospace |
| README / docs | System monospace stack | — | — |

---

## Color Palette (canonical)

These are the source-of-truth values. All CSS variables in the codebase derive from these.

### Primary

| Name | Hex | Usage |
|---|---|---|
| Deep Black | `#0a0c10` | Page background |
| Card Dark | `#111520` | Panel / card background |
| Elevated | `#1a1f2e` | Hovered cards, modals |
| Border Quiet | `#2a3045` | Default borders |
| Border Glow | `#3d4f7c` | Focused / active borders |

### Accent

| Name | Hex | Usage |
|---|---|---|
| Gold | `#c9a84c` | Primary accent — headings, stars, brand |
| Gold Bright | `#ffd700` | Hover state, celebration moments |
| Gold Dim | `#6b5a28` | Empty stars, inactive |

### Semantic

| Name | Hex | Usage |
|---|---|---|
| Green | `#4ecb71` | Pass, correct, success |
| Red | `#e05c5c` | Fail, incorrect, error |
| Blue | `#5b8dee` | Selected item, info |
| Purple | `#9b7fe8` | Achievements, special events |
| Cyan | `#4dd9c0` | Hints, secondary highlights |

### Text

| Name | Hex | Usage |
|---|---|---|
| Primary | `#e8e8f0` | Main readable text |
| Secondary | `#8892a4` | Labels, captions |
| Dim | `#4a5568` | Placeholders, inactive |

---

## Tone of Voice

**In tutorials:** Direct and clear. Explains the *why*, not just the *what*. No jargon
without explanation. Treats the player as intelligent but inexperienced.
> "In vim, most editing commands follow a pattern: [operator][motion]. Think of it as a verb
> and a noun — `d` (delete) + `w` (word) = `dw` (delete word)."

**In story/narrative:** Sparse and atmospheric. Never whimsical or cutesy. Evokes a feeling
without demanding to be read.
> "The ancient scroll is corrupted. The first word of every incantation has been ruined."

**In score feedback:** Honest and specific. Never vague praise.
> "You beat par. Clean operator+motion usage." ← specific
> "Well done!" ← not used

**In error feedback:** Neutral and informative. Never sarcastic or discouraging.
> "Line 1: expected 'fire', got 'CORRUPTED fire'. The first word was not deleted."

**In achievement titles:** Short (2–4 words), slightly poetic, confident.
> "Immaculate", "HJKL Purist", "The Cartographer", "Legend"

---

## npm Package

Package name: `vimtasy` (claim early)

npm keywords:
```json
["vim", "neovim", "vim-tutorial", "vim-game", "vim-challenge",
 "learn-vim", "vim-training", "terminal-game", "cli-game",
 "keyboard", "text-editor", "vim-practice"]
```

Package description:
> "Interactive vim challenge game — beginner to grandmaster. Real vim, real muscle memory."

---

## GitHub Repository

**Name:** `vimtasy`
**Description:** "Interactive vim challenge game. 128 levels from beginner to grandmaster — using real vim, in the browser."
**Topics:** `vim`, `neovim`, `terminal`, `game`, `education`, `cli`, `javascript`, `nodejs`

### README Structure

```
[Banner / ASCII art]
[One-line description]
[Screenshot or GIF showing the game]

## Quick Start
npm install -g vimtasy
vimtasy

## What is Vimtasy?
[2–3 paragraphs]

## Features
[Bullet list]

## Chapters
[Table: 12+1 chapters with concept and level count]

## Requirements
[Node 18+, vim or nvim, modern browser]

## Contributing
[Link to CONTRIBUTING.md]

## License
MIT
```

The README should be skimmable in 30 seconds. A developer should know within 10 seconds
whether this tool is for them.

---

## Marketing Assets (for npm / GitHub)

### Demo GIF / Screenshot

A 30-second screen recording showing:
1. `npm start` in terminal → browser opens (1 second)
2. Title screen (2 seconds)
3. A Chapter 1 level intro (2 seconds)
4. The terminal opens in browser, player solves it (10 seconds)
5. Score screen with 3 stars animating in (3 seconds)
6. Achievement popup sliding in (2 seconds)

The recording should be:
- 1280×800 window size
- Dark terminal, browser in dark mode
- No personal information visible (no name/email in terminal prompt)
- Exported as `.gif` (GitHub renders it) and `.mp4` (npm / social)

### Social Preview Image (for GitHub / Open Graph)

1280×640. Dark background, gold Vimtasy wordmark centered, subtitle below.
Four small screenshots of the game in a 2×2 grid at the bottom.

---

## Open Source Identity

### License
MIT. Explicitly stated so the community can fork, extend, and contribute without friction.

### Contributing
A `CONTRIBUTING.md` should cover:
- How to add a new level (link to `06-level-schema.md`)
- How to add a new achievement (link to `07-achievements.md`)
- Testing requirements before a PR (run `npm test`, manually play the level)
- The bar for narrative quality (see tone of voice above)

### Community
The project should have a `Discussions` tab on GitHub for:
- "Level ideas" — community can propose new levels
- "Bug reports" — for level content errors
- "Show and tell" — players sharing their speed run times / scores

### Versioning
Semantic versioning. Breaking changes only on major versions.
A new chapter counts as a minor version (`1.1.0`, `1.2.0`, etc.).
New levels within an existing chapter are patches (`1.0.1`).
