// useGameState Hook
// Custom hook for managing game state and logic
// Hook สำหรับจัดการสถานะและตรรกะของเกม

import { useState, useCallback, useEffect } from 'react';
import {
  GameState,
  Question,
  Answer,
  VocabularyWord,
  Screen,
  INITIAL_LIVES,
  QUESTIONS_PER_LEVEL,
} from '../types/game.types';
import {
  getRandomWords,
  getRandomWordsExcluding,
  vocabularyDatabase,
} from '../data/vocabulary';
import { getLevelById } from '../data/levels';
import {
  calculateCorrectAnswerScore,
  calculateWrongAnswerPenalty,
  calculateTimeBonus,
  calculateStarRating,
  calculateMaxPossibleScore,
} from '../utils/scoreCalculator';

export interface UseGameStateOptions {
  onGameEnd?: () => void;
  onLevelComplete?: () => void;
  onAnswerCorrect?: () => void;
  onAnswerWrong?: () => void;
}

export interface UseGameStateReturn {
  gameState: GameState;
  currentQuestion: Question | null;
  isGameActive: boolean;
  isGameOver: boolean;
  startGame: (levelId: number) => void;
  answerQuestion: (selectedWord: VocabularyWord) => boolean;
  nextQuestion: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: () => void;
  resetGame: () => void;
  changeScreen: (screen: Screen) => void;
  toggleSound: () => void;
  toggleMusic: () => void;
  updateTime: (time: number) => void;
  getProgress: () => number;
  getResult: () => any;
}

const INITIAL_STATE: GameState = {
  currentScreen: 'home',
  currentLevel: null,
  currentQuestion: 0,
  questions: [],
  answers: [],
  score: 0,
  lives: INITIAL_LIVES,
  timeRemaining: 0,
  combo: 0,
  isPaused: false,
  isPlaying: false,
  soundEnabled: true,
  musicEnabled: true,
};

export const useGameState = (
  options: UseGameStateOptions = {}
): UseGameStateReturn => {
  const { onGameEnd, onLevelComplete, onAnswerCorrect, onAnswerWrong } = options;

  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);

  // Get current question
  const currentQuestion =
    gameState.questions[gameState.currentQuestion] || null;

  // Check if game is active
  const isGameActive =
    gameState.isPlaying && !gameState.isPaused && gameState.currentScreen === 'game';

  // Check if game is over
  const isGameOver =
    gameState.lives <= 0 ||
    gameState.currentQuestion >= gameState.questions.length ||
    gameState.timeRemaining <= 0;

  // Generate questions for a level
  const generateQuestions = useCallback((levelId: number): Question[] => {
    const level = getLevelById(levelId);
    if (!level) return [];

    const questions: Question[] = [];
    const usedWords = new Set<string>();

    // Get random words for questions
    const availableWords = vocabularyDatabase.filter(
      (word) => !usedWords.has(word.id)
    );

    for (let i = 0; i < level.questionsCount; i++) {
      // Pick a random word that hasn't been used
      const remainingWords = availableWords.filter(
        (word) => !usedWords.has(word.id)
      );

      if (remainingWords.length === 0) break;

      const correctWord =
        remainingWords[Math.floor(Math.random() * remainingWords.length)];
      usedWords.add(correctWord.id);

      // Get 3 random wrong answers
      const wrongOptions = getRandomWordsExcluding(correctWord.id, 3);

      // Combine and shuffle options
      const options = [correctWord, ...wrongOptions].sort(
        () => Math.random() - 0.5
      );

      questions.push({
        id: `q_${levelId}_${i}`,
        word: correctWord,
        options,
        correctAnswer: correctWord,
        startTime: Date.now(),
      });
    }

    return questions;
  }, []);

  // Start game
  const startGame = useCallback(
    (levelId: number) => {
      const level = getLevelById(levelId);
      if (!level) return;

      const questions = generateQuestions(levelId);

      setGameState({
        ...INITIAL_STATE,
        currentScreen: 'game',
        currentLevel: levelId,
        questions,
        timeRemaining: level.timeLimit,
        isPlaying: true,
      });
    },
    [generateQuestions]
  );

  // Answer question
  const answerQuestion = useCallback(
    (selectedWord: VocabularyWord): boolean => {
      if (!currentQuestion || !isGameActive) return false;

      const isCorrect = selectedWord.id === currentQuestion.correctAnswer.id;
      const timeSpent = (Date.now() - currentQuestion.startTime) / 1000;

      let newScore = gameState.score;
      let newCombo = gameState.combo;
      let newLives = gameState.lives;

      if (isCorrect) {
        // Calculate score for correct answer
        const scoreCalc = calculateCorrectAnswerScore(timeSpent, gameState.combo);
        newScore += scoreCalc.totalPoints;
        newCombo = scoreCalc.newCombo;

        if (onAnswerCorrect) {
          onAnswerCorrect();
        }
      } else {
        // Penalty for wrong answer
        const penalty = calculateWrongAnswerPenalty();
        newScore = Math.max(0, newScore + penalty);
        newCombo = 0;
        newLives = Math.max(0, newLives - 1);

        if (onAnswerWrong) {
          onAnswerWrong();
        }
      }

      // Record answer
      const answer: Answer = {
        questionId: currentQuestion.id,
        selectedWord,
        correctWord: currentQuestion.correctAnswer,
        isCorrect,
        timeSpent,
        points: isCorrect
          ? calculateCorrectAnswerScore(timeSpent, gameState.combo).totalPoints
          : calculateWrongAnswerPenalty(),
      };

      setGameState((prev) => ({
        ...prev,
        score: newScore,
        combo: newCombo,
        lives: newLives,
        answers: [...prev.answers, answer],
      }));

      return isCorrect;
    },
    [currentQuestion, isGameActive, gameState, onAnswerCorrect, onAnswerWrong]
  );

  // Next question
  const nextQuestion = useCallback(() => {
    setGameState((prev) => {
      const nextQuestionIndex = prev.currentQuestion + 1;

      // Check if there are more questions
      if (nextQuestionIndex >= prev.questions.length) {
        // Level complete
        if (onLevelComplete) {
          onLevelComplete();
        }
        return prev;
      }

      return {
        ...prev,
        currentQuestion: nextQuestionIndex,
      };
    });
  }, [onLevelComplete]);

  // Pause game
  const pauseGame = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      isPaused: true,
    }));
  }, []);

  // Resume game
  const resumeGame = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      isPaused: false,
    }));
  }, []);

  // End game
  const endGame = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      isPlaying: false,
      currentScreen: 'result',
    }));

    if (onGameEnd) {
      onGameEnd();
    }
  }, [onGameEnd]);

  // Reset game
  const resetGame = useCallback(() => {
    setGameState(INITIAL_STATE);
  }, []);

  // Change screen
  const changeScreen = useCallback((screen: Screen) => {
    setGameState((prev) => ({
      ...prev,
      currentScreen: screen,
    }));
  }, []);

  // Toggle sound
  const toggleSound = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  }, []);

  // Toggle music
  const toggleMusic = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      musicEnabled: !prev.musicEnabled,
    }));
  }, []);

  // Update time
  const updateTime = useCallback((time: number) => {
    setGameState((prev) => ({
      ...prev,
      timeRemaining: time,
    }));
  }, []);

  // Get progress percentage
  const getProgress = useCallback((): number => {
    if (gameState.questions.length === 0) return 0;
    return (gameState.currentQuestion / gameState.questions.length) * 100;
  }, [gameState.currentQuestion, gameState.questions.length]);

  // Get game result
  const getResult = useCallback(() => {
    const correctAnswers = gameState.answers.filter((a) => a.isCorrect).length;
    const wrongAnswers = gameState.answers.filter((a) => !a.isCorrect).length;
    const timeBonus = calculateTimeBonus(gameState.timeRemaining);
    const totalScore = gameState.score + timeBonus;

    const maxPossibleScore = calculateMaxPossibleScore(
      gameState.questions.length,
      60 // Default time limit
    );

    const stars = calculateStarRating(totalScore, maxPossibleScore);

    return {
      totalScore,
      correctAnswers,
      wrongAnswers,
      timeBonus,
      comboBonus: 0,
      stars,
      level: gameState.currentLevel || 1,
      answers: gameState.answers,
      date: Date.now(),
    };
  }, [gameState]);

  // Auto-end game when conditions are met
  useEffect(() => {
    if (isGameActive && isGameOver) {
      endGame();
    }
  }, [isGameActive, isGameOver, endGame]);

  return {
    gameState,
    currentQuestion,
    isGameActive,
    isGameOver,
    startGame,
    answerQuestion,
    nextQuestion,
    pauseGame,
    resumeGame,
    endGame,
    resetGame,
    changeScreen,
    toggleSound,
    toggleMusic,
    updateTime,
    getProgress,
    getResult,
  };
};
