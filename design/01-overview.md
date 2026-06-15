# Vimtasy — Game Overview

## Vision

Vimtasy is a terminal-based challenge game that teaches vim from zero to mastery through structured,
hands-on puzzles. Every challenge runs inside real vim — no emulation, no abstraction. The muscle
memory players build here is the same muscle memory they use in production.

The name fuses **vim** with **fantasy**: each chapter is framed as a quest through a fantasy world,
but the interface is always real vim. The narrative is a thin, optional layer of flavor text —
it provides context and motivation without ever obscuring the core mechanic.

---

## Target Audience

| Persona | Entry Point | Goal |
|---|---|---|
| Total beginner | Never opened vim | Survive: open, edit, save, quit |
| Developer forced into vim | Knows `:wq`, nothing else | Become functional in 2 hours |
| Vim user with bad habits | Uses arrow keys, mouse | Rewire to efficient patterns |
| Intermediate vim user | hjkl, basic operators | Unlock text objects, macros, ex |
| Vim enthusiast | Already fast | Achieve vim-golf-level mastery |

All five personas are served by the same linear progression. Players can skip ahead using the
chapter select screen, but chapter scores are locked until prerequisites are completed.

---

## Core Promise

> "Complete Vimtasy and you will never be slow in vim again."

That means the curriculum covers every motion, operator, text object, register, macro, mark, and
ex command a working developer needs — not as reference material, but as embodied habit.

---

## Design Pillars

### 1. Real Vim, Always
Every challenge spawns an actual `vim` (or `nvim`) process. There is no vim emulator inside the
game. This means keystrokes feel right, edge cases behave correctly, and skills transfer instantly.

### 2. Show, Then Challenge
Each new concept is introduced with a brief tutorial screen before the first challenge that uses it.
The tutorial explains what to do and why. Then the challenge makes you do it. There is no
hand-holding after that.

### 3. Honest Scoring
After each challenge, the player sees:
- Whether their result is correct (pass/fail — binary)
- Their keystroke count
- The par (optimal) keystroke count for this challenge
- A hint if they used more than 2× par

Score is always honest. The game never tells a player they did well if they used 40 keystrokes
when the answer is 6.

### 4. Momentum Over Mastery
Challenges are short. Most take under 60 seconds. The game never pauses progress to demand
perfection — players can advance on a correct answer regardless of keystroke efficiency.
Replaying for a better score is always available but never required.

### 5. Narrative as Seasoning
Each chapter has a two-sentence story hook and a title. That's it. The narrative never blocks
gameplay, never requires reading, and never takes up more than a few lines of screen real estate.

---

## Player Journey

```
Chapter 1: Survival Mode        — open, quit, insert, save
Chapter 2: The Wanderer         — navigation: hjkl to jumps
Chapter 3: The Blade            — operators: delete, change, yank
Chapter 4: The Linguist         — text objects: iw, i", i{...
Chapter 5: The Hunter           — search: /, ?, *, #, :s
Chapter 6: The Phantom          — visual mode: v, V, ^V
Chapter 7: The Tactician        — counts, combinations, dot
Chapter 8: The Archivist        — registers: named, special
Chapter 9: The Summoner         — macros: record, play, recurse
Chapter 10: The Cartographer    — marks and jumps
Chapter 11: The Sage            — ex commands: ranges, :g, :norm
Chapter 12: The Grandmaster     — vim golf gauntlet
```

Total levels: ~120 across 12 chapters.

---

## What Success Looks Like

A player who completes Vimtasy should be able to:

- Navigate any file without touching the mouse or arrow keys
- Make any single-point edit in under 5 keystrokes
- Perform multi-line transformations without visual mode when a motion suffices
- Record and apply a macro to transform 50 lines of data
- Write a one-line `:s` or `:g` command to restructure a file
- Solve a vim golf challenge at competitive level

---

## Out of Scope

- Vimscript / Lua plugin development
- Vim configuration (vimrc tuning)
- LSP, completion, or IDE features
- Neovim-exclusive features (unless a `--nvim` flag is passed)
- Multiplayer or leaderboard
- GUI rendering

These may be added in a future version (Vimtasy II) but are explicitly excluded from v1.
