// HighScoreScreen.tsx
// หน้าจอคะแนนสูงสุด - High Score Leaderboard Screen
// Mobile-First High Score Screen with Statistics

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  Trophy,
  Star,
  Calendar,
  Target,
  TrendingUp,
  Award,
  Trash2,
} from "lucide-react";
import Button from "../UI/Button";
import {
  getHighScores,
  clearHighScores,
  getGameStatistics,
} from "../../utils/localStorage";

interface HighScoreScreenProps {
  onBack: () => void;
}

const HighScoreScreen: React.FC<HighScoreScreenProps> = ({ onBack }) => {
  const [showConfirmClear, setShowConfirmClear] = useState(false);
  const [scores, setScores] = useState(getHighScores());
  const stats = getGameStatistics();

  // Handle clear scores
  const handleClearScores = () => {
    clearHighScores();
    setScores([]);
    setShowConfirmClear(false);
  };

  // Format date
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("th-TH", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Get rank color
  const getRankColor = (index: number) => {
    switch (index) {
      case 0:
        return "from-yellow-400 to-yellow-600"; // Gold
      case 1:
        return "from-gray-300 to-gray-500"; // Silver
      case 2:
        return "from-orange-400 to-orange-600"; // Bronze
      default:
        return "from-blue-400 to-blue-600";
    }
  };

  // Get rank icon
  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return "🥇";
      case 1:
        return "🥈";
      case 2:
        return "🥉";
      default:
        return `#${index + 1}`;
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
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/60 via-pink-900/60 to-red-900/60 backdrop-blur-[0.5px]"></div>

      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 border-4 border-gold-300 rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 border-4 border-gold-300 rounded-full animate-pulse-slow"></div>
        <div className="absolute top-1/2 right-1/4 text-9xl">🏆</div>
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
        {/* Title */}
        <motion.div
          className="text-center mb-8 mt-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 drop-shadow-2xl">
            High Scores
          </h1>
          <h2 className="font-thai text-3xl sm:text-4xl font-bold text-gold-300 mb-2 drop-shadow-lg">
            คะแนนสูงสุด
          </h2>
          <p className="font-chinese text-2xl text-gold-200">最高分数</p>
        </motion.div>

        {/* Statistics Cards */}
        <motion.div
          className="max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Total Games */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="text-3xl mb-2">🎮</div>
            <div className="text-2xl font-bold text-white">
              {stats.totalGamesPlayed}
            </div>
            <p className="text-sm font-thai text-white/80">เกมทั้งหมด</p>
          </div>

          {/* Highest Score */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="text-3xl mb-2">🏆</div>
            <div className="text-2xl font-bold text-gold-300">
              {stats.highestScore}
            </div>
            <p className="text-sm font-thai text-white/80">คะแนนสูงสุด</p>
          </div>

          {/* Accuracy */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="text-3xl mb-2">🎯</div>
            <div className="text-2xl font-bold text-green-300">
              {stats.accuracy}%
            </div>
            <p className="text-sm font-thai text-white/80">ความแม่นยำ</p>
          </div>

          {/* Words Learned */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="text-3xl mb-2">📚</div>
            <div className="text-2xl font-bold text-blue-300">
              {stats.wordsLearned}
            </div>
            <p className="text-sm font-thai text-white/80">คำที่เรียน</p>
          </div>
        </motion.div>

        {/* Leaderboard */}
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-white rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-thai text-2xl sm:text-3xl font-bold text-gray-800 flex items-center gap-2">
                <Trophy className="w-8 h-8 text-gold-500" />
                ตารางคะแนน
              </h3>
              {scores.length > 0 && (
                <button
                  onClick={() => setShowConfirmClear(true)}
                  className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Score List */}
            {scores.length > 0 ? (
              <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-custom">
                {scores.map((score, index) => (
                  <motion.div
                    key={score.id}
                    className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-4 border-2 border-gray-200 hover:border-gold-300 transition-all"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center gap-4">
                      {/* Rank Badge */}
                      <div
                        className={`
                        w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center
                        bg-gradient-to-br ${getRankColor(index)} text-white font-bold text-xl sm:text-2xl
                        shadow-lg flex-shrink-0
                      `}
                      >
                        {getRankIcon(index)}
                      </div>

                      {/* Score Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="text-2xl sm:text-3xl font-bold text-gray-800">
                            {score.score}
                          </div>
                          <div className="flex gap-1">
                            {[...Array(score.stars)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-5 h-5 text-gold-400 fill-gold-400"
                              />
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Award className="w-4 h-4" />
                            <span className="font-thai">
                              ด่าน {score.level}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Target className="w-4 h-4" />
                            <span>{score.accuracy}%</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span className="font-thai truncate">
                              {formatDate(score.date)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="text-6xl mb-4">🏆</div>
                <p className="font-thai text-xl text-gray-600 mb-2">
                  ยังไม่มีคะแนน
                </p>
                <p className="font-thai text-gray-500">
                  เริ่มเล่นเพื่อสร้างสถิติของคุณ!
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Daily Streak */}
        {stats.dailyStreak > 0 && (
          <motion.div
            className="max-w-4xl mx-auto mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center justify-center gap-4">
                <div className="text-5xl">🔥</div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">
                    {stats.dailyStreak}
                  </div>
                  <p className="font-thai text-white text-lg">วันติดต่อกัน</p>
                </div>
                <div className="text-5xl">🔥</div>
              </div>
              <p className="font-thai text-white/90 text-center mt-3">
                เล่นทุกวันเพื่อรักษาสถิติ!
              </p>
            </div>
          </motion.div>
        )}

        {/* Back Button */}
        <motion.div
          className="max-w-md mx-auto mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Button variant="secondary" fullWidth onClick={onBack} size="lg">
            <span className="font-thai">← กลับหน้าหลัก</span>
          </Button>
        </motion.div>
      </div>

      {/* Confirm Clear Modal */}
      <AnimatePresence>
        {showConfirmClear && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowConfirmClear(false)}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 max-w-md w-full"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">⚠️</div>
                <h3 className="font-thai text-2xl font-bold text-gray-800 mb-2">
                  ยืนยันการลบ?
                </h3>
                <p className="font-thai text-gray-600">
                  คะแนนทั้งหมดจะถูกลบและไม่สามารถกู้คืนได้
                </p>
              </div>
              <div className="space-y-3">
                <Button variant="danger" fullWidth onClick={handleClearScores}>
                  <span className="font-thai">🗑️ ลบคะแนนทั้งหมด</span>
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setShowConfirmClear(false)}
                >
                  <span className="font-thai">ยกเลิก</span>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HighScoreScreen;
