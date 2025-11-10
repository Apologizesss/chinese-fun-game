// Score Calculator Utility
// ฟังก์ชันคำนวณคะแนน

import {
  BASE_POINTS,
  QUICK_ANSWER_BONUS,
  QUICK_ANSWER_TIME,
  WRONG_ANSWER_PENALTY,
  COMBO_MULTIPLIER,
  COMBO_THRESHOLD,
  TIME_BONUS_MULTIPLIER,
  STAR_THRESHOLDS,
} from '../types/game.types';

export interface ScoreCalculation {
  basePoints: number;
  quickBonus: number;
  comboBonus: number;
  totalPoints: number;
  newCombo: number;
}

/**
 * Calculate points for a correct answer
 * คำนวณคะแนนสำหรับคำตอบที่ถูกต้อง
 */
export const calculateCorrectAnswerScore = (
  timeSpent: number,
  currentCombo: number
): ScoreCalculation => {
  let basePoints = BASE_POINTS;
  let quickBonus = 0;
  let comboBonus = 0;

  // Quick answer bonus
  if (timeSpent <= QUICK_ANSWER_TIME) {
    quickBonus = QUICK_ANSWER_BONUS;
  }

  const newCombo = currentCombo + 1;

  // Combo bonus
  if (newCombo >= COMBO_THRESHOLD) {
    comboBonus = basePoints * (COMBO_MULTIPLIER - 1);
  }

  const totalPoints = basePoints + quickBonus + comboBonus;

  return {
    basePoints,
    quickBonus,
    comboBonus,
    totalPoints,
    newCombo,
  };
};

/**
 * Calculate penalty for wrong answer
 * คำนวณคะแนนที่หักเมื่อตอบผิด
 */
export const calculateWrongAnswerPenalty = (): number => {
  return WRONG_ANSWER_PENALTY;
};

/**
 * Calculate time bonus at end of level
 * คำนวณคะแนนโบนัสจากเวลาที่เหลือ
 */
export const calculateTimeBonus = (timeRemaining: number): number => {
  return Math.floor(timeRemaining * TIME_BONUS_MULTIPLIER);
};

/**
 * Calculate total score with all bonuses
 * คำนวณคะแนนรวมทั้งหมด
 */
export const calculateTotalScore = (
  baseScore: number,
  timeBonus: number,
  comboBonus: number = 0
): number => {
  return Math.max(0, baseScore + timeBonus + comboBonus);
};

/**
 * Calculate star rating based on score percentage
 * คำนวณจำนวนดาวตามเปอร์เซ็นต์คะแนน
 */
export const calculateStarRating = (
  score: number,
  maxPossibleScore: number
): number => {
  if (maxPossibleScore === 0) return 0;

  const percentage = (score / maxPossibleScore) * 100;

  if (percentage >= STAR_THRESHOLDS.THREE_STARS) {
    return 3;
  } else if (percentage >= STAR_THRESHOLDS.TWO_STARS) {
    return 2;
  } else if (percentage >= STAR_THRESHOLDS.ONE_STAR) {
    return 1;
  }

  return 0;
};

/**
 * Calculate accuracy percentage
 * คำนวณเปอร์เซ็นต์ความแม่นยำ
 */
export const calculateAccuracy = (
  correctAnswers: number,
  totalQuestions: number
): number => {
  if (totalQuestions === 0) return 0;
  return Math.round((correctAnswers / totalQuestions) * 100);
};

/**
 * Calculate maximum possible score for a level
 * คำนวณคะแนนสูงสุดที่เป็นไปได้
 */
export const calculateMaxPossibleScore = (
  questionsCount: number,
  timeLimit: number
): number => {
  // Base points + quick bonus for all questions + time bonus
  const maxQuestionPoints = questionsCount * (BASE_POINTS + QUICK_ANSWER_BONUS);
  const maxTimeBonus = Math.floor(timeLimit * TIME_BONUS_MULTIPLIER);

  // Assume perfect combo for all questions after threshold
  let comboBonus = 0;
  if (questionsCount >= COMBO_THRESHOLD) {
    const comboQuestions = questionsCount - COMBO_THRESHOLD + 1;
    comboBonus = comboQuestions * BASE_POINTS * (COMBO_MULTIPLIER - 1);
  }

  return maxQuestionPoints + maxTimeBonus + comboBonus;
};

/**
 * Get score message based on performance
 * รับข้อความตามผลการเล่น
 */
export const getScoreMessage = (stars: number): { thai: string; english: string } => {
  switch (stars) {
    case 3:
      return {
        thai: '🎉 เยี่ยมมาก! คุณเก่งมาก!',
        english: '🎉 Excellent! You are amazing!',
      };
    case 2:
      return {
        thai: '👍 ดีมาก! ทำได้ดี!',
        english: '👍 Great job! Well done!',
      };
    case 1:
      return {
        thai: '😊 ดีแล้ว! พยายามต่อไป!',
        english: '😊 Good! Keep trying!',
      };
    default:
      return {
        thai: '💪 อย่าท้อแท้! ลองอีกครั้งนะ!',
        english: '💪 Don\'t give up! Try again!',
      };
  }
};

/**
 * Format score with commas for display
 * จัดรูปแบบคะแนนให้แสดงผลสวยงาม
 */
export const formatScore = (score: number): string => {
  return score.toLocaleString('en-US');
};

/**
 * Calculate ranking based on score
 * คำนวณอันดับตามคะแนน
 */
export const getRanking = (score: number): { rank: string; color: string } => {
  if (score >= 200) {
    return { rank: 'S', color: '#FFD700' }; // Gold
  } else if (score >= 150) {
    return { rank: 'A', color: '#C0C0C0' }; // Silver
  } else if (score >= 100) {
    return { rank: 'B', color: '#CD7F32' }; // Bronze
  } else if (score >= 50) {
    return { rank: 'C', color: '#4169E1' }; // Blue
  } else {
    return { rank: 'D', color: '#808080' }; // Gray
  }
};
