export function replaySequence(solution, interval = 100) {
  return [...solution].map((key, index) => ({
    key,
    at: index * interval,
    label: key === "\r" ? "Enter" : key === "\u001b" ? "Escape" : key
  }));
}
