// GameScreen.tsx
// หน้าจอเกมหลัก - Main Gameplay Screen
// Mobile-First Game Screen with Questions and Answers

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Pause, Play, Home, Clock, Heart } from "lucide-react";
import Button from "../UI/Button";
import { GameState, Question, VocabularyWord } from "../../types/game.types";

interface GameScreenProps {
  gameState: GameState;
  currentQuestion: Question | null;
  timeRemaining: number;
  isWarning: boolean;
  progress: number;
  onAnswer: (answer: VocabularyWord) => void;
  onPause: () => void;
  onResume: () => void;
  onQuit: () => void;
  playWord: (word: VocabularyWord) => void;
  soundEnabled: boolean;
}

const GameScreen: React.FC<GameScreenProps> = ({
  gameState,
  currentQuestion,
  timeRemaining,
  isWarning,
  progress,
  onAnswer,
  onPause,
  onResume,
  onQuit,
  playWord,
  soundEnabled,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Auto-play word pronunciation when question appears
  useEffect(() => {
    if (currentQuestion && soundEnabled) {
      playWord(currentQuestion.word);
    }
  }, [currentQuestion?.id]);

  // Handle answer selection
  const handleAnswerClick = (answer: VocabularyWord) => {
    if (selectedAnswer) return; // Prevent multiple selections

    setSelectedAnswer(answer.id);
    const correct = answer.id === currentQuestion?.correctAnswer.id;
    setIsCorrect(correct);
    setShowFeedback(true);

    // Call parent answer handler after delay
    setTimeout(() => {
      onAnswer(answer);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setShowFeedback(false);
    }, 1500);
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
        <div className="text-white text-2xl font-thai">กำลังโหลด...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Chinatown Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/images/chinatown-bg.jpg)",
        }}
      />

      {/* Overlay for better UI visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/50 via-purple-900/60 to-pink-900/50 backdrop-blur-[0.5px]"></div>

      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 border-4 border-white rounded-full animate-pulse-slow"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 safe-area-top">
        <div className="flex items-center justify-between p-4">
          {/* Quit Button */}
          <motion.button
            onClick={onQuit}
            className="bg-white/20 backdrop-blur-sm p-2 rounded-full"
            whileTap={{ scale: 0.9 }}
          >
            <Home className="w-6 h-6 text-white" />
          </motion.button>

          {/* Score */}
          <motion.div
            className="bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full"
            key={gameState.score}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.2, 1] }}
          >
            <div className="text-2xl font-bold text-white">
              💰 {gameState.score}
            </div>
          </motion.div>

          {/* Pause Button */}
          <motion.button
            onClick={gameState.isPaused ? onResume : onPause}
            className="bg-white/20 backdrop-blur-sm p-2 rounded-full"
            whileTap={{ scale: 0.9 }}
          >
            {gameState.isPaused ? (
              <Play className="w-6 h-6 text-white" />
            ) : (
              <Pause className="w-6 h-6 text-white" />
            )}
          </motion.button>
        </div>

        {/* Timer and Lives */}
        <div className="flex items-center justify-between px-4 mt-2">
          {/* Timer */}
          <motion.div
            className={`timer ${isWarning ? "timer-warning" : "bg-white text-gray-800"}`}
            animate={isWarning ? { scale: [1, 1.1, 1] } : {}}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            <Clock className="w-6 h-6 inline mr-1" />
            {timeRemaining}
          </motion.div>

          {/* Lives */}
          <div className="flex gap-2">
            {Array.from({ length: 3 }).map((_, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Heart
                  className={`w-8 h-8 ${
                    index < gameState.lives
                      ? "text-red-500 fill-red-500"
                      : "text-gray-300 fill-gray-300"
                  }`}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-4 mt-4">
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <p className="text-center text-white text-sm mt-2 font-thai">
            คำถามที่ {gameState.currentQuestion + 1} /{" "}
            {gameState.questions.length}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-4 py-8 flex flex-col items-center justify-center min-h-[60vh]">
        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            className="question-card w-full max-w-2xl mb-8"
            initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
            transition={{ duration: 0.5 }}
          >
            {/* Dragon Animation */}
            <motion.div
              className="text-center mb-4"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="text-6xl">🐉</div>
            </motion.div>

            {/* Chinese Character */}
            <div className="text-center mb-6">
              <motion.div
                className="chinese-char mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                {currentQuestion.word.chinese}
              </motion.div>

              {/* Pinyin */}
              <div className="pinyin-text mb-2">
                {currentQuestion.word.pinyin}
              </div>

              {/* Audio Button */}
              <motion.button
                onClick={() => playWord(currentQuestion.word)}
                className="bg-chinese-red text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 mx-auto mt-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Volume2 className="w-5 h-5" />
                <span className="font-thai">ฟังอีกครั้ง</span>
              </motion.button>
            </div>

            {/* Combo Display */}
            {gameState.combo >= 3 && (
              <motion.div
                className="combo-badge"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                🔥 COMBO x{gameState.combo}!
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Answer Options */}
        <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === option.id;
            const isThisCorrect =
              showFeedback && option.id === currentQuestion.correctAnswer.id;
            const isThisWrong = showFeedback && isSelected && !isCorrect;

            return (
              <motion.button
                key={option.id}
                onClick={() => handleAnswerClick(option)}
                disabled={selectedAnswer !== null}
                className={`
                  answer-card transition-all duration-300
                  ${isThisCorrect ? "answer-card-correct" : ""}
                  ${isThisWrong ? "answer-card-wrong" : ""}
                  ${selectedAnswer && !isThisCorrect && !isThisWrong ? "opacity-50" : ""}
                `}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={!selectedAnswer ? { scale: 1.05 } : {}}
                whileTap={!selectedAnswer ? { scale: 0.95 } : {}}
              >
                {/* Option Number */}
                <div className="absolute top-2 left-2 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-700">
                  {index + 1}
                </div>

                {/* Thai Translation */}
                <div className="font-thai text-xl sm:text-2xl font-bold text-gray-800">
                  {option.thai}
                </div>

                {/* English Translation */}
                <div className="text-sm sm:text-base text-gray-600 mt-1">
                  {option.english}
                </div>

                {/* Feedback Icons */}
                {isThisCorrect && (
                  <motion.div
                    className="absolute top-2 right-2"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                  >
                    <div className="text-3xl">✅</div>
                  </motion.div>
                )}
                {isThisWrong && (
                  <motion.div
                    className="absolute top-2 right-2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <div className="text-3xl">❌</div>
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Pause Overlay */}
      <AnimatePresence>
        {gameState.isPaused && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 max-w-md w-full mx-4"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
            >
              <h2 className="text-4xl font-bold text-center mb-8 font-thai">
                ⏸️ พักเกม
              </h2>
              <div className="space-y-4">
                <Button variant="primary" fullWidth onClick={onResume}>
                  ▶️ เล่นต่อ
                </Button>
                <Button variant="secondary" fullWidth onClick={onQuit}>
                  🏠 กลับหน้าหลัก
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GameScreen;
