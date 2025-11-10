// TileEvent.tsx
// Modal แสดงเหตุการณ์บนช่อง - Tile Event Modal Component
// Shows special events, questions, and effects when landing on tiles

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, Volume2 } from "lucide-react";
import { BoardTile, Question, VocabularyWord } from "../../types/game.types";
import Button from "../UI/Button";

interface TileEventProps {
  tile: BoardTile | null;
  question?: Question | null;
  isOpen: boolean;
  onClose: () => void;
  onAnswer?: (answer: VocabularyWord, isCorrect: boolean) => void;
  onContinue?: () => void;
  playWord?: (word: VocabularyWord) => void;
  soundEnabled?: boolean;
}

const TileEvent: React.FC<TileEventProps> = ({
  tile,
  question,
  isOpen,
  onClose,
  onAnswer,
  onContinue,
  playWord,
  soundEnabled = true,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    if (isOpen && question && question.word && soundEnabled && playWord) {
      playWord(question.word);
    }
  }, [isOpen, question?.id, soundEnabled, playWord]);

  useEffect(() => {
    if (!isOpen) {
      setSelectedAnswer(null);
      setShowResult(false);
      setIsCorrect(false);
    }
  }, [isOpen]);

  if (!tile) return null;

  const handleAnswerSelect = (answer: VocabularyWord) => {
    if (selectedAnswer || !question || !question.correctAnswer) return;

    setSelectedAnswer(answer.id);
    const correct = answer.id === question.correctAnswer.id;
    setIsCorrect(correct);
    setShowResult(true);

    setTimeout(() => {
      if (onAnswer) {
        onAnswer(answer, correct);
      }
    }, 1500);
  };

  const handleContinue = () => {
    if (onContinue) {
      onContinue();
    }
    onClose();
  };

  const getTileTheme = () => {
    switch (tile.type) {
      case "treasure":
        return {
          gradient: "from-red-500 via-red-600 to-red-700",
          icon: "🧧",
          sound: "✨",
        };
      case "pirate":
        return {
          gradient: "from-orange-500 via-orange-600 to-orange-700",
          icon: "🐉",
          sound: "🔥",
        };
      case "map":
        return {
          gradient: "from-blue-500 via-blue-600 to-blue-700",
          icon: "🧭",
          sound: "⭐",
        };
      case "volcano":
        return {
          gradient: "from-gray-600 via-gray-700 to-gray-800",
          icon: "⛰️",
          sound: "💨",
        };
      case "turtle":
        return {
          gradient: "from-pink-500 via-pink-600 to-pink-700",
          icon: "🐼",
          sound: "💤",
        };
      case "pufferfish":
        return {
          gradient: "from-purple-500 via-purple-600 to-purple-700",
          icon: "🐍",
          sound: "⚠️",
        };
      case "question":
        return {
          gradient: "from-yellow-500 via-yellow-600 to-yellow-700",
          icon: "📚",
          sound: "📖",
        };
      case "lucky":
        return {
          gradient: "from-cyan-500 via-cyan-600 to-cyan-700",
          icon: "🎆",
          sound: "🎊",
        };
      default:
        return {
          gradient: "from-indigo-500 via-indigo-600 to-indigo-700",
          icon: tile.icon,
          sound: "✨",
        };
    }
  };

  const theme = getTileTheme();
  const requiresQuestion = tile.effect?.requiresQuestion && question;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute -top-4 -right-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6 text-gray-700" />
              </button>

              {/* Card */}
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div
                  className={`bg-gradient-to-r ${theme.gradient} p-6 sm:p-8 relative overflow-hidden`}
                >
                  {/* Animated Background Icons */}
                  <div className="absolute inset-0 opacity-20">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-6xl"
                        style={{
                          left: `${(i % 3) * 33}%`,
                          top: `${Math.floor(i / 3) * 50}%`,
                        }}
                        animate={{
                          y: [0, -20, 0],
                          rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      >
                        {theme.sound}
                      </motion.div>
                    ))}
                  </div>

                  {/* Title */}
                  <div className="relative z-10 text-center">
                    <motion.div
                      className="text-7xl sm:text-8xl mb-4"
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >
                      {theme.icon}
                    </motion.div>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2 drop-shadow-lg">
                      {tile.title}
                    </h2>
                    <p className="font-thai text-xl sm:text-2xl text-white/90">
                      {tile.titleThai}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  {/* Description */}
                  <div className="text-center mb-6">
                    <p className="font-display text-lg text-gray-700 mb-1">
                      {tile.description}
                    </p>
                    <p className="font-thai text-base text-gray-600">
                      {tile.descriptionThai}
                    </p>
                  </div>

                  {/* Question Section */}
                  {requiresQuestion &&
                    !showResult &&
                    question &&
                    question.word && (
                      <div className="space-y-4">
                        {/* Chinese Character */}
                        <motion.div
                          className="text-center mb-6"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200 }}
                        >
                          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-200">
                            <div className="text-6xl sm:text-7xl font-chinese">
                              {question.word.chinese}
                            </div>
                            {playWord && soundEnabled && (
                              <button
                                onClick={() => playWord(question.word)}
                                className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow active:scale-95"
                              >
                                <Volume2 className="w-6 h-6 text-red-600" />
                              </button>
                            )}
                          </div>
                          <p className="font-thai text-gray-600 mt-2">
                            เลือกคำตอบที่ถูกต้อง
                          </p>
                        </motion.div>

                        {/* Answer Options */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {question.options &&
                            question.options.map((option, index) => (
                              <motion.button
                                key={option.id}
                                onClick={() => handleAnswerSelect(option)}
                                className={`
                              p-4 rounded-xl border-2 transition-all duration-300
                              ${
                                selectedAnswer === option.id
                                  ? "border-blue-500 bg-blue-50 shadow-lg scale-105"
                                  : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-md"
                              }
                            `}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                disabled={selectedAnswer !== null}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <div className="text-lg font-thai font-semibold text-gray-800">
                                  {option.thai}
                                </div>
                                <div className="text-sm text-gray-600 mt-1">
                                  {option.pinyin}
                                </div>
                              </motion.button>
                            ))}
                        </div>
                      </div>
                    )}

                  {/* Result Section */}
                  {showResult && question && question.correctAnswer && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`text-center p-6 rounded-2xl ${
                        isCorrect
                          ? "bg-green-50 border-2 border-green-300"
                          : "bg-red-50 border-2 border-red-300"
                      }`}
                    >
                      <div className="text-6xl mb-3">
                        {isCorrect ? "✅" : "❌"}
                      </div>
                      <h3
                        className={`text-2xl font-bold mb-2 ${
                          isCorrect ? "text-green-700" : "text-red-700"
                        }`}
                      >
                        {isCorrect ? "ถูกต้อง!" : "ผิด!"}
                      </h3>
                      {!isCorrect && (
                        <div className="mt-4 p-4 bg-white rounded-xl">
                          <p className="font-thai text-gray-600 mb-2">
                            คำตอบที่ถูกต้อง:
                          </p>
                          <div className="text-4xl font-chinese mb-2">
                            {question.correctAnswer.chinese}
                          </div>
                          <div className="text-lg font-thai text-gray-700">
                            {question.correctAnswer.thai}
                          </div>
                          <div className="text-sm text-gray-500">
                            {question.correctAnswer.pinyin}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* Effect Display (for non-question tiles) */}
                  {!requiresQuestion && tile.effect && (
                    <div className="text-center p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border-2 border-purple-200">
                      {tile.effect.type === "move" && (
                        <div>
                          <div className="text-5xl mb-3">
                            {tile.effect.value > 0 ? "⏩" : "⏪"}
                          </div>
                          <p className="font-thai text-xl font-semibold text-gray-700">
                            {tile.effect.value > 0
                              ? `ไปข้างหน้า ${tile.effect.value} ช่อง!`
                              : `ถอยหลัง ${Math.abs(tile.effect.value)} ช่อง!`}
                          </p>
                        </div>
                      )}
                      {tile.effect.type === "points" && (
                        <div>
                          <div className="text-5xl mb-3">
                            {tile.effect.value > 0 ? "⭐" : "💔"}
                          </div>
                          <p className="font-thai text-xl font-semibold text-gray-700">
                            {tile.effect.value > 0 ? "+" : ""}
                            {tile.effect.value} คะแนน
                          </p>
                        </div>
                      )}
                      {tile.effect.type === "skip" && (
                        <div>
                          <div className="text-5xl mb-3">😴</div>
                          <p className="font-thai text-xl font-semibold text-gray-700">
                            พักหนึ่งรอบ!
                          </p>
                        </div>
                      )}
                      {tile.effect.type === "bonus" && (
                        <div>
                          <div className="text-5xl mb-3">🎉</div>
                          <p className="font-thai text-xl font-semibold text-gray-700">
                            ทอยลูกเต๋าอีกครั้ง!
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Continue Button */}
                  {(!requiresQuestion || showResult) && (
                    <motion.div
                      className="mt-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Button
                        variant="primary"
                        size="lg"
                        fullWidth
                        onClick={handleContinue}
                        icon={<ChevronRight className="w-5 h-5" />}
                      >
                        <span className="font-thai text-xl">ดำเนินการต่อ</span>
                      </Button>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default TileEvent;
