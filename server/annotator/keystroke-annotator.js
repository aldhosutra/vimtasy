export function annotate(raw, level) {
  const keylog = String(raw ?? "");
  const notes = [];
  const add = (type, message) => notes.push({ type, message });
  if (/\x1b\x1b/.test(keylog)) add("warning", "You pressed Escape repeatedly. One press is enough to return to Normal mode.");
  if (/\x1b\[[ABCD]/.test(keylog)) add("warning", "Arrow keys were detected. Use h, j, k, and l to stay on the home row.");
  if (/j{5,}|k{5,}/.test(keylog)) add("opportunity", "A count such as 5j or 8k replaces repeated vertical motions.");
  if (/x{4,}/.test(keylog) && level.concepts.some((item) => item.includes("d"))) {
    add("opportunity", "You deleted characters one at a time. An operator with a motion or text object is shorter.");
  }
  if (keylog.includes(".") && level.concepts.includes(".")) add("positive", "You used the dot command to repeat the previous change.");
  if (notes.length === 0) add("positive", `Your solution completed the task with ${level.primaryConcept}.`);
  return notes.slice(0, 3);
}
