const chapterIcons = ["S", "W", "B", "L", "H", "P", "T", "A", "M", "C", "E", "N", "G", "V"];

export const ACHIEVEMENTS = [
  ...chapterIcons.map((icon, index) => ({
    id: `ch${index + 1}-complete`,
    icon,
    title: index === 13 ? "The Configurer" : `Chapter ${index + 1} Complete`,
    description: `Complete every level in Chapter ${index + 1}.`,
    category: "Progression",
    xp: index < 3 ? 10 : index < 8 ? 25 : index < 12 ? 50 : 100,
    condition: { type: "chapter", chapter: index + 1 }
  })),
  { id: "first-clear", icon: "*", title: "First Mark", description: "Complete your first level.", category: "Mastery", xp: 10, condition: { type: "completed", count: 1 } },
  { id: "first-par", icon: "*", title: "On Par", description: "Meet or beat par on a level.", category: "Mastery", xp: 10, condition: { type: "underPar", count: 1 } },
  { id: "under-par-10", icon: "+", title: "Sharpshooter", description: "Meet or beat par on 10 levels.", category: "Mastery", xp: 25, condition: { type: "underPar", count: 10 } },
  { id: "three-star-10", icon: "*", title: "Flowing", description: "Earn three stars on 10 levels.", category: "Mastery", xp: 50, condition: { type: "threeStars", count: 10 } },
  { id: "hundred-attempts", icon: "#", title: "The Long Road", description: "Finish 100 challenge attempts.", category: "Endurance", xp: 25, condition: { type: "attempts", count: 100 } },
  { id: "all-levels-complete", icon: "@", title: "Legend", description: "Complete all 160 official levels.", category: "Progression", xp: 100, condition: { type: "completed", count: 160 } }
];
