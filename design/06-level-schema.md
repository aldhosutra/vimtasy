# Vimtasy — Level Schema

This document defines the exact shape of a level definition object. Every level in
`src/levels/chapter-XX.js` must conform to this schema. The integrity test suite
validates all 128 levels against it.

---

## Full Level Object Schema

```js
{
  // ─── Identity ──────────────────────────────────────────────────────────────

  id: "3.3",                     // String. "chapter.level". Globally unique.
  chapter: 3,                    // Number. 1–12.
  title: "Operator + Motion",    // String. Short display name.

  // ─── Narrative ─────────────────────────────────────────────────────────────

  story: `
    The ancient scroll is corrupted. The first word of every incantation
    has been ruined. Remove only the bad word — leave everything else.
  `,
  // String. 1–3 sentences. Shown on level intro screen.
  // Keep it short and evocative, not instructional.

  task: "Delete the first word on each of the 3 lines.",
  // String. The explicit instruction the player must complete.
  // This IS instructional — be specific about what to do.

  // ─── Content ───────────────────────────────────────────────────────────────

  initial: `CORRUPTED fire\nCORRUPTED water\nCORRUPTED earth\n`,
  // String. The file content vim opens with.
  // Use \n for line breaks. Must end with a trailing \n.
  // Keep it short enough to fit in a terminal without scrolling (under 20 lines).

  expected: `fire\nwater\nearth\n`,
  // String. The exact expected file content after the player's edits.
  // Either this OR validate() must be provided, not both.

  validate: null,
  // Function | null.
  // Only used when exact match is not appropriate (e.g., "sort these lines").
  // Signature: (actualLines: string[]) => boolean
  // actualLines is the saved file split by \n, trailing empty string removed.
  // Example:
  //   validate: (lines) => lines.every((l, i, a) => i === 0 || a[i-1] <= l)

  // ─── Scoring ───────────────────────────────────────────────────────────────

  par: 9,
  // Number. The minimum keystrokes for a clean idiomatic solution.
  // This is NOT the theoretical minimum. It is the expert's clean solution
  // using the concept this level is teaching.
  // Must be tested by the level author before publishing.

  parSolution: "dw..",
  // String. The sequence of keystrokes that achieves par.
  // Stored for author reference and for automated par verification.
  // NOT shown to the player (use hint for that).

  // ─── Tutorial ──────────────────────────────────────────────────────────────

  tutorial: {
    concept: "Operator + Motion",
    // String. Title of the concept being introduced.
    // A tutorial screen is only shown if this level introduces a NEW concept
    // (i.e., no earlier level in the chapter used the same concept string).

    body: `
In vim, many commands follow this pattern:

    [operator] [motion]

For example:
    dw    delete to start of next word
    d$    delete to end of line
    d0    delete to start of line
    db    delete to start of previous word

The operator (d = delete) applies to everything covered by the motion.

Tip: dw leaves a trailing space. Use daw (delete a word) to also
remove the surrounding whitespace.
    `,
    // String. Multi-line content shown in the tutorial box.
    // Use 4-space indented code examples. Plain text otherwise.
  },
  // tutorial: null means no tutorial screen for this level.

  // ─── Hint ──────────────────────────────────────────────────────────────────

  hint: `Use dw to delete the first word, then . to repeat the deletion
on the remaining lines. Move to each next line with j first.`,
  // String. Shown when the player presses H on the score screen.
  // Always explains the idiomatic solution. Never just restates the task.
  // Written as if explaining to someone who tried and failed.

  // ─── Vimrc Overrides ───────────────────────────────────────────────────────

  vimrcExtra: null,
  // String | null.
  // Extra vimscript appended to the generated vimrc for this level only.
  // Use sparingly — only when a level requires a specific vim setting to work.
  // Example: a level testing `gq` (format) might need textwidth set:
  //   vimrcExtra: "set textwidth=40"

  // ─── Metadata ──────────────────────────────────────────────────────────────

  concepts: ["dw", "d$", "d0", "db", "operator+motion"],
  // String[]. The vim commands or concepts this level practices.
  // Used for future filtering/search features.

  difficulty: "beginner",
  // "beginner" | "intermediate" | "advanced" | "grandmaster"
  // For display and filtering only. Does not affect unlock logic.
}
```

---

## Minimal Valid Level (required fields only)

```js
{
  id: "1.1",
  chapter: 1,
  title: "First Contact",
  story: "The terminal is open. Leave safely.",
  task: "Open vim and quit without making any changes.",
  initial: "This file should not be modified.\n",
  expected: "This file should not be modified.\n",
  par: 2,
  parSolution: ":q\r",
  hint: "In normal mode, type :q and press Enter to quit without saving.",
  concepts: [":q"],
  difficulty: "beginner",
}
```

Optional fields (`tutorial`, `validate`, `vimrcExtra`) default to `null`.

---

## Chapter File Structure

Each `src/levels/chapter-XX.js` exports a single array:

```js
// src/levels/chapter-03.js
export default [
  {
    id: "3.1",
    // ...
  },
  {
    id: "3.2",
    // ...
  },
  // ... all 12 levels
];
```

The index (`src/levels/index.js`) imports and flattens all chapters:

```js
import ch01 from './chapter-01.js';
import ch02 from './chapter-02.js';
// ... etc

export const ALL_LEVELS = [
  ...ch01, ...ch02, ...ch03, ...ch04,
  ...ch05, ...ch06, ...ch07, ...ch08,
  ...ch09, ...ch10, ...ch11, ...ch12,
];

export function getLevel(id) {
  return ALL_LEVELS.find(l => l.id === id);
}

export function getChapter(num) {
  return ALL_LEVELS.filter(l => l.chapter === num);
}
```

---

## Writing Good `initial` Content

**Do:**
- Keep it under 20 lines so it fits in a standard terminal without scrolling
- Make the target location visually obvious
- Use realistic-looking content (code, prose, data) not "AAA BBB CCC"
- Add a comment line above the task zone for context in code-based levels

**Don't:**
- Use non-ASCII characters unless the level specifically tests multi-byte handling
- Use tab characters (use spaces — tabs behave differently across vimrc configs)
- Leave trailing spaces unless the level is specifically about trailing space handling

---

## Writing Good `par` Values

Par is the keystroke count for the clean idiomatic solution using the concept being taught.

To set par:
1. Open the challenge file manually in vim (using the game's vimrc)
2. Solve it using the target command sequence
3. Count every keystroke (including `<Esc>`, `<CR>`, `:`)
4. Record the solution in `parSolution`
5. Set `par` to that count

Example counting for `"3.3"` with solution `dw..`:
- `d` → 1
- `w` → 2
- `j` → 3 (move to line 2)
- `.` → 4
- `j` → 5 (move to line 3)
- `.` → 6
- `:wq` + `<CR>` → 9

Par: 9. `parSolution: "dw.j.j.:wq\r"`

Note: `:wq<CR>` is always included in par since the player must save and quit.
That's 4 keystrokes (`:`, `w`, `q`, `Enter`). All par values should be calculated
including the exit sequence.

---

## `validate` Function Examples

Use `validate` instead of `expected` when the correct answer has multiple valid forms.

### Lines must be sorted
```js
validate: (lines) => {
  const sorted = [...lines].sort();
  return lines.every((l, i) => l === sorted[i]);
}
```

### All occurrences of "foo" replaced with "bar"
```js
validate: (lines) => {
  return lines.every(l => !l.includes('foo'));
}
```

### Exactly N lines remain
```js
validate: (lines) => lines.length === 5,
```

### Lines match a pattern
```js
validate: (lines) => lines.every(l => /^\d+\. /.test(l)),
```

---

## Level Integrity Checklist (for level authors)

Before committing a new level, verify:

- [ ] `id` is unique across all chapters
- [ ] `par` was tested by playing the level with `parSolution`
- [ ] `initial` ends with `\n`
- [ ] `expected` ends with `\n` (if using exact match)
- [ ] `hint` explains the idiomatic command, not just the task
- [ ] `story` is ≤ 3 sentences and thematic
- [ ] `task` is unambiguous — one clear thing to do
- [ ] `tutorial` is provided if this is the first level for a new `concept` string
- [ ] The level can be completed in under 2 minutes by a player who knows the concept
- [ ] The challenge file fits in 80×24 without scrolling
