import { ACHIEVEMENTS } from "./definitions.js";

function conditionMet(condition, progress, allLevels) {
  const entries = Object.entries(progress.levels);
  if (condition.type === "completed") return entries.filter(([, value]) => value.stars > 0).length >= condition.count;
  if (condition.type === "underPar") return entries.filter(([, value]) => value.bestKeystrokes <= value.par).length >= condition.count;
  if (condition.type === "threeStars") return entries.filter(([, value]) => value.stars === 3).length >= condition.count;
  if (condition.type === "attempts") return progress.stats.totalAttempts >= condition.count;
  if (condition.type === "chapter") {
    const ids = allLevels.filter((level) => level.chapter === condition.chapter).map((level) => level.id);
    return ids.every((id) => progress.levels[id]?.stars > 0);
  }
  return false;
}

export function checkAchievements(progress, allLevels) {
  const unlocked = [];
  for (const achievement of ACHIEVEMENTS) {
    if (progress.achievements[achievement.id]) continue;
    if (conditionMet(achievement.condition, progress, allLevels)) {
      progress.achievements[achievement.id] = { unlockedAt: new Date().toISOString() };
      unlocked.push(achievement);
    }
  }
  return unlocked;
}

export function achievementView(progress) {
  return ACHIEVEMENTS.map((achievement) => ({
    ...achievement,
    unlockedAt: progress.achievements[achievement.id]?.unlockedAt ?? null
  }));
}
