# Vimtasy — Full Curriculum

## Structure

Each chapter has:
- A **narrative arc** — a throughline story told in 2–3 sentences per level and a chapter hook
- **Regular levels** — focused on one concept, short (< 2 min to solve)
- **A boss level** — the final level of each chapter, multi-part, no hints, higher par
- **Rich content** — challenge text uses thematic, realistic material (code, prose, data)
  not meaningless placeholder text like "AAA BBB CCC"

---

## Chapter 1: Survival Mode
*You wake inside an ancient terminal. The connection is unstable. You have minutes before it
closes forever — learn to act, or be trapped.*

**Concepts:** modes, opening, quitting, inserting, saving

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 1.1 | First Contact | *The terminal blinks at you. One wrong move and the session is gone.* | `:q`, `:q!` | 2 |
| 1.2 | The Four Realms | *The terminal has four states. A wanderer who mistakes one for another is lost.* | Normal / Insert / Visual / Command mode | — |
| 1.3 | Leave a Mark | *The archivist left a record unfinished. Complete it before the seal closes.* | `i`, `a`, `o` | 5 |
| 1.4 | End of the Line | *The edge of the scroll is empty. The last word must go there — and the first.* | `A`, `I`, `O` | 6 |
| 1.5 | The Scroll Keeper | *This document must be preserved. Nothing must be lost. Save it correctly.* | `:w`, `ZZ`, `:x` | 4 |
| 1.6 | Emergency Exit | *You made an error. The record is corrupted. Undo it before it's sealed.* | `u`, `:q!` | 3 |
| 1.7 | BOSS: The Awakening | *Three messages, each incomplete, each in a different state. You must finish them all and seal the scroll.* | All ch1 concepts | 18 |

---

## Chapter 2: The Wanderer
*You have left the terminal. The forest stretches in every direction. A ranger who walks one
step at a time will be dead before dawn. Learn to move — or become prey.*

**Concepts:** all movement — characters, words, lines, file, screen, find-on-line

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 2.1 | Four Directions | *The beast is one step away in every direction. Move precisely.* | `h j k l` | 5 |
| 2.2 | No Arrows | *The wind spirit has stolen your arrow keys. Navigate with what remains.* | `hjkl` only (arrows blocked) | 6 |
| 2.3 | Word Leap | *The stepping stones across the river are words. Jump them.* | `w`, `b`, `e` | 4 |
| 2.4 | WORD Leap | *These stones are larger — each spans a full WORD, whitespace to whitespace.* | `W`, `B`, `E` | 4 |
| 2.5 | End Back | *Trace your steps to the end of the last stone you crossed.* | `ge`, `gE` | 4 |
| 2.6 | Edge of the World | *The world has edges. Learn where each line begins and ends.* | `0`, `^`, `$` | 3 |
| 2.7 | The Long Journey | *The manuscript spans a thousand lines. You must reach the first, the last, and the forty-second.* | `gg`, `G`, `:N` | 5 |
| 2.8 | Half Steps | *The mountain is tall. Climb in half-strides.* | `Ctrl-d`, `Ctrl-u` | 4 |
| 2.9 | Full Scroll | *Descend the cliff face in full leaps.* | `Ctrl-f`, `Ctrl-b` | 4 |
| 2.10 | Screen Anchors | *Fix your gaze to the top, middle, and bottom of your view.* | `H`, `M`, `L` | 3 |
| 2.11 | Reframe | *The world shifts around you, not the other way. Center yourself.* | `zt`, `zz`, `zb` | 3 |
| 2.12 | The Seeker | *The rune is somewhere on this line. Find it.* | `f`, `F`, `t`, `T` | 3 |
| 2.13 | Again | *The rune repeats. Follow it — and backtrack.* | `;`, `,` | 3 |
| 2.14 | BOSS: The Cartographer's Trial | *A map of the realm, scattered and mis-ordered. Navigate to each landmark in sequence without retracing a step.* | All ch2 concepts | 28 |

---

## Chapter 3: The Blade
*You have found the armory. The weapons are simple but exact — a cut in the wrong place is
irreversible. Learn to strike with precision, or destroy what you sought to forge.*

**Concepts:** delete, change, yank, put, undo, repeat

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 3.1 | Single Cut | *One corrupted rune. Remove only the rune, nothing more.* | `x`, `X` | 3 |
| 3.2 | Line Eraser | *The entire incantation is wrong. Strike the whole line.* | `dd`, `D` | 4 |
| 3.3 | Operator + Motion | *"CORRUPTED" precedes every spell. Delete the first word from each line.* | `dw`, `d$`, `d0` | 9 |
| 3.4 | The Transformer | *The spell's name has changed. Transform each one without leaving insert mode unnecessarily.* | `cw`, `cc`, `C` | 8 |
| 3.5 | The Copier | *The ritual phrase must appear three times. Copy it — don't retype it.* | `yy`, `yw`, `y$` | 6 |
| 3.6 | Paste Master | *The fragment belongs before the incantation, not after.* | `p`, `P` | 5 |
| 3.7 | Time Rewind | *You struck too deep. The damage must be undone — and then redone.* | `u`, `Ctrl-r` | 4 |
| 3.8 | Line Undo | *Every change on this line must be erased. The line itself remains.* | `U` | 3 |
| 3.9 | The Dot | *The same cut, ten times. Make it once — then repeat.* | `.` | 6 |
| 3.10 | Dot Formula | *Fifteen list items each have a prefix that must be removed. One change, then a pattern.* | `.` + motion, at scale | 8 |
| 3.11 | Tilde | *The scribe wrote in the wrong case. Every word must be toggled.* | `~`, `gU`, `gu` | 6 |
| 3.12 | BOSS: The Forge | *Raw ore. The forgemaster demands: remove all comments, capitalize every function name, reorder the sections. The blade does not rest until the file is perfect.* | All ch3 concepts | 24 |

---

## Chapter 4: The Linguist
*Language has structure invisible to the untrained eye. A word is not just characters — it
has an inner meaning and an outer form. The linguist cuts by concept, not by character.*

**Concepts:** text objects — word, sentence, paragraph, brackets, quotes, tags

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 4.1 | Inner Word | *The cursed word lives within whitespace. Remove the word, spare the space — then remove both.* | `iw`, `aw` | 4 |
| 4.2 | Inner Sentence | *The false prophecy is one sentence. Excise it entirely.* | `is`, `as` | 3 |
| 4.3 | Inner Paragraph | *The corrupted stanza must go. Touch nothing before or after.* | `ip`, `ap` | 3 |
| 4.4 | Round Brackets | *The arguments are wrong. Change what's inside the parentheses.* | `i(`, `a(` | 5 |
| 4.5 | Square Brackets | *The index is wrong. Delete the entire bracket expression.* | `i[`, `a[` | 4 |
| 4.6 | Curly Braces | *The function body must be replaced. Change everything inside the braces.* | `i{`, `a{` | 5 |
| 4.7 | Angle Brackets | *The type parameter is outdated. Change the generic.* | `i<`, `a<` | 4 |
| 4.8 | Double Quotes | *The string value is wrong. Change what's inside without touching the quotes.* | `i"`, `a"` | 5 |
| 4.9 | Single Quotes | *Same, but single-quoted. The linguist adapts.* | `i'`, `a'` | 5 |
| 4.10 | Backticks | *Template literal, wrong expression. Edit inside the ticks.* | `i\``, `a\`` | 4 |
| 4.11 | HTML Tags | *The ancient markup. The tag content is wrong; the tags themselves are sacred.* | `it`, `at` | 5 |
| 4.12 | BOSS: The Codex | *A full source file. Every wrong argument, every misquoted string, every incorrect tag — fix them all. The linguist sees structure where others see chaos.* | All text objects | 32 |

---

## Chapter 5: The Hunter
*Your quarry is hidden in the text. It moves, it repeats, it hides in plain sight.
You must track it, corner it, and change it — every last occurrence.*

**Concepts:** search forward/backward, star search, substitution, global command

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 5.1 | The Trail | *The rune appears somewhere in this scroll. Find it.* | `/pattern`, `?pattern` | 4 |
| 5.2 | Next and Back | *The rune appears many times. Jump between each.* | `n`, `N` | 4 |
| 5.3 | Word Under Cursor | *Your blade rests on the mark. Call its kin.* | `*`, `#` | 3 |
| 5.4 | Search + Operate | *Delete everything from here to the first occurrence of the barrier word.* | `d/word`, `c/word` | 5 |
| 5.5 | One Replacement | *This line has one error. Replace the wrong word.* | `:s/old/new/` | 6 |
| 5.6 | All Replacements | *The wrong name appears everywhere. Replace it throughout the scroll.* | `:%s/old/new/g` | 8 |
| 5.7 | Confirm Mode | *The replacement is dangerous. Approve each one before striking.* | `:%s/old/new/gc` | 9 |
| 5.8 | Regex Basics | *The pattern is not a fixed word — it is a shape. Match the shape.* | `:s` with `.`, `*`, `^`, `$` | 8 |
| 5.9 | Capture Groups | *The name and title are reversed in every line. Swap them without retyping.* | `:s` with `\(\)`, `\1` | 10 |
| 5.10 | Global Command | *Every line that begins with a comment mark must be purged.* | `:g/pattern/d` | 6 |
| 5.11 | Inverse Global | *Keep only the lines that contain the keyword. Delete all others.* | `:v/pattern/d` | 6 |
| 5.12 | BOSS: The Purge | *A log file, 80 lines. Extract only the ERROR entries, strip their timestamps, replace the service names with canonical codes. One file in, one file out.* | All ch5 concepts | 20 |

---

## Chapter 6: The Phantom
*The phantom does not strike blindly. It selects its target — precisely, visually — then
acts. Sometimes seeing is the first step to cutting.*

**Concepts:** visual character, visual line, visual block, operating on selections

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 6.1 | Character Select | *Select the phrase — not the sentence, not the word. Exactly the phrase.* | `v` + motion | 5 |
| 6.2 | Line Select | *These three lines are the curse. Select and delete them as one.* | `V` + motion | 4 |
| 6.3 | Block Select | *The third column of this table is wrong. Select the column.* | `Ctrl-v` | 6 |
| 6.4 | Visual Delete | *Select the target. Erase it.* | `v` + `d` | 5 |
| 6.5 | Visual Change | *Select the value. Replace it with the correct one.* | `v` + `c` | 6 |
| 6.6 | Visual Yank | *Copy this paragraph to the buffer. Leave it intact.* | `v` + `y` | 5 |
| 6.7 | Visual Indent | *These four lines belong inside the function. Indent them.* | `V` + `>` | 4 |
| 6.8 | Visual Case | *The title must be ALL CAPS. The subtitle must be all lowercase.* | `v` + `gU`, `gu` | 6 |
| 6.9 | Block Insert | *Add `//` to the beginning of every line in this block simultaneously.* | `Ctrl-v` + `I` | 5 |
| 6.10 | Block Append | *Every line in this table needs a semicolon at the end.* | `Ctrl-v` + `A` | 5 |
| 6.11 | Block Replace | *The padding character in this table is wrong. Replace every instance in the block.* | `Ctrl-v` + `r` | 4 |
| 6.12 | BOSS: The Specter's Canvas | *A multi-section document. Each section requires a different visual mode operation. The phantom strikes each with a different weapon.* | All visual modes | 28 |

---

## Chapter 7: The Tactician
*Brute force has limits. Leverage does not. One well-placed command, counted and aimed,
accomplishes what a hundred blind strikes cannot.*

**Concepts:** counts, count + operator + motion, the dot formula at scale

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 7.1 | Multiply Motion | *Move seven words forward. Move three lines down. Arrive in one command each.* | `3w`, `5j`, `10l` | 5 |
| 7.2 | Multiply Delete | *Delete the next three lines. Delete the next five words. Count, then strike.* | `3dd`, `5dw` | 5 |
| 7.3 | Multiply Change | *Three words, wrong. One count-change command replaces them all.* | `3cw`, `2cc` | 5 |
| 7.4 | Numbered Jump | *The instruction is on line 42. The result belongs on line 97. Go there.* | `42G`, `:97` | 4 |
| 7.5 | Efficiency Test | *Six different targets. Each yields to a single operator+text-object. Achieve par on all.* | Operators + text objects | 12 |
| 7.6 | Dot at Scale | *Twenty items in a list each have a stray prefix. One change, then nineteen repetitions.* | `.` at scale | 8 |
| 7.7 | The Combo | *Delete 3 inner words, change 2 sentences, yank a paragraph. No line wasted.* | Count + text object combinations | 10 |
| 7.8 | Precision Strike | *Replace this rectangular block of spaces without entering visual mode.* | Count operators avoiding visual mode | 8 |
| 7.9 | BOSS: The War Council | *A battle plan with ten sections, each requiring a different counted command. Execute the plan precisely.* | All ch7 concepts | 30 |

---

## Chapter 8: The Archivist
*Nothing is lost in the archive. Every deletion is preserved. Every name has a register.
The archivist does not retype — they retrieve.*

**Concepts:** named registers, numbered registers, special registers, black hole, expression

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 8.1 | The Clipboard | *Yank the incantation into register `a`. Paste it below.* | `"ay`, `"ap` | 5 |
| 8.2 | Multi-Register | *The first fragment belongs in register `a`, the second in `b`. Retrieve them in reverse.* | Multiple named registers | 8 |
| 8.3 | Numbered Registers | *You deleted the line three changes ago. Retrieve it from history.* | `"1p` through `"9p` | 5 |
| 8.4 | Append Register | *Collect the scattered keywords into one register without overwriting earlier ones.* | `"Ay` (capital = append) | 6 |
| 8.5 | Expression Register | *Insert the result of `42 * 7` at the cursor without leaving vim.* | `"=` | 6 |
| 8.6 | The Void | *Delete these three lines, but do not disturb the yank register. The phrase you yanked must survive.* | `"_d`, `"_c` | 7 |
| 8.7 | System Clipboard | *Yank this function signature to the OS clipboard. Then paste it below from the clipboard.* | `"+y`, `"+p` | 6 |
| 8.8 | Read-Only Registers | *What file is open? What was the last search? What command did you run? Read the registers.* | `".`, `"%`, `":`, `"/` | 6 |
| 8.9 | Swap Without Temp | *The two words are in the wrong order. Swap them using registers — no temp variable.* | Register-based swap | 9 |
| 8.10 | BOSS: The Vault | *An archive file with ten retrieval tasks. Each requires a different register type. The archivist retrieves exactly what was asked, nothing more.* | All register types | 35 |

---

## Chapter 9: The Summoner
*Once is luck. Twice is skill. A thousand times is a macro. The summoner does not repeat
the incantation — they record it once and unleash it on the world.*

**Concepts:** record macro, play macro, count macros, recursive macros, editing macros

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 9.1 | First Spell | *Record the incantation. Play it back exactly once.* | `qq`, `@q`, `@@` | 8 |
| 9.2 | Macro on Repeat | *Play the incantation twenty times. With one command.* | `20@q` | 5 |
| 9.3 | Line Transformer | *Twenty lines of raw data. The macro transforms one — repeat it for all.* | macro per line, CSV data | 10 |
| 9.4 | Until the End | *Run the macro until the buffer runs out. Stop naturally.* | Macro that terminates at EOF | 8 |
| 9.5 | Recursive Macro | *The spell calls itself. It runs until the scroll is complete.* | `@q` inside `q` | 12 |
| 9.6 | Two-Spell Combo | *Register `a` summons. Register `b` dismisses. They alternate across the file.* | Two-macro interaction | 14 |
| 9.7 | Edit the Spell | *The macro has an error. Paste it, correct it, put it back. Do not re-record.* | Paste register, edit, yank back | 10 |
| 9.8 | Macro + Counter | *Add a line number prefix to each of fifty lines. The number must increment.* | `Ctrl-a`/`Ctrl-x` in macro | 12 |
| 9.9 | Data Pipeline | *A structured CSV. Macro + `:g` + `:norm` transforms it into SQL INSERT statements.* | Macro + ex commands | 16 |
| 9.10 | BOSS: The Grand Summoning | *A 60-line data file of raw records. Transform them into a formatted report. Target: one macro, ≤ 20 total keystrokes outside the recording.* | Full macro mastery | 25 |

---

## Chapter 10: The Cartographer
*A mapmaker never forgets where they have been. The cartographer plants marks, traces
paths, and returns to any point in the journey without hesitation.*

**Concepts:** local marks, global marks, jump list, change list

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 10.1 | Drop a Pin | *Mark this position. Leave. Return to the exact character.* | `ma`, `` `a `` | 4 |
| 10.2 | Return Trip | *Mark the line. Return to the line — not the character, the line.* | `'a` vs `` `a `` | 5 |
| 10.3 | Cross-File Mark | *Plant a global mark in this file. The game will navigate away — return to your mark.* | `mA` (capital) | 6 |
| 10.4 | Special Marks | *Return to where the last yank began. Return to where the last change ended.* | `` `[ ``, `` `] ``, `` `. `` | 6 |
| 10.5 | Last Insert | *Return to where you last left insert mode.* | `` `^ `` | 4 |
| 10.6 | Jump Back | *Navigate forward through three sections. Then retrace every step.* | `Ctrl-o`, `Ctrl-i` | 8 |
| 10.7 | Change List | *Five edits at different locations. Navigate back to the third-most-recent change.* | `g;`, `g,` | 6 |
| 10.8 | Mark + Operate | *Mark the start of the block. Move to the end. Delete from cursor back to the mark.* | `d\`a`, `y'a` | 7 |
| 10.9 | BOSS: The Grand Map | *A large file with ten landmarks. Navigate to each in the specified sequence, make the required edit at each, then return to the origin — without scrolling blindly.* | All marks + jumps | 30 |

---

## Chapter 11: The Sage
*The sage speaks one line and moves mountains. A single ex command can do what a thousand
keystrokes cannot. The sage does not edit — they command.*

**Concepts:** ex ranges, :copy, :move, :sort, :read, :write, :normal, :global chains

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 11.1 | Line Ranges | *Delete lines 5 through 12. Then delete from here to the end.* | `:1,5d`, `:.,$d`, `:%d` | 6 |
| 11.2 | Copy Lines | *The ritual phrase on line 3 must appear again at the bottom of the scroll.* | `:t` (`:copy`) | 5 |
| 11.3 | Move Lines | *The preamble belongs at the end. The conclusion belongs at the top.* | `:m` (`:move`) | 6 |
| 11.4 | Sort | *The list is unordered. Sort it. Then sort it in reverse. Then remove duplicates.* | `:sort`, `:sort!`, `:sort u` | 8 |
| 11.5 | Read File | *The template file must be inserted at the cursor position.* | `:r filename` | 5 |
| 11.6 | Write Range | *Extract lines 10–20 into a separate file without destroying this one.* | `:10,20w newfile.txt` | 7 |
| 11.7 | Normal from Ex | *Add a semicolon to the end of every line in the file. With one command.* | `:%norm A;` | 5 |
| 11.8 | Global + Ex | *Copy every line containing "EXPORT" to the end of the file.* | `:g/EXPORT/:t$` | 8 |
| 11.9 | Global + Sub | *In every line that begins with "ERROR:", replace "null" with "undefined".* | `:g/ERROR/s/null/undefined/g` | 9 |
| 11.10 | Chained Ex | *Five ex commands, sequenced. Each step depends on the last.* | Multi-step ex pipeline | 14 |
| 11.11 | BOSS: The Sage's Decree | *A 100-line configuration file. Transform it to a new format in 5 ex commands or fewer. The sage does not struggle.* | Full ex mastery | 20 |

---

## Chapter 12: The Navigator's Workshop
*You have mastered the word, the line, the file. But vim is not one window — it is many.
The workshop holds multiple workbenches. Learn to move between them, or work blind.*

**Concepts:** window splits, buffer management, tab pages, file navigation

| # | Level Title | Flavor | Primary Concept | Par |
|---|---|---|---|---|
| 12.1 | Split the World | *Two scrolls, side by side. Open both.* | `:sp`, `:vsp` | 5 |
| 12.2 | Walk Between Worlds | *You must move between the two panes without the mouse.* | `Ctrl-w h/j/k/l` | 4 |
| 12.3 | Resize the Panes | *The left pane is too small to read. Widen it.* | `Ctrl-w >`, `Ctrl-w <`, `Ctrl-w =` | 5 |
| 12.4 | The Buffer Pile | *Five files are open, but not visible. Navigate between them.* | `:ls`, `:bn`, `:bp`, `:b N` | 6 |
| 12.5 | Open and Close | *Open a new file into the current window without closing the old one.* | `:e filename`, `:bd` | 5 |
| 12.6 | Copy Across Panes | *Yank a line from the left pane. Paste it into the right.* | Split + yank + `Ctrl-w` + paste | 9 |
| 12.7 | Tab Pages | *Each task lives on its own tab. Navigate between them, close the right one.* | `:tabnew`, `gt`, `gT`, `:tabclose` | 6 |
| 12.8 | The Alt File | *The file you were in before — jump back to it instantly.* | `Ctrl-^` (alternate file) | 3 |
| 12.9 | Move the Split | *The horizontal split would work better as vertical. Rotate the layout.* | `Ctrl-w H/J/K/L` | 4 |
| 12.10 | Close Without Quit | *Close this window without closing vim. Only this window.* | `Ctrl-w c`, `:close` | 3 |
| 12.11 | Only | *Keep only this window. Close all others.* | `Ctrl-w o`, `:only` | 3 |
| 12.12 | BOSS: The Workshop | *Three files, two splits, one tab per task. Navigate and edit all three without closing vim. The craftsman manages many workbenches at once.* | All ch12 concepts | 28 |

---

## Chapter 13: The Grandmaster Gauntlet
*There are no more lessons. No hints. No tutorials. There is only speed, precision,
and the depth of what you have earned. Welcome to the gauntlet.*

**Concepts:** No new concepts — pure application at maximum efficiency

| # | Level Title | Scenario | Par |
|---|---|---|---|
| 12.1 | JSON Sculptor | Reformat a JSON blob (flat) into a nested schema | 22 |
| 12.2 | The Refactor | Rename a variable in 30 locations, update its type annotations | 12 |
| 12.3 | CSV to SQL | Transform 20 rows of CSV into INSERT statements | 18 |
| 12.4 | Function Inversion | Swap argument order in 15 function calls of varying whitespace | 14 |
| 12.5 | Comment Sweep | Remove all inline comments from a Python file (regex, global cmd) | 8 |
| 12.6 | Markdown to HTML | Convert a markdown list (nested) to HTML `<ul><li>` structure | 20 |
| 12.7 | Log Extractor | Extract ERROR lines, strip timestamps, deduplicate | 16 |
| 12.8 | Duplicate Buster | Remove all duplicate lines, preserve original order | 10 |
| 12.9 | Align Columns | Align a 10-column space-separated table using spaces only | 24 |
| 13.10 | BOSS: The Final Scroll | Multi-part transformation requiring all 12 chapter skill domains. | 30 |

---

## Chapter 14: Neovim & Distros
*The journey does not end with vim. The next frontier is Neovim — and the ecosystem
of distros, plugins, and tools that the community has built around it.*

See `09-neovim-distros.md` for the full chapter 14 design.

20 levels across 6 sections: Neovim Base, LazyVim, AstroNvim, NvChad, Kickstart.nvim,
and Universal Neovim Skills.

---

## Curriculum Summary

| Chapter | Title | Concept Domain | Levels |
|---|---|---|---|
| 1 | Survival Mode | Modes & Basics | 7 |
| 2 | The Wanderer | Navigation | 14 |
| 3 | The Blade | Operators | 12 |
| 4 | The Linguist | Text Objects | 12 |
| 5 | The Hunter | Search & Substitute | 12 |
| 6 | The Phantom | Visual Mode | 12 |
| 7 | The Tactician | Counts & Combinations | 9 |
| 8 | The Archivist | Registers | 10 |
| 9 | The Summoner | Macros | 10 |
| 10 | The Cartographer | Marks & Jumps | 9 |
| 11 | The Sage | Ex Commands | 11 |
| 12 | The Navigator's Workshop | Splits, Buffers & Tabs | 12 |
| 13 | The Grandmaster | Gauntlet | 10 |
| 14 | Neovim & Distros | Neovim Ecosystem | 20 |
| **Total** | | | **160 levels** |

### Boss Levels (one per chapter 1–13)
Each chapter's last level is a boss: longer, multi-part, no hints, higher par.
Boss levels unlock after completing all regular levels in that chapter.
