# Vimtasy — Chapter 13: Neovim & Distros

## Overview

Chapter 13 is the game's **epilogue chapter**. It begins where the core game ends —
after a player has mastered vanilla vim mechanics — and teaches the Neovim ecosystem:
the built-in improvements over vim, and the most popular "distros" (pre-configured
Neovim distributions) that the community has built around it.

This chapter is **different in structure** from chapters 1–12:
- It uses `nvim` instead of `vim` (required — `--nvim` flag is auto-applied)
- It is split into **sections**, each covering a distinct tool/distro
- Each section has its own brief setup context (the game handles config setup automatically)
- Some levels teach navigation and usage; others teach configuration concepts

---

## Why Neovim Distros Matter

Most developers who commit to Neovim don't configure it from scratch. They start with a
distribution that provides sensible defaults, LSP support, fuzzy finding, and a plugin
ecosystem out of the box. Learning to use these tools effectively is a separate skill
from raw vim mechanics — and equally important for a modern workflow.

The distros covered:
1. **Neovim Base** — nvim's built-in improvements over vim
2. **LazyVim** — the most popular modern distro
3. **AstroNvim** — community-driven, modular
4. **NvChad** — blazing fast, UI-focused
5. **Kickstart.nvim** — the "build your own" starter (not a distro, but a foundation)

---

## Section 0: Neovim Base (4 levels)

Neovim ships with features vim does not have. These levels teach them before any distro.

The game's auto-generated `init.lua` for this section: empty (bare nvim, no plugins).

| # | Level Title | Concept | Challenge |
|---|---|---|---|
| 13.0.1 | The Upgrade | `nvim` vs `vim` | Explore nvim's built-in defaults vs vim |
| 13.0.2 | Lua Land | `:lua`, `:=` | Run a Lua expression from the command line |
| 13.0.3 | The Live Search | `nvim` incremental search | Navigate using live-highlight `:set incsearch` |
| 13.0.4 | Terminal Inside | `:terminal`, `Ctrl-\Ctrl-n` | Open a terminal split, run a command, return to normal mode |

---

## Section 1: LazyVim (4 levels)

**What it is:** LazyVim (by folke) is the most widely adopted Neovim distribution. It uses
`lazy.nvim` as its plugin manager and ships with pre-configured LSP, Treesitter, telescope,
which-key, and more. It represents the current community standard.

**Setup for these levels:** The game writes a minimal LazyVim `init.lua` to the session's
config directory. It does NOT require the player to install LazyVim globally — the game
bootstraps it into the temp session directory automatically (on first run of ch13, the
game installs LazyVim into `~/.vimtasy/distros/lazyvim/`).

| # | Level Title | Concept | Challenge |
|---|---|---|---|
| 13.1.1 | The Lazy Way | LazyVim basics, `<leader>` key | Use `<Space>ff` (find file) to open a specific file |
| 13.1.2 | Find Everything | Telescope: `<Space>fg` grep | Find and navigate to a line containing a specific string |
| 13.1.3 | Which Key | which-key popup | Discover a command via `<Space>` → which-key → navigate |
| 13.1.4 | The Plugin Page | `:Lazy` plugin manager | View installed plugins, update one, close the UI |

### Key LazyVim Keybindings Taught

| Keybinding | Action |
|---|---|
| `<Space>ff` | Find file (Telescope) |
| `<Space>fg` | Live grep |
| `<Space>fb` | Browse buffers |
| `<Space>e` | Toggle file explorer (neo-tree) |
| `<Space>xx` | Open diagnostics list |
| `<Space>gg` | Open lazygit (if installed) |
| `<C-h/j/k/l>` | Navigate window splits |
| `]d` / `[d` | Next / prev diagnostic |
| `gd` | Go to definition |
| `gr` | Go to references |
| `K` | Hover documentation |

---

## Section 2: AstroNvim (3 levels)

**What it is:** AstroNvim is a highly modular community distribution. Its AstroCommunity
plugin provides hundreds of optional modules. It is excellent for players who want the
power of a distro with the ability to understand and control each piece.

**Setup:** Game bootstraps AstroNvim into `~/.vimtasy/distros/astronvim/`.

| # | Level Title | Concept | Challenge |
|---|---|---|---|
| 13.2.1 | Astro Landing | AstroNvim navigation, `<leader>` | Use the AstroNvim dashboard to open a recent file |
| 13.2.2 | Community Plugins | AstroCommunity modules | Enable a language plugin from AstroCommunity (config level) |
| 13.2.3 | The Status Line | Heirline (status line) | Read and interpret the status line's information |

### Key AstroNvim Concepts Taught

| Concept | What It Covers |
|---|---|
| AstroCore | Base configuration layer |
| AstroLSP | LSP configuration abstraction |
| AstroCommunity | Community-maintained plugin specs |
| Heirline | The flexible status line |
| Dashboard (alpha-nvim) | The startup screen |

---

## Section 3: NvChad (3 levels)

**What it is:** NvChad prioritizes speed and a beautiful default UI. It ships with
a custom theme switcher, a fast statusline (statusline built on feline/heirline), and
an emphasis on startup time. Popular among players who want the visual polish of a distro
without LazyVim's heavier defaults.

**Setup:** Game bootstraps NvChad into `~/.vimtasy/distros/nvchad/`.

| # | Level Title | Concept | Challenge |
|---|---|---|---|
| 13.3.1 | Chad UI | NvChad layout, tabufline | Switch between open buffers using the tabufline |
| 13.3.2 | Theme Hopper | `:Telescope themes` | Cycle through 5 different themes and pick one |
| 13.3.3 | Chadrc | `~/.config/nvim/lua/custom/chadrc.lua` | Make a custom config change (change the theme in chadrc) |

### Key NvChad Concepts Taught

| Concept | What It Covers |
|---|---|
| Tabufline | NvChad's buffer line (replaces tabs) |
| NvDash | The custom dashboard |
| Chadrc | The user config file |
| Theme system | Built-in theme switcher |
| Mason integration | LSP/tool installer |

---

## Section 4: Kickstart.nvim (2 levels)

**What it is:** Kickstart.nvim (by TJ DeVito) is NOT a distro — it is a single-file
`init.lua` that serves as an extensively commented starting point for building your own
config. It is the right tool for players who want to understand every line of their
configuration rather than inheriting a black box.

**Why it's included:** Many experienced Neovim users consider Kickstart the best
onramp for serious configuration. It teaches the *structure* of a Neovim config —
which is a skill the other distros abstract away.

**Setup:** The game provides the official kickstart.nvim `init.lua` as the session config.

| # | Level Title | Concept | Challenge |
|---|---|---|---|
| 13.4.1 | Read the Config | `init.lua` structure | Find the plugin list, locate the theme, understand the LSP setup section |
| 13.4.2 | First Customization | Adding a plugin via lazy.nvim | Add `mini.surround` to the plugin list in the provided init.lua |

### Key Kickstart Concepts Taught

| Concept | What It Covers |
|---|---|
| `lazy.nvim` plugin spec | How to declare a plugin |
| `vim.keymap.set` | How keybindings are added in Lua |
| `vim.opt` | How to set vim options in Lua |
| LSP config block | How `nvim-lspconfig` is set up |
| Treesitter config | How parsers are installed |

---

## Section 5: Universal Neovim Skills (4 levels)

These levels teach concepts that apply across all distros. Prerequisite: any of sections 1–4.

| # | Level Title | Concept | Challenge |
|---|---|---|---|
| 13.5.1 | The Plugin Manager | `lazy.nvim` directly | Open `:Lazy`, identify loaded vs lazy plugins, trigger an update |
| 13.5.2 | Mason & Tools | `:Mason` | Install an LSP server and a linter using Mason |
| 13.5.3 | LSP in Action | `gd`, `gr`, `K`, `<leader>ca` | Use LSP: go to definition, find references, hover docs, code action |
| 13.5.4 | Telescope Deep Dive | Telescope pickers | Use 5 different Telescope pickers in one session |

---

## Chapter 13 Summary

| Section | Focus | Levels |
|---|---|---|
| 13.0 | Neovim Base | 4 |
| 13.1 | LazyVim | 4 |
| 13.2 | AstroNvim | 3 |
| 13.3 | NvChad | 3 |
| 13.4 | Kickstart.nvim | 2 |
| 13.5 | Universal Skills | 4 |
| **Total** | | **20 levels** |

---

## Technical Considerations for Chapter 13

### Distro Bootstrap

Each distro is bootstrapped once into `~/.vimtasy/distros/<distro>/` on first launch of
that section. The game clones the distro starter repo and runs the initial plugin install
non-interactively. This means:

- First run of a section may take 30–60 seconds (downloading plugins)
- A loading screen is shown during bootstrap with a progress indicator
- The bootstrap is skipped on subsequent runs
- Each distro is isolated — they don't interfere with each other or the player's real config

### Neovim Config Isolation

The session uses `NVIM_APPNAME` (available in nvim 0.9+) to isolate the game's config:

```bash
NVIM_APPNAME=vimtasy-lazyvim nvim challenge.txt
```

This means the player's own `~/.config/nvim/` is NEVER touched.
The game's distro configs live at:
```
~/.config/vimtasy-lazyvim/
~/.config/vimtasy-astronvim/
~/.config/vimtasy-nvchad/
~/.config/vimtasy-kickstart/
```

### Validation Differences

Chapter 13 levels often validate behavior (did the player open Telescope?) rather than
file content (is the output correct?). This is done via:

1. **Marker files** — the level's vimrc/init.lua writes a marker file when the correct
   action is performed (e.g., `autocmd User TelescopeClose call writefile([], '/tmp/vimtasy-telescope-opened')`)
2. **Exit code inspection** — for config-editing levels, the game reads the modified init.lua
   and validates the change using a JS function in the level definition

### Version Pinning

Each distro is pinned to a specific commit hash in the game's bootstrap script.
This ensures challenge behavior is consistent regardless of when the player runs the game.
Distro updates are released as minor game versions (with tested, updated challenge content).

---

## Chapter 13 Achievements

| ID | Title | Description | XP |
|---|---|---|---|
| `nvim-base` | nvim Native | Complete the Neovim Base section | 25 |
| `lazyvim-complete` | Lazy Master | Complete the LazyVim section | 50 |
| `astronvim-complete` | Astro Pilot | Complete the AstroNvim section | 50 |
| `nvchad-complete` | Chad Mode | Complete the NvChad section | 50 |
| `kickstart-complete` | From Scratch | Complete the Kickstart.nvim section | 50 |
| `distro-hopper` | Distro Hopper | Complete all four distro sections | 100 |
| `lsp-user` | Language Server | Use all four LSP actions (gd/gr/K/ca) in a single session | 50 |
| `plugin-installer` | The Installer | Install a plugin via Kickstart and verify it works | 50 |
| `ch13-complete` | The Configurer | Complete all 20 levels in Chapter 13 | 100 |
