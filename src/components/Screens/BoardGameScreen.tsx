// BoardGameScreen.tsx
// หน้าจอเกมกระดาน - Board Game Screen
// Main board game mode with dice rolling and Chinese journey adventure

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Pause,
  Play,
  Trophy,
  Volume2,
  VolumeX,
  RotateCcw,
} from "lucide-react";
import Button from "../UI/Button";
import GameBoard from "../BoardGame/GameBoard";
import Dice from "../BoardGame/Dice";
import TileEvent from "../BoardGame/TileEvent";
import {
  BoardTile,
  Question,
  VocabularyWord,
  BoardGameState,
  BoardGameResult,
  Difficulty,
} from "../../types/game.types";
import { getBoardTilesByDifficulty } from "../../data/boardTiles";
import { getRandomWords } from "../../data/vocabulary";

interface BoardGameScreenProps {
  difficulty: Difficulty;
  onQuit: () => void;
  onComplete: (result: BoardGameResult) => void;
  playWord: (word: VocabularyWord) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const BoardGameScreen: React.FC<BoardGameScreenProps> = ({
  difficulty,
  onQuit,
  onComplete,
  playWord,
  soundEnabled,
  onToggleSound,
}) => {
  const [tiles] = useState<BoardTile[]>(getBoardTilesByDifficulty(difficulty));
  const [gameState, setGameState] = useState<BoardGameState>({
    currentTile: 0,
    totalTiles: tiles.length,
    diceValue: 1,
    isRolling: false,
    canRoll: true,
    skipTurns: 0,
    score: 0,
    questionsAnswered: 0,
    correctAnswers: 0,
    treasuresCollected: 0,
    isMoving: false,
    gameMode: "boardGame",
    level: difficulty === "easy" ? 1 : difficulty === "medium" ? 2 : 3,
    isFinished: false,
  });
  const [isPaused, setIsPaused] = useState(false);
  const [showTileEvent, setShowTileEvent] = useState(false);
  const [currentTile, setCurrentTile] = useState<BoardTile | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [turnsUsed, setTurnsUsed] = useState(0);

  // Generate a random question
  const generateQuestion = (): Question | null => {
    try {
      const words = getRandomWords(4);
      if (!words || words.length < 4) {
        console.error("Not enough words to generate question");
        return null;
      }
      const correctWord = words[0];
      return {
        id: `q-${Date.now()}`,
        word: correctWord,
        options: words,
        correctAnswer: correctWord,
        startTime: Date.now(),
      };
    } catch (error) {
      console.error("Error generating question:", error);
      return null;
    }
  };

  // Handle dice roll
  const handleRollDice = () => {
    if (!gameState.canRoll || gameState.isRolling || gameState.isFinished) {
      return;
    }

    // Check if skipping turn
    if (gameState.skipTurns > 0) {
      setGameState((prev) => ({
        ...prev,
        skipTurns: prev.skipTurns - 1,
        canRoll: prev.skipTurns - 1 === 0,
      }));
      setTurnsUsed((prev) => prev + 1);
      return;
    }

    const diceResult = Math.floor(Math.random() * 6) + 1;

    setGameState((prev) => ({
      ...prev,
      diceValue: diceResult,
      isRolling: true,
      canRoll: false,
    }));
  };

  // Handle dice roll complete
  const handleRollComplete = (value: number) => {
    setGameState((prev) => ({
      ...prev,
      isRolling: false,
    }));

    // Move player after a short delay
    setTimeout(() => {
      movePlayer(value);
    }, 500);
  };

  // Move player to new position
  const movePlayer = (steps: number) => {
    setGameState((prev) => ({
      ...prev,
      isMoving: true,
    }));

    const newPosition = Math.min(
      gameState.currentTile + steps,
      tiles.length - 1,
    );

    // Animate movement step by step
    let currentStep = gameState.currentTile;
    const moveInterval = setInterval(() => {
      currentStep++;
      setGameState((prev) => ({
        ...prev,
        currentTile: currentStep,
      }));

      if (currentStep >= newPosition) {
        clearInterval(moveInterval);
        setGameState((prev) => ({
          ...prev,
          isMoving: false,
        }));
        // Use setTimeout to ensure state is updated before handling tile
        setTimeout(() => {
          handleLandOnTile(newPosition);
        }, 100);
      }
    }, 300);

    setTurnsUsed((prev) => prev + 1);
  };

  // Handle landing on a tile
  const handleLandOnTile = (tileIndex: number) => {
    if (!tiles || tileIndex >= tiles.length || tileIndex < 0) {
      console.error("Invalid tile index:", tileIndex);
      setGameState((prev) => ({ ...prev, canRoll: true }));
      return;
    }

    const tile = tiles[tileIndex];
    if (!tile) {
      console.error("Tile not found at index:", tileIndex);
      setGameState((prev) => ({ ...prev, canRoll: true }));
      return;
    }

    setCurrentTile(tile);

    // Check if finished
    if (tile.type === "finish") {
      handleGameComplete();
      return;
    }

    // Handle tile effects
    if (tile.effect) {
      if (tile.effect.requiresQuestion) {
        // Generate question for this tile
        const question = generateQuestion();
        if (question) {
          setCurrentQuestion(question);
          setShowTileEvent(true);
        } else {
          // Failed to generate question, just show tile event
          console.warn(
            "Failed to generate question, showing tile event without question",
          );
          setCurrentQuestion(null);
          setShowTileEvent(true);
        }
      } else {
        // Show tile event without question
        setCurrentQuestion(null);
        setShowTileEvent(true);
      }
    } else {
      // Normal tile, allow next roll
      setGameState((prev) => ({
        ...prev,
        canRoll: true,
      }));
    }
  };

  // Handle answer to question
  const handleAnswer = (answer: VocabularyWord, isCorrect: boolean) => {
    setGameState((prev) => ({
      ...prev,
      questionsAnswered: prev.questionsAnswered + 1,
      correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
    }));

    if (currentTile && currentTile.effect) {
      if (isCorrect) {
        // Apply positive effects
        if (currentTile.effect.type === "points") {
          setGameState((prev) => ({
            ...prev,
            score: prev.score + currentTile.effect!.value,
          }));

          if (currentTile.type === "treasure") {
            setGameState((prev) => ({
              ...prev,
              treasuresCollected: prev.treasuresCollected + 1,
            }));
          }
        } else if (currentTile.effect.type === "question") {
          setGameState((prev) => ({
            ...prev,
            score: prev.score + currentTile.effect!.value,
          }));
        }
      } else {
        // Wrong answer, small penalty
        setGameState((prev) => ({
          ...prev,
          score: Math.max(0, prev.score - 10),
        }));
      }
    }
  };

  // Handle continuing after tile event
  const handleContinueFromEvent = () => {
    if (!currentTile) {
      setShowTileEvent(false);
      setGameState((prev) => ({ ...prev, canRoll: true }));
      return;
    }

    const effect = currentTile.effect;

    if (effect && !effect.requiresQuestion) {
      // Apply non-question effects
      if (effect.type === "move") {
        const newPos = Math.max(
          0,
          Math.min(gameState.currentTile + effect.value, tiles.length - 1),
        );
        setGameState((prev) => ({
          ...prev,
          currentTile: newPos,
        }));
      } else if (effect.type === "points" || effect.type === "penalty") {
        setGameState((prev) => ({
          ...prev,
          score: Math.max(0, prev.score + effect.value),
        }));
      } else if (effect.type === "skip") {
        setGameState((prev) => ({
          ...prev,
          skipTurns: effect.value,
        }));
      } else if (effect.type === "bonus") {
        // Lucky tile - roll again
        setGameState((prev) => ({
          ...prev,
          canRoll: true,
        }));
        setShowTileEvent(false);
        return;
      }
    }

    setShowTileEvent(false);
    setCurrentQuestion(null);

    // Allow next roll
    setGameState((prev) => ({
      ...prev,
      canRoll: true,
    }));
  };

  // Handle game completion
  const handleGameComplete = () => {
    setGameState((prev) => ({
      ...prev,
      isFinished: true,
    }));

    const accuracy =
      gameState.questionsAnswered > 0
        ? (gameState.correctAnswers / gameState.questionsAnswered) * 100
        : 0;

    let stars = 1;
    if (accuracy >= 85) stars = 3;
    else if (accuracy >= 60) stars = 2;

    const result: BoardGameResult = {
      totalScore: gameState.score,
      questionsAnswered: gameState.questionsAnswered,
      correctAnswers: gameState.correctAnswers,
      treasuresCollected: gameState.treasuresCollected,
      turnsUsed: turnsUsed,
      tilesReached: gameState.currentTile,
      stars,
      level: gameState.level,
      date: Date.now(),
      completed: true,
    };

    setTimeout(() => {
      onComplete(result);
    }, 2000);
  };

  // Handle pause/resume
  const handleTogglePause = () => {
    setIsPaused(!isPaused);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Chinatown Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/images/chinatown-bg.jpg)",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-900/50 via-orange-900/60 to-red-900/50 backdrop-blur-[0.5px]"></div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-white/10 backdrop-blur-md border-b border-white/20">
          {/* Home Button */}
          <button
            onClick={onQuit}
            className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
          >
            <Home className="w-6 h-6 text-white" />
          </button>

          {/* Score Display */}
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-2 border border-white/30">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-gold-300" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">
                    {gameState.score}
                  </div>
                  <div className="text-xs font-thai text-white/80">คะแนน</div>
                </div>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-2 border border-white/30">
              <div className="text-center">
                <div className="text-lg font-bold text-white">
                  {gameState.currentTile}/{tiles.length - 1}
                </div>
                <div className="text-xs font-thai text-white/80">ช่อง</div>
              </div>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleSound}
              className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
            >
              {soundEnabled ? (
                <Volume2 className="w-6 h-6 text-white" />
              ) : (
                <VolumeX className="w-6 h-6 text-white" />
              )}
            </button>
            <button
              onClick={handleTogglePause}
              className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
            >
              {isPaused ? (
                <Play className="w-6 h-6 text-white" />
              ) : (
                <Pause className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Game Board */}
        <div className="flex-1 overflow-y-auto py-4">
          <GameBoard
            tiles={tiles}
            currentTile={gameState.currentTile}
            playerPosition={gameState.currentTile}
          />
        </div>

        {/* Dice and Controls */}
        <div className="p-4 bg-white/10 backdrop-blur-md border-t border-white/20">
          <div className="max-w-md mx-auto">
            {/* Skip Turn Warning */}
            {gameState.skipTurns > 0 && (
              <motion.div
                className="mb-4 p-4 bg-pink-500/90 backdrop-blur-md rounded-xl text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="text-4xl mb-2">😴</div>
                <p className="font-thai text-white text-lg font-semibold">
                  พักอยู่ {gameState.skipTurns} รอบ
                </p>
              </motion.div>
            )}

            {/* Dice Container */}
            <div className="flex flex-col items-center gap-4">
              <Dice
                value={gameState.diceValue}
                isRolling={gameState.isRolling}
                onRollComplete={handleRollComplete}
                disabled={!gameState.canRoll || isPaused}
              />

              {/* Roll Button */}
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleRollDice}
                disabled={
                  !gameState.canRoll ||
                  gameState.isRolling ||
                  gameState.isMoving ||
                  isPaused ||
                  gameState.isFinished
                }
                className="text-xl font-thai shadow-2xl"
              >
                {gameState.skipTurns > 0 ? (
                  <span>😴 พัก</span>
                ) : gameState.isRolling ? (
                  <span>🎲 กำลังทอย...</span>
                ) : gameState.isMoving ? (
                  <span>🚶 กำลังเดิน...</span>
                ) : (
                  <span>🎲 ทอยลูกเต๋า</span>
                )}
              </Button>

              {/* Stats */}
              <div className="w-full grid grid-cols-3 gap-2">
                <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 text-center border border-white/30">
                  <div className="text-xl">🧧</div>
                  <div className="text-lg font-bold text-white">
                    {gameState.treasuresCollected}
                  </div>
                  <div className="text-xs font-thai text-white/80">ซองแดง</div>
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 text-center border border-white/30">
                  <div className="text-xl">✅</div>
                  <div className="text-lg font-bold text-white">
                    {gameState.correctAnswers}/{gameState.questionsAnswered}
                  </div>
                  <div className="text-xs font-thai text-white/80">ถูก</div>
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 text-center border border-white/30">
                  <div className="text-xl">🎲</div>
                  <div className="text-lg font-bold text-white">
                    {turnsUsed}
                  </div>
                  <div className="text-xs font-thai text-white/80">รอบ</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tile Event Modal */}
      <TileEvent
        tile={currentTile}
        question={currentQuestion}
        isOpen={showTileEvent}
        onClose={() => setShowTileEvent(false)}
        onAnswer={handleAnswer}
        onContinue={handleContinueFromEvent}
        playWord={playWord}
        soundEnabled={soundEnabled}
      />

      {/* Pause Overlay */}
      <AnimatePresence>
        {isPaused && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 max-w-md mx-4 shadow-2xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">⏸️</div>
                <h2 className="font-thai text-3xl font-bold text-gray-800 mb-2">
                  หยุดชั่วคราว
                </h2>
                <p className="font-display text-gray-600 mb-6">Game Paused</p>

                <div className="space-y-3">
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleTogglePause}
                    icon={<Play className="w-5 h-5" />}
                  >
                    <span className="font-thai">เล่นต่อ</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    fullWidth
                    onClick={onQuit}
                    icon={<Home className="w-5 h-5" />}
                  >
                    <span className="font-thai">กลับหน้าหลัก</span>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Victory Overlay */}
      <AnimatePresence>
        {gameState.isFinished && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-center"
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <motion.div
                className="text-9xl mb-6"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                🏆
              </motion.div>
              <h1 className="font-chinese text-6xl sm:text-7xl text-gold-300 mb-4 drop-shadow-lg">
                完成！
              </h1>
              <p className="font-thai text-4xl text-white mb-2">ยินดีด้วย!</p>
              <p className="font-display text-2xl text-white/80">
                You reached the Great Wall!
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BoardGameScreen;
