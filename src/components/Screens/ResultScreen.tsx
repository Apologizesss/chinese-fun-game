// ResultScreen.tsx
// หน้าจอแสดงผลลัพธ์ - Result Screen
// Shows game results with score, stars, and vocabulary review

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import {
  Trophy,
  RotateCcw,
  Home,
  Star,
  Award,
  Target,
  Clock,
  Share2,
} from "lucide-react";
import Button from "../UI/Button";
import { GameState } from "../../types/game.types";
import { getScoreMessage } from "../../utils/scoreCalculator";

interface ResultScreenProps {
  result: ScoreResult;
  onPlayAgain: () => void;
  onHome: () => void;
  onShare?: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  onPlayAgain,
  onHome,
  onShare,
}) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [showStars, setShowStars] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  // Get window size for confetti
  useEffect(() => {
    if (typeof window !== "undefined") {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });

      const handleResize = () => {
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  // Animate score and show confetti
  useEffect(() => {
    // Show confetti for 2+ stars
    if (result.stars >= 2) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }

    // Animate score counting up
    const duration = 2000;
    const steps = 60;
    const increment = result.totalScore / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setAnimatedScore(Math.floor(increment * currentStep));

      if (currentStep >= steps) {
        setAnimatedScore(result.totalScore);
        clearInterval(timer);
        // Show stars after score animation
        setTimeout(() => setShowStars(true), 300);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [result]);

  const scoreMessage = getScoreMessage(result.stars);
  const accuracy = Math.round(
    (result.correctAnswers / (result.correctAnswers + result.wrongAnswers)) *
      100,
  );

  // Star animation variants
  const starVariants = {
    hidden: { scale: 0, rotate: -180, opacity: 0 },
    visible: (index: number) => ({
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: {
        delay: index * 0.2,
        type: "spring",
        stiffness: 200,
        damping: 10,
      },
    }),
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

      {/* Confetti */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
          gravity={0.3}
        />
      )}

      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 border-4 border-white rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 border-4 border-white rounded-full animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-1/4 text-9xl">🎉</div>
        <div className="absolute top-1/3 right-1/4 text-7xl">✨</div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-4 py-8 safe-area-top safe-area-bottom min-h-screen flex flex-col items-center justify-center">
        {/* Title */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-2 drop-shadow-2xl">
            Game Complete!
          </h1>
          <h2 className="font-thai text-3xl sm:text-4xl font-bold text-gold-300 drop-shadow-lg">
            เกมจบแล้ว!
          </h2>
        </motion.div>

        {/* Result Card */}
        <motion.div
          className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 max-w-2xl w-full"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {/* Stars */}
          {showStars && (
            <div className="flex justify-center gap-2 sm:gap-4 mb-8">
              {[1, 2, 3].map((star) => (
                <motion.div
                  key={star}
                  custom={star - 1}
                  variants={starVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <Star
                    className={`w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 ${
                      star <= result.stars
                        ? "text-gold-400 fill-gold-400"
                        : "text-gray-300 fill-gray-300"
                    }`}
                  />
                </motion.div>
              ))}
            </div>
          )}

          {/* Score Message */}
          <motion.div
            className="text-center mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="font-thai text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
              {scoreMessage.thai}
            </p>
            <p className="font-display text-lg text-gray-600">
              {scoreMessage.english}
            </p>
          </motion.div>

          {/* Total Score */}
          <motion.div
            className="text-center mb-8"
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
          >
            <div className="score-display text-6xl sm:text-7xl md:text-8xl mb-2">
              {animatedScore}
            </div>
            <p className="font-thai text-xl text-gray-600">คะแนนรวม</p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {/* Correct Answers */}
            <motion.div
              className="bg-green-50 rounded-2xl p-4 text-center border-2 border-green-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <div className="text-4xl mb-2">✅</div>
              <div className="text-2xl font-bold text-green-600">
                {result.correctAnswers}
              </div>
              <p className="text-sm font-thai text-gray-600">ถูก</p>
            </motion.div>

            {/* Wrong Answers */}
            <motion.div
              className="bg-red-50 rounded-2xl p-4 text-center border-2 border-red-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
            >
              <div className="text-4xl mb-2">❌</div>
              <div className="text-2xl font-bold text-red-600">
                {result.wrongAnswers}
              </div>
              <p className="text-sm font-thai text-gray-600">ผิด</p>
            </motion.div>

            {/* Accuracy */}
            <motion.div
              className="bg-blue-50 rounded-2xl p-4 text-center border-2 border-blue-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
            >
              <div className="text-4xl mb-2">🎯</div>
              <div className="text-2xl font-bold text-blue-600">
                {accuracy}%
              </div>
              <p className="text-sm font-thai text-gray-600">แม่นยำ</p>
            </motion.div>

            {/* Time Bonus */}
            <motion.div
              className="bg-purple-50 rounded-2xl p-4 text-center border-2 border-purple-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
            >
              <div className="text-4xl mb-2">⏰</div>
              <div className="text-2xl font-bold text-purple-600">
                +{result.timeBonus}
              </div>
              <p className="text-sm font-thai text-gray-600">โบนัส</p>
            </motion.div>
          </div>

          {/* Vocabulary Review */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
          >
            <h3 className="font-thai text-xl font-bold text-gray-800 mb-4 text-center">
              📝 สรุปคำศัพท์
            </h3>
            <div className="max-h-64 overflow-y-auto scrollbar-custom space-y-2">
              {result.answers.map((answer, index) => (
                <motion.div
                  key={answer.questionId}
                  className={`vocab-review-item ${
                    answer.isCorrect
                      ? "vocab-review-correct"
                      : "vocab-review-wrong"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.7 + index * 0.05 }}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl font-chinese">
                        {answer.correctWord.chinese}
                      </span>
                      <span className="text-sm text-gray-600">
                        {answer.correctWord.pinyin}
                      </span>
                    </div>
                    <div className="text-sm font-thai text-gray-700">
                      {answer.correctWord.thai} - {answer.correctWord.english}
                    </div>
                  </div>
                  <div className="text-3xl">
                    {answer.isCorrect ? "✅" : "❌"}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
          >
            {/* Play Again */}
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={onPlayAgain}
              icon={<RotateCcw className="w-5 h-5" />}
            >
              <span className="font-thai">🔄 เล่นอีกครั้ง</span>
            </Button>

            {/* Home */}
            <Button
              variant="secondary"
              size="md"
              fullWidth
              onClick={onHome}
              icon={<Home className="w-5 h-5" />}
            >
              <span className="font-thai">🏠 กลับหน้าหลัก</span>
            </Button>

            {/* Share (Optional) */}
            {onShare && (
              <Button
                variant="outline"
                size="md"
                fullWidth
                onClick={onShare}
                icon={<Share2 className="w-5 h-5" />}
              >
                <span className="font-thai">📤 แชร์ผลคะแนน</span>
              </Button>
            )}
          </motion.div>
        </motion.div>

        {/* Footer Message */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <p className="font-thai text-white text-lg sm:text-xl">
            {result.stars >= 2
              ? "🎉 ยอดเยี่ยม! ด่านถัดไปปลดล็อคแล้ว!"
              : "💪 อย่าท้อ! ลองอีกครั้งเพื่อปลดล็อคด่านถัดไป"}
          </p>
          <p className="font-chinese text-gold-300 text-2xl mt-2">
            {result.stars >= 2 ? "太棒了！" : "加油！"}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default ResultScreen;
