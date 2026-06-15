# Vimtasy — Achievement System

## Design Philosophy

Achievements in Vimtasy reward *how* you play, not just *that* you played.
They answer the question: "What does mastery actually look like, beyond completing levels?"

Every achievement falls into one of five motivation types:
- **Milestone** — "I made it here." Celebrates progression. Always attainable.
- **Mastery** — "I did it properly." Rewards efficient, idiomatic play.
- **Style** — "I did it with flair." Rewards specific techniques.
- **Social** — "I engaged with others." Rewards daily challenges, community, sharing.
- **Secret** — "I discovered something." Rewards curiosity and experimentation.

Total: **98 achievements** across 7 categories.

Achievements are never required for progression. They are pure experience layer —
a second dimension of goals for players who want more than just 1 star to move forward.

---

## Achievement Display

Each achievement has:
- `id` — unique slug
- `title` — short (2–4 words), evocative
- `description` — one sentence, states what you did
- `icon` — emoji used in the UI
- `category` — one of: Progression, Mastery, Style, Secret, Endurance
- `secret` — if true, title/description hidden until unlocked (shows "???")
- `xp` — experience points awarded (10 / 25 / 50 / 100)
- `condition` — the trigger definition (see below)

---

## XP & Level System

XP is a secondary gamification layer. Players accumulate XP and have a visible "rank."

| XP Range | Rank Title |
|---|---|
| 0–99 | Newcomer |
| 100–299 | Apprentice |
| 300–599 | Journeyman |
| 600–999 | Adept |
| 1000–1499 | Veteran |
| 1500–2499 | Expert |
| 2500–3999 | Master |
| 4000–5999 | Grandmaster |
| 6000+ | Legend |

Rank is shown on the title screen and chapter select. It has no gameplay effect —
it is purely a reflection of dedication.

---

## Achievement Definitions

### Category: Progression (13 achievements)

These unlock for completing each chapter. Always visible, never secret.

| ID | Icon | Title | Description | XP |
|---|---|---|---|---|
| `ch1-complete` | 🗡 | Survivor | Complete Chapter 1: Survival Mode | 10 |
| `ch2-complete` | 🌿 | The Wanderer | Complete Chapter 2: The Wanderer | 10 |
| `ch3-complete` | ⚔️ | The Blade | Complete Chapter 3: The Blade | 10 |
| `ch4-complete` | 📖 | The Linguist | Complete Chapter 4: The Linguist | 25 |
| `ch5-complete` | 🔍 | The Hunter | Complete Chapter 5: The Hunter | 25 |
| `ch6-complete` | 👁 | The Phantom | Complete Chapter 6: The Phantom | 25 |
| `ch7-complete` | ♟️ | The Tactician | Complete Chapter 7: The Tactician | 25 |
| `ch8-complete` | 📦 | The Archivist | Complete Chapter 8: The Archivist | 50 |
| `ch9-complete` | 🌀 | The Summoner | Complete Chapter 9: The Summoner | 50 |
| `ch10-complete` | 🗺 | The Cartographer | Complete Chapter 10: The Cartographer | 50 |
| `ch11-complete` | 🔮 | The Sage | Complete Chapter 11: The Sage | 50 |
| `ch12-complete` | 👑 | Grandmaster | Complete Chapter 12: The Grandmaster Gauntlet | 100 |
| `ch13-complete` | 🚀 | The Configurer | Complete Chapter 13: Neovim & Distros | 100 |

---

### Category: Mastery (20 achievements)

Reward *how* you complete levels. Visible from the start.

| ID | Icon | Title | Description | XP |
|---|---|---|---|---|
| `first-par` | ⭐ | On Par | Beat par on any level | 10 |
| `under-par-10` | 🎯 | Sharpshooter | Beat par on 10 different levels | 25 |
| `under-par-50` | 🏹 | Precision | Beat par on 50 different levels | 50 |
| `under-par-all` | 💎 | Immaculate | Beat par on every single level | 100 |
| `three-stars-chapter` | ⭐⭐⭐ | Perfectionist | Get 3 stars on all levels in any chapter | 50 |
| `three-stars-all` | 👑 | Ascendant | Get 3 stars on all 128 levels | 100 |
| `no-arrows-chapter` | 🧭 | True Pilgrim | Complete an entire chapter without using arrow keys once | 25 |
| `no-arrows-all` | 🗡 | HJKL Purist | Complete the entire game without ever using arrow keys | 100 |
| `first-boss` | 🐉 | Dragon Slayer | Complete your first boss level | 25 |
| `boss-par` | 🔥 | Boss Killer | Beat par on any boss level | 50 |
| `all-bosses-par` | ⚡ | Unstoppable | Beat par on all boss levels | 100 |
| `first-s-grade` | 🌟 | S-Tier | Achieve an S grade on any level | 25 |
| `s-grade-10` | ✨ | Flowing | Achieve S grade on 10 levels | 50 |
| `s-grade-all` | 🌌 | Transcendent | Achieve S grade on every level | 100 |
| `fast-finish` | ⏱ | Speed of Thought | Complete any level in under 10 seconds (correct result) | 25 |
| `one-shot-5` | 🎲 | First Try | Pass 5 different levels on your very first attempt | 25 |
| `one-shot-25` | 🍀 | Lucky Star | Pass 25 different levels on the first attempt | 50 |
| `chapter-in-one-sit` | 🔥 | Focused | Complete an entire chapter in a single session | 25 |
| `no-hints` | 🧠 | Self-Taught | Complete an entire chapter without viewing a single hint | 25 |
| `no-hints-all` | 🦅 | Eagle Mind | Complete the entire game without ever viewing a hint | 100 |

---

### Category: Style (15 achievements)

Reward using specific vim techniques, not just finishing levels.

| ID | Icon | Title | Description | XP |
|---|---|---|---|---|
| `dot-devotee` | • | The Dot Devotee | Use `.` (repeat) in 20 different levels | 25 |
| `text-obj-all` | 📐 | Linguist's Eye | Use all 11 text object types across the game | 50 |
| `macro-master` | 🌀 | Macro Maestro | Complete any chapter 9 level using a macro that runs ≥ 10 times | 25 |
| `recursive-macro` | ♾️ | Ouroboros | Successfully use a recursive macro | 50 |
| `register-hoarder` | 📦 | Register Hoarder | Use all 26 named registers across a single session | 25 |
| `black-hole` | 🕳 | Into the Void | Use the black hole register `"_` in 5 levels | 10 |
| `system-clipboard` | 📋 | Cross-Portal | Use the system clipboard register (`"+`) in 5 levels | 10 |
| `expression-reg` | 🧮 | The Alchemist | Use the expression register `"=` in any level | 25 |
| `global-cmd` | 🌐 | Global Thinker | Use `:g` to solve 5 different levels | 25 |
| `norm-cmd` | ⚙️ | The Automator | Use `:norm` or `:%norm` in 3 different levels | 25 |
| `jump-pilgrim` | 🧭 | Jump Pilgrim | Use `Ctrl-o`/`Ctrl-i` to navigate 50 total times | 25 |
| `mark-setter` | 📍 | Leave Your Mark | Set marks and jump to them in 10 different levels | 25 |
| `all-visual-modes` | 👁 | Triple Vision | Use all three visual modes (v, V, Ctrl-v) in a single session | 10 |
| `search-master` | 🔍 | The Seeker | Use `/` search in 30 different levels | 25 |
| `ex-power-user` | ⌨️ | Ex Machina | Use 5 different ex commands (`:t`, `:m`, `:sort`, `:g`, `:norm`) in a single session | 50 |

---

### Category: Endurance (12 achievements)

Reward persistence, playtime, and dedication.

| ID | Icon | Title | Description | XP |
|---|---|---|---|---|
| `glutton` | 💀 | Glutton for Punishment | Attempt the same level 10 times before passing | 10 |
| `comeback` | 🔄 | The Comeback | Fail a level 5 times, then beat par on the next attempt | 25 |
| `retry-master` | 🔁 | Never Give Up | Retry any level more than 20 times total | 10 |
| `daily-5` | 📅 | Daily Practice | Complete at least 5 levels on 5 different calendar days | 25 |
| `daily-30` | 🗓 | Committed | Complete at least 5 levels on 30 different calendar days | 100 |
| `total-100` | 💯 | Century | Complete 100 total levels (including retries for stars) | 25 |
| `total-500` | 🏔 | The Long Road | Complete 500 total level sessions | 50 |
| `total-keystrokes-10k` | ⌨️ | Fingersmith | Type 10,000 keystrokes across all sessions | 10 |
| `total-keystrokes-100k` | ⌨️⌨️ | The Scribe | Type 100,000 keystrokes across all sessions | 50 |
| `speed-run` | ⚡ | Speed Run | Complete all 128 core levels in a single speed run session | 100 |
| `speed-run-record` | 🏆 | Record Breaker | Complete the speed run in under 90 minutes | 100 |
| `all-levels-complete` | 🌟 | Complete | Complete every level in the game (all chapters, all levels) | 100 |

---

### Category: Secret (20 achievements)

Hidden until unlocked. Title and description are shown as "???" in the gallery.
The icon is always shown (a silhouette) to signal that a secret exists.

| ID | Icon | True Title | True Description | Trigger | XP |
|---|---|---|---|---|---|
| `hjkl-streak` | 🧭 | Old School | Navigate using only h,j,k,l for an entire level (no w/b/e/f/t) | Complete level using only character motions | 25 |
| `quit-without-saving` | 🚪 | Just Visiting | Exit vim with `:q!` on your very first level attempt | `:q!` on level 1.1 attempt 1 | 10 |
| `undo-redo-undo` | 🔄 | Indecisive | Undo and redo the same change 5 times in a single level | u Ctrl-r u Ctrl-r u in keylog | 10 |
| `type-vimtasy` | ✨ | Fan of the Game | Type the word "vimtasy" during any challenge | literal string in keylog | 25 |
| `escape-100` | 🏃 | Escape Artist | Press Escape 100 times across all sessions | cumulative stat | 10 |
| `dd-danger` | 💣 | Scorched Earth | Delete an entire file with `ggdG` in a level | ggdG in keylog, initial was >5 lines | 10 |
| `perfect-run` | 🌈 | Perfect Run | Complete an entire chapter without a single incorrect submission | no fail states in a chapter | 50 |
| `sub-par-half` | 🚀 | Half-Time | Complete a level in exactly half the par keystrokes | keystrokes == Math.floor(par/2) | 50 |
| `j-spam` | 😅 | Patient Traveler | Press j more than 50 times in a single level | >50 j presses in keylog | 10 |
| `dot-only` | ✦ | One Trick Pony | Solve a level using only `.` after the first change | only `.` + `:wq` after initial keystroke | 50 |
| `macro-recursive-win` | ♾️ | Infinite Loop (Controlled) | Win a level using a macro that calls itself | recursive macro + correct result | 50 |
| `vim-golf-hole-in-one` | ⛳ | Hole in One | Complete any grandmaster level in exactly 1 keystroke over par | keystrokes == par + 1, grade A | 25 |
| `used-ex-in-ch1` | 🤓 | Overachiever | Use an ex command in Chapter 1 before it's taught | `:` in keylog for ch1 levels | 10 |
| `night-owl` | 🦉 | Night Owl | Complete a level between 11pm and 4am local time | system time check | 10 |
| `early-bird` | 🐦 | Early Bird | Complete a level between 5am and 7am local time | system time check | 10 |
| `weekend-warrior` | 🏖 | Weekend Warrior | Complete 20 levels on a Saturday or Sunday | system date check | 25 |
| `search-for-vim` | 🔎 | Meta Search | Search for the word "vim" inside a vim challenge | /vim in keylog | 10 |
| `ex-math` | 🧮 | Expression Master | Use `"=` to compute a mathematical expression and insert it | `"=` followed by digits and operators | 25 |
| `ch13-without-distro` | 🐧 | Purist | Complete Chapter 13 using only base nvim (no distro levels) | complete all non-distro ch13 levels | 50 |
| `full-legend` | 🌌 | Legend | Unlock all other achievements | unlock condition: all others complete | 100 |

---

## Achievement Trigger System

Each achievement has a `condition` object in its definition:

```js
// Type: stat threshold
{ type: 'stat', stat: 'levelsUnderPar', threshold: 10 }

// Type: event
{ type: 'event', event: 'levelComplete', check: (result, progress) => result.stars === 3 }

// Type: keylog pattern
{ type: 'keylog', pattern: /^dG/ }

// Type: chapter complete
{ type: 'chapterComplete', chapter: 1 }

// Type: all levels in chapter 3 stars
{ type: 'allStars', chapter: 3, stars: 3 }

// Type: cumulative across sessions
{ type: 'cumulative', stat: 'totalKeystrokes', threshold: 100000 }
```

The achievement engine runs after every level completion and checks all unearned achievements.
Any newly triggered achievements are returned in the `/api/session/complete` response and
displayed as popups in the browser.

---

---

## Category: Social & Community (10 achievements)

Reward engagement with daily challenges, leaderboards, and community levels.

| ID | Icon | Title | Description | XP |
|---|---|---|---|---|
| `daily-first` | 📅 | Day One | Complete your first daily challenge | 10 |
| `daily-streak-7` | 🔥 | On Fire | Complete the daily challenge 7 days in a row | 25 |
| `daily-streak-30` | 🔥🔥 | Inferno | Complete the daily challenge 30 days in a row | 100 |
| `daily-top-10` | 🏆 | Elite | Finish in the top 10 on any daily challenge leaderboard | 50 |
| `daily-top-1` | 👑 | Champion | Finish #1 on any daily challenge leaderboard | 100 |
| `leaderboard-top-10pct` | 📊 | Rising | Reach the top 10% on any level leaderboard | 25 |
| `community-level-played` | 🌐 | Community Player | Complete a community-created level | 10 |
| `community-level-created` | ✏️ | Level Author | Publish a community level that passes review | 50 |
| `community-level-popular` | ⭐ | Creator | Have a community level reach 100 plays | 100 |
| `profile-shared` | 🔗 | Show Off | Generate and view your shareable profile card | 10 |

---

## Category: Learning Features (8 achievements)

Reward using the game's teaching tools.

| ID | Icon | Title | Description | XP |
|---|---|---|---|---|
| `first-replay` | ▶️ | Student | Watch your first solution replay | 10 |
| `replay-all-ch1` | 📽️ | Film School | Watch the replay for every Chapter 1 level | 25 |
| `sandbox-hour` | 🏗️ | Tinkerer | Spend 60 minutes total in the Sandbox | 25 |
| `sandbox-all-objects` | 🧪 | Experimenter | Use all 11 text object types in a single Sandbox session | 50 |
| `smart-review-complete` | 🧠 | Responsive | Complete a Smart Review session | 10 |
| `smart-review-clear` | ✅ | Clean Slate | Reduce all concept weakness scores below the threshold | 50 |
| `diagnostic-ace` | 🎓 | Already There | Skip to Chapter 7 or higher via the onboarding diagnostic | 25 |
| `no-hints-no-replay` | 🦁 | Iron Mind | Complete any chapter without hints or replays | 50 |

---

## Achievement Popup Queue

Popups slide in from the right. If multiple achievements unlock at once (e.g., completing
Chapter 1 triggers `Survivor` + `first-par` + `one-shot-5`), they queue with 1.5s between
each popup. Clicking the popup skips the delay and shows the next.

All unlocked achievements in a session are also summarized on the score screen under
a collapsible "Achievements Unlocked" section.
