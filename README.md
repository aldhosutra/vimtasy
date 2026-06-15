# Vimtasy

**Master Vim. One Level at a Time.**

Vimtasy is a local browser game that teaches Vim through 160 short challenges. Each
challenge launches a real `vim` or `nvim` process in an xterm.js terminal, so the motions
and editing behavior transfer directly to everyday work.

## Quick Start

Requirements: Node.js 18+, Vim, and a modern desktop browser.

```bash
npm install
npm start
```

Useful flags:

```bash
npm start -- --no-open
npm start -- --nvim
npm start -- --allow-arrows
npm start -- --unlock-all
```

Progress is stored in `~/.vimtasy/progress.json`. Personal Vim and Neovim configuration
files are never loaded or modified.

## Included

- 14 chapters and 160 official levels
- Real Vim/Neovim PTY sessions over WebSocket
- Honest keystroke grades and persistent stars
- Tutorials, hints, solution replay, and solution analysis
- Achievements, themes, daily challenges, smart review, and analytics
- Sandbox and local community level creator
- Full keyboard-accessible browser UI

Cloud leaderboards and third-party Neovim distro downloads are intentionally represented
as offline/local features until a hosted service and pinned distro repositories exist.

## Test

```bash
npm test
npm run check
```

## License

MIT
