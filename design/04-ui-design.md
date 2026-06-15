# Vimtasy — UI/UX Design (Browser-Based)

## Architecture Overview

The game runs as a **local web application**. `npm start` boots a Node.js server and
automatically opens `http://localhost:3000` in the default browser. The UI is rich HTML/CSS.
The vim challenge itself runs in an **xterm.js** terminal embedded in the page, with vim
launched via **node-pty** on the backend over a WebSocket connection.

```
Browser (UI)                           Node.js Server (Backend)
────────────────                       ──────────────────────────
 HTML/CSS/JS game screens   ←──────→   Express (HTTP + static)
 xterm.js terminal          ←──WS──→   node-pty → vim process
 Achievement popups
 Score animations
```

When the player is on a menu, tutorial, or score screen: pure HTML/CSS game UI.
When the player starts a challenge: the terminal fills the screen, vim takes over.
When the player quits vim: the WebSocket signals completion, the UI transitions to the score screen.

---

## Visual Identity

### Aesthetic
**Dark fantasy terminal.** Think: old CRT screen glow meets a fantasy RPG inventory screen.
Not childish pixel art, not corporate. Atmospheric, minimal, satisfying.

### Typography
| Role | Font |
|---|---|
| Game title / headings | `'Cinzel'` (Google Fonts) — roman serif, epic feeling |
| All body / UI text | `'Share Tech Mono'` (Google Fonts) — clean monospace |
| Terminal (xterm.js) | `'JetBrains Mono'` or `'Cascadia Code'` — readable code font |

### Color Palette

```css
:root {
  --bg-deep:       #0a0c10;   /* page background, almost black */
  --bg-card:       #111520;   /* panel / card background */
  --bg-elevated:   #1a1f2e;   /* hovered card, modal bg */
  --border:        #2a3045;   /* panel border */
  --border-glow:   #3d4f7c;   /* focused border */

  --gold:          #c9a84c;   /* primary accent — headings, stars, highlights */
  --gold-bright:   #ffd700;   /* hover state, active */
  --gold-dim:      #6b5a28;   /* unfilled stars, disabled text */

  --green:         #4ecb71;   /* success, correct, pass */
  --red:           #e05c5c;   /* error, wrong, fail */
  --blue:          #5b8dee;   /* info, selected item */
  --purple:        #9b7fe8;   /* achievements, special events */
  --cyan:          #4dd9c0;   /* hints, secondary highlights */

  --text-primary:  #e8e8f0;   /* main readable text */
  --text-secondary:#8892a4;   /* labels, captions, muted */
  --text-dim:      #4a5568;   /* placeholder, inactive */
}
```

### Visual Motifs
- Thin glowing border lines (`box-shadow: 0 0 8px var(--border-glow)`)
- Subtle scanline overlay on the terminal (CSS repeating gradient, 2px lines, 5% opacity)
- Chapter unlock animation: border sweeps around card with a glow pulse
- Achievement pop-up slides in from the right with a golden shimmer
- Score screen numbers count up (JS counter animation, 800ms)
- Transitions between screens: short fade (200ms) — fast enough to not feel sluggish

---

## Screen: Title / Main Menu

Full-viewport dark page. Centered column layout.

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│                                                              │
│         ██╗   ██╗██╗███╗   ███╗████████╗ █████╗ ███████╗██╗│
│         ██║   ██║██║████╗ ████║╚══██╔══╝██╔══██╗██╔════╝╚██╗│
│         ╚██╗ ██╔╝██║██║╚██╔╝██║   ██║   ███████║███████╗ ╚██╗│
│          ╚████╔╝ ██║██║ ╚═╝ ██║   ██║   ██╔══██║╚════██║ ██╔╝│
│           ╚═══╝  ╚═╝╚═╝     ╚═╝   ╚═╝   ╚═╝  ╚═╝╚══════╝╚═╝ │
│                                                              │
│                  Master Vim. One Level at a Time.            │
│                                                              │
│                  ┌─────────────────────────┐                 │
│                  │   ▶  Continue            │                 │
│                  │      Chapter Select      │                 │
│                  │      Achievements        │                 │
│                  │      Speed Run  🔒       │                 │
│                  │      Options             │                 │
│                  │      Quit                │                 │
│                  └─────────────────────────┘                 │
│                                                              │
│       ★ ★ ★ ★ ★ ★ ★ ★ ★ ★ ★ ☆ ☆ ☆ ☆   47 / 384 stars      │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

Background: subtle animated particle field (tiny gold specks, very slow drift).
Title: gold text, faint outer glow. Menu items: monospace, highlight on hover with
left border accent line. Navigation: keyboard (j/k/Enter) or mouse click.

---

## Screen: Chapter Select

```
┌─────────────────────────────────────────────────────────────────┐
│  CHAPTERS                                       ← Back [Esc]    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────┐  ┌──────────────────┐  ┌───────────────┐  │
│  │ ★★★  Ch 1        │  │ ★★☆  Ch 2        │  │ ★☆☆  Ch 3     │  │
│  │ Survival Mode    │  │ The Wanderer     │  │ The Blade  ▶  │  │
│  │ 7/7 ██████████  │  │ 11/14 ████████░  │  │ 2/12 ██░░░░  │  │
│  │ 21/21 ★         │  │ 26/42 ★          │  │ 4/36 ★       │  │
│  └──────────────────┘  └──────────────────┘  └───────────────┘  │
│                                                                  │
│  ┌──────────────────┐  ┌──────────────────┐  ┌───────────────┐  │
│  │ 🔒  Ch 4         │  │ 🔒  Ch 5         │  │ 🔒  Ch 6      │  │
│  │ The Linguist     │  │ The Hunter       │  │ The Phantom   │  │
│  │ (complete 50%    │  │ (locked)         │  │ (locked)      │  │
│  │  of Ch 3 first)  │  │                  │  │               │  │
│  └──────────────────┘  └──────────────────┘  └───────────────┘  │
│                                                                  │
│  [ ... Ch 7–11 ... ]                                             │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  🔒  Ch 12 — The Grandmaster                             │   │
│  │  Complete all previous chapters to unlock the gauntlet.  │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

Cards are arranged in a 3-column responsive grid. Unlocked chapters have a faint glow.
The current chapter-in-progress has a pulsing border. Locked chapters are dimmed with
a padlock icon. Clicking a locked chapter shows the unlock condition in a tooltip.

---

## Screen: Level Select (inside a chapter)

```
┌────────────────────────────────────────────────────────────────┐
│  CHAPTER 3 — THE BLADE                            ← Back [Esc] │
│  "A sword that only thrusts is not a sword — it is a stick."   │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  Progress: ██████░░░░░░░░░░░░░░  2 / 12    Best: 4 ★          │
│                                                                │
│  ┌──┬───────────────────────┬────────┬──────────┬───────────┐ │
│  │★★★│ 3.1 Single Cut       │ ✓ done │ best: 3k │ par: 3k  │ │
│  │★★☆│ 3.2 Line Eraser      │ ✓ done │ best: 5k │ par: 4k  │ │
│  │▶  │                      │        │          │           │ │
│  │★☆☆│ 3.3 Operator+Motion  │ ✓ done │ best: 9k │ par: 5k  │ │
│  │☆☆☆│ 3.4 The Transformer  │ –      │          │ par: 7k  │ │
│  │☆☆☆│ 3.5 The Copier       │ –      │          │ par: 5k  │ │
│  │☆☆☆│ 3.6 Paste Master     │ –      │          │ par: 6k  │ │
│  │☆☆☆│ 3.7 Time Rewind      │ –      │          │ par: 4k  │ │
│  │☆☆☆│ 3.8 Line Undo        │ –      │          │ par: 3k  │ │
│  │☆☆☆│ 3.9 The Dot          │ –      │          │ par: 6k  │ │
│  │☆☆☆│ 3.10 Dot Formula     │ –      │          │ par: 8k  │ │
│  │☆☆☆│ 3.11 Tilde           │ –      │          │ par: 5k  │ │
│  │🔒 │ 3.12 BOSS: The Forge  │ locked │ (complete 10 levels) │ │
│  └──┴───────────────────────┴────────┴──────────┴───────────┘ │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

The boss level row is visually distinct — gold border, slightly larger text.

---

## Screen: Level Intro

Full-page layout with the challenge details. Entered before vim opens.

```
┌────────────────────────────────────────────────────────────────┐
│  Chapter 3  ·  Level 3                          ← Back [Esc]  │
├─────────────────────────────┬──────────────────────────────────┤
│                             │                                  │
│  THE BLADE                  │  BEFORE                          │
│  Operator + Motion          │  ─────────────────               │
│                             │  CORRUPTED fire                  │
│  ───────────────────────    │  CORRUPTED water                 │
│                             │  CORRUPTED earth                 │
│  The ancient scroll is      │                                  │
│  corrupted. Every           │  AFTER                           │
│  incantation begins with    │  ─────────────────               │
│  a ruined word. Remove      │  fire                            │
│  the corruption — leave     │  water                           │
│  the magic intact.          │  earth                           │
│                             │                                  │
│  TASK                       │  ┌────────────────────────────┐  │
│  Delete the first word      │  │  Par: 9 keystrokes         │  │
│  on each of the 3 lines.    │  │  Your best: –              │  │
│                             │  │  Difficulty: beginner      │  │
│  CONCEPTS                   │  └────────────────────────────┘  │
│  dw  ·  d$  ·  db  ·  .    │                                  │
│                             │     [  Start Challenge  ]        │
│             [ H: Show Hint ]│                                  │
└─────────────────────────────┴──────────────────────────────────┘
```

The "before" and "after" panels use syntax highlighting if the content is code.
Pressing "Start Challenge" triggers a brief 300ms transition animation then the
terminal fills the viewport.

---

## Screen: The Challenge (In Vim)

The terminal **fills 100% of the viewport**. The only game UI visible is a slim header bar:

```
┌─────────────────────────────────────────────────────────────────┐
│  Vimtasy  ·  Ch3 L3: Operator + Motion  ·  ⌨ 0 keys  ·  ⏱ 0:00 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  [xterm.js terminal here — full size vim session]               │
│                                                                  │
│  CORRUPTED fire                                                  │
│  CORRUPTED water                                                 │
│  CORRUPTED earth                                                 │
│  ~                                                               │
│  ~                                                               │
│  -- NORMAL --                   3L, 3W                    1,1  │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

The header bar updates live: keystroke counter increments with each key press
(the backend pushes counts over the same WebSocket), timer counts up.
The xterm.js terminal is styled with the scanline overlay and CRT glow.

When the player saves and quits (`:wq`), the WebSocket receives a `level:complete`
event from the backend. The terminal fades out and the score screen fades in.

---

## Screen: Score Screen

```
┌────────────────────────────────────────────────────────────────┐
│                                                                │
│                    ✓  CORRECT                                  │
│                                                                │
│               ★  ★  ★                                         │
│          (stars animate in one by one, 200ms apart)           │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                                                          │ │
│  │   Keystrokes    7         Par    9         Grade   S     │ │
│  │                                                          │ │
│  │   ████████████████████████████████████░░░░░  7 / 9      │ │
│  │                                                          │ │
│  │   Time         0:23                                      │ │
│  │                                                          │ │
│  │   You beat par. Clean operator+motion technique.         │ │
│  │                                                          │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  [ Next Level → ]    [ R: Retry ]    [ H: Hint ]    [ Menu ]  │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

### Fail State Score Screen

```
┌────────────────────────────────────────────────────────────────┐
│                                                                │
│                    ✗  INCORRECT                                │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  DIFF                                                    │ │
│  │  ─────────────────────────────────────────────────────   │ │
│  │  Line 1                                                  │ │
│  │    Expected: fire                                        │ │
│  │    Got:      CORRUPTED fire                              │ │
│  │                                                          │ │
│  │  Lines 2–3 were correct.                                 │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  [ R: Retry ]    [ H: Hint ]    [ Menu ]                       │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

---

## Screen: Tutorial

Shown on the first encounter of a new concept. Styled like a in-game "tome" or "scroll":

```
┌────────────────────────────────────────────────────────────────┐
│                                                                │
│  ╔══════════════════════════════════════════════════════════╗  │
│  ║                                                          ║  │
│  ║   📖  NEW CONCEPT: Operator + Motion                     ║  │
│  ║                                                          ║  │
│  ║   In vim, many commands follow this pattern:             ║  │
│  ║                                                          ║  │
│  ║       [operator]  +  [motion]                            ║  │
│  ║                                                          ║  │
│  ║   ┌─────────────────────────────────────────────────┐   ║  │
│  ║   │   dw   delete to start of next word             │   ║  │
│  ║   │   d$   delete to end of line                    │   ║  │
│  ║   │   d0   delete to start of line                  │   ║  │
│  ║   │   db   delete to start of previous word         │   ║  │
│  ║   └─────────────────────────────────────────────────┘   ║  │
│  ║                                                          ║  │
│  ║   The operator applies to everything the motion covers.  ║  │
│  ║                                                          ║  │
│  ║   💡  Tip: dw leaves a trailing space. Use daw           ║  │
│  ║   (delete a word) to also remove surrounding space.      ║  │
│  ║                                                          ║  │
│  ╚══════════════════════════════════════════════════════════╝  │
│                                                                │
│       [ Enter: Got it, start the challenge ]  [ S: Skip ]     │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

---

## Screen: Achievement Popup

Slides in from the right edge of the screen, overlays any current screen.
Does NOT interrupt gameplay — it only appears on score screens or menu transitions.
Auto-dismisses after 5 seconds, or player clicks X.

```
                           ┌──────────────────────────────┐
                           │  ✦  ACHIEVEMENT UNLOCKED      │
                           │                               │
                           │  🗡  Under Par               │
                           │  Beat par on 10 challenges    │
                           │                               │
                           │  +50 XP  ·  1/3 badges       │
                           └──────────────────────────────┘
```

Gold shimmer animation on the border. Achievement icon pulses once. The background
darkens slightly under the popup. Multiple achievements queue and show one at a time.

---

## Screen: Achievements Gallery

Full page grid of all achievements. Unlocked: full color with earned date.
Locked: silhouette with a "???" title (secret) or name but no description (hidden).

```
┌────────────────────────────────────────────────────────────────┐
│  ACHIEVEMENTS                              47 / 80 unlocked    │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  PROGRESSION                                                   │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │
│  │    🗡     │  │    🌿     │  │   ⚔️      │  │   🔮      │  │
│  │ Survivor  │  │ Wanderer  │  │ The Blade │  │ Linguist  │  │
│  │ Ch 1 done │  │ Ch 2 done │  │ Ch 3 done │  │ 🔒        │  │
│  │ Jan 15   │  │ Jan 15   │  │ –         │  │           │  │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │
│                                                                │
│  MASTERY                                                       │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │
│  │    ⭐     │  │    🎯     │  │   💀      │  │   ???     │  │
│  │ Under Par │  │ Sharpshtr │  │ Glutton   │  │ 🔒 secret │  │
│  │ Beat par  │  │ 3★ in a   │  │ 10 tries  │  │           │  │
│  │ 10 times  │  │ full chap │  │ on 1 lvl  │  │           │  │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │
│                                                                │
│  [ more categories... ]                                        │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

---

## Screen: Chapter Complete

Full-screen celebration. Confetti particle animation (CSS/canvas, gold + purple).

```
┌────────────────────────────────────────────────────────────────┐
│                                                                │
│                ✦  CHAPTER 3 COMPLETE  ✦                        │
│                    THE BLADE                                   │
│                                                                │
│  "You have learned to cut with purpose. The blade bends        │
│   to your will. The Linguist awaits."                          │
│                                                                │
│  ─────────────────────────────────────────────────────────    │
│                                                                │
│  ★ Stars:        30 / 36                                       │
│  ⌨ Keystrokes:   874 total                                     │
│  ⏱ Time:         18 min                                        │
│  🏆 Best level:   3.9 — The Dot  (yours: 11, par: 12) ← beat! │
│  📌 Needs work:   3.12 — Boss    (yours: 31, par: 12)          │
│                                                                │
│  ─────────────────────────────────────────────────────────    │
│                                                                │
│              ✦  CHAPTER 4 UNLOCKED: THE LINGUIST  ✦           │
│                                                                │
│  [ Continue to Chapter 4 ]        [ Chapter Select ]          │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

---

## Boss Level UI

Boss levels have a distinct visual treatment on their intro screen:

```
┌────────────────────────────────────────────────────────────────┐
│  ⚔️  BOSS BATTLE  ·  Chapter 3  ·  The Forge                   │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  The Forgemaster's code is a mess of raw ore. You must         │
│  smelt it — reshape the file from chaos to structure           │
│  using only the tools you have mastered.                       │
│                                                                │
│  This challenge has 3 parts. Complete them in order.           │
│  Your vim session does not close between parts.                │
│                                                                │
│  PART 1: Delete all comment lines (lines starting with #)      │
│  PART 2: Capitalize every function name                        │
│  PART 3: Reorder the sections as specified                     │
│                                                                │
│  ⚠  No hints on boss levels.                                   │
│  ★★★ requires achieving par on all 3 parts.                   │
│                                                                │
│  [ Accept the Challenge ]              [ Flee (go back) ]      │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

Red accent border instead of gold. Dramatic.

---

## Responsive Behavior

Target: **1024×768 minimum**. Designed for 1280×800+.
The game is not intended for mobile — vim needs a keyboard.
A minimum-size warning is shown below 900px wide.

The challenge terminal scales to fill the available viewport height.
On very large screens (1920+), the terminal has a max-width of 1200px, centered.

---

## Keyboard Navigation

Every screen is keyboard-navigable without a mouse.

| Key | Action |
|---|---|
| `j` / `↓` | Move selection down (menus) |
| `k` / `↑` | Move selection up (menus) |
| `Enter` | Confirm / select |
| `Esc` | Go back |
| `r` | Retry (score screen) |
| `h` | Show hint (level intro / score screen) |
| `n` | Next level (score screen) |
| `q` | Back to main menu (score screen) |

Note: all the above only apply outside of the vim terminal. Inside vim, all keys go to vim.
