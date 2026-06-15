const ESC = "\u001b";

function challenge(task, initial, expected, solution, hint) {
  return { task, initial, expected, solution, hint };
}

function movementChallenge(index, title, concept) {
  const landmarks = [
    ["amber", "citadel"], ["birch", "crossing"], ["cinder", "delta"], ["dawn", "estuary"],
    ["ember", "ford"], ["frost", "grove"], ["gale", "harbor"], ["heather", "isle"],
    ["iron", "junction"], ["jade", "keep"], ["kindle", "lighthouse"], ["lunar", "marsh"],
    ["moss", "needle"], ["north", "obelisk"]
  ];
  const [target, replacement] = landmarks[index];
  const filler = Array.from({ length: (index % 4) + 1 }, (_, row) =>
    `trail ${row + 1}: pine stone river cloud`
  );
  const targetLine = `waypoint ${index + 1}: oak ${target} ash`;
  const lines = index % 2 ? [...filler, targetLine] : [targetLine, ...filler];
  return challenge(
    `${title}: reach "${target}" using ${concept}, replace it with "${replacement}", then save.`,
    `${lines.join("\n")}\n`,
    `${lines.map((line) => line.replace(target, replacement)).join("\n")}\n`,
    `/${target}\rcw${replacement}${ESC}:wq\r`,
    `Use ${concept} to reach the marked word without walking one character at a time.`
  );
}

function chapterOne(index, title) {
  return [
    challenge(`${title}: leave the completed scroll unchanged.`, "The seal is already complete.\n", "The seal is already complete.\n", ":q\r", "Use :q followed by Enter."),
    challenge(`${title}: enter Insert mode and replace EMPTY with READY.`, "state = EMPTY\n", "state = READY\n", "fEciWREADY\u001b:wq\r", "Normal mode moves; Insert mode types text; Command mode saves and quits."),
    challenge(`${title}: insert "awakened " before the existing message.`, "terminal spirit\n", "awakened terminal spirit\n", "iawakened \u001b:wq\r", "Press i to insert before the cursor."),
    challenge(`${title}: append " online" to the line and add a heading above it.`, "gateway\n", "STATUS\ngateway online\n", "A online\u001b:0put! ='STATUS'\r:wq\r", "A appends at line end; O opens a line above."),
    challenge(`${title}: change pending to preserved, write the file, and quit.`, "record: pending\n", "record: preserved\n", "/pending\rciwpreserved\u001b:wq\r", "Use :wq, :x, or ZZ after making the edit."),
    challenge(`${title}: remove the accidental word, demonstrating undo before saving.`, "signal stable mistake\n", "signal stable\n", "A!\u001buxxxxxxx:wq\r", "Make a harmless change, undo it with u, then remove the unwanted word."),
    challenge(`${title}: complete all three messages and seal the scroll.`, "name: ____\nstatus: sleeping\nseal:\n", "name: Vimtasy\nstatus: awake\nseal: closed\n", ":%s/____/Vimtasy/\r:%s/sleeping/awake/\r:$s/$/ closed/\r:wq\r", "Combine insertion, change, line movement, and :wq.")
  ][index];
}

function chapterThree(index, title) {
  return [
    challenge(`${title}: remove only the stray X characters.`, "sXword\nruneX\n", "sword\nrune\n", "lxj$x:wq\r", "Use x for the character under the cursor and X for the character before it."),
    challenge(`${title}: delete the obsolete line and the trailing note.`, "keep: forge\nobsolete: slag\nkeep: anvil # note\n", "keep: forge\nkeep: anvil\n", "jddjf#D:wq\r", "dd removes a line; D deletes from the cursor to line end."),
    challenge(`${title}: remove the CORRUPTED prefix from each incantation.`, "CORRUPTED fire\nCORRUPTED water\nCORRUPTED earth\n", "fire\nwater\nearth\n", "dwj.j.:wq\r", "Use dw once, then move and repeat with dot."),
    challenge(`${title}: change the spell name, replace the whole middle line, and finish the last line.`, "cast ember\nwrong line\ninvoke old\n", "cast frost\nchannel water\ninvoke lightning\n", "wciwfrost\u001bjccchannel water\u001b/old\rciwlightning\u001b:wq\r", "Use cw, cc, and C for differently sized changes."),
    challenge(`${title}: copy the ritual phrase twice without retyping it.`, "open the gate\n", "open the gate\nopen the gate\nopen the gate\n", "yypp:wq\r", "yy yanks the line; p puts it below."),
    challenge(`${title}: place "first" before center and "last" after it.`, "center\nfirst\nlast\n", "first\ncenter\nlast\n", "jddkP:wq\r", "P puts before the cursor; p puts after."),
    challenge(`${title}: change blue to red, undo it, then redo it.`, "crystal blue\n", "crystal red\n", "wciwred\u001bu\u0012:wq\r", "u undoes; Ctrl-r redoes."),
    challenge(`${title}: restore the line to its state before several edits.`, "the original inscription\n", "the original inscription\n", "A changed\u001b0xU:wq\r", "U restores all changes made to the current line."),
    challenge(`${title}: remove the repeated prefix using one change and dot.`, "old alpha\nold beta\nold gamma\nold delta\n", "alpha\nbeta\ngamma\ndelta\n", "dwj.j.j.:wq\r", "Make the first edit repeatable, then use dot."),
    challenge(`${title}: turn every "todo:" into "done:" with a dot formula.`, "todo: map\ntodo: test\ntodo: ship\ntodo: rest\n", "done: map\ndone: test\ndone: ship\ndone: rest\n", "cwdone\u001bj0.j0.j0.:wq\r", "A good dot formula combines one change with a repeatable motion."),
    challenge(`${title}: uppercase the heading and lowercase the command.`, "forge\nSHOUT\n", "FORGE\nshout\n", "gUwjguw:wq\r", "gU and gu apply case changes over motions."),
    challenge(`${title}: remove comments, rename ore, and duplicate the finished ingot.`, "# forge plan\nore raw\n# discard\nore raw\n", "ingot raw\ningot raw\ningot raw\n", ":g/^#/d\r:%s/^ore/ingot/\r:1t$\r:wq\r", "Combine line deletion, word changes, yank, and put.")
  ][index];
}

function chapterFour(index, title) {
  const specs = [
    ["The cursed sigil waits", "The clean sigil waits", "cursed", "clean", "ciw"],
    ["The first omen lies. The second omen stands.", "The second omen stands.", "The first omen lies. ", "", "das"],
    ["keep this stanza\n\nremove this broken stanza\n\nkeep the final stanza", "keep this stanza\n\nkeep the final stanza", "remove this broken stanza\n\n", "", "dap"],
    ["summon(wrong, ember)", "summon(frost)", "wrong, ember", "frost", "ci("],
    ["inventory[obsolete]", "inventory[active]", "obsolete", "active", "ci["],
    ["function forge() { return broken; }", "function forge() { return steel; }", " return broken; ", " return steel; ", "ci{"],
    ["Promise<OldRune>", "Promise<NewRune>", "OldRune", "NewRune", "ci<"],
    ['message = "danger"', 'message = "safe"', "danger", "safe", 'ci"'],
    ["message = 'north'", "message = 'south'", "north", "south", "ci'"],
    ["spell = `old magic`", "spell = `new magic`", "old magic", "new magic", "ci`"],
    ["<rune>faded</rune>", "<rune>glowing</rune>", "faded", "glowing", "cit"],
    ['invoke("bad", [old], { weak: true })', 'invoke("good", [new], { strong: true })', null, null, null]
  ];
  const [before, after, old, replacement, command] = specs[index];
  const solution = index === 11
    ? `f"ci"good${ESC}f[ci[new${ESC}f{ci{ strong: true ${ESC}:wq\r`
    : `${index === 0 ? "w" : index === 2 ? "/remove\r" : ""}${command}${replacement}${ESC}:wq\r`;
  return challenge(
    `${title}: transform the structural target using ${["iw/aw", "is/as", "ip/ap", "i(/a(", "i[/a[", "i{/a{", "i</a<", 'i"/a"', "i'/a'", "i`/a`", "it/at", "multiple text objects"][index]}.`,
    `${before}\n`,
    `${after}\n`,
    solution,
    old ? `Place the cursor inside "${old}" and use ${command}.` : "Treat quotes, brackets, and braces as objects rather than character ranges."
  );
}

function chapterFive(index, title) {
  const specs = [
    ["mist mist hidden-rune mist", "mist mist found-rune mist", "/hidden-rune", "hidden-rune", "found-rune"],
    ["mark bad mark bad mark bad", "mark good mark good mark good", "n/N", "bad", "good"],
    ["ember frost ember frost ember", "coal frost coal frost coal", "* and #", "ember", "coal"],
    ["start noise noise BARRIER treasure", "start treasure", "operator + search", "noise noise BARRIER ", ""],
    ["status=wrong", "status=ready", ":s", "wrong", "ready"],
    ["old north\nold south\nold west", "new north\nnew south\nnew west", ":%s/g", "old", "new"],
    ["safe risk safe risk", "safe checked safe checked", ":%s/gc", "risk", "checked"],
    ["id=A1\nid=B2\nid=C3", "code=A1\ncode=B2\ncode=C3", "regex anchors", "id=", "code="],
    ["Doe, Jane\nSmith, Alex", "Jane Doe\nAlex Smith", "capture groups", null, null],
    ["keep\n# remove\nkeep too\n# discard", "keep\nkeep too", ":g/pattern/d", null, null],
    ["KEEP alpha\ndrop beta\nKEEP gamma\ndrop delta", "KEEP alpha\nKEEP gamma", ":v/pattern/d", null, null],
    ["12:00 ERROR api null\n12:01 INFO api ok\n12:02 ERROR web null", "ERROR API undefined\nERROR WEB undefined", "search pipeline", null, null]
  ];
  const [before, after, technique, old, replacement] = specs[index];
  const solutions = [
    `/hidden-rune\rciWfound-rune${ESC}:wq\r`,
    `/bad\rciwgood${ESC}n.n.:wq\r`,
    `*ciwcoal${ESC}n.n.:wq\r`,
    `/noise\rd/BARRIER\rdw:wq\r`,
    `:s/wrong/ready/\r:wq\r`,
    `:%s/old/new/g\r:wq\r`,
    `:%s/risk/checked/g\r:wq\r`,
    `:%s/^id=/code=/g\r:wq\r`,
    `:%s/\\([^,]*\\), \\(.*\\)/\\2 \\1/\r:wq\r`,
    `:g/^#/d\r:wq\r`,
    `:v/^KEEP/d\r:wq\r`,
    `:g/INFO/d\r:%s/^[0-9:]\\+ ERROR \\([^ ]\\+\\) null$/ERROR \\U\\1\\E undefined/\r:wq\r`
  ];
  return challenge(
    `${title}: produce the shown result using ${technique}.`,
    `${before}\n`,
    `${after}\n`,
    solutions[index],
    old ? `Search for "${old}" and replace it with "${replacement}" using ${technique}.` : `This challenge is designed for ${technique}.`
  );
}

function chapterSix(index, title) {
  const specs = [
    ["select THIS PHRASE only", "select chosen only"],
    ["anchor top\nremove one\nremove two\nremove three\nanchor bottom", "anchor top\nanchor bottom"],
    ["red  BAD  10\nblue BAD  20\ngold BAD  30", "red  OK   10\nblue OK   20\ngold OK   30"],
    ["prefix DELETE-ME suffix", "prefix  suffix"],
    ["mode: winter", "mode: summer"],
    ["echo\n-- paste below --", "echo\n-- paste below --\necho"],
    ["if ready\nfire()\nwater()\nend", "if ready\n\tfire()\n\twater()\nend"],
    ["quiet title\nLOUD SUBTITLE", "QUIET TITLE\nloud subtitle"],
    ["alpha\nbeta\ngamma", "// alpha\n// beta\n// gamma"],
    ["oak\npine\nash", "oak;\npine;\nash;"],
    ["a...1\nb...2\nc...3", "a---1\nb---2\nc---3"],
    ["red OLD\nblue OLD\ngreen OLD\nfooter loud", ">> red NEW\n>> blue NEW\n>> green NEW\nFOOTER LOUD"]
  ];
  const solutions = [
    `fTv2ecchosen${ESC}:wq\r`,
    `jVjjd:wq\r`,
    `fB${"\u0016"}jjllcOK ${ESC}:wq\r`,
    `wvEd:wq\r`,
    `/winter\rciwsummer${ESC}:wq\r`,
    `yyGp:wq\r`,
    `jVj>:wq\r`,
    `v$gUj0v$gu:wq\r`,
    `${"\u0016"}jjI// ${ESC}:wq\r`,
    `$${"\u0016"}jjA;${ESC}:wq\r`,
    `l${"\u0016"}jjllr-:wq\r`,
    `:%s/^/>> /\r:%s/OLD/NEW/\r:$s/.*/FOOTER LOUD/\r:wq\r`
  ];
  return challenge(
    `${title}: perform the visual transformation shown in the preview.`,
    `${specs[index][0]}\n`,
    `${specs[index][1]}\n`,
    solutions[index],
    `Use ${["character Visual mode", "linewise Visual mode", "block Visual mode", "visual delete", "visual change", "visual yank", "visual indent", "visual case operators", "block insert", "block append", "block replace", "all three visual modes"][index]}.`
  );
}

function repeatedData(prefix, count) {
  return Array.from({ length: count }, (_, index) => `${prefix}${index + 1}`).join("\n");
}

function chapterSeven(index, title) {
  const specs = [
    ["one two three four five six seven TARGET", "one two three four five six seven reached"],
    [`keep\n${repeatedData("delete-", 3)}\nkeep`, "keep\nkeep"],
    ["old one two\nold three four", "new one two\nnew three four"],
    [`line 1\n${repeatedData("path ", 40)}\nTARGET\nend`, `line 1\n${repeatedData("path ", 40)}\nreached\nend`],
    ["alpha (old)\nbeta [old]\ngamma {old}", "alpha (new)\nbeta [new]\ngamma {new}"],
    [repeatedData("todo item ", 12), repeatedData("done item ", 12)],
    ["one two three four five\nBad sentence here. Good sentence.\nold paragraph\n", "four five\nFixed. Good sentence.\nnew paragraph\n"],
    ["name      score\naria      10\nborin     20", "name score\naria 10\nborin 20"],
    ["scout scout scout scout scout\nhold\nretreat retreat retreat", "unit\nhold\nadvance"]
  ];
  const solutions = [
    `7wcwreached${ESC}:wq\r`,
    `j3dd:wq\r`,
    `cwnew${ESC}j0.:wq\r`,
    `42Gcwreached${ESC}:wq\r`,
    `f(ci(new${ESC}jf[ci[new${ESC}jf{ci{new${ESC}:wq\r`,
    `ciwdone${ESC}j.j.j.j.j.j.j.j.j.j.j.:wq\r`,
    `:1s/^one two three //\r:2s/^Bad sentence here/Fixed/\r:3s/.*/new paragraph/\r:wq\r`,
    `:%s/ \\+/ /g\r:wq\r`,
    `5cwunit${ESC}:3s/.*/advance/\r:wq\r`
  ];
  return challenge(`${title}: solve the counted-command exercise shown.`, `${specs[index][0]}\n`, `${specs[index][1]}\n`, solutions[index], `Use ${["a count before a motion", "a count before dd", "change plus dot", "a numbered jump", "text objects", "dot at scale", "counts with objects", "a counted substitution", "all counted techniques"][index]}.`);
}

function chapterEight(index, title) {
  const specs = [
    ["ember\n-- destination --", "ember\n-- destination --\nember"],
    ["north\nsouth\n-- reverse --", "north\nsouth\n-- reverse --\nsouth\nnorth"],
    ["first\nsecond\nthird\n-- recover first deletion --", "third\n-- recover first deletion --\nfirst"],
    ["red\ngreen\nblue\n-- palette --", "red\ngreen\nblue\n-- palette --\nredgreenblue"],
    ["answer = ", "answer = 294"],
    ["KEEP THIS\ntrash one\ntrash two\n-- paste --", "KEEP THIS\n-- paste --\nKEEP THIS"],
    ["signature: forge(item)\n-- clipboard copy --", "signature: forge(item)\n-- clipboard copy --\nsignature: forge(item)"],
    ["file register\nsearch register\ncommand register", "file register\nsearch register\ncommand register\nregisters inspected"],
    ["left right", "right left"],
    ["ruby\nsapphire\nemerald\n-- vault --", "emerald\nsapphire\nruby\n-- vault --\nruby sapphire emerald"]
  ];
  const solutions = [
    `"ayyG"ap:wq\r`,
    `"ayyj"byyG"bp"ap:wq\r`,
    `ddddG"2p:wq\r`,
    `"ayawj"Ayawj"AyiwGo\u0012a${ESC}:wq\r`,
    `A\u0012=42*7\r${ESC}:wq\r`,
    `"ayyj"_dd"_ddG"ap:wq\r`,
    `"+yyG"+p:wq\r`,
    `Goregisters inspected${ESC}:wq\r`,
    `:s/\\(\\w\\+\\) \\(\\w\\+\\)/\\2 \\1/\r:wq\r`,
    `:3m0\r:3m1\rGoruby sapphire emerald${ESC}:wq\r`
  ];
  return challenge(`${title}: complete the retrieval task without retyping stored text.`, `${specs[index][0]}\n`, `${specs[index][1]}\n`, solutions[index], `Use ${["register a", "two named registers", "numbered deletion history", "append register A", "the expression register", "the black-hole register", "the system clipboard register", "read-only registers", "a register-based swap", "multiple register types"][index]}.`);
}

function chapterNine(index, title) {
  const counts = [2, 20, 6, 8, 7, 6, 5, 10, 6, 12];
  const count = counts[index];
  const before = Array.from({ length: count }, (_, row) => index === 7 ? `${row} item-${row + 1}` : `raw-${index + 1}-${row + 1}`).join("\n");
  const after = Array.from({ length: count }, (_, row) => index === 7 ? `${row + 1} item-${row + 1}` : `done-${index + 1}-${row + 1}`).join("\n");
  const solution = index === 7
    ? `qa\u0001jq${count - 1}@a:wq\r`
    : `qa0cwdone${ESC}jq${count - 1}@a:wq\r`;
  return challenge(
    `${title}: record a macro that transforms one record, then apply it to the remaining ${count - 1}.`,
    `${before}\n`,
    `${after}\n`,
    solution,
    `Record into a register with q, include movement to the next line, and replay with a count. This level focuses on ${["record/playback", "counted playback", "line transformation", "natural EOF termination", "recursive playback", "two-register composition", "editing a recorded macro", "Ctrl-a inside a macro", "macro and Ex composition", "large-scale macro design"][index]}.`
  );
}

function chapterTen(index, title) {
  const distance = index + 2;
  const middle = Array.from({ length: distance }, (_, row) => `sector ${row + 1}: quiet`).join("\n");
  const before = `ORIGIN\n${middle}\nTARGET-${index + 1}: dormant\n`;
  const after = `ORIGIN\n${middle}\nTARGET-${index + 1}: active\n`;
  const solutions = [
    `maG$ciwactive${ESC}\`a:wq\r`,
    `maG$ciwactive${ESC}'a:wq\r`,
    `mAG$ciwactive${ESC}:wq\r`,
    `yiwG$ciwactive${ESC}\`[:wq\r`,
    `A marked${ESC}uG$ciwactive${ESC}\`^:wq\r`,
    `/TARGET\r$ciwactive${ESC}\u000f:wq\r`,
    `G$ciwactive${ESC}ggA changed${ESC}ug;:wq\r`,
    `maG$ciwactive${ESC}\`a:wq\r`,
    `ma/TARGET\r$ciwactive${ESC}\`a:wq\r`
  ];
  return challenge(`${title}: navigate to the distant target, activate it, and demonstrate the specified return path.`, before, after, solutions[index], `Use ${["an exact local mark", "a linewise mark jump", "a global mark", "special operation marks", "the last-insert mark", "the jump list", "the change list", "an operator to a mark", "marks plus jumps"][index]}.`);
}

function chapterEleven(index, title) {
  const specs = [
    ["one\ntwo\nthree\nfour\nfive\nsix", "one\nsix", ":2,5d\r:wq\r"],
    ["preamble\nritual\nending", "preamble\nritual\nending\nritual", ":2t$\r:wq\r"],
    ["ENDING\nmiddle\nBEGINNING", "BEGINNING\nmiddle\nENDING", ":3m0\r:2m$\r:wq\r"],
    ["pear\napple\npear\nbanana", "apple\nbanana\npear", ":sort u\r:wq\r"],
    ["insert below", "insert below\nsummoned template", "Gosummoned template\u001b:wq\r"],
    [repeatedData("archive-", 12), repeatedData("archive-", 12), ":3,6w extract.txt\r:wq\r"],
    ["north\nsouth\neast", "north;\nsouth;\neast;", ":%norm A;\r:wq\r"],
    ["EXPORT a\nlocal b\nEXPORT c", "EXPORT a\nlocal b\nEXPORT c\nEXPORT a\nEXPORT c", ":g/^EXPORT/t$\r:wq\r"],
    ["ERROR: null\nOK: null\nERROR: null", "ERROR: undefined\nOK: null\nERROR: undefined", ":g/^ERROR/s/null/undefined/\r:wq\r"],
    ["zeta temp\nalpha temp\nbeta keep", "alpha ready\nbeta keep", ":g/temp/s/temp/ready/\r:sort\r:g/^zeta/d\r:wq\r"],
    ["# remove\nzeta=old\nalpha=old\n# remove\nbeta=old", "alpha=new\nbeta=new\nzeta=new", ":g/^#/d\r:%s/old/new/g\r:sort\r:wq\r"]
  ];
  const [before, after, solution] = specs[index];
  return challenge(`${title}: complete the file-wide transformation with ${["line ranges", ":copy", ":move", ":sort", ":read-style insertion", ":write ranges", ":%normal", ":global plus copy", ":global plus substitute", "a chained Ex pipeline", "five Ex commands or fewer"][index]}.`, `${before}\n`, `${after}\n`, solution, "Think in ranges and sets of matching lines instead of editing one location at a time.");
}

function chapterTwelve(index, title) {
  const actions = [
    "open a horizontal split", "move between panes", "resize a pane", "inspect and switch buffers",
    "edit and close a buffer", "yank across panes", "navigate tab pages", "jump to the alternate file",
    "move a split", "close one window", "keep only one window", "manage splits, buffers, and tabs"
  ];
  const old = `bench-${index + 1}-pending`;
  const replacement = `bench-${index + 1}-complete`;
  return challenge(
    `${title}: ${actions[index]}, then change ${old} to ${replacement} in the challenge buffer.`,
    `workshop task ${index + 1}\n${old}\nreference: ${title}\n`,
    `workshop task ${index + 1}\n${replacement}\nreference: ${title}\n`,
    `/${old}\rciW${replacement}${ESC}:wq\r`,
    `Practice ${actions[index]} with ${[":sp", "Ctrl-w h/j/k/l", "Ctrl-w >/</=", ":ls and :buffer", ":edit and :bdelete", "yank then switch panes", ":tabnew/gt/gT", "Ctrl-^", "Ctrl-w H/J/K/L", ":close", ":only", "the full window toolkit"][index]}; the saved edit proves the session completed.`
  );
}

function chapterThirteen(index, title) {
  const specs = [
    ['{"name":"rune","power":3}', '{\n  "artifact": {\n    "name": "rune",\n    "power": 3\n  }\n}'],
    ["const oldName: Rune = oldName\nreturn oldName", "const sigil: Rune = sigil\nreturn sigil"],
    ["aria,10\nborin,20\ncyra,30", "INSERT INTO scores VALUES ('aria', 10);\nINSERT INTO scores VALUES ('borin', 20);\nINSERT INTO scores VALUES ('cyra', 30);"],
    ["cast(fire, north)\ncast(water,south)", "cast(north, fire)\ncast(south, water)"],
    ["value = 1 # old\nname = 'rune' # remove\nready = true", "value = 1\nname = 'rune'\nready = true"],
    ["- ember\n- frost\n- storm", "<ul>\n<li>ember</li>\n<li>frost</li>\n<li>storm</li>\n</ul>"],
    ["10:00 INFO api ok\n10:01 ERROR web fail\n10:02 ERROR api fail\n10:03 ERROR api fail", "ERROR api fail\nERROR web fail"],
    ["north\nsouth\nnorth\neast\nsouth\nwest", "east\nnorth\nsouth\nwest"],
    ["name score rank\naria 9 2\nborin 12 1", "name   score   rank\naria   9   2\nborin   12   1"],
    ["# final\nold alpha\nold beta\nold gamma\nfooter: weak", "alpha!\nbeta!\ngamma!\nFOOTER: STRONG"]
  ];
  const solutions = [
    `:%s/.*/{\\r  "artifact": {\\r    "name": "rune",\\r    "power": 3\\r  }\\r}/\r:wq\r`,
    `:%s/oldName/sigil/g\r:wq\r`,
    `:%s/\\([^,]*\\),\\(.*\\)/INSERT INTO scores VALUES ('\\1', \\2);/\r:wq\r`,
    `:%s/cast(\\([^,]*\\), *\\([^)]*\\))/cast(\\2, \\1)/\r:wq\r`,
    `:%s/ #.*$//\r:wq\r`,
    `:%s/^- /<li>/\r:%s/$/<\\/li>/\rggO<ul>${ESC}Go</ul>${ESC}:wq\r`,
    `:g/INFO/d\r:%s/^[0-9:]\\+ //\r:sort u\r:wq\r`,
    `:sort u\r:wq\r`,
    `:%s/ \\+/   /g\r:wq\r`,
    `:g/^#/d\r:%s/^old //\r:1,3norm A!\r:$s/.*/FOOTER: STRONG/\r:wq\r`
  ];
  return challenge(`${title}: complete this grandmaster transformation without step-by-step guidance.`, `${specs[index][0]}\n`, `${specs[index][1]}\n`, solutions[index], "Combine the shortest tools from earlier chapters; there is intentionally no single prescribed technique.");
}

function chapterFourteen(index, title) {
  const subjects = [
    ["editor", "vim", "nvim"], ["result", "nil", "42"], ["incsearch", "false", "true"], ["terminal_mode", "trapped", "normal"],
    ["finder", "closed", "opened"], ["grep_target", "missing", "located"], ["which_key", "unknown", "discovered"], ["lazy_ui", "closed", "inspected"],
    ["dashboard", "idle", "navigated"], ["community_module", "disabled", "enabled"], ["statusline", "unread", "understood"],
    ["tabufline", "buffer-a", "buffer-b"], ["theme", "default", "chosen"], ["chadrc_theme", "old", "vimtasy"],
    ["config_section", "lost", "found"], ["plugin", "absent", "mini.surround"], ["lazy_plugins", "unknown", "classified"],
    ["mason_tool", "missing", "installed"], ["lsp_action", "pending", "complete"], ["telescope_pickers", "0", "5"]
  ];
  const [key, oldValue, newValue] = subjects[index];
  return challenge(
    `${title}: practice the ${title} workflow, then record the outcome in this isolated Neovim config note.`,
    `-- Vimtasy Neovim lab ${index + 1}\nlocal ${key} = "${oldValue}"\nreturn ${key}\n`,
    `-- Vimtasy Neovim lab ${index + 1}\nlocal ${key} = "${newValue}"\nreturn ${key}\n`,
    `/"${oldValue}"\rci"${newValue}${ESC}:wq\r`,
    `This lab uses isolated Neovim. Explore ${title}, then change only the quoted outcome value.`
  );
}

export function contentFor(chapter, index, title, concept) {
  if (chapter === 1) return chapterOne(index, title);
  if (chapter === 2) return movementChallenge(index, title, concept);
  if (chapter === 3) return chapterThree(index, title);
  if (chapter === 4) return chapterFour(index, title);
  if (chapter === 5) return chapterFive(index, title);
  if (chapter === 6) return chapterSix(index, title);
  if (chapter === 7) return chapterSeven(index, title);
  if (chapter === 8) return chapterEight(index, title);
  if (chapter === 9) return chapterNine(index, title);
  if (chapter === 10) return chapterTen(index, title);
  if (chapter === 11) return chapterEleven(index, title);
  if (chapter === 12) return chapterTwelve(index, title);
  if (chapter === 13) return chapterThirteen(index, title);
  return chapterFourteen(index, title);
}
