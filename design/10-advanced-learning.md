# Vimtasy — Advanced Learning Features

These features address the gap between "completing levels" and "genuinely mastering vim."
Each one is grounded in learning science or real-world feedback from teaching tools.

---

## 1. Solution Replay

### What It Is
After completing any level (pass or fail), the player can press `R` on the score screen to watch
the **optimal solution** played back keystroke-by-keystroke inside the xterm.js terminal — exactly
as if an expert were typing it live, at a comfortable pace.

### Why It Matters
You can pass a level in 31 keystrokes and never know the answer was 9. Without replay, the
gap between your solution and the expert solution is invisible. Replay makes it visible —
and makes it feel like watching a master, not reading a manual.

### How It Works

The replay file is the `parSolution` keystroke string stored in the level definition.
The backend converts it to a timed sequence of inputs fed into a fresh vim session:

```
parSolution: "dw.j.j.:wq\r"
→ replay engine sends each character at ~100ms intervals
→ xterm.js renders vim responding in real time
→ overlay shows annotation for each keystroke group
```

**Playback controls:**
- Speed slider: 0.5× / 1× / 2× / 4×
- Pause / resume (spacebar)
- Step forward one keystroke (→ arrow)
- Restart from beginning (r)

**Keystroke annotations** — a small overlay panel next to the terminal shows the current
command being executed and a one-line description:

```
┌─────────────────────────────────────┐
│  dw    "delete word"                │
│        deletes from cursor to       │
│        start of next word           │
└─────────────────────────────────────┘
```

The annotation updates in real time as each command executes.

### Implementation Notes

- The replay terminal is read-only (keyboard input is disabled)
- The vim process is real — replay types into a real vim session, so the output is identical to
  what a human would see
- Replay uses the same generated vimrc as the challenge (arrow keys disabled, etc.)
- A "replay" badge appears on the level card once the player has watched the solution
- Watching the replay does NOT affect stars or keystroke count

### Level Author Requirement

Every level definition **must** include a valid `parSolution` string. The level integrity
test suite runs the `parSolution` through the validator and confirms it produces the
correct output.

---

## 2. Explain My Solution (Keystroke Annotator)

### What It Is
After every level completion, alongside the score screen, the game analyzes the player's
actual keystroke log and surfaces specific, actionable observations about their technique.

### Why It Matters
Passing a level doesn't mean you learned the right thing. A player might pass 3.3 (Operator
+ Motion) by deleting characters one at a time with `x`. The star system doesn't tell them
that was wrong — the annotator does.

### What It Shows

```
┌─────────────────────────────────────────────────────────────┐
│  YOUR SOLUTION ANALYSIS                                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ✓  Good: You used the dot operator (.) to repeat          │
│     — that's exactly what this level is teaching.          │
│                                                             │
│  ⚠  Opportunity: You pressed j then 0 then dw to           │
│     start each line. Try using ^ to jump to the            │
│     first non-blank character instead of 0.                │
│                                                             │
│  ⚠  Opportunity: You pressed Esc 4 times between           │
│     commands. In normal mode, Esc is a no-op —             │
│     you don't need it between normal-mode commands.        │
│                                                             │
│  ─────────────────────────────────────────────────────     │
│  Keystrokes saved by switching to optimal approach: ~8     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Rule Engine

The annotator is a heuristic rule engine — not AI. Each rule has a pattern and a message:

```js
const rules = [
  {
    id: 'excess-escape',
    pattern: /\x1b\x1b+/,  // two or more consecutive Escapes
    message: 'You pressed Esc multiple times in a row. In normal mode, Esc is a no-op — one is enough.',
    type: 'warning',
  },
  {
    id: 'x-instead-of-dw',
    // many x presses where dw would work
    detect: (keylog, level) => countSequential(keylog, 'x') >= 4 && level.concepts.includes('dw'),
    message: 'You used x to delete characters one at a time. dw or daw would delete the whole word at once.',
    type: 'opportunity',
  },
  {
    id: 'arrow-keys-used',
    pattern: /\x1b\[A|\x1b\[B|\x1b\[C|\x1b\[D/,
    message: 'Arrow keys detected. Use h/j/k/l — it keeps your hands on the home row.',
    type: 'warning',
  },
  {
    id: 'repeat-insert',
    // enters insert mode more than once per line-change
    detect: (keylog) => insertModeEntryCount(keylog) > lineChangeCount(keylog) * 1.5,
    message: 'You entered insert mode frequently. Many edits can be done from normal mode using operators.',
    type: 'opportunity',
  },
  {
    id: 'dot-used-correctly',
    pattern: /\./,
    detect: (keylog, level) => keylog.includes('.') && level.concepts.includes('dot'),
    message: 'Good: you used the dot operator (.) — exactly what this level is teaching.',
    type: 'positive',
  },
  {
    id: 'no-count-with-motion',
    // moved more than 5 lines using repeated j
    detect: (keylog) => longestRun(keylog, 'j') >= 5 || longestRun(keylog, 'k') >= 5,
    message: 'You pressed j/k many times in a row. A count like 5j or 10k reaches the same destination faster.',
    type: 'opportunity',
  },
];
```

Rules produce a maximum of **3 observations** per level (ranked by severity/relevance).
Positive observations are always shown if earned — they reinforce correct behavior.

---

## 3. Spaced Repetition (Smart Review)

### What It Is
The game tracks which concepts the player consistently struggles with and surfaces "review
sessions" — short bursts of 3–5 focused challenges on those concepts — at the start of
each session.

### Why It Matters
Spaced repetition is the most evidence-backed technique for long-term retention. Without
it, players complete a chapter and gradually lose the muscle memory. With it, the game
becomes a long-term training partner, not just a one-time course.

### How It Works

**Tracking struggles:** After every level attempt, the game records:
- Was the result correct?
- Was the grade D or lower?
- Was this the 3rd+ attempt on this level?
- Was the primary concept of this level already "seen" in a previous chapter?

**Weakness score:** Each concept has a weighted weakness score:
```js
weaknessScore['dw'] =
  failureRate * 0.5        // 50% weight on how often you fail levels using dw
  + lowGradeRate * 0.3     // 30% weight on how often you get D/C grade
  + retryRate * 0.2;       // 20% weight on how many retries these levels take
```

**Review trigger:** At the start of each session, if any concept has a weakness score
above the threshold AND it has been more than 48 hours since you last practiced it, a
review session is offered:

```
┌──────────────────────────────────────────────────────────────┐
│  📚  SMART REVIEW                                            │
│                                                              │
│  Based on your history, a quick review would help with:     │
│                                                              │
│  • Operator + Motion  (you retry these levels 3× on avg)    │
│  • Text Objects       (grade: C average across 5 levels)    │
│                                                              │
│  3 short challenges, ~5 minutes.                            │
│                                                              │
│  [ Start Review ]    [ Skip for now ]                        │
└──────────────────────────────────────────────────────────────┘
```

Review challenges are selected from existing levels tagged with the weak concept.
They are always shorter (under par 10), not boss levels.

**Review score:** Review completions don't add stars but do contribute to the weakness
score decay — successfully completing review challenges lowers the weakness score.

---

## 4. Sandbox / Playground

### What It Is
A free-form vim environment accessible from the main menu. No challenge, no timer, no scoring.
Just vim, open text, and a command explorer panel.

### Why It Matters
When players are confused by a level, they need a safe space to try things without judgment.
Currently there is nowhere to experiment. Players who can't figure something out either give
up or watch YouTube — both break the game's loop.

### Interface

```
┌─────────────────────────────────────────────────────────────────┐
│  SANDBOX                                        ← Back [Esc]   │
├────────────────────────────────────────┬────────────────────────┤
│                                        │  COMMAND EXPLORER      │
│  [xterm.js — full vim session]         │  ──────────────────    │
│                                        │  Search: [dw_____]     │
│  The quick brown fox jumps             │                        │
│  over the lazy dog.                    │  dw    delete to       │
│  Pack my box with five                 │        next word       │
│  dozen liquor jugs.                    │                        │
│                                        │  D     delete to       │
│                                        │        end of line     │
│                                        │                        │
│                                        │  db    delete to       │
│                                        │        prev word       │
│                                        │                        │
│                                        │  [ Load level text ]   │
│                                        │  [ Reset text ]        │
│                                        │  [ Clear all ]         │
└────────────────────────────────────────┴────────────────────────┘
```

**Features:**
- Full vim session — any command works, no restrictions
- Default text: classic pangrams + some code snippets
- "Load level text" — load any level's initial content into the sandbox for free practice
- "Reset text" — restore the default sandbox text
- **Command Explorer** — searchable reference panel with every command learned so far.
  Commands not yet encountered in levels are shown dimmed with "unlock in Chapter X."
- The sandbox session persists until the player navigates away (progress.json stores last
  sandbox buffer)
- Arrow keys are **enabled** in the sandbox — no restrictions, no judgment

### Command Explorer Data

Each entry in the command explorer:
```js
{
  command: 'dw',
  description: 'delete to start of next word',
  category: 'operator+motion',
  learnedIn: '3.3',        // first level that teaches it
  tip: 'Leaves trailing space. Use daw to also delete surrounding space.',
}
```

The explorer is filterable by category and searchable by command or description.

---

## 5. Interactive Tutorial Mode

### What It Is
Tutorial screens are currently read-only text panels. In the new interactive mode, the
tutorial walks the player through the concept using actual vim inside the tutorial itself —
no separate challenge, no mode switch. The player types the command and sees it work.

### How It Differs From Levels
- Interactive tutorials have **no pass/fail**. There is no "wrong answer."
- They guide rather than test: instructions highlight what to press, then wait.
- They are part of the tutorial screen itself — not a separate vim session launch.

### Tutorial Screen Flow (new)

```
┌─────────────────────────────────────────────────────────────┐
│  CONCEPT: Word Navigation                                   │
├─────────────────────────────────────────────────────────────┤
│  Vim's word motions let you jump by word rather than        │
│  character. Try it:                                         │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  The quick brown fox jumps over the lazy dog.        │  │
│  │  ▐                                                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  Step 1 of 3                                                │
│  ──────────────────────────────────────────────────────     │
│  Press  w  to jump to the start of the next word.          │
│                                                             │
│  [ waiting for w... ]                                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

After the player presses `w`, the cursor jumps in the embedded terminal, and the tutorial
advances to Step 2:

```
│  ✓  The cursor jumped to "quick". Press w again.           │
│                                                             │
│  Step 2 of 3                                                │
│  ──────────────────────────────────────────────────────     │
│  Press  b  to jump back to the previous word.              │
│                                                             │
│  [ waiting for b... ]                                       │
```

After all steps, the tutorial shows a brief summary and transitions to the first level.

### Implementation Notes
- The interactive tutorial uses a mini embedded xterm.js terminal (not full-screen)
- Input is intercepted by the tutorial controller — only the expected keys advance the
  tutorial; other keys show: "Try pressing w"
- Skip is always available (S key) — for returning players who've seen it before
- Tutorial state is stored — once completed, it shows as read-only text on future visits

---

## 6. Smarter Fail States

### What It Is
The current fail screen shows a diff. The new fail screen adds three layers of intelligence:
1. **Plain-English explanation** of what went wrong (not just what)
2. **The first hint** — not the full solution, but a nudge in the right direction
3. **A "What if you had tried..." preview** — shows what a specific suggested command
   would have done on line 1

### New Fail Screen

```
┌──────────────────────────────────────────────────────────────┐
│  ✗  INCORRECT                                    ☆ ☆ ☆     │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  WHAT WENT WRONG                                             │
│  Line 1: "CORRUPTED " was not removed.                       │
│  The word "CORRUPTED" and its trailing space are still       │
│  present. Lines 2 and 3 were correct.                        │
│                                                              │
│  DIFF                                                        │
│  ─────────────────────────────────────────────────────       │
│  - CORRUPTED fire       ← your line 1                        │
│  + fire                 ← expected line 1                    │
│    water                                                     │
│    earth                                                     │
│                                                              │
│  NUDGE (not the full solution)                               │
│  ─────────────────────────────────────────────────────       │
│  The task is to delete a word. You are on line 1,            │
│  cursor at position 1. What command deletes a word           │
│  starting from the cursor?                                   │
│                                                              │
│  [ R: Retry ]   [ H: Full Hint ]   [ Replay: See Solution ] │
└──────────────────────────────────────────────────────────────┘
```

The "nudge" is authored per level (a `nudge` field in the level schema) and reveals less
than the full hint. It asks a question rather than giving an answer.

---

## 7. Onboarding Diagnostic

### What It Is
A 2-minute interactive quiz shown **once** on first launch, before Chapter 1.
The result skips the player to the appropriate starting chapter.

### Why It Matters
Players who already know `hjkl` should not be forced through 7 beginner levels to get
to the content they need. The diagnostic removes this friction without removing the
content — they can always go back.

### The Diagnostic Flow

```
┌──────────────────────────────────────────────────────────────┐
│  BEFORE WE BEGIN                                             │
│                                                              │
│  Let's figure out where to start. This takes 2 minutes.     │
│  Answer honestly — you can always replay earlier chapters.   │
│                                                              │
│  Question 1 of 5                                             │
│  ──────────────────────────────────────────────────────      │
│  Have you used vim before?                                   │
│                                                              │
│  A) Never opened it                                          │
│  B) Opened it, panicked, had to Google how to quit           │
│  C) I can navigate and make basic edits                      │
│  D) I use vim regularly                                      │
│  E) I use vim daily and am looking to improve                │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

Questions 2–5 are mini skill checks (interactive, not multiple choice):

- *"Navigate to the word 'fox' in this sentence using a single command."* (tests word motions)
- *"Delete the word under the cursor."* (tests operators)
- *"Replace 'cat' with 'dog' throughout this file using a single command."* (tests substitution)
- *"Record a macro that adds a semicolon to the end of a line, then apply it to 3 lines."* (tests macros)

Each mini-check is a tiny vim session (3 lines, 5 second timeout). Pass = knows the concept.

### Result

```
┌──────────────────────────────────────────────────────────────┐
│  YOUR STARTING POINT                                         │
│                                                              │
│  Based on your answers:                                      │
│                                                              │
│  ✓  Navigation: comfortable with hjkl and word motions      │
│  ✓  Basic operators: knows dw and dd                        │
│  ✗  Substitution: not yet familiar with :s                  │
│  ✗  Macros: not yet encountered                             │
│                                                              │
│  Recommended start: Chapter 4 — The Linguist                │
│  (You can access Chapters 1–3 anytime from Chapter Select)  │
│                                                              │
│  [ Start at Chapter 4 ]    [ Start from Chapter 1 ]         │
└──────────────────────────────────────────────────────────────┘
```

Chapters 1 through the recommended start are pre-unlocked in progress.json.
Stars for skipped chapters are marked with a special `◆` (skipped via diagnostic) indicator.
