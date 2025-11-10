// App.tsx
// Main Application Component - Chinese Fun Game
// คอมโพเนนต์หลักของแอปพลิเคชัน

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HomeScreen from "./components/Screens/HomeScreen";
import ModeSelectScreen from "./components/Screens/ModeSelectScreen";
import LevelSelectScreen from "./components/Screens/LevelSelectScreen";
import GameScreen from "./components/Screens/GameScreen";
import BoardGameScreen from "./components/Screens/BoardGameScreen";
import ResultScreen from "./components/Screens/ResultScreen";
import HighScoreScreen from "./components/Screens/HighScoreScreen";
import HowToPlayScreen from "./components/Screens/HowToPlayScreen";
import { useGameState } from "./hooks/useGameState";
import { useAudio } from "./hooks/useAudio";
import { useTimer } from "./hooks/useTimer";
import {
  Screen,
  ScoreResult,
  GameMode,
  Difficulty,
  BoardGameResult,
} from "./types/game.types";
import {
  recordGameResult,
  updateDailyStreak,
  getSettings,
  updateSettings,
} from "./utils/localStorage";
import "./index.css";

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [selectedMode, setSelectedMode] = useState<GameMode>("quiz");
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<Difficulty>("easy");
  const [boardGameResult, setBoardGameResult] =
    useState<BoardGameResult | null>(null);

  // Load settings from localStorage
  const settings = getSettings();

  // Initialize game state
  const {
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
    updateTime,
    getProgress,
    getResult,
  } = useGameState({
    onGameEnd: () => {
      const result = getResult();
      handleGameEnd(result);
    },
    onLevelComplete: () => {
      handleLevelComplete();
    },
    onAnswerCorrect: () => {
      audio.playCorrect();
    },
    onAnswerWrong: () => {
      audio.playWrong();
    },
  });

  // Initialize audio
  const audio = useAudio({
    soundEnabled: settings.soundEnabled,
    musicEnabled: settings.musicEnabled,
    autoPlay: false,
  });

  // Initialize timer
  const timer = useTimer({
    initialTime: 60,
    onTimeUp: () => {
      if (isGameActive) {
        endGame();
      }
    },
    onTick: (time) => {
      updateTime(time);
      // Play warning sound when time is running out
      if (time === 10) {
        audio.playEffect("tick" as any);
      }
    },
    warningThreshold: 10,
  });

  // Update daily streak on app load
  useEffect(() => {
    updateDailyStreak();
  }, []);

  // Screen transition handler
  const changeScreen = (screen: Screen) => {
    audio.playClick();
    setCurrentScreen(screen);
  };

  // Handle mode selection
  const handleSelectMode = (mode: GameMode) => {
    setSelectedMode(mode);
    changeScreen("levelSelect");
  };

  // Handle start game from level select
  const handleStartGame = (levelId: number) => {
    setSelectedLevel(levelId);

    // Determine difficulty from level ID
    const difficulty: Difficulty =
      levelId === 1 ? "easy" : levelId === 2 ? "medium" : "hard";
    setSelectedDifficulty(difficulty);

    if (selectedMode === "quiz") {
      startGame(levelId);
      timer.resetTimer(60);
      timer.startTimer();
      setCurrentScreen("game");
    } else {
      setCurrentScreen("boardGame");
    }

    if (audio.musicEnabled) {
      audio.startBackgroundMusic();
    }
  };

  // Handle board game complete
  const handleBoardGameComplete = (result: BoardGameResult) => {
    setBoardGameResult(result);
    timer.stopTimer();
    audio.stopBackgroundMusic();
    audio.playLevelComplete();

    // Convert to ScoreResult format for consistency
    const scoreResult: ScoreResult = {
      totalScore: result.totalScore,
      correctAnswers: result.correctAnswers,
      wrongAnswers: result.questionsAnswered - result.correctAnswers,
      timeBonus: 0,
      comboBonus: 0,
      stars: result.stars,
      level: result.level,
      answers: [],
      date: result.date,
    };

    recordGameResult(scoreResult);
    setCurrentScreen("result");
  };

  // Handle game end
  const handleGameEnd = (result: ScoreResult) => {
    timer.stopTimer();
    recordGameResult(result);
    setCurrentScreen("result");
    audio.stopBackgroundMusic();
    audio.playLevelComplete();
  };

  // Handle level complete (all questions answered)
  const handleLevelComplete = () => {
    setTimeout(() => {
      endGame();
    }, 1000);
  };

  // Handle play again
  const handlePlayAgain = () => {
    resetGame();
    timer.resetTimer();
    setBoardGameResult(null);
    changeScreen("levelSelect");
  };

  // Handle go home
  const handleGoHome = () => {
    resetGame();
    timer.resetTimer();
    audio.stopBackgroundMusic();
    setBoardGameResult(null);
    changeScreen("home");
  };

  // Toggle sound
  const handleToggleSound = () => {
    audio.toggleSound();
    updateSettings({ soundEnabled: !audio.soundEnabled });
  };

  // Toggle music
  const handleToggleMusic = () => {
    audio.toggleMusic();
    updateSettings({ musicEnabled: !audio.musicEnabled });
  };

  // Pause game
  const handlePauseGame = () => {
    pauseGame();
    timer.pauseTimer();
  };

  // Resume game
  const handleResumeGame = () => {
    resumeGame();
    timer.resumeTimer();
  };

  // Answer question handler
  const handleAnswerQuestion = (answer: any) => {
    const isCorrect = answerQuestion(answer);

    // Move to next question after delay
    setTimeout(() => {
      if (gameState.currentQuestion < gameState.questions.length - 1) {
        nextQuestion();
      } else {
        // Last question answered
        endGame();
      }
    }, 1500);
  };

  // Screen transition animation
  const pageVariants = {
    initial: {
      opacity: 0,
      scale: 0.95,
    },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      scale: 1.05,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <div className="app min-h-screen w-full overflow-x-hidden bg-gray-100">
      <AnimatePresence mode="wait">
        {currentScreen === "home" && (
          <motion.div
            key="home"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <HomeScreen
              onStartGame={() => changeScreen("modeSelect")}
              onShowLevelSelect={() => changeScreen("modeSelect")}
              onShowHighScore={() => changeScreen("highScore")}
              onShowHowToPlay={() => changeScreen("howToPlay")}
              soundEnabled={audio.soundEnabled}
              onToggleSound={handleToggleSound}
            />
          </motion.div>
        )}

        {currentScreen === "modeSelect" && (
          <motion.div
            key="modeSelect"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <ModeSelectScreen
              onSelectMode={handleSelectMode}
              onBack={() => changeScreen("home")}
            />
          </motion.div>
        )}

        {currentScreen === "levelSelect" && (
          <motion.div
            key="levelSelect"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <LevelSelectScreen
              onSelectLevel={handleStartGame}
              onBack={() => changeScreen("modeSelect")}
              gameMode={selectedMode}
            />
          </motion.div>
        )}

        {currentScreen === "game" && (
          <motion.div
            key="game"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <GameScreen
              gameState={gameState}
              currentQuestion={currentQuestion}
              timeRemaining={timer.timeRemaining}
              isWarning={timer.isWarning}
              progress={getProgress()}
              onAnswer={handleAnswerQuestion}
              onPause={handlePauseGame}
              onResume={handleResumeGame}
              onQuit={handleGoHome}
              playWord={audio.playWord}
              soundEnabled={audio.soundEnabled}
            />
          </motion.div>
        )}

        {currentScreen === "boardGame" && (
          <motion.div
            key="boardGame"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <BoardGameScreen
              difficulty={selectedDifficulty}
              onQuit={handleGoHome}
              onComplete={handleBoardGameComplete}
              playWord={audio.playWord}
              soundEnabled={audio.soundEnabled}
              onToggleSound={handleToggleSound}
            />
          </motion.div>
        )}

        {currentScreen === "result" && (
          <motion.div
            key="result"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <ResultScreen
              result={boardGameResult || getResult()}
              onPlayAgain={handlePlayAgain}
              onHome={handleGoHome}
              onShare={() => {
                // Implement share functionality
                console.log("Share result");
              }}
            />
          </motion.div>
        )}

        {currentScreen === "highScore" && (
          <motion.div
            key="highScore"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <HighScoreScreen onBack={() => changeScreen("home")} />
          </motion.div>
        )}

        {currentScreen === "howToPlay" && (
          <motion.div
            key="howToPlay"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <HowToPlayScreen
              onBack={() => changeScreen("home")}
              onStartGame={() => changeScreen("levelSelect")}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Loading Overlay (if needed) */}
      {/* <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-chinese-red mx-auto"></div>
              <p className="font-thai text-chinese-red mt-4 text-xl">กำลังโหลด...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence> */}
    </div>
  );
};

export default App;
