// Board Game Tiles Data
// ข้อมูลช่องในเกมกระดาน - ธีมการเดินทางในประเทศจีน
// Chinese Journey Theme - Educational Board Game

import { BoardTile, TileType } from "../types/game.types";

// Helper function to create tile positions in a winding path
const createWindingPath = (totalTiles: number): { x: number; y: number }[] => {
  const positions: { x: number; y: number }[] = [];
  const tilesPerRow = 6;

  for (let i = 0; i < totalTiles; i++) {
    const row = Math.floor(i / tilesPerRow);
    const col = i % tilesPerRow;

    if (row % 2 === 0) {
      // Even rows: left to right
      positions.push({ x: col, y: row });
    } else {
      // Odd rows: right to left (snake pattern)
      positions.push({ x: tilesPerRow - 1 - col, y: row });
    }
  }

  return positions;
};

// Define tile templates with Chinese cultural theme
const tileTemplates: Record<
  TileType,
  {
    icon: string;
    title: string;
    titleThai: string;
    description: string;
    descriptionThai: string;
  }
> = {
  start: {
    icon: "🏯",
    title: "Beijing 北京",
    titleThai: "ปักกิ่ง",
    description: "Start your journey through China!",
    descriptionThai: "เริ่มต้นการเดินทางในประเทศจีน!",
  },
  finish: {
    icon: "🏔️",
    title: "Great Wall 长城",
    titleThai: "กำแพงเมืองจีน",
    description: "You've reached the Great Wall!",
    descriptionThai: "คุณถึงกำแพงเมืองจีนแล้ว!",
  },
  treasure: {
    icon: "🧧",
    title: "Red Envelope 红包",
    titleThai: "ซองแดง",
    description: "Answer correctly to receive lucky money! +50 points",
    descriptionThai: "ตอบคำถามถูกเพื่อรับเงินอั่งเปา! +50 คะแนน",
  },
  pirate: {
    icon: "🐉",
    title: "Dragon Challenge 龙",
    titleThai: "ความท้าทายมังกร",
    description: "Face the dragon with your knowledge!",
    descriptionThai: "เผชิญหน้ามังกรด้วยความรู้ของคุณ!",
  },
  map: {
    icon: "🧭",
    title: "Compass 指南针",
    titleThai: "เข็มทิศ",
    description: "Ancient compass guides you forward 2 spaces!",
    descriptionThai: "เข็มทิศโบราณนำทางไปข้างหน้า 2 ช่อง!",
  },
  volcano: {
    icon: "⛰️",
    title: "Steep Mountain 高山",
    titleThai: "ภูเขาสูง",
    description: "Too steep! Go back 2 spaces",
    descriptionThai: "สูงชันเกินไป! ถอยหลัง 2 ช่อง",
  },
  turtle: {
    icon: "🐼",
    title: "Panda Rest 熊猫",
    titleThai: "หมีแพนด้านอน",
    description: "Panda is resting! Miss next turn",
    descriptionThai: "แพนด้านอนหลับ! พักหนึ่งรอบ",
  },
  pufferfish: {
    icon: "🐍",
    title: "Snake Danger 蛇",
    titleThai: "งูพิษ",
    description: "Watch out for snakes! -20 points",
    descriptionThai: "ระวังงู! -20 คะแนน",
  },
  question: {
    icon: "📚",
    title: "Study Time 学习",
    titleThai: "เวลาเรียน",
    description: "Answer the question to continue",
    descriptionThai: "ตอบคำถามเพื่อเดินต่อ",
  },
  lucky: {
    icon: "🎆",
    title: "Fireworks Festival 烟花",
    titleThai: "เทศกาลดอกไม้ไฟ",
    description: "Lucky celebration! Roll again!",
    descriptionThai: "โชคดี! ทอยอีกครั้ง!",
  },
  normal: {
    icon: "🏮",
    title: "Lantern Path 灯笼",
    titleThai: "ทางโคมไฟ",
    description: "Safe passage under lanterns",
    descriptionThai: "ผ่านไปได้อย่างปลอดภัย",
  },
};

// Additional Chinese-themed decorative tiles
const chineseIcons = [
  "🏮", // Lantern
  "🎋", // Bamboo
  "🏯", // Castle/Temple
  "🎎", // Dolls
  "🥟", // Dumpling
  "🍜", // Noodles
  "🎐", // Wind chime
  "🌸", // Cherry blossom
  "🪁", // Kite
  "🎊", // Confetti/Festival
];

// Generate board tiles for easy level (30 tiles)
export const easyBoardTiles: BoardTile[] = (() => {
  const totalTiles = 30;
  const positions = createWindingPath(totalTiles);
  const tiles: BoardTile[] = [];

  // Define special tile positions
  const specialTiles: { position: number; type: TileType }[] = [
    { position: 0, type: "start" },
    { position: 29, type: "finish" },
    { position: 5, type: "treasure" },
    { position: 8, type: "pirate" },
    { position: 12, type: "map" },
    { position: 15, type: "question" },
    { position: 18, type: "treasure" },
    { position: 22, type: "volcano" },
    { position: 25, type: "lucky" },
  ];

  for (let i = 0; i < totalTiles; i++) {
    const special = specialTiles.find((s) => s.position === i);
    const type = special?.type || "normal";
    const template = tileTemplates[type];

    // Randomize normal tile icons for variety
    let icon = template.icon;
    if (type === "normal") {
      icon = chineseIcons[i % chineseIcons.length];
    }

    tiles.push({
      id: i,
      type,
      position: positions[i],
      icon,
      title: template.title,
      titleThai: template.titleThai,
      description: template.description,
      descriptionThai: template.descriptionThai,
      effect: getTileEffect(type),
    });
  }

  return tiles;
})();

// Generate board tiles for medium level (40 tiles)
export const mediumBoardTiles: BoardTile[] = (() => {
  const totalTiles = 40;
  const positions = createWindingPath(totalTiles);
  const tiles: BoardTile[] = [];

  const specialTiles: { position: number; type: TileType }[] = [
    { position: 0, type: "start" },
    { position: 39, type: "finish" },
    { position: 5, type: "treasure" },
    { position: 9, type: "pirate" },
    { position: 12, type: "turtle" },
    { position: 16, type: "map" },
    { position: 20, type: "question" },
    { position: 23, type: "treasure" },
    { position: 27, type: "pufferfish" },
    { position: 30, type: "volcano" },
    { position: 33, type: "pirate" },
    { position: 36, type: "lucky" },
  ];

  for (let i = 0; i < totalTiles; i++) {
    const special = specialTiles.find((s) => s.position === i);
    const type = special?.type || "normal";
    const template = tileTemplates[type];

    let icon = template.icon;
    if (type === "normal") {
      icon = chineseIcons[i % chineseIcons.length];
    }

    tiles.push({
      id: i,
      type,
      position: positions[i],
      icon,
      title: template.title,
      titleThai: template.titleThai,
      description: template.description,
      descriptionThai: template.descriptionThai,
      effect: getTileEffect(type),
    });
  }

  return tiles;
})();

// Generate board tiles for hard level (50 tiles)
export const hardBoardTiles: BoardTile[] = (() => {
  const totalTiles = 50;
  const positions = createWindingPath(totalTiles);
  const tiles: BoardTile[] = [];

  const specialTiles: { position: number; type: TileType }[] = [
    { position: 0, type: "start" },
    { position: 49, type: "finish" },
    { position: 5, type: "treasure" },
    { position: 8, type: "pirate" },
    { position: 11, type: "turtle" },
    { position: 15, type: "map" },
    { position: 18, type: "pufferfish" },
    { position: 22, type: "question" },
    { position: 26, type: "treasure" },
    { position: 29, type: "volcano" },
    { position: 32, type: "pirate" },
    { position: 36, type: "question" },
    { position: 39, type: "treasure" },
    { position: 42, type: "turtle" },
    { position: 45, type: "lucky" },
    { position: 47, type: "pirate" },
  ];

  for (let i = 0; i < totalTiles; i++) {
    const special = specialTiles.find((s) => s.position === i);
    const type = special?.type || "normal";
    const template = tileTemplates[type];

    let icon = template.icon;
    if (type === "normal") {
      icon = chineseIcons[i % chineseIcons.length];
    }

    tiles.push({
      id: i,
      type,
      position: positions[i],
      icon,
      title: template.title,
      titleThai: template.titleThai,
      description: template.description,
      descriptionThai: template.descriptionThai,
      effect: getTileEffect(type),
    });
  }

  return tiles;
})();

// Helper function to get tile effect based on type
function getTileEffect(type: TileType) {
  switch (type) {
    case "treasure":
      return {
        type: "points" as const,
        value: 50,
        requiresQuestion: true,
      };
    case "pirate":
      return {
        type: "question" as const,
        value: 30,
        requiresQuestion: true,
      };
    case "map":
      return {
        type: "move" as const,
        value: 2,
        requiresQuestion: false,
      };
    case "volcano":
      return {
        type: "move" as const,
        value: -2,
        requiresQuestion: false,
      };
    case "turtle":
      return {
        type: "skip" as const,
        value: 1,
        requiresQuestion: false,
      };
    case "pufferfish":
      return {
        type: "penalty" as const,
        value: -20,
        requiresQuestion: false,
      };
    case "question":
      return {
        type: "question" as const,
        value: 20,
        requiresQuestion: true,
      };
    case "lucky":
      return {
        type: "bonus" as const,
        value: 1, // Extra roll
        requiresQuestion: false,
      };
    default:
      return {
        type: "points" as const,
        value: 0,
        requiresQuestion: false,
      };
  }
}

// Get board tiles by difficulty
export const getBoardTilesByDifficulty = (
  difficulty: "easy" | "medium" | "hard",
): BoardTile[] => {
  switch (difficulty) {
    case "easy":
      return easyBoardTiles;
    case "medium":
      return mediumBoardTiles;
    case "hard":
      return hardBoardTiles;
    default:
      return easyBoardTiles;
  }
};

// Get board info
export const getBoardInfo = (difficulty: "easy" | "medium" | "hard") => {
  const tiles = getBoardTilesByDifficulty(difficulty);
  return {
    totalTiles: tiles.length,
    treasureCount: tiles.filter((t) => t.type === "treasure").length,
    dragonCount: tiles.filter((t) => t.type === "pirate").length,
    questionCount: tiles.filter((t) => t.type === "question").length,
    specialCount: tiles.filter(
      (t) => t.type !== "normal" && t.type !== "start" && t.type !== "finish",
    ).length,
  };
};
