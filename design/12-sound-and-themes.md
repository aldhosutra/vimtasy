# Vimtasy — Sound Design & Unlockable Themes

---

## Sound Design

Sound is not decoration — it is feedback. A well-designed sound layer communicates
information (success, failure, progress) before the player's eyes catch up.
Done wrong, it is annoying. Done right, it is invisible and essential.

All sound is **off by default**. Players toggle it in Options. Once enabled, individual
categories can be muted independently.

---

### Sound Categories

#### 1. UI Sounds (ambient game interface)

| Event | Sound | Character |
|---|---|---|
| Menu navigation (j/k) | Soft click | Dry, short, ~20ms. Think mechanical keyboard, not a cartoon bloop. |
| Menu selection (Enter) | Slightly heavier click | Same character, 10ms longer, slightly lower pitch. |
| Screen transition | Subtle whoosh | 150ms, fades in and out. Not a swipe — more like air displacement. |
| Hover over locked chapter | Low, muffled thud | Communicates "not available" without being harsh. |
| Back/cancel (Esc) | Light reverse click | Same family as menu click but reversed envelope. |

#### 2. Challenge Sounds

| Event | Sound | Character |
|---|---|---|
| Challenge start | Terminal boot sequence | 300ms. A short VHS-tape-rewind texture. Sets the "entering the terminal" mood. |
| Each keystroke in vim | Nothing | Vim keystrokes are silent — this is intentional. The keyboard is the sound. |
| Challenge correct (first detection) | Clean chime | 400ms. Bright but not jarring. Similar to a high-quality notification ping. |
| Challenge incorrect | Low, soft thud | 200ms. Not a buzzer. Think: dropping a book, not a game-show wrong-answer sound. |
| Timer ticking (last 10 seconds of timed levels) | Subtle pulse | 100ms per beat. Very quiet, subconscious. Players will feel urgency without being told. |
| Abandon (`:q!`) | Soft descending tone | Communicates "nothing was saved." |

#### 3. Score Screen Sounds

| Event | Sound | Character |
|---|---|---|
| 1 star animate in | Single chime (mid) | Each star has its own slightly different pitch. |
| 2 stars animate in | Two chimes (mid, high) | Second chime is 200ms after first. |
| 3 stars animate in | Three-note ascending chime | Third note is the highest. Together they form a short, satisfying phrase. |
| Grade S reveal | Warm shimmer | 600ms shimmer that blooms and fades. Rare enough that it feels special. |
| Beat par notification | Short ascending phrase | 3 notes, very fast. "You exceeded expectations." |
| Fail state | Single low tone | Neutral. Not punishing. Just: "this didn't work." |

#### 4. Achievement Sounds

| Event | Sound | Character |
|---|---|---|
| Achievement popup appears | Golden shimmer + low bell | 500ms. The shimmer fades as the bell sustains briefly. |
| Secret achievement unlocked | More dramatic shimmer | Longer shimmer (800ms), slightly brighter timbre. |
| XP rank up | Ascending three-note phrase | Slow (600ms total). Feels like leveling up in an RPG. |

#### 5. Chapter & Boss Sounds

| Event | Sound | Character |
|---|---|---|
| Chapter complete screen | Triumphant short phrase | 1.5 seconds. Not a full fanfare — a resolved chord with texture. |
| Boss level start | Low, rumbling ambient pulse | Plays once when the boss level intro loads. Sets tone without being dramatic. |
| Boss level complete | Full ascending chord | Richer, longer (2s) than regular chapter complete. This is a significant moment. |
| Grandmaster Gauntlet start | Epic chord stab | Short (800ms) but cinematic. Played when Chapter 12 is first entered. |

#### 6. Ambient Music (optional, separate toggle)

Very subtle background music — ambient texture, not melodic. Think: slow, evolving
pad sounds. Two states:

- **Menu ambient** — slower, warmer, resting. Soft synth pads.
- **Challenge ambient** — slightly more tense, but still minimal. Does not distract.

Music loops seamlessly. Volume: much lower than sound effects (separate slider).

---

### Sound Implementation

All sounds are pre-rendered audio files (`.ogg` primary, `.mp3` fallback) stored in
`assets/sounds/`. Loaded via the Web Audio API using a thin wrapper:

```js
// client/js/audio.js
const ctx = new AudioContext();
const sounds = {};

export async function loadSounds() {
  const files = {
    menuClick: '/sounds/menu-click.ogg',
    menuSelect: '/sounds/menu-select.ogg',
    starOne: '/sounds/star-1.ogg',
    starTwo: '/sounds/star-2.ogg',
    starThree: '/sounds/star-3.ogg',
    gradeS: '/sounds/grade-s.ogg',
    correct: '/sounds/correct.ogg',
    incorrect: '/sounds/incorrect.ogg',
    achievement: '/sounds/achievement.ogg',
    chapterComplete: '/sounds/chapter-complete.ogg',
    bossStart: '/sounds/boss-start.ogg',
  };
  for (const [key, path] of Object.entries(files)) {
    const response = await fetch(path);
    const buffer = await response.arrayBuffer();
    sounds[key] = await ctx.decodeAudioData(buffer);
  }
}

export function play(soundKey, volume = 1.0) {
  if (!soundEnabled || !sounds[soundKey]) return;
  const source = ctx.createBufferSource();
  source.buffer = sounds[soundKey];
  const gainNode = ctx.createGain();
  gainNode.gain.value = volume * masterVolume;
  source.connect(gainNode).connect(ctx.destination);
  source.start();
}
```

Sounds are generated/sourced royalty-free. The repository includes a `sounds/CREDITS.txt`
with attribution for all audio assets.

---

## Unlockable Themes

Themes change the visual appearance of the entire game UI — colors, terminal background,
border styles, star colors. The gameplay is identical across all themes.

The default theme is `dark-fantasy` (the base design documented in `04-ui-design.md`).

---

### Theme List

#### Default (always unlocked)

| Theme ID | Name | Unlock Condition | Visual Character |
|---|---|---|---|
| `dark-fantasy` | Dark Fantasy | Default | Gold on deep black. The designed baseline. |

#### Earned Themes (progression)

| Theme ID | Name | Unlock Condition | Visual Character |
|---|---|---|---|
| `scholar` | The Scholar's Den | Complete Chapter 4 (The Linguist) | Warm parchment tones. Amber and sepia. Like a candlelit library. |
| `hunter` | Hunter's Twilight | Complete Chapter 5 (The Hunter) | Deep forest green on black. Glowing cyan accents. |
| `phantom` | Phantom Glass | Complete Chapter 6 (The Phantom) | Translucent frosted glass panels. Cool gray-blue. |
| `sage` | The Sage | Complete Chapter 11 (The Sage) | Purple and deep violet. Ancient, mystical. |
| `grandmaster` | Grandmaster Gold | Complete Chapter 12 (Grandmaster Gauntlet) | Full gold UI. Everything that was accent-gold becomes primary. Rich, earned. |
| `neovim` | Neovim Night | Complete Chapter 13 | Neovim's signature green (`#57A143`) on dark navy. |

#### Mastery Themes (performance)

| Theme ID | Name | Unlock Condition | Visual Character |
|---|---|---|---|
| `speedster` | Speed of Light | Complete any Speed Run | Electric blue and white. High-contrast, sharp edges. |
| `purist` | HJKL Purist | Earn "HJKL Purist" achievement | Monochrome. Black, white, one gray. No gold at all. Stripped down. |
| `immaculate` | Immaculate | Earn "Immaculate" achievement (beat par on every level) | Platinum and silver. Cold, precise, perfect. |

#### Secret Themes

| Theme ID | Name | Unlock Condition | Visual Character |
|---|---|---|---|
| `retro` | VT100 | ??? (secret) | Green phosphor on black. Classic CRT terminal. The old ways. |
| `bloodbath` | The Forge | ??? (secret) | Deep red on black. Embers in the dark. Boss mode energy. |
| `dawn` | First Light | ??? (secret) | Soft sunrise palette. Peach, lavender, gold. The calm after mastery. |

Secret theme unlock conditions are not revealed in the achievement list. Players
discover them through play (e.g., `retro` unlocks after using the Sandbox for 60+ minutes
total; `bloodbath` unlocks after failing a boss level 5 times then beating it on the next try).

---

### Theme Schema

Each theme is a CSS variable override file:

```css
/* themes/grandmaster-gold.css */
:root {
  --bg-deep:       #0d0900;
  --bg-card:       #1a1200;
  --bg-elevated:   #261b00;
  --border:        #4a3800;
  --border-glow:   #8b6914;

  --gold:          #ffd700;
  --gold-bright:   #fff0a0;
  --gold-dim:      #8b6914;

  --text-primary:  #fff5cc;
  --text-secondary:#c4a84c;
  --text-dim:      #6b5a28;

  --terminal-bg:   #0a0800;
  --terminal-fg:   #ffd700;
  --terminal-cursor: #ffd700;
  --terminal-selection: rgba(255, 215, 0, 0.3);
}
```

The terminal (xterm.js) also has its color scheme updated to match. This means the vim
session inside the terminal adopts the theme's colors — the experience is consistent
throughout.

---

### Theme Selector UI

Accessible from Options → Appearance:

```
┌──────────────────────────────────────────────────────────────────┐
│  THEMES                                                          │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  UNLOCKED                                                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │ ▶ Dark Fantasy│  │ The Scholar  │  │ Hunter's     │           │
│  │  [preview]   │  │  [preview]   │  │ Twilight     │           │
│  │  (current)   │  │  (unlocked)  │  │  [preview]   │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
│                                                                  │
│  LOCKED                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │  Phantom     │  │  ???         │  │  ???         │           │
│  │  Glass       │  │  (secret)    │  │  (secret)    │           │
│  │ 🔒 Ch 6      │  │ 🔒 ???       │  │ 🔒 ???       │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

Each theme card shows a live mini-preview (a small screenshot of the game UI in that
theme's colors). Clicking a locked theme shows the unlock condition (or "???" for secrets).
