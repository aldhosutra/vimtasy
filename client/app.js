import { normalizeRoute, parseRoute } from "./router.js";

const app = document.querySelector("#app");
const state = { chapters: [], levels: [], progress: null, currentLevel: null, lastResult: null, terminal: null, socket: null, timer: null };

const api = async (url, options = {}) => {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${response.status}`);
  }
  return response.json();
};

const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
const stars = (count = 0) => `<span class="stars">${"★".repeat(count)}</span><span class="empty-stars">${"☆".repeat(3 - count)}</span>`;
const completedCount = (chapter) => state.levels.filter((level) => level.chapter === chapter && state.progress.levels[level.id]?.stars > 0).length;
const chapterLevels = (chapter) => state.levels.filter((level) => level.chapter === Number(chapter));
const go = (route) => { location.hash = normalizeRoute(route); };
const button = (label, action, className = "") => `<button class="button ${className}" data-action="${action}">${label}</button>`;
const chapterSigils = ["⌘", "◇", "†", "¶", "⌕", "◈", "♟", "▣", "∞", "⌖", "✦", "▦", "♛", "N"];
const chapterColors = ["#d5ad50", "#58ead0", "#f06c70", "#a98aff", "#57df86", "#85b8ff", "#ff9d5c", "#e7c96b", "#bf83ff", "#55d5eb", "#b58cff", "#7aa0c9", "#ffcf4a", "#65bd50"];
const menuItems = [
  ["⚔", "Continue Quest", "Resume your last trial", "continue"],
  ["☀", "Daily Challenge", "A new trial at midnight UTC", "daily"],
  ["✦", "Chapter Map", "Explore the fourteen realms", "chapters"],
  ["♜", "Smart Review", "Sharpen your weakest skills", "review"],
  ["⌁", "Placement Trial", "Find your starting chapter", "diagnostic"],
  ["◇", "The Sandbox", "Practice without judgment", "sandbox"],
  ["♛", "Achievements", "View your earned relics", "achievements"],
  ["⌘", "Vim Fingerprint", "Study your command habits", "stats"],
  ["⚑", "Community Guild", "Create and share trials", "community"],
  ["⚙", "Options & Themes", "Shape your realm", "options"]
];

let audioContext;

function playUiTone(kind) {
  if (!state.progress?.options?.soundEnabled) return;
  audioContext ||= new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = kind === "select" ? "triangle" : "sine";
  oscillator.frequency.value = kind === "select" ? 240 : 420;
  gain.gain.setValueAtTime(.025, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + (kind === "select" ? .11 : .045));
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + .12);
}

function installGameFeel() {
  requestAnimationFrame(() => app.classList.add("scene-ready"));
  document.querySelectorAll(".chapter-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--tilt-x", `${((event.clientY - box.top) / box.height - .5) * -5}deg`);
      card.style.setProperty("--tilt-y", `${((event.clientX - box.left) / box.width - .5) * 6}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
  document.querySelectorAll("button").forEach((control) => {
    control.addEventListener("pointerdown", (event) => {
      const pulse = document.createElement("span");
      pulse.className = "click-pulse";
      const box = control.getBoundingClientRect();
      pulse.style.left = `${event.clientX - box.left}px`;
      pulse.style.top = `${event.clientY - box.top}px`;
      control.append(pulse);
      setTimeout(() => pulse.remove(), 600);
      playUiTone("select");
    });
  });
}

function installKeyboardNavigation() {
  const controls = [...app.querySelectorAll(
    'button:not([disabled]), [data-go]:not(.locked), [data-action]:not(.locked), input, select, textarea'
  )].filter((element) => element.offsetParent !== null);
  if (!controls.length) return;
  const preferred =
    app.querySelector(".quest-menu button") ||
    app.querySelector(".chapter-card:not(.locked)") ||
    app.querySelector(".level-row:not(.locked)") ||
    app.querySelector("input, select, textarea") ||
    app.querySelector(".button.primary") ||
    app.querySelector("button:not(.back)") ||
    controls[0];

  controls.forEach((element) => {
    if (!(element instanceof HTMLButtonElement) && !element.matches("input, select, textarea")) {
      element.setAttribute("role", "button");
      element.setAttribute("aria-keyshortcuts", "Enter Space");
    }
    element.tabIndex = 0;
    element.classList.add("keyboard-target");
    element.addEventListener("focus", () => {
      element.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    });
  });

  const hint = document.createElement("div");
  hint.className = "keyboard-hud";
  hint.innerHTML = `<span><kbd>j</kbd><kbd>k</kbd> move</span><span><kbd>h</kbd><kbd>l</kbd> across</span><span><kbd>Enter</kbd> select</span><span><kbd>Esc</kbd> back</span>`;
  app.append(hint);

  if (!controls.some((control) => control === document.activeElement)) {
    requestAnimationFrame(() => preferred.focus({ preventScroll: true }));
  }
}

function keyboardControls() {
  return [...app.querySelectorAll(".keyboard-target")].filter((element) => element.offsetParent !== null);
}

function moveFocus(direction) {
  const controls = keyboardControls();
  if (!controls.length) return;
  const current = controls.includes(document.activeElement) ? document.activeElement : controls[0];
  const box = current.getBoundingClientRect();
  const origin = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  const candidates = controls
    .filter((control) => control !== current)
    .map((control) => {
      const target = control.getBoundingClientRect();
      const point = { x: target.left + target.width / 2, y: target.top + target.height / 2 };
      const dx = point.x - origin.x;
      const dy = point.y - origin.y;
      const valid = direction === "left" ? dx < -4
        : direction === "right" ? dx > 4
          : direction === "up" ? dy < -4
            : dy > 4;
      const primary = direction === "left" || direction === "right" ? Math.abs(dx) : Math.abs(dy);
      const cross = direction === "left" || direction === "right" ? Math.abs(dy) : Math.abs(dx);
      return { control, valid, score: primary + cross * 2.4 };
    })
    .filter((candidate) => candidate.valid)
    .sort((a, b) => a.score - b.score);
  (candidates[0]?.control || current).focus();
  playUiTone("hover");
}

function animateScoreValues() {
  document.querySelectorAll(".metric strong[data-value]").forEach((element) => {
    const target = Number(element.dataset.value);
    const suffix = element.dataset.suffix || "";
    const started = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - started) / 700);
      element.textContent = `${Math.round(target * (1 - Math.pow(1 - progress, 3)))}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function rankForProgress() {
  const completed = Object.values(state.progress.levels).filter((level) => level.stars > 0).length;
  if (completed >= 140) return "Grandmaster";
  if (completed >= 100) return "Master";
  if (completed >= 65) return "Adept";
  if (completed >= 30) return "Journeyman";
  if (completed >= 8) return "Apprentice";
  return "Newcomer";
}

function ornament() {
  return `<span class="ornament"><i></i><b>✦</b><i></i></span>`;
}

async function refresh() {
  [state.chapters, state.levels, state.progress] = await Promise.all([
    api("/api/chapters"),
    api("/api/levels"),
    api("/api/progress")
  ]);
  document.documentElement.dataset.theme = state.progress.options.theme || "dark-fantasy";
}

function shell(title, content, back = "#/") {
  return `<section class="screen game-screen"><header class="topbar"><div class="screen-heading"><div class="eyebrow">Vimtasy · Quest Log</div><h2>${title}</h2>${ornament()}</div><button class="back" data-go="${back}"><span>←</span> Back <kbd>Esc</kbd></button></header>${content}</section>`;
}

function titleScreen() {
  const total = state.levels.length * 3;
  const last = state.progress.lastLevelId || "1.1";
  const completed = Object.values(state.progress.levels).filter((level) => level.stars > 0).length;
  app.innerHTML = `<section class="screen center title-screen"><div class="title-layout">
    <div class="hero-mark" aria-hidden="true"><span class="hero-blade"></span><span class="hero-v">V</span></div>
    <div class="eyebrow hero-eyebrow">A keyboard odyssey in fourteen chapters</div>
    <h1><span>Vim</span>tasy</h1>
    ${ornament()}
    <p class="tagline">Master Vim. One Level at a Time.</p>
    <div class="player-banner">
      <span class="avatar">${chapterSigils[Math.min(13, Math.floor(completed / 12))]}</span>
      <span><small>Current Rank</small><strong>${rankForProgress()}</strong></span>
      <span class="banner-divider"></span>
      <span><small>Quest Progress</small><strong>${completed} / ${state.levels.length}</strong></span>
    </div>
    <div class="panel menu quest-menu">
      ${menuItems.map(([icon, label, detail, route], index) => {
        const attrs = route === "sandbox" ? `data-action="sandbox"` : `data-go="#/${route === "continue" ? `level/${last}` : route}"`;
        return `<button ${attrs} style="--menu-delay:${180 + index * 45}ms"><span class="menu-icon">${icon}</span><span class="menu-copy"><strong>${label}</strong><small>${detail}</small></span><span class="menu-arrow">›</span></button>`;
      }).join("")}
    </div>
    <div class="stats-strip relic-bar"><span><b>★</b> ${state.progress.totalStars}<small> / ${total} stars</small></span><i></i><span><b>♛</b> ${Object.keys(state.progress.achievements).length}<small> relics</small></span><i></i><span><b>⚔</b> ${state.levels.length}<small> trials</small></span></div>
  </div></section>`;
}

function chaptersScreen() {
  const unlocked = new Set(state.progress.unlockedChapters);
  app.innerHTML = shell("Chapters", `<div class="grid">${state.chapters.map((chapter) => {
    const done = completedCount(chapter.number);
    const chapterStars = chapterLevels(chapter.number).reduce((sum, level) => sum + (state.progress.levels[level.id]?.stars || 0), 0);
    const locked = !unlocked.has(chapter.number);
    return `<article class="panel chapter-card ${locked ? "locked" : ""} ${state.progress.lastLevelId?.startsWith(`${chapter.number}.`) ? "current" : ""}" ${locked ? "" : `data-go="#/chapter/${chapter.number}"`} style="--card-index:${chapter.number};--realm-color:${chapterColors[chapter.number - 1]}">
      <div class="chapter-sigil">${locked ? "⌁" : chapterSigils[chapter.number - 1]}</div>
      <div class="card-top"><span>Realm ${String(chapter.number).padStart(2, "0")}</span><span>${locked ? "SEALED" : `${chapterStars} ★`}</span></div>
      <h3>${escapeHtml(chapter.title)}</h3><p>${escapeHtml(chapter.hook)}</p>
      <div class="progress"><span style="width:${(done / chapter.levelCount) * 100}%"></span><em>${Math.round((done / chapter.levelCount) * 100)}%</em></div>
      <small>${done} / ${chapter.levelCount} trials complete</small>
      <span class="card-corner corner-a"></span><span class="card-corner corner-b"></span>
    </article>`;
  }).join("")}</div>`);
}

function levelListScreen(chapterNumber) {
  const chapter = state.chapters.find((item) => item.number === Number(chapterNumber));
  const levels = chapterLevels(chapterNumber);
  const regularComplete = levels.filter((level) => !level.boss).every((level) => state.progress.levels[level.id]?.stars > 0);
  app.innerHTML = shell(`Chapter ${chapter.number} · ${escapeHtml(chapter.title)}`, `<div class="chapter-banner"><span class="chapter-banner-sigil">${chapterSigils[chapter.number - 1]}</span><div><div class="eyebrow">Realm Story</div><p class="story">${escapeHtml(chapter.hook)}</p></div></div><div class="level-list quest-path">${levels.map((level, index) => {
    const progress = state.progress.levels[level.id] || {};
    const bossLocked = level.boss && !regularComplete && !state.progress.options.unlockAll;
    return `<article class="level-row ${level.boss ? "boss" : ""} ${bossLocked ? "locked" : ""}" ${bossLocked ? "" : `data-go="#/level/${level.id}"`} style="--row-index:${index}">
      <span class="path-node">${level.boss ? "♛" : progress.stars ? "✓" : index + 1}</span>
      <div>${stars(progress.stars)}</div><strong><small>Trial ${level.id}</small>${escapeHtml(level.title)}</strong>
      <span class="muted">${bossLocked ? "complete regular levels" : progress.bestKeystrokes ? `best ${progress.bestKeystrokes}k` : "unplayed"}</span><span>par ${level.par}k</span>
    </article>`;
  }).join("")}</div>`, "#/chapters");
}

async function levelIntro(id) {
  const level = await api(`/api/level/${id}`);
  state.currentLevel = level;
  const progress = state.progress.levels[id];
  app.innerHTML = shell(`${level.id} · ${escapeHtml(level.title)}`, `<div class="intro-grid level-intro">
    <article class="panel quest-scroll"><div class="difficulty-ribbon">${escapeHtml(level.difficulty)}</div><div class="eyebrow">${escapeHtml(level.chapterTitle)} · Trial ${level.id}</div><div class="quest-emblem">${level.boss ? "♛" : chapterSigils[level.chapter - 1]}</div><p class="story">${escapeHtml(level.story)}</p>
      <h3>Task</h3><p class="task">${escapeHtml(level.task)}</p><h3>Concepts</h3><p class="gold">${level.concepts.map(escapeHtml).join(" · ")}</p>
      <div class="quest-stats"><span><small>Par</small><strong>${level.par}</strong> keys</span><span><small>Your best</small><strong>${progress?.bestKeystrokes ?? "—"}</strong></span><span><small>Reward</small><strong>★★★</strong></span></div>
    </article>
    <article class="panel trial-preview"><div class="preview-heading"><span>Transformation Preview</span><i></i></div><div class="code-pair"><div class="code-window before"><div class="eyebrow"><b>01</b> Before</div><pre>${escapeHtml(level.initial)}</pre></div><div class="transform-arrow">➜</div><div class="code-window after"><div class="eyebrow"><b>02</b> After</div><pre>${escapeHtml(level.expected)}</pre></div></div>
      <div class="buttons">${button("⚔ Begin Trial", "start-level", "primary epic")}${button("✧ Reveal Hint", "hint")}${button("▶ Watch Master", "replay")}</div>
      <div id="inline-message"></div>
    </article></div>`, `#/chapter/${level.chapter}`);
}

function tutorialScreen(level) {
  app.innerHTML = `<section class="screen tutorial-screen"><article class="panel tutorial"><div class="tome-icon">✦</div><div class="eyebrow">New Knowledge Discovered</div><h2>${escapeHtml(level.tutorial.concept)}</h2>${ornament()}<pre>${escapeHtml(level.tutorial.body)}</pre><div class="buttons">${button("Open the Gate", "tutorial-start", "primary epic")}${button("Skip Lesson", "tutorial-start")}</div></article></section>`;
  installGameFeel();
  installKeyboardNavigation();
}

async function startLevel(level = state.currentLevel) {
  if (level.tutorial && !state.progress.options.skipTutorials && !state.progress.tutorialsSeen.includes(level.id)) {
    tutorialScreen(level);
    return;
  }
  const { sessionId } = await api("/api/session/start", { method: "POST", body: JSON.stringify({ levelId: level.id }) });
  mountTerminal(sessionId, level, false);
}

async function startSandbox() {
  const { sessionId } = await api("/api/sandbox/start", { method: "POST", body: "{}" });
  mountTerminal(sessionId, { id: "sandbox", title: "Free Practice" }, true);
}

function mountTerminal(sessionId, level, sandbox) {
  clearInterval(state.timer);
  app.innerHTML = `<section class="terminal-screen"><div class="portal-flash"></div><header class="terminal-header"><span class="terminal-brand"><b>V</b> Vimtasy <i></i> ${escapeHtml(level.id)} · ${escapeHtml(level.title)}</span><span class="terminal-hud"><span>⌨ <b id="key-count">0</b> keys</span><span>◷ <b id="clock">0:00</b></span>${sandbox ? "<span>Free Practice</span>" : ""}</span></header><div id="terminal-wrap"><span class="terminal-corner tl"></span><span class="terminal-corner tr"></span><span class="terminal-corner bl"></span><span class="terminal-corner br"></span><div id="terminal"></div></div></section>`;
  const terminal = new globalThis.Terminal({
    cursorBlink: true,
    fontFamily: '"JetBrains Mono", ui-monospace, monospace',
    fontSize: 15,
    theme: { background: "#080a0d", foreground: "#e8e8f0", cursor: "#c9a84c", selectionBackground: "#3d4f7c" }
  });
  const fit = new globalThis.FitAddon.FitAddon();
  terminal.loadAddon(fit);
  terminal.open(document.querySelector("#terminal"));
  fit.fit();
  terminal.focus();
  const protocol = location.protocol === "https:" ? "wss" : "ws";
  const socket = new WebSocket(`${protocol}://${location.host}/pty?session=${sessionId}`);
  state.terminal = terminal;
  state.socket = socket;
  socket.addEventListener("open", () => {
    fit.fit();
    socket.send(JSON.stringify({ type: "resize", cols: terminal.cols, rows: terminal.rows }));
  });
  socket.addEventListener("message", async (event) => {
    const message = JSON.parse(event.data);
    if (message.type === "output") terminal.write(message.data);
    if (message.type === "keys") document.querySelector("#key-count").textContent = message.count;
    if (message.type === "complete") {
      state.lastResult = message.result;
      socket.close();
      terminal.dispose();
      state.terminal = null;
      state.socket = null;
      await refresh();
      scoreScreen(message.result);
    }
    if (message.type === "sandbox-exit") {
      socket.close();
      terminal.dispose();
      state.terminal = null;
      state.socket = null;
      go("/");
    }
    if (message.type === "error") toast(message.message);
  });
  terminal.onData((data) => {
    if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ type: "input", data }));
  });
  const started = Date.now();
  state.timer = setInterval(() => {
    const seconds = Math.floor((Date.now() - started) / 1000);
    const clock = document.querySelector("#clock");
    if (clock) clock.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  }, 250);
  window.onresize = () => {
    fit.fit();
    if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ type: "resize", cols: terminal.cols, rows: terminal.rows }));
  };
}

function scoreScreen(result) {
  clearInterval(state.timer);
  const level = state.levels.find((item) => item.id === result.levelId);
  const diff = result.diff?.map((item) => `<div class="note warning">Line ${item.line}: expected <code>${escapeHtml(item.expected)}</code>, got <code>${escapeHtml(item.actual)}</code></div>`).join("") || "";
  const particles = result.isCorrect ? Array.from({ length: 28 }, (_, index) => `<i style="--x:${(index * 37) % 100}%;--delay:${(index % 9) * 70}ms;--drift:${(index % 2 ? 1 : -1) * (20 + index % 35)}px"></i>`).join("") : "";
  app.innerHTML = `<section class="screen score-screen ${result.isCorrect ? "victory" : "defeat"}"><div class="celebration" aria-hidden="true">${particles}</div><div class="score-main"><div class="score-crest">${result.isCorrect ? "♛" : "◇"}</div><div class="eyebrow">${result.isCorrect ? "Trial Conquered" : "The Scroll Resists"}</div><div class="result ${result.isCorrect ? "correct" : "incorrect"}">${result.isCorrect ? "VICTORY" : "NOT YET"}</div>${ornament()}<div class="big-stars">${[0,1,2].map(index => `<span class="${index < result.stars ? "earned" : ""}" style="--star-delay:${index * 220}ms">★</span>`).join("")}</div><p>${result.isCorrect ? `The ${escapeHtml(level?.title || "trial")} bends to your command.` : "Study the difference. Return sharper."}</p></div>
    <div class="score-grid"><div class="metric"><span>⌨</span>Keystrokes<strong data-value="${result.keystrokes}">0</strong></div><div class="metric"><span>⚑</span>Par<strong data-value="${result.par}">0</strong></div><div class="metric grade"><span>♜</span>Grade<strong>${result.grade}</strong></div><div class="metric"><span>◷</span>Time<strong data-value="${result.time}" data-suffix="s">0s</strong></div></div>
    ${diff ? `<div class="diff panel"><h3>What went wrong</h3>${diff}<p>${escapeHtml(state.currentLevel?.nudge || "")}</p></div>` : ""}
    <div class="analysis">${result.annotations.map((note) => `<div class="note ${note.type}">${escapeHtml(note.message)}</div>`).join("")}</div>
    <div class="buttons score-actions">${button("↻ Retry", "retry", result.isCorrect ? "" : "primary epic")}${result.isCorrect ? button("Next Trial ➜", "next-level", "primary epic") : ""}${button("✧ Hint", "hint")}${button("▶ Replay", "replay")}${button("⌂ Great Hall", "menu")}</div>
  </section>`;
  animateScoreValues();
  if (result.isCorrect) playUiTone("select");
  installGameFeel();
  installKeyboardNavigation();
  result.newAchievements.forEach((achievement, index) => setTimeout(() => toast(`<strong>Achievement Unlocked</strong><br>${escapeHtml(achievement.title)} · +${achievement.xp} XP`, true), index * 1600));
}

async function replayScreen(id) {
  const data = await api(`/api/level/${id}/replay`);
  const keys = data.sequence.map((item, index) => `<span class="replay-key" data-key-index="${index}">${escapeHtml(item.label)}</span>`).join("");
  app.innerHTML = shell(`Solution Replay - ${id}`, `<article class="panel"><p>The expert sequence is revealed one key at a time. Recreate it in a fresh challenge to build the motion.</p><div class="replay-sequence">${keys}</div><pre>${escapeHtml(data.solution.replaceAll("\r", "<Enter>").replaceAll("\u001b", "<Esc>"))}</pre><div class="buttons">${button("Play", "play-replay", "primary")}${button("Start Challenge", "start-level")}</div></article>`, `#/level/${id}`);
}

async function achievementsScreen() {
  const achievements = await api("/api/achievements");
  app.innerHTML = shell("Achievements", `<div class="achievement-grid">${achievements.map((item) => `<article class="panel achievement ${item.unlockedAt ? "" : "locked"}"><div class="icon">${escapeHtml(item.icon)}</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p><small>${item.unlockedAt ? `Unlocked ${new Date(item.unlockedAt).toLocaleDateString()}` : `${item.xp} XP`}</small></article>`).join("")}</div>`);
}

async function statsScreen() {
  const stats = await api("/api/analytics/fingerprint");
  const commands = Object.entries(stats.commandFrequency).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const max = commands[0]?.[1] || 1;
  app.innerHTML = shell("My Vim Fingerprint", `<div class="stat-grid"><div class="panel metric">Levels<strong>${stats.completed}/${stats.total}</strong></div><div class="panel metric">Stars<strong>${stats.totalStars}</strong></div><div class="panel metric">Efficiency<strong>${stats.averageEfficiency ? `${stats.averageEfficiency.toFixed(2)}×` : "—"}</strong></div><div class="panel metric">Keystrokes<strong>${stats.totalKeystrokes}</strong></div></div>
    <div class="intro-grid" style="margin-top:16px"><article class="panel"><h3>Most Used Commands</h3><div class="bar-list">${commands.map(([key, value]) => `<div class="bar"><code>${escapeHtml(key)}</code><span style="--size:${(value / max) * 100}%"></span><span>${value}</span></div>`).join("") || "<p>Complete a challenge to build your fingerprint.</p>"}</div></article>
    <article class="panel"><h3>Weak Concepts</h3>${stats.weaknesses.map((item) => `<div class="note ${item.score > .5 ? "warning" : ""}">${escapeHtml(item.concept)} · ${(item.score * 100).toFixed(0)}% review score</div>`).join("") || "<p>No weaknesses recorded yet.</p>"}<div class="command-grid">${"qwertyuiopasdfghjklzxcvbnm".split("").map((key) => `<span class="key" style="--heat:${Math.min(75, ((stats.commandFrequency[key] || 0) / max) * 75)}%">${key}</span>`).join("")}</div></article></div>`);
}

async function dailyScreen() {
  const daily = await api("/api/daily");
  state.currentLevel = daily.level;
  app.innerHTML = shell(`Daily Challenge · ${daily.date}`, `<div class="intro-grid"><article class="panel"><div class="eyebrow">${escapeHtml(daily.level.primaryConcept)}</div><h3>${escapeHtml(daily.level.title)}</h3><p>${escapeHtml(daily.level.task)}</p><p>Par: <span class="gold">${daily.level.par} keystrokes</span></p><p>Daily boards are local while offline. The same UTC date always selects the same official challenge.</p>${button("Start Daily", "start-level", "primary")}</article><article class="panel"><div class="code-pair"><div><div class="eyebrow">Before</div><pre>${escapeHtml(daily.level.initial)}</pre></div><div><div class="eyebrow">After</div><pre>${escapeHtml(daily.level.expected)}</pre></div></div></article></div>`);
}

async function reviewScreen() {
  const review = await api("/api/srs/review");
  app.innerHTML = shell("Smart Review", `<article class="panel"><p>Review sessions use concepts with repeated failures or low grades.</p>${review.concepts.map((item) => `<div class="note">${escapeHtml(item.concept)} · ${(item.score * 100).toFixed(0)}% weakness</div>`).join("") || "<p>No review is due. Play more levels and Vimtasy will adapt.</p>"}<div class="buttons">${review.levelIds.map((id) => button(`Review ${id}`, `open:${id}`)).join("")}</div></article>`);
}

async function communityScreen() {
  const levels = await api("/api/community/levels");
  app.innerHTML = shell("Community Levels", `<div class="intro-grid"><article class="panel"><h3>Local Community Library</h3>${levels.map((item) => `<div class="note"><strong>${escapeHtml(item.title)}</strong><br>${escapeHtml(item.task)}<br><small>by ${escapeHtml(item.author)}</small></div>`).join("") || "<p>No local community levels yet. Publish the first one.</p>"}</article><form class="panel form-grid" id="creator"><h3 class="wide">Level Creator</h3><label>Title<input name="title" required></label><label>Concept<input name="concept" placeholder="dw, text objects"></label><label class="wide">Task<input name="task" required></label><label>Before<textarea name="initial" required></textarea></label><label>After<textarea name="expected" required></textarea></label><label class="wide">Hint<input name="hint" required></label><button class="button primary wide">Publish Locally</button></form></div>`);
}

function optionsScreen() {
  const options = state.progress.options;
  const themes = ["dark-fantasy", "scholar", "hunter", "phantom", "sage", "grandmaster", "neovim", "retro"];
  app.innerHTML = shell("Options & Themes", `<form class="panel form-grid" id="options-form"><label>Display name<input name="displayName" value="${escapeHtml(options.displayName)}"></label><label>Theme<select name="theme">${themes.map((theme) => `<option ${options.theme === theme ? "selected" : ""}>${theme}</option>`).join("")}</select></label><label><span>Allow arrow keys</span><input type="checkbox" name="allowArrows" ${options.allowArrows ? "checked" : ""}></label><label><span>Use Neovim by default</span><input type="checkbox" name="useNvim" ${options.useNvim ? "checked" : ""}></label><label><span>Skip tutorials</span><input type="checkbox" name="skipTutorials" ${options.skipTutorials ? "checked" : ""}></label><label><span>Unlock all chapters</span><input type="checkbox" name="unlockAll" ${options.unlockAll ? "checked" : ""}></label><label><span>UI sound effects</span><input type="checkbox" name="soundEnabled" ${options.soundEnabled ? "checked" : ""}></label><button class="button primary wide">Save Options</button></form>`);
}

function diagnosticScreen() {
  app.innerHTML = shell("Placement Diagnostic", `<form class="panel" id="diagnostic-form"><p>This two-minute self-assessment unlocks an appropriate starting point. Earlier chapters remain available.</p>
    <div class="form-grid">
      <label>Vim experience<select name="experience"><option value="0">Never used Vim</option><option value="1">I can quit and make basic edits</option><option value="2">I use motions and operators</option><option value="3">I use text objects and substitutions</option><option value="4">I use macros and registers</option><option value="5">I use advanced Ex commands daily</option></select></label>
      <label>Highest skill you can perform confidently<select name="skill"><option value="0">Enter, save, and quit</option><option value="1">Navigate with word motions</option><option value="2">Combine operators and motions</option><option value="3">Use :%s with a pattern</option><option value="4">Record and apply a macro</option><option value="5">Build :global/:normal pipelines</option></select></label>
      <button class="button primary wide">Get Recommendation</button>
    </div><div id="diagnostic-result"></div></form>`);
}

function toast(content, html = false) {
  const element = document.createElement("div");
  element.className = "toast";
  if (html) element.innerHTML = content;
  else element.textContent = content;
  document.querySelector("#toast-region").append(element);
  setTimeout(() => element.remove(), 5000);
}

async function route() {
  const [path, a] = parseRoute(location.hash);
  window.onresize = null;
  if (!state.progress) await refresh();
  if (!path) titleScreen();
  else if (path === "chapters") chaptersScreen();
  else if (path === "chapter") levelListScreen(a);
  else if (path === "level") await levelIntro(a);
  else if (path === "replay") await replayScreen(a);
  else if (path === "achievements") await achievementsScreen();
  else if (path === "stats") await statsScreen();
  else if (path === "daily") await dailyScreen();
  else if (path === "review") await reviewScreen();
  else if (path === "community") await communityScreen();
  else if (path === "options") optionsScreen();
  else if (path === "diagnostic") diagnosticScreen();
  else titleScreen();
  app.focus();
  installGameFeel();
  installKeyboardNavigation();
}

app.addEventListener("click", async (event) => {
  const goTarget = event.target.closest("[data-go]");
  if (goTarget) return go(goTarget.dataset.go);
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;
  const action = actionTarget.dataset.action;
  try {
    if (action === "start-level") await startLevel();
    if (action === "tutorial-start") {
      await api(`/api/tutorial/${state.currentLevel.id}/seen`, { method: "POST", body: "{}" });
      await refresh();
      await startLevel();
    }
    if (action === "sandbox") await startSandbox();
    if (action === "hint") document.querySelector("#inline-message") ? document.querySelector("#inline-message").innerHTML = `<div class="note">${escapeHtml(state.currentLevel.hint)}</div>` : toast(state.currentLevel.hint);
    if (action === "replay") go(`replay/${state.currentLevel.id}`);
    if (action === "retry") await startLevel(state.currentLevel);
    if (action === "menu") go("/");
    if (action === "next-level") {
      const index = state.levels.findIndex((item) => item.id === state.currentLevel.id);
      const next = state.levels[index + 1];
      go(next ? `level/${next.id}` : "/");
    }
    if (action === "play-replay") {
      const keys = [...document.querySelectorAll(".replay-key")];
      keys.forEach((key) => key.classList.remove("active"));
      keys.forEach((key, index) => setTimeout(() => {
        keys[index - 1]?.classList.remove("active");
        key.classList.add("active");
      }, index * 180));
    }
    if (action.startsWith("open:")) go(`level/${action.split(":")[1]}`);
  } catch (error) {
    toast(error.message);
  }
});

app.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    if (event.target.id === "options-form") {
      const form = new FormData(event.target);
      const payload = {
        displayName: form.get("displayName"),
        theme: form.get("theme"),
        allowArrows: form.has("allowArrows"),
        useNvim: form.has("useNvim"),
        skipTutorials: form.has("skipTutorials"),
        unlockAll: form.has("unlockAll"),
        soundEnabled: form.has("soundEnabled")
      };
      await api("/api/options", { method: "POST", body: JSON.stringify(payload) });
      await refresh();
      toast("Options saved.");
      optionsScreen();
    }
    if (event.target.id === "creator") {
      const payload = Object.fromEntries(new FormData(event.target));
      await api("/api/community/levels", { method: "POST", body: JSON.stringify(payload) });
      toast("Community level published locally.");
      await communityScreen();
    }
    if (event.target.id === "diagnostic-form") {
      const form = new FormData(event.target);
      const score = Math.round((Number(form.get("experience")) + Number(form.get("skill"))) / 2);
      const result = await api("/api/diagnostic/submit", { method: "POST", body: JSON.stringify({ score }) });
      await refresh();
      document.querySelector("#diagnostic-result").innerHTML = `<div class="note positive">Recommended start: Chapter ${result.recommendedChapter}. Chapters through that point are now unlocked.</div>`;
    }
  } catch (error) {
    toast(error.message);
  }
});

window.addEventListener("keydown", (event) => {
  if (state.terminal) return;
  const typing = document.activeElement?.matches("input, textarea, select, [contenteditable='true']");
  if (event.key === "Escape" && location.hash !== "#/") {
    event.preventDefault();
    history.back();
    return;
  }
  if (typing) return;
  const directions = {
    ArrowDown: "down",
    j: "down",
    ArrowUp: "up",
    k: "up",
    ArrowLeft: "left",
    h: "left",
    ArrowRight: "right",
    l: "right"
  };
  if (directions[event.key]) {
    event.preventDefault();
    moveFocus(directions[event.key]);
    return;
  }
  if ((event.key === "Enter" || event.key === " ") && document.activeElement?.classList.contains("keyboard-target")) {
    if (!(document.activeElement instanceof HTMLButtonElement)) {
      event.preventDefault();
      document.activeElement.click();
    }
  }
});
window.addEventListener("pointermove", (event) => {
  document.documentElement.style.setProperty("--mouse-x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--mouse-y", `${event.clientY}px`);
}, { passive: true });
window.addEventListener("hashchange", route);
await route();
