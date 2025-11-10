// LevelSelectScreen.tsx
// หน้าจอเลือกระดับความยาก - Mobile First Design
// Level selection screen with 3 difficulty levels

import React from "react";
import { motion } from "framer-motion";
import Button from "../UI/Button";
import {
  Lock,
  Star,
  ChevronLeft,
  Clock,
  HelpCircle,
  Dice6,
  Zap,
} from "lucide-react";
import { gameLevels } from "../../data/levels";
import { isLevelUnlocked } from "../../utils/localStorage";
import { getBoardInfo } from "../../data/boardTiles";
import { GameMode } from "../../types/game.types";

interface LevelSelectScreenProps {
  onSelectLevel: (levelId: number) => void;
  onBack: () => void;
  gameMode?: GameMode;
}

const LevelSelectScreen: React.FC<LevelSelectScreenProps> = ({
  onSelectLevel,
  onBack,
  gameMode = "quiz",
}) => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "from-green-400 to-green-600";
      case "medium":
        return "from-yellow-400 to-orange-500";
      case "hard":
        return "from-red-500 to-red-700";
      default:
        return "from-gray-400 to-gray-600";
    }
  };

  const getDifficultyEmoji = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "😊";
      case "medium":
        return "🤔";
      case "hard":
        return "😤";
      default:
        return "❓";
    }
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

      {/* Overlay for better UI visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-900/50 via-red-900/60 to-red-900/50 backdrop-blur-[0.5px]"></div>

      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 border-4 border-gold-300 rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 border-4 border-gold-300 rounded-full animate-pulse-slow"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 border-4 border-gold-300 rotate-45 opacity-50"></div>
      </div>

      {/* Back Button */}
      <motion.button
        onClick={onBack}
        className="fixed top-4 left-4 z-50 bg-white/20 backdrop-blur-sm p-3 rounded-full shadow-lg active:scale-95 transition-transform"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </motion.button>

      {/* Main Content */}
      <div className="relative z-10 px-4 py-8 safe-area-top safe-area-bottom">
        {/* Title Section */}
        <motion.div
          className="text-center mb-8 mt-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Mode Icon */}
          <div className="flex items-center justify-center gap-4 mb-4">
            {gameMode === "quiz" ? (
              <Zap className="w-12 h-12 text-gold-300" />
            ) : (
              <Dice6 className="w-12 h-12 text-gold-300" />
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 drop-shadow-2xl">
            {gameMode === "quiz" ? "Quiz Mode" : "Board Game Mode"}
          </h1>
          <h2 className="font-thai text-3xl sm:text-4xl font-bold text-gold-300 mb-2 drop-shadow-lg">
            {gameMode === "quiz" ? "โหมดตอบคำถาม" : "โหมดกระดาน"}
          </h2>
          <p className="font-display text-lg text-white/80 mb-2">
            {gameMode === "quiz"
              ? "Fast-paced question & answer"
              : "Journey through China adventure"}
          </p>
          <p className="font-chinese text-2xl text-gold-200">选择难度</p>
        </motion.div>

        {/* Level Cards Grid */}
        <motion.div
          className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {gameLevels.map((level) => {
            const unlocked = isLevelUnlocked(level.id);
            const difficultyColor = getDifficultyColor(level.difficulty);
            const emoji = getDifficultyEmoji(level.difficulty);

            // Get board game info if in board game mode
            const boardInfo =
              gameMode === "boardGame"
                ? getBoardInfo(level.difficulty as "easy" | "medium" | "hard")
                : null;

            return (
              <motion.div
                key={level.id}
                variants={cardVariants}
                whileHover={unlocked ? { scale: 1.05, y: -5 } : {}}
                whileTap={unlocked ? { scale: 0.95 } : {}}
              >
                <div
                  className={`
                    relative bg-white rounded-3xl shadow-2xl p-6 sm:p-8
                    border-4 transition-all duration-300 cursor-pointer
                    ${
                      unlocked
                        ? "border-gold-400 hover:border-gold-500 hover:shadow-gold"
                        : "border-gray-300 bg-gray-100 opacity-70 cursor-not-allowed"
                    }
                  `}
                  onClick={() => unlocked && onSelectLevel(level.id)}
                >
                  {/* Lock Icon for Locked Levels */}
                  {!unlocked && (
                    <div className="absolute top-4 right-4">
                      <Lock className="w-8 h-8 text-gray-400" />
                    </div>
                  )}

                  {/* Level Number Badge */}
                  <div
                    className={`
                      absolute -top-4 -left-4 w-16 h-16 rounded-full
                      flex items-center justify-center text-3xl font-bold text-white shadow-xl
                      bg-gradient-to-br ${difficultyColor}
                    `}
                  >
                    {level.id}
                  </div>

                  {/* Difficulty Emoji */}
                  <div className="text-center mb-4 mt-4">
                    <div className="text-7xl sm:text-8xl mb-3 animate-float">
                      {unlocked ? emoji : "🔒"}
                    </div>
                  </div>

                  {/* Level Name */}
                  <div className="text-center mb-4">
                    <h3 className="font-thai text-2xl sm:text-3xl font-bold text-gray-800 mb-1">
                      {level.nameThai}
                    </h3>
                    <p className="font-display text-lg text-gray-600">
                      {level.name}
                    </p>
                  </div>

                  {/* Level Details - Mode Specific */}
                  <div className="space-y-3 mb-4">
                    {gameMode === "quiz" ? (
                      <>
                        <div className="flex items-center justify-center gap-2 text-gray-700">
                          <Clock className="w-5 h-5" />
                          <span className="font-thai text-base">
                            {level.timeLimit} วินาที
                          </span>
                        </div>
                        <div className="flex items-center justify-center gap-2 text-gray-700">
                          <HelpCircle className="w-5 h-5" />
                          <span className="font-thai text-base">
                            {level.questionsCount} คำถาม
                          </span>
                        </div>
                      </>
                    ) : (
                      boardInfo && (
                        <>
                          <div className="flex items-center justify-center gap-2 text-gray-700">
                            <Dice6 className="w-5 h-5" />
                            <span className="font-thai text-base">
                              {boardInfo.totalTiles} ช่อง
                            </span>
                          </div>
                          <div className="flex items-center justify-center gap-2 text-gray-700">
                            <span className="text-lg">🧧</span>
                            <span className="font-thai text-base">
                              {boardInfo.treasureCount} ซองแดง
                            </span>
                          </div>
                          <div className="flex items-center justify-center gap-2 text-gray-700">
                            <span className="text-lg">🐉</span>
                            <span className="font-thai text-base">
                              {boardInfo.dragonCount} มังกร
                            </span>
                          </div>
                        </>
                      )
                    )}
                  </div>

                  {/* Level Features - Only for Quiz Mode */}
                  {gameMode === "quiz" && (
                    <div className="bg-gray-50 rounded-xl p-3 mb-4">
                      <p className="text-xs font-thai text-gray-600 text-center mb-2">
                        แสดง:
                      </p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {level.showChinese && (
                          <span className="badge bg-red-100 text-red-700 text-xs">
                            汉字
                          </span>
                        )}
                        {level.showPinyin && (
                          <span className="badge bg-blue-100 text-blue-700 text-xs">
                            Pinyin
                          </span>
                        )}
                        {level.showThai && (
                          <span className="badge bg-green-100 text-green-700 text-xs">
                            ไทย
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Board Game Features */}
                  {gameMode === "boardGame" && boardInfo && (
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-3 mb-4 border-2 border-orange-200">
                      <p className="text-xs font-thai text-gray-600 text-center mb-2">
                        ความท้าทาย:
                      </p>
                      <div className="flex flex-wrap gap-2 justify-center text-xs">
                        <span className="badge bg-blue-100 text-blue-700">
                          📚 {boardInfo.questionCount} คำถาม
                        </span>
                        <span className="badge bg-purple-100 text-purple-700">
                          ⭐ {boardInfo.specialCount} พิเศษ
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Stars (Placeholder for completed levels) */}
                  {unlocked && (
                    <div className="flex justify-center gap-2 mb-2">
                      {[1, 2, 3].map((star) => (
                        <Star
                          key={star}
                          className="w-7 h-7 text-gray-300 fill-gray-300"
                        />
                      ))}
                    </div>
                  )}

                  {/* Play Button for Unlocked Levels */}
                  {unlocked ? (
                    <motion.div
                      className="mt-4"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div
                        className={`
                          w-full py-3 rounded-xl font-thai font-bold text-white text-center
                          bg-gradient-to-r ${difficultyColor} shadow-lg
                        `}
                      >
                        🎮 เริ่มเล่น
                      </div>
                    </motion.div>
                  ) : (
                    <div className="mt-4">
                      <div className="w-full py-3 rounded-xl font-thai font-bold text-gray-500 text-center bg-gray-200">
                        🔒 ล็อค
                      </div>
                      <p className="text-xs font-thai text-gray-500 text-center mt-2">
                        ผ่านด่านก่อนหน้าด้วย 2 ดาว
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Info Footer */}
        <motion.div
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20">
            <h3 className="font-thai text-xl font-bold text-white mb-3">
              💡 เคล็ดลับ
            </h3>
            <div className="space-y-2 text-sm sm:text-base font-thai text-white/90">
              <p>⭐ ตอบถูก = +10 คะแนน</p>
              <p>⚡ ตอบเร็ว (&lt;5 วินาที) = +5 โบนัส</p>
              <p>🔥 ตอบถูก 3 ข้อติด = คะแนน x2</p>
              <p>❤️ หัวใจ 3 ดวง ต่อเกม</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default LevelSelectScreen;
