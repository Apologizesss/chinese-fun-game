// Game Levels Configuration
// การตั้งค่าระดับความยากของเกม

import { GameLevel } from '../types/game.types';

export const gameLevels: GameLevel[] = [
  {
    id: 1,
    name: 'Easy',
    nameThai: 'ง่าย',
    difficulty: 'easy',
    questionsCount: 10,
    timeLimit: 60,
    unlocked: true,
    showChinese: true,
    showPinyin: true,
    showThai: true,
    showImage: true,
    audioOnly: false,
  },
  {
    id: 2,
    name: 'Medium',
    nameThai: 'กลาง',
    difficulty: 'medium',
    questionsCount: 10,
    timeLimit: 60,
    unlocked: false,
    showChinese: true,
    showPinyin: true,
    showThai: false,
    showImage: true,
    audioOnly: false,
  },
  {
    id: 3,
    name: 'Hard',
    nameThai: 'ยาก',
    difficulty: 'hard',
    questionsCount: 10,
    timeLimit: 60,
    unlocked: false,
    showChinese: true,
    showPinyin: false,
    showThai: false,
    showImage: true,
    audioOnly: true,
  },
];

export const getLevelById = (id: number): GameLevel | undefined => {
  return gameLevels.find((level) => level.id === id);
};

export const getUnlockedLevels = (): GameLevel[] => {
  return gameLevels.filter((level) => level.unlocked);
};

export const unlockNextLevel = (currentLevelId: number): void => {
  const nextLevel = gameLevels.find((level) => level.id === currentLevelId + 1);
  if (nextLevel) {
    nextLevel.unlocked = true;
  }
};
