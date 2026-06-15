export function buildAnalytics(progress, levels) {
  const played = Object.entries(progress.levels);
  const completed = played.filter(([, value]) => value.stars > 0);
  const ratios = completed
    .filter(([, value]) => Number.isFinite(value.bestKeystrokes))
    .map(([, value]) => value.bestKeystrokes / value.par);
  const weaknesses = Object.entries(progress.weakness)
    .map(([concept, value]) => ({
      concept,
      score: value.attempts ? (value.failures * 0.5 + value.lowGrades * 0.3) / value.attempts : 0
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  return {
    completed: completed.length,
    total: levels.length,
    totalStars: completed.reduce((sum, [, value]) => sum + value.stars, 0),
    averageEfficiency: ratios.length ? ratios.reduce((sum, value) => sum + value, 0) / ratios.length : 0,
    commandFrequency: progress.stats.commandFrequency,
    weaknesses,
    totalKeystrokes: progress.stats.totalKeystrokes,
    totalTime: progress.stats.totalTime
  };
}
