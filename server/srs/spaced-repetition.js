export function buildReview(progress, levels) {
  const weak = Object.entries(progress.weakness)
    .map(([concept, value]) => ({
      concept,
      score: value.attempts ? (value.failures + value.lowGrades * 0.6) / value.attempts : 0
    }))
    .filter((item) => item.score >= 0.35)
    .sort((a, b) => b.score - a.score);
  const chosen = [];
  for (const item of weak) {
    const level = levels.find((candidate) => !candidate.boss && candidate.primaryConcept === item.concept);
    if (level && !chosen.includes(level.id)) chosen.push(level.id);
    if (chosen.length === 5) break;
  }
  return { concepts: weak.slice(0, 3), levelIds: chosen };
}
