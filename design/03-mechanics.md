# Vimtasy — Game Mechanics

## Core Loop

```
[ Chapter Select ] → [ Level Intro ] → [ Tutorial (first occurrence) ]
      → [ Vim Challenge ] → [ Validation ] → [ Score Screen ]
      → [ Next Level ] or [ Retry ]
```

---

## The Challenge Mechanic

### How a Level Runs

1. **Setup** — The game writes the initial file content to a temp directory (`~/.vimtasy/tmp/`).
2. **Vim Launch** — The game spawns a real `vim` (or `nvim`) process with:
   - A locked-down `vimrc` that disables mouse, plugins, and arrow keys (configurable)
   - The `-W keylog.tmp` flag to record all keystrokes
   - The challenge file as the first argument
3. **Player Edits** — The player uses real vim to transform the file.
4. **Vim Exit** — The player exits via `:wq`, `:x`, or `ZZ`. Exiting without saving (`:q!`) counts as an abandon.
5. **Validation** — The game reads the saved file and compares it to the expected output.
6. **Score** — Calculated from keystroke log and result correctness.

### Arrow Key Policy

By default, the game's vimrc remaps arrow keys to display a warning message and do nothing.
This is a critical design choice — it forces hjkl from lesson 1.
Players can disable this with `--allow-arrows` if they absolutely need an escape hatch,
but doing so prevents earning stars on that session.

### Vimrc Provided by the Game

The game injects a minimal `~/.vimtasy/vimrc` for every challenge:

```vim
set nocompatible
set mouse=             " no mouse
set noundofile
set noswapfile
set nobackup
" Arrow key warnings
nnoremap <Up>    :echo "Use k"<CR>
nnoremap <Down>  :echo "Use j"<CR>
nnoremap <Left>  :echo "Use h"<CR>
nnoremap <Right> :echo "Use l"<CR>
inoremap <Up>    <Nop>
inoremap <Down>  <Nop>
inoremap <Left>  <Nop>
inoremap <Right> <Nop>
```

For levels that require a specific plugin (none in v1) or setting, the game appends to this base.

---

## Validation

### Exact Match
The saved file content is compared byte-for-byte against the expected output string.
Leading/trailing newlines are normalized. The challenge definition specifies whether
trailing whitespace on lines is significant.

### Partial Match (advanced levels)
Some Grandmaster levels define a validation function instead of an exact string.
For example: "all lines must be sorted" or "all occurrences of `foo` must be replaced."
This is expressed as a JS function in the level definition:

```js
validate(actualLines) {
  const sorted = [...actualLines].sort();
  return sorted.every((line, i) => line === actualLines[i]);
}
```

### Abandon Detection
If the player exits vim without writing (`exit code 0` but file unchanged), the game
detects this and shows: "You left without saving. Press Enter to retry."

---

## Keystroke Counting

### What Is Counted
Every keystroke recorded in the `-W` log is counted, including:
- All normal mode commands
- All characters typed in insert mode
- `<Esc>`, `<CR>`, `:`, etc.

### What Par Means
Each level definition includes a `par` value — the minimum keystrokes achievable by an
expert using the concept the level is teaching. Par is set by the game authors (tested
during level creation) and represents a clean, idiomatic solution.

Par does NOT represent the theoretical minimum (vim golf minimum). It represents the
solution that uses the level's target skill cleanly.

### Keystroke Score Grades

| Keystroke Count vs Par | Grade |
|---|---|
| ≤ par | S (perfect) |
| par+1 to par×1.5 | A |
| par×1.5 to par×2 | B |
| par×2 to par×3 | C |
| > par×3 | D |

Grade is shown for information only. It does not block progression.

---

## Stars

Each level awards 1–3 stars based on two factors: correctness and keystroke grade.

| Stars | Condition |
|---|---|
| 0 | Incorrect result (abandon or wrong output) |
| 1 | Correct result, any keystroke count |
| 2 | Correct result, grade B or better |
| 3 | Correct result, grade S or A |

Stars persist. Replaying a level can only improve the star count, never decrease it.

---

## Chapter Lock / Unlock

- Chapter 1 is always unlocked.
- Each chapter unlocks when the previous chapter has at least 50% of its levels at 1 star or more.
- Chapter 12 (Grandmaster) unlocks when all prior chapters are ≥ 1 star on all levels.

Optional: a "free explore" mode that unlocks all chapters immediately (flag: `--unlock-all`).

---

## The Hint System

After completing a level (pass or fail), the player can press `H` on the score screen to see a hint.

Hint format:
```
Hint: The word under your cursor can be deleted with `daw` instead of selecting
      it manually. This removes the word and its surrounding whitespace.
```

Hints are authored per level and always explain the idiomatic solution, not the player's solution.

After viewing a hint, the player can immediately retry.

---

## Tutorial Screens

The first time a new concept is introduced (first level in each chapter, and selected key levels),
the game shows a tutorial screen before vim opens:

```
┌─────────────────────────────────────────────────────┐
│  CONCEPT: Word Navigation                           │
│                                                     │
│  w   — jump to start of next word                  │
│  b   — jump to start of previous word              │
│  e   — jump to end of current/next word            │
│                                                     │
│  Think of it as: [w]ord forward, [b]ackward,       │
│  [e]nd.                                             │
│                                                     │
│  Press ENTER to start the challenge.                │
└─────────────────────────────────────────────────────┘
```

Tutorial screens are skippable on replay. They are not shown on retry.

---

## Progress Persistence

Progress is stored in `~/.vimtasy/progress.json`:

```json
{
  "levels": {
    "2.3": { "stars": 3, "bestKeystrokes": 4, "attempts": 7 },
    "2.4": { "stars": 1, "bestKeystrokes": 22, "attempts": 2 }
  },
  "unlockedChapters": [1, 2, 3],
  "totalStars": 47
}
```

---

## Session Stats

At the end of a play session (when the player exits from the main menu), a summary is shown:

```
Session Summary
───────────────────────────────
Levels completed:     4
New stars earned:     6
Total keystrokes:     312
Most efficient:       4.7 (par: 5, yours: 4) ← grade S
Most room to improve: 5.3 (par: 8, yours: 31)
───────────────────────────────
Total stars:  62 / 384
```

---

## Speed Run Mode

Unlocked after completing all 128 levels at 1 star. In speed run mode:
- All 128 levels play back-to-back
- Timer runs continuously
- No tutorial screens, no score screens between levels
- Final time and total keystrokes are shown at the end
- A personal best is saved

---

## Accessibility Options

| Flag | Effect |
|---|---|
| `--allow-arrows` | Re-enables arrow keys (no star penalty in this mode is a user choice) |
| `--nvim` | Uses `nvim` instead of `vim` |
| `--no-color` | Disables ANSI color codes |
| `--skip-tutorials` | Never show tutorial screens |
| `--unlock-all` | Unlocks all chapters |
