import { contentFor } from "./content.js";

const CHAPTERS = [
  { number: 1, title: "Survival Mode", hook: "You wake inside an ancient terminal. Learn to act before the connection closes.", difficulty: "beginner", titles: ["First Contact", "The Four Realms", "Leave a Mark", "End of the Line", "The Scroll Keeper", "Emergency Exit", "BOSS: The Awakening"] },
  { number: 2, title: "The Wanderer", hook: "A ranger who walks one step at a time will be dead before dawn. Learn to move.", difficulty: "beginner", titles: ["Four Directions", "No Arrows", "Word Leap", "WORD Leap", "End Back", "Edge of the World", "The Long Journey", "Half Steps", "Full Scroll", "Screen Anchors", "Reframe", "The Seeker", "Again", "BOSS: The Cartographer's Trial"] },
  { number: 3, title: "The Blade", hook: "The weapons are simple but exact. Learn to strike with precision.", difficulty: "beginner", titles: ["Single Cut", "Line Eraser", "Operator + Motion", "The Transformer", "The Copier", "Paste Master", "Time Rewind", "Line Undo", "The Dot", "Dot Formula", "Tilde", "BOSS: The Forge"] },
  { number: 4, title: "The Linguist", hook: "The linguist cuts by concept, not by character.", difficulty: "intermediate", titles: ["Inner Word", "Inner Sentence", "Inner Paragraph", "Round Brackets", "Square Brackets", "Curly Braces", "Angle Brackets", "Double Quotes", "Single Quotes", "Backticks", "HTML Tags", "BOSS: The Codex"] },
  { number: 5, title: "The Hunter", hook: "Your quarry hides in plain sight. Track it and change every last occurrence.", difficulty: "intermediate", titles: ["The Trail", "Next and Back", "Word Under Cursor", "Search + Operate", "One Replacement", "All Replacements", "Confirm Mode", "Regex Basics", "Capture Groups", "Global Command", "Inverse Global", "BOSS: The Purge"] },
  { number: 6, title: "The Phantom", hook: "The phantom selects precisely, then acts.", difficulty: "intermediate", titles: ["Character Select", "Line Select", "Block Select", "Visual Delete", "Visual Change", "Visual Yank", "Visual Indent", "Visual Case", "Block Insert", "Block Append", "Block Replace", "BOSS: The Specter's Canvas"] },
  { number: 7, title: "The Tactician", hook: "One well-placed command accomplishes what a hundred blind strikes cannot.", difficulty: "intermediate", titles: ["Multiply Motion", "Multiply Delete", "Multiply Change", "Numbered Jump", "Efficiency Test", "Dot at Scale", "The Combo", "Precision Strike", "BOSS: The War Council"] },
  { number: 8, title: "The Archivist", hook: "Every deletion is preserved. The archivist retrieves instead of retyping.", difficulty: "advanced", titles: ["The Clipboard", "Multi-Register", "Numbered Registers", "Append Register", "Expression Register", "The Void", "System Clipboard", "Read-Only Registers", "Swap Without Temp", "BOSS: The Vault"] },
  { number: 9, title: "The Summoner", hook: "Record the incantation once and unleash it on the world.", difficulty: "advanced", titles: ["First Spell", "Macro on Repeat", "Line Transformer", "Until the End", "Recursive Macro", "Two-Spell Combo", "Edit the Spell", "Macro + Counter", "Data Pipeline", "BOSS: The Grand Summoning"] },
  { number: 10, title: "The Cartographer", hook: "Plant marks, trace paths, and return without hesitation.", difficulty: "advanced", titles: ["Drop a Pin", "Return Trip", "Cross-File Mark", "Special Marks", "Last Insert", "Jump Back", "Change List", "Mark + Operate", "BOSS: The Grand Map"] },
  { number: 11, title: "The Sage", hook: "The sage speaks one line and moves mountains.", difficulty: "advanced", titles: ["Line Ranges", "Copy Lines", "Move Lines", "Sort", "Read File", "Write Range", "Normal from Ex", "Global + Ex", "Global + Sub", "Chained Ex", "BOSS: The Sage's Decree"] },
  { number: 12, title: "The Navigator's Workshop", hook: "Vim is not one window. Learn to work across buffers, splits, and tabs.", difficulty: "advanced", titles: ["Split the World", "Walk Between Worlds", "Resize the Panes", "The Buffer Pile", "Open and Close", "Copy Across Panes", "Tab Pages", "The Alt File", "Move the Split", "Close Without Quit", "Only", "BOSS: The Workshop"] },
  { number: 13, title: "The Grandmaster Gauntlet", hook: "There are no more lessons. Only speed, precision, and application.", difficulty: "grandmaster", titles: ["JSON Sculptor", "The Refactor", "CSV to SQL", "Function Inversion", "Comment Sweep", "Markdown to HTML", "Log Extractor", "Duplicate Buster", "Align Columns", "BOSS: The Final Scroll"] },
  { number: 14, title: "Neovim & Distros", hook: "The next frontier is Neovim and the ecosystem built around it.", difficulty: "grandmaster", titles: ["The Upgrade", "Lua Land", "The Live Search", "Terminal Inside", "The Lazy Way", "Find Everything", "Which Key", "The Plugin Page", "Astro Landing", "Community Plugins", "The Status Line", "Chad UI", "Theme Hopper", "Chadrc", "Read the Config", "First Customization", "The Plugin Manager", "Mason & Tools", "LSP in Action", "Telescope Deep Dive"] }
];

const CONCEPTS = {
  1: [":q", "modes", "i a o", "A I O", ":w ZZ :x", "u :q!", "insert save quit"],
  2: ["h j k l", "hjkl", "w b e", "W B E", "ge gE", "0 ^ $", "gg G :N", "Ctrl-d Ctrl-u", "Ctrl-f Ctrl-b", "H M L", "zt zz zb", "f F t T", "; ,", "navigation"],
  3: ["x X", "dd D", "dw d$ d0", "cw cc C", "yy yw y$", "p P", "u Ctrl-r", "U", ".", ". motion", "~ gU gu", "operators"],
  4: ["iw aw", "is as", "ip ap", "i( a(", "i[ a[", "i{ a{", "i< a<", "i\" a\"", "i' a'", "i` a`", "it at", "text objects"],
  5: ["/ ?", "n N", "* #", "d/ c/", ":s", ":%s/g", ":%s/gc", "regex", "capture groups", ":g", ":v", "search substitute"],
  6: ["v", "V", "Ctrl-v", "visual d", "visual c", "visual y", "visual >", "gU gu", "block I", "block A", "block r", "visual modes"],
  7: ["counts", "3dd 5dw", "3cw 2cc", "42G :97", "efficient objects", ".", "count objects", "precision", "combinations"],
  8: ["\"a", "named registers", "numbered registers", "\"A", "\"=", "\"_", "\"+", "special registers", "register swap", "registers"],
  9: ["q @", "20@q", "line macro", "EOF macro", "recursive macro", "two macros", "edit macro", "Ctrl-a", "macro ex", "macros"],
  10: ["ma `a", "'a `a", "mA", "`[ `] `.", "`^", "Ctrl-o Ctrl-i", "g; g,", "operator mark", "marks jumps"],
  11: ["ranges", ":copy", ":move", ":sort", ":read", ":write", ":%normal", ":global copy", ":global substitute", "chained ex", "ex mastery"],
  12: [":split :vsplit", "Ctrl-w hjkl", "Ctrl-w resize", ":ls :bn :bp", ":edit :bdelete", "cross pane yank", "tabs", "Ctrl-^", "move split", ":close", ":only", "windows buffers tabs"],
  13: ["JSON", "substitution", "macro", "capture groups", "comments", "global normal", "logs", "unique sort", "alignment", "all skills"],
  14: ["nvim", ":lua :=", "incsearch", ":terminal", "leader find", "Telescope grep", "which-key", ":Lazy", "AstroNvim", "AstroCommunity", "statusline", "tabufline", "themes", "chadrc", "init.lua", "lazy.nvim spec", "plugin manager", "Mason", "LSP", "Telescope"]
};

const PARS = {
  1: [3, 2, 8, 8, 4, 7, 18],
  2: [5, 6, 4, 4, 4, 3, 5, 4, 4, 3, 3, 3, 3, 28],
  3: [3, 4, 9, 8, 6, 5, 4, 3, 6, 8, 6, 24],
  4: [4, 3, 3, 5, 4, 5, 4, 5, 5, 4, 5, 32],
  5: [4, 4, 3, 5, 6, 8, 9, 8, 10, 6, 6, 20],
  6: [5, 4, 6, 5, 6, 5, 4, 6, 5, 5, 4, 28],
  7: [5, 5, 5, 4, 12, 8, 10, 8, 30],
  8: [5, 8, 5, 6, 6, 7, 6, 6, 9, 35],
  9: [8, 5, 10, 8, 12, 14, 10, 12, 16, 25],
  10: [4, 5, 6, 6, 4, 8, 6, 7, 30],
  11: [6, 5, 6, 8, 5, 7, 5, 8, 9, 14, 20],
  12: [5, 4, 5, 6, 5, 9, 6, 3, 4, 3, 3, 28],
  13: [22, 12, 18, 14, 8, 20, 16, 10, 24, 30],
  14: [6, 7, 7, 8, 9, 9, 8, 6, 8, 10, 7, 8, 9, 10, 8, 12, 7, 9, 12, 15]
};

function buildLevel(chapter, title, index) {
  const id = `${chapter.number}.${index + 1}`;
  const concept = CONCEPTS[chapter.number][index];
  const content = contentFor(chapter.number, index, title, concept);
  const boss = title.startsWith("BOSS:");
  return {
    id,
    chapter: chapter.number,
    chapterTitle: chapter.title,
    title,
    story: boss ? `${chapter.hook} This final trial combines the chapter's lessons.` : chapter.hook,
    task: content.task,
    initial: content.initial,
    expected: content.expected,
    validate: null,
    par: [...content.solution].length,
    parSolution: content.solution,
    tutorial: index === 0 ? {
      concept,
      body: `This chapter introduces ${concept}.\n\nWork in Normal mode whenever possible. Read the task, make the smallest precise edit, then save and quit with :wq.`
    } : null,
    hint: content.hint || `Practice ${concept}. A valid expert route is shown in Solution Replay after the attempt.`,
    nudge: `Which ${concept} command moves or edits the target with the least repeated input?`,
    vimrcExtra: null,
    concepts: concept.split(" "),
    primaryConcept: concept,
    difficulty: chapter.difficulty,
    boss,
    requiresNvim: chapter.number === 14
  };
}

export const chapters = CHAPTERS.map(({ titles, ...chapter }) => ({
  ...chapter,
  levelCount: titles.length
}));

export const levels = CHAPTERS.flatMap((chapter) =>
  chapter.titles.map((title, index) => buildLevel(chapter, title, index))
);

export function getLevel(id) {
  return levels.find((level) => level.id === id);
}

export function getChapter(number) {
  return levels.filter((level) => level.chapter === Number(number));
}

export function publicLevel(level, full = false) {
  if (!level) return null;
  const output = { ...level };
  delete output.validate;
  if (!full) {
    delete output.initial;
    delete output.expected;
    delete output.parSolution;
    delete output.vimrcExtra;
  }
  return output;
}
