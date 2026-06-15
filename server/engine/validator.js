function normalize(value, trailingWhitespaceSignificant = false) {
  const text = String(value ?? "").replace(/\r\n/g, "\n");
  const lines = text.split("\n");
  const normalized = trailingWhitespaceSignificant
    ? lines
    : lines.map((line) => line.replace(/[ \t]+$/g, ""));
  while (normalized.length > 1 && normalized.at(-1) === "") normalized.pop();
  return `${normalized.join("\n")}\n`;
}

export function validateResult(level, actual) {
  const normalizedActual = normalize(actual, level.trailingWhitespaceSignificant);
  if (typeof level.validate === "function") {
    const lines = normalizedActual.slice(0, -1).split("\n");
    return { isCorrect: Boolean(level.validate(lines)), diff: null };
  }
  const expected = normalize(level.expected, level.trailingWhitespaceSignificant);
  if (normalizedActual === expected) return { isCorrect: true, diff: null };
  const actualLines = normalizedActual.slice(0, -1).split("\n");
  const expectedLines = expected.slice(0, -1).split("\n");
  const changes = [];
  const size = Math.max(actualLines.length, expectedLines.length);
  for (let index = 0; index < size; index += 1) {
    if (actualLines[index] !== expectedLines[index]) {
      changes.push({
        line: index + 1,
        expected: expectedLines[index] ?? "(missing)",
        actual: actualLines[index] ?? "(missing)"
      });
    }
    if (changes.length === 5) break;
  }
  return { isCorrect: false, diff: changes };
}
