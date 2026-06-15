# Vimtasy — Social & Community Features

These features give Vimtasy a life beyond solo play. They create reasons to return,
people to compete with, and a community that grows the game's content organically.

---

## 1. Daily Challenge

### What It Is
Every day at midnight UTC, a new challenge appears on the main menu. It's the same
challenge for every player in the world. Players have 24 hours to submit their
best keystroke count. A daily leaderboard shows how you rank.

### Why It Matters
The daily challenge is the single most powerful engagement driver in the game. It creates:
- A daily ritual: players return because *today's challenge is different from yesterday's*
- A social moment: "have you done today's daily?" becomes a natural conversation
- A community signal: what the top scores look like is public, inspiring

### Interface

**Main menu** — a permanent slot below Continue:

```
  ▶  Continue          (Ch 4, Level 3)
     Daily Challenge   ★ NEW  ·  Operator + Motion  ·  ends in 18h
     Chapter Select
     ...
```

**Daily challenge screen:**

```
┌──────────────────────────────────────────────────────────────┐
│  DAILY CHALLENGE                          June 14, 2025      │
│  "The Morning Scroll"                                        │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  Concept: Operator + Motion                                  │
│  Par: 9 keystrokes                                           │
│                                                              │
│  BEFORE                     AFTER                           │
│  ──────────────────         ──────────────────              │
│  CORRUPTED fire             fire                            │
│  CORRUPTED water            water                           │
│  CORRUPTED earth            earth                           │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│  YOUR BEST TODAY:  –           GLOBAL BEST:  5               │
│  YOUR RANK:        –           PLAYERS TODAY: 1,204          │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  #  │ Player        │ Keystrokes │ Time   │ Grade  │  │   │
│  │  1  │ kanzure       │     5      │  0:08  │  S     │  │   │
│  │  2  │ theopaulson   │     6      │  0:11  │  S     │  │   │
│  │  3  │ vim_enjoyer   │     7      │  0:14  │  A     │  │   │
│  │  …  │ …             │     …      │  …     │  …     │  │   │
│  │ 847 │ you           │     –      │   –    │   –    │  │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  [ Start Challenge ]       [ View Full Leaderboard ]         │
└──────────────────────────────────────────────────────────────┘
```

### How Challenges Are Chosen

Daily challenges are curated from a pool of existing levels (chapters 1–12) that:
- Have a well-tested par
- Are self-contained (no multi-file requirements)
- Represent a variety of concepts across the week

A 7-day challenge calendar is authored in advance. The backend serves the correct
challenge based on UTC date. The calendar repeats with variation every 28 days.

### Leaderboard Privacy

By default, players are listed as `Player#12345` (anonymous).
To appear by name, players must opt in by setting a display name in Options.
No account required — the display name is stored in `progress.json` and sent
with score submissions.

### Technical Implementation

- Scores submit to a cloud endpoint (`POST https://api.vimtasy.dev/daily/:date`)
- The endpoint is optional — if offline, the daily challenge works but doesn't submit score
- Local best is always saved regardless of connectivity
- Server stores: displayName, keystrokes, grade, time, date — nothing else
- Scores are immutable once submitted (no re-submission to prevent grinding for rank)
- The best score of the day counts (first submission, since re-submission is blocked, one try)
  Wait — actually allow multiple attempts but only the best keystroke count counts for rank
  (this is more fair — people learn from failed attempts)

---

## 2. Global Leaderboards

### What It Is
For every level in the game (not just dailies), there is a global leaderboard showing
the best keystroke counts from all players who have submitted scores.

### Interface — Level Select Enhancement

On the level select screen, each completed level shows a community percentile:

```
│ ★★☆ │ 3.3 Operator+Motion │ ✓ done │ best: 9k │ par: 9k │ top 34% │
```

On the level intro screen, a panel shows:

```
│  Par:        9 keystrokes                                   │
│  Your best:  9 keystrokes  (Grade: S)                       │
│  World best: 4 keystrokes                                   │
│  Top 10%:    7 keystrokes                                   │
│  Top 25%:    8 keystrokes                                   │
│  Your rank:  top 34%  (1,204 of 3,571 players)              │
```

### Leaderboard Page

Accessible from the level select screen via a "Leaderboard" button:

```
┌───────────────────────────────────────────────────────────────┐
│  LEADERBOARD  ·  3.3  Operator + Motion          ← Back       │
├───────────────────────────────────────────────────────────────┤
│  Filter:  [ All time ▼ ]  [ All players ▼ ]                  │
├────┬─────────────────┬────────────────┬────────┬─────────────┤
│  # │  Player         │  Keystrokes    │  Grade │  Date       │
├────┼─────────────────┼────────────────┼────────┼─────────────┤
│  1 │  kanzure        │      4         │   S    │  Feb 3      │
│  2 │  theopaulson    │      5         │   S    │  Mar 12     │
│  3 │  vim_enjoyer    │      6         │   S    │  Jan 28     │
│ .. │  ...            │     ...        │  ...   │  ...        │
│847 │  ▶ you          │      9         │   S    │  Jun 14     │
└────┴─────────────────┴────────────────┴────────┴─────────────┘
│  Showing 1–20 of 3,571   [ < Prev ]  [ Next > ]              │
└───────────────────────────────────────────────────────────────┘
```

The player's own row is always visible (pinned) regardless of pagination.

### Score Submission

Scores submit automatically on level completion (if online). No opt-in required — but
an anonymous ID is used unless the player sets a display name. Score submission is
fire-and-forget: the game doesn't wait for the server response to show the score screen.

---

## 3. Community Level Creator

### What It Is
A web-based level editor that lets any player create, test, and publish their own
Vimtasy levels. Published levels appear in a community chapter, browseable in-game.

### Why It Matters
The 148 official levels are finite. The community level creator makes the game
grow forever. Players create levels for their specific workflows — Python refactoring,
Go struct editing, Lua configuration — that the core team could never cover.

### Level Creator Interface

Accessible at `http://localhost:3000/create` (also at `vimtasy.dev/create` online).

```
┌──────────────────────────────────────────────────────────────────┐
│  LEVEL CREATOR                                    [Preview] [Publish] │
├───────────────────────┬──────────────────────────────────────────┤
│  METADATA             │  BEFORE (initial file content)           │
│  ───────────────────  │  ──────────────────────────────────────  │
│  Title:               │  ┌────────────────────────────────────┐  │
│  [Operator Challenge] │  │CORRUPTED fire                      │  │
│                       │  │CORRUPTED water                     │  │
│  Story:               │  │CORRUPTED earth                     │  │
│  [The scroll...]      │  │                                    │  │
│                       │  └────────────────────────────────────┘  │
│  Task:                │                                          │
│  [Delete the first    │  AFTER (expected result)                 │
│   word on each line]  │  ──────────────────────────────────────  │
│                       │  ┌────────────────────────────────────┐  │
│  Concepts:            │  │fire                                │  │
│  [dw] [.] [+add]      │  │water                               │  │
│                       │  │earth                               │  │
│  Difficulty:          │  │                                    │  │
│  [Beginner ▼]         │  └────────────────────────────────────┘  │
│                       │                                          │
│  Par: [9] keystrokes  │  HINT                                    │
│  (test to verify)     │  [Use dw to delete the first word, ...]  │
│                       │                                          │
│  Nudge:               │  NUDGE                                   │
│  [What command...]    │  [What command deletes a word from...]   │
│                       │                                          │
├───────────────────────┴──────────────────────────────────────────┤
│  [ Test Play ]   — opens a real vim challenge with your level    │
│  [ Verify Par ]  — runs parSolution, confirms it passes          │
│  [ Publish ]     — submits for community review                  │
└──────────────────────────────────────────────────────────────────┘
```

### Creator Workflow

1. Author fills in metadata, before content, and after content
2. **Test Play** — opens the actual challenge in vim so the author can verify it's solvable
3. Author records their solution and sets par
4. **Verify Par** — the system runs the parSolution string, confirms it produces the expected output
5. **Publish** — submits to the server with a pending status

### Community Moderation

Published levels go through a lightweight review:
- Automated check: parSolution valid, before/after non-empty, hint non-empty
- Community upvote/downvote after publish
- Levels with >10 upvotes and <2 downvotes auto-approve into the community chapter
- Flagging mechanism for inappropriate content
- No human moderators required for v1 — community votes are the moderation

### In-Game Community Chapter

The community chapter appears in Chapter Select as:

```
  ┌───────────────────────────────────────────────────────────────┐
  │  🌐  Community Levels                                         │
  │  1,847 levels from the Vimtasy community                      │
  │  Sort by: [ Most Played ▼ ]  Filter: [ All concepts ▼ ]      │
  └───────────────────────────────────────────────────────────────┘
```

Community levels support the same star/scoring/replay system as official levels.
They are excluded from the speed run mode.

---

## 4. Shareable Profile Card

### What It Is
A generated image (PNG/SVG) representing the player's Vimtasy profile — stats, rank,
achievements, best scores — that can be shared on social media or linked.

### Card Design

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  ⚔  VIMTASY                                    GRANDMASTER      │
│  ─────────────────────────────────────────────────────────      │
│                                                                 │
│  kanzure                                                        │
│                                                                 │
│  ★ 381 / 444 stars          🏆 67 / 80 achievements            │
│                                                                 │
│  ████████████████████████████████████████████░░░░  86%         │
│                                                                 │
│  ─────────────────────────────────────────────────────────      │
│  Speed Run:     1h 14m 23s   ·   World Rank: #47               │
│  Best Level:    12.5  (yours: 4, par: 8)                        │
│  Daily Streak:  🔥 23 days                                      │
│                                                                 │
│  vimtasy.dev/u/kanzure                          Jun 2025        │
└─────────────────────────────────────────────────────────────────┘
```

### Generation

The profile card is generated server-side as a PNG using the HTML Canvas API or
a Node.js canvas library (`@napi-rs/canvas`). The player accesses it at:

```
http://localhost:3000/profile/card.png
```

Or the hosted version:
```
https://vimtasy.dev/u/displayName/card.png
```

This URL is suitable for embedding in GitHub READMEs, Twitter/X, Discord, etc.

### Privacy

Profile cards are only generated if the player has set a display name.
Anonymous players (`Player#12345`) cannot have shareable cards.
Players can toggle their profile public/private in Options.

### The Daily Streak

The profile card features a **daily streak counter** — consecutive days with at least one
completed level. This is displayed on the card and on the main menu:

```
  🔥 23-day streak   [ Daily Challenge ← keep it going ]
```

Streak breaks at midnight if no level completed that calendar day (UTC).
A 24-hour grace period applies if the player has been active in the last 36 hours
(prevents timezone issues).

---

## 5. Vim Fingerprint (Analytics Dashboard)

### What It Is
A personal analytics page showing deep statistics about how the player uses vim —
not just scores, but behavioral patterns.

### Interface

Accessible from the main menu as "My Stats" or from the profile card.

```
┌──────────────────────────────────────────────────────────────────┐
│  MY VIM FINGERPRINT                                              │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  MOST USED COMMANDS                                              │
│  ─────────────────────────────────────────────────────────       │
│  j       ████████████████████████████  2,841 times              │
│  k       ████████████████████          1,932 times              │
│  w       ████████████████              1,654 times              │
│  dw      ████████████                  1,201 times              │
│  Esc     ████████████████████████████  2,104 times  ← high!     │
│                                                                  │
│  NEVER USED (commands you've learned but haven't applied)        │
│  ─────────────────────────────────────────────────────────       │
│  ge    gE    "=    :g    g;    zt    H    M    L                │
│                                                                  │
│  YOUR EFFICIENCY TREND                                           │
│  ─────────────────────────────────────────────────────────       │
│  Avg keystrokes vs par (lower = better):                         │
│                                                                  │
│  Week 1  ████████████████████████  2.8×                         │
│  Week 2  ████████████████████      2.3×                         │
│  Week 3  ██████████████████        2.0×                         │
│  Week 4  ███████████████           1.7×                         │
│  Week 5  ██████████████            1.6×  ← you are here         │
│                                                                  │
│  PATTERN INSIGHTS                                                │
│  ─────────────────────────────────────────────────────────       │
│  ⚠  You press Esc 2.1× per command on average. Expert          │
│     vim users press it ~0.3×. Esc in normal mode is a          │
│     no-op — you may be using it as a safety reflex.            │
│                                                                  │
│  ✓  Your use of text objects has improved 40% since             │
│     completing Chapter 4. You now use iw/aw consistently.      │
│                                                                  │
│  ⚠  You have never used ge or gE in any level. These           │
│     are learned in Chapter 2 — try the Sandbox to              │
│     practice them.                                              │
│                                                                  │
│  HEATMAP — key frequency across all sessions                     │
│  ─────────────────────────────────────────────────────────       │
│  [keyboard heatmap visualization — CSS colored key grid]        │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### Keyboard Heatmap

A visual keyboard layout (QWERTY) with each key colored by usage frequency.
Hot keys (j, k, w, d) glow gold. Cold keys (rarely used) are dim gray.
This immediately shows players which parts of the keyboard they're ignoring.

### Insight Engine

The insight engine runs weekly (client-side, from progress.json data) and generates
2–5 observations. Rules:

```js
const insightRules = [
  {
    id: 'excess-escape',
    detect: (stats) => stats.escapePressesPerCommand > 1.0,
    message: (stats) => `You press Esc ${stats.escapePressesPerCommand.toFixed(1)}× per command. Expert users press it ~0.3×...`
  },
  {
    id: 'unused-learned-commands',
    detect: (stats) => stats.learnedButUnusedCommands.length >= 5,
    message: (stats) => `You have ${stats.learnedButUnusedCommands.length} commands you've learned but never applied in a challenge...`
  },
  {
    id: 'j-heavy',
    detect: (stats) => stats.commandFrequency['j'] / stats.totalKeystrokes > 0.15,
    message: () => 'j accounts for over 15% of your keystrokes. Consider using Ctrl-d/Ctrl-f for longer jumps...'
  },
  {
    id: 'improving',
    detect: (stats) => stats.weeklyEfficiencyTrend.length >= 3 &&
      stats.weeklyEfficiencyTrend.slice(-1)[0] < stats.weeklyEfficiencyTrend[0],
    message: (stats) => `Your keystroke efficiency has improved ${Math.round((1 - stats.weeklyEfficiencyTrend.slice(-1)[0] / stats.weeklyEfficiencyTrend[0]) * 100)}% over your time with Vimtasy.`
  },
];
```
