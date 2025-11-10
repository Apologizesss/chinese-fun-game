// LocalStorage Utility
// ฟังก์ชันจัดการข้อมูลใน LocalStorage

import { UserProgress, HighScore, GameSettings, ScoreResult } from '../types/game.types';

const STORAGE_KEYS = {
  USER_PROGRESS: 'chinese_game_user_progress',
  HIGH_SCORES: 'chinese_game_high_scores',
  SETTINGS: 'chinese_game_settings',
  DAILY_STREAK: 'chinese_game_daily_streak',
  LAST_PLAYED: 'chinese_game_last_played',
} as const;

/**
 * Save data to localStorage
 * บันทึกข้อมูลลง localStorage
 */
const saveToStorage = <T>(key: string, data: T): void => {
  try {
    const jsonData = JSON.stringify(data);
    localStorage.setItem(key, jsonData);
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

/**
 * Load data from localStorage
 * โหลดข้อมูลจาก localStorage
 */
const loadFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const jsonData = localStorage.getItem(key);
    if (jsonData) {
      return JSON.parse(jsonData) as T;
    }
    return defaultValue;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return defaultValue;
  }
};

/**
 * Remove data from localStorage
 * ลบข้อมูลจาก localStorage
 */
const removeFromStorage = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing from localStorage:', error);
  }
};

/**
 * Clear all game data from localStorage
 * ลบข้อมูลเกมทั้งหมดจาก localStorage
 */
export const clearAllGameData = (): void => {
  Object.values(STORAGE_KEYS).forEach((key) => {
    removeFromStorage(key);
  });
};

// ============================================
// User Progress Management
// ============================================

const DEFAULT_USER_PROGRESS: UserProgress = {
  totalGamesPlayed: 0,
  totalScore: 0,
  highestScore: 0,
  levelsUnlocked: [1],
  wordsLearned: [],
  achievements: [],
  dailyStreak: 0,
  lastPlayedDate: Date.now(),
  totalCorrectAnswers: 0,
  totalWrongAnswers: 0,
};

export const getUserProgress = (): UserProgress => {
  return loadFromStorage(STORAGE_KEYS.USER_PROGRESS, DEFAULT_USER_PROGRESS);
};

export const saveUserProgress = (progress: UserProgress): void => {
  saveToStorage(STORAGE_KEYS.USER_PROGRESS, progress);
};

export const updateUserProgress = (updates: Partial<UserProgress>): void => {
  const currentProgress = getUserProgress();
  const updatedProgress = { ...currentProgress, ...updates };
  saveUserProgress(updatedProgress);
};

export const addWordsLearned = (wordIds: string[]): void => {
  const progress = getUserProgress();
  const uniqueWords = Array.from(new Set([...progress.wordsLearned, ...wordIds]));
  updateUserProgress({ wordsLearned: uniqueWords });
};

export const unlockLevel = (levelId: number): void => {
  const progress = getUserProgress();
  if (!progress.levelsUnlocked.includes(levelId)) {
    const updatedLevels = [...progress.levelsUnlocked, levelId].sort((a, b) => a - b);
    updateUserProgress({ levelsUnlocked: updatedLevels });
  }
};

export const isLevelUnlocked = (levelId: number): boolean => {
  const progress = getUserProgress();
  return progress.levelsUnlocked.includes(levelId);
};

// ============================================
// High Scores Management
// ============================================

const MAX_HIGH_SCORES = 10;

export const getHighScores = (): HighScore[] => {
  return loadFromStorage(STORAGE_KEYS.HIGH_SCORES, []);
};

export const addHighScore = (scoreResult: ScoreResult): void => {
  const highScores = getHighScores();

  const newScore: HighScore = {
    id: `score_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    playerName: 'Player',
    score: scoreResult.totalScore,
    level: scoreResult.level,
    stars: scoreResult.stars,
    date: scoreResult.date,
    accuracy: Math.round((scoreResult.correctAnswers / (scoreResult.correctAnswers + scoreResult.wrongAnswers)) * 100) || 0,
  };

  const updatedScores = [...highScores, newScore]
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_HIGH_SCORES);

  saveToStorage(STORAGE_KEYS.HIGH_SCORES, updatedScores);
};

export const getHighestScore = (): number => {
  const highScores = getHighScores();
  if (highScores.length === 0) return 0;
  return Math.max(...highScores.map((score) => score.score));
};

export const getScoresByLevel = (level: number): HighScore[] => {
  const highScores = getHighScores();
  return highScores.filter((score) => score.level === level);
};

export const clearHighScores = (): void => {
  removeFromStorage(STORAGE_KEYS.HIGH_SCORES);
};

// ============================================
// Game Settings Management
// ============================================

const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  vibrationEnabled: true,
  difficulty: 'easy',
  language: 'thai',
};

export const getSettings = (): GameSettings => {
  return loadFromStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
};

export const saveSettings = (settings: GameSettings): void => {
  saveToStorage(STORAGE_KEYS.SETTINGS, settings);
};

export const updateSettings = (updates: Partial<GameSettings>): void => {
  const currentSettings = getSettings();
  const updatedSettings = { ...currentSettings, ...updates };
  saveSettings(updatedSettings);
};

export const toggleSound = (): boolean => {
  const settings = getSettings();
  const newValue = !settings.soundEnabled;
  updateSettings({ soundEnabled: newValue });
  return newValue;
};

export const toggleMusic = (): boolean => {
  const settings = getSettings();
  const newValue = !settings.musicEnabled;
  updateSettings({ musicEnabled: newValue });
  return newValue;
};

export const toggleVibration = (): boolean => {
  const settings = getSettings();
  const newValue = !settings.vibrationEnabled;
  updateSettings({ vibrationEnabled: newValue });
  return newValue;
};

// ============================================
// Daily Streak Management
// ============================================

export const updateDailyStreak = (): number => {
  const progress = getUserProgress();
  const lastPlayed = progress.lastPlayedDate;
  const now = Date.now();
  const oneDayMs = 24 * 60 * 60 * 1000;

  const daysSinceLastPlayed = Math.floor((now - lastPlayed) / oneDayMs);

  let newStreak = progress.dailyStreak;

  if (daysSinceLastPlayed === 0) {
    // Same day, keep streak
    newStreak = progress.dailyStreak;
  } else if (daysSinceLastPlayed === 1) {
    // Consecutive day, increment streak
    newStreak = progress.dailyStreak + 1;
  } else {
    // Streak broken, reset to 1
    newStreak = 1;
  }

  updateUserProgress({
    dailyStreak: newStreak,
    lastPlayedDate: now,
  });

  return newStreak;
};

export const getDailyStreak = (): number => {
  const progress = getUserProgress();
  return progress.dailyStreak;
};

// ============================================
// Game Statistics
// ============================================

export const recordGameResult = (result: ScoreResult): void => {
  const progress = getUserProgress();

  const updatedProgress: UserProgress = {
    ...progress,
    totalGamesPlayed: progress.totalGamesPlayed + 1,
    totalScore: progress.totalScore + result.totalScore,
    highestScore: Math.max(progress.highestScore, result.totalScore),
    totalCorrectAnswers: progress.totalCorrectAnswers + result.correctAnswers,
    totalWrongAnswers: progress.totalWrongAnswers + result.wrongAnswers,
    lastPlayedDate: Date.now(),
  };

  saveUserProgress(updatedProgress);
  addHighScore(result);

  // Unlock next level if got 2+ stars
  if (result.stars >= 2) {
    unlockLevel(result.level + 1);
  }

  // Update daily streak
  updateDailyStreak();
};

export const getGameStatistics = () => {
  const progress = getUserProgress();
  const totalQuestions = progress.totalCorrectAnswers + progress.totalWrongAnswers;
  const accuracy = totalQuestions > 0
    ? Math.round((progress.totalCorrectAnswers / totalQuestions) * 100)
    : 0;

  return {
    totalGamesPlayed: progress.totalGamesPlayed,
    totalScore: progress.totalScore,
    highestScore: progress.highestScore,
    accuracy,
    wordsLearned: progress.wordsLearned.length,
    dailyStreak: progress.dailyStreak,
    levelsUnlocked: progress.levelsUnlocked.length,
  };
};

// ============================================
// Achievement Management
// ============================================

export const unlockAchievement = (achievementId: string): void => {
  const progress = getUserProgress();
  const achievements = progress.achievements.map((achievement) =>
    achievement.id === achievementId
      ? { ...achievement, unlocked: true, unlockedDate: Date.now() }
      : achievement
  );
  updateUserProgress({ achievements });
};

export const checkAchievements = (): void => {
  const progress = getUserProgress();

  // Example achievement checks
  if (progress.totalGamesPlayed >= 10) {
    // Unlock "10 Games" achievement
  }

  if (progress.wordsLearned.length >= 50) {
    // Unlock "50 Words" achievement
  }

  if (progress.dailyStreak >= 7) {
    // Unlock "7 Day Streak" achievement
  }
};

// ============================================
// Export/Import Data (for backup)
// ============================================

export const exportGameData = (): string => {
  const data = {
    progress: getUserProgress(),
    highScores: getHighScores(),
    settings: getSettings(),
    exportDate: Date.now(),
  };
  return JSON.stringify(data, null, 2);
};

export const importGameData = (jsonData: string): boolean => {
  try {
    const data = JSON.parse(jsonData);

    if (data.progress) {
      saveUserProgress(data.progress);
    }
    if (data.highScores) {
      saveToStorage(STORAGE_KEYS.HIGH_SCORES, data.highScores);
    }
    if (data.settings) {
      saveSettings(data.settings);
    }

    return true;
  } catch (error) {
    console.error('Error importing game data:', error);
    return false;
  }
};

// ============================================
// Utility Functions
// ============================================

export const isLocalStorageAvailable = (): boolean => {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (error) {
    return false;
  }
};

export const getStorageSize = (): number => {
  let total = 0;
  for (const key in localStorage) {
    if (localStorage.hasOwnProperty(key)) {
      total += localStorage[key].length + key.length;
    }
  }
  return total;
};

export const getStorageSizeFormatted = (): string => {
  const bytes = getStorageSize();
  if (bytes < 1024) return `${bytes} bytes`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};
