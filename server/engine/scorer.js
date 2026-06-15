const CSI_PATTERN = /\x1b\[[0-9;?]*[ -/]*[@-~]/g;

export function countKeystrokes(raw) {
  return [...String(raw ?? "").replace(CSI_PATTERN, "§")].length;
}

export function scoreAttempt({ isCorrect, keystrokes, par, allowArrows = false }) {
  if (!isCorrect) return { grade: "D", stars: 0 };
  const ratio = keystrokes / par;
  let grade = "D";
  if (ratio <= 1) grade = "S";
  else if (ratio <= 1.5) grade = "A";
  else if (ratio <= 2) grade = "B";
  else if (ratio <= 3) grade = "C";
  const stars = allowArrows ? 1 : grade === "S" || grade === "A" ? 3 : grade === "B" ? 2 : 1;
  return { grade, stars };
}
