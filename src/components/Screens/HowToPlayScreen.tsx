// HowToPlayScreen.tsx
// หน้าจอวิธีเล่น - How to Play Instructions
// Mobile-First Tutorial Screen

import React from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  Volume2,
  Trophy,
  Heart,
  Clock,
  Zap,
  Target,
  Star,
  Award,
} from "lucide-react";
import Button from "../UI/Button";

interface HowToPlayScreenProps {
  onBack: () => void;
  onStartGame: () => void;
}

const HowToPlayScreen: React.FC<HowToPlayScreenProps> = ({
  onBack,
  onStartGame,
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const sections = [
    {
      icon: "🎯",
      title: "เป้าหมาย",
      titleEn: "Goal",
      description: "ตอบคำถามให้ถูกต้องให้มากที่สุดภายใน 60 วินาที",
      descriptionEn:
        "Answer as many questions correctly as possible within 60 seconds",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: "💯",
      title: "คะแนน",
      titleEn: "Scoring",
      description: "รับคะแนนจากการตอบถูก พร้อมโบนัสพิเศษ",
      descriptionEn: "Earn points for correct answers with special bonuses",
      color: "from-green-400 to-green-600",
      details: [
        {
          icon: "✅",
          text: "ตอบถูก = +10 คะแนน",
          en: "Correct answer = +10 points",
        },
        {
          icon: "⚡",
          text: "ตอบเร็ว (<5 วินาที) = +5 โบนัส",
          en: "Quick answer (<5s) = +5 bonus",
        },
        {
          icon: "❌",
          text: "ตอบผิด = -3 คะแนน",
          en: "Wrong answer = -3 points",
        },
        {
          icon: "🔥",
          text: "คอมโบ 3 ข้อ = คะแนน x2",
          en: "3 combo = points x2",
        },
        {
          icon: "⏰",
          text: "โบนัสเวลา = วินาทีที่เหลือ x 0.5",
          en: "Time bonus = remaining seconds x 0.5",
        },
      ],
    },
    {
      icon: "❤️",
      title: "ชีวิต",
      titleEn: "Lives",
      description: "มี 3 หัวใจ - ตอบผิด 1 ครั้ง เสียหัวใจ 1 ดวง",
      descriptionEn: "You have 3 hearts - lose 1 heart for each wrong answer",
      color: "from-red-400 to-red-600",
    },
    {
      icon: "⭐",
      title: "ดาว",
      titleEn: "Stars",
      description: "รับดาวตามความสำเร็จ",
      descriptionEn: "Earn stars based on performance",
      color: "from-yellow-400 to-yellow-600",
      details: [
        { icon: "⭐", text: "1 ดาว = 0-59% คะแนน", en: "1 star = 0-59% score" },
        {
          icon: "⭐⭐",
          text: "2 ดาว = 60-84% คะแนน",
          en: "2 stars = 60-84% score",
        },
        {
          icon: "⭐⭐⭐",
          text: "3 ดาว = 85-100% คะแนน",
          en: "3 stars = 85-100% score",
        },
      ],
    },
    {
      icon: "🔓",
      title: "ปลดล็อคด่าน",
      titleEn: "Unlock Levels",
      description: "ผ่านด่านด้วย 2 ดาวขึ้นไปเพื่อปลดล็อคด่านถัดไป",
      descriptionEn: "Get 2+ stars to unlock the next level",
      color: "from-purple-400 to-purple-600",
    },
  ];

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
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/60 via-purple-900/60 to-pink-900/60 backdrop-blur-[0.5px]"></div>

      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 border-4 border-white rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 border-4 border-white rounded-full animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-1/4 text-9xl">❓</div>
        <div className="absolute top-1/3 right-1/4 text-7xl">💡</div>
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
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 drop-shadow-2xl">
            How to Play
          </h1>
          <h2 className="font-thai text-3xl sm:text-4xl font-bold text-yellow-300 mb-2 drop-shadow-lg">
            วิธีเล่นเกม
          </h2>
          <p className="font-chinese text-2xl text-yellow-200">游戏说明</p>
        </motion.div>

        {/* Content Sections */}
        <motion.div
          className="max-w-4xl mx-auto space-y-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {sections.map((section, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Section Header */}
              <div className={`bg-gradient-to-r ${section.color} p-6 sm:p-8`}>
                <div className="flex items-center gap-4">
                  <div className="text-5xl sm:text-6xl">{section.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-thai text-2xl sm:text-3xl font-bold text-white mb-1">
                      {section.title}
                    </h3>
                    <p className="font-display text-lg text-white/90">
                      {section.titleEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* Section Content */}
              <div className="p-6 sm:p-8">
                <p className="font-thai text-lg sm:text-xl text-gray-700 mb-4">
                  {section.description}
                </p>
                <p className="font-display text-base text-gray-600 mb-4">
                  {section.descriptionEn}
                </p>

                {/* Details List */}
                {section.details && (
                  <div className="space-y-3 mt-6">
                    {section.details.map((detail, idx) => (
                      <motion.div
                        key={idx}
                        className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border-l-4 border-gray-300"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl flex-shrink-0">
                            {detail.icon}
                          </span>
                          <div className="flex-1">
                            <p className="font-thai text-base sm:text-lg font-semibold text-gray-800">
                              {detail.text}
                            </p>
                            <p className="font-display text-sm text-gray-600">
                              {detail.en}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {/* Tips Section */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-orange-400 to-red-500 rounded-3xl p-6 sm:p-8 shadow-2xl"
          >
            <div className="text-center mb-6">
              <div className="text-6xl mb-3">💡</div>
              <h3 className="font-thai text-2xl sm:text-3xl font-bold text-white mb-2">
                เคล็ดลับเพิ่มเติม
              </h3>
              <p className="font-display text-lg text-white/90">Pro Tips</p>
            </div>

            <div className="space-y-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <p className="font-thai text-white text-base sm:text-lg">
                  🎧 <strong>เปิดเสียง:</strong>{" "}
                  ฟังการออกเสียงภาษาจีนเพื่อจดจำได้ดีขึ้น
                </p>
                <p className="font-display text-white/80 text-sm mt-1">
                  Turn on sound to hear Chinese pronunciation
                </p>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <p className="font-thai text-white text-base sm:text-lg">
                  ⚡ <strong>ตอบเร็ว:</strong> ตอบภายใน 5
                  วินาทีเพื่อรับคะแนนโบนัส
                </p>
                <p className="font-display text-white/80 text-sm mt-1">
                  Answer within 5 seconds for bonus points
                </p>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <p className="font-thai text-white text-base sm:text-lg">
                  🔥 <strong>คอมโบ:</strong> ตอบถูกต่อเนื่อง 3
                  ข้อเพื่อเพิ่มคะแนน 2 เท่า
                </p>
                <p className="font-display text-white/80 text-sm mt-1">
                  Get 3 correct answers in a row for 2x multiplier
                </p>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <p className="font-thai text-white text-base sm:text-lg">
                  📚 <strong>ทบทวน:</strong> ดูคำศัพท์ที่ตอบผิดหลังจบเกม
                </p>
                <p className="font-display text-white/80 text-sm mt-1">
                  Review missed words after the game
                </p>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <p className="font-thai text-white text-base sm:text-lg">
                  🎯 <strong>เป้าหมาย:</strong> พยายามให้ได้ 3 ดาวทุกด่าน!
                </p>
                <p className="font-display text-white/80 text-sm mt-1">
                  Aim for 3 stars on every level!
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="max-w-2xl mx-auto space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={onStartGame}
            icon={<Play className="w-6 h-6" />}
            className="shadow-2xl"
          >
            <span className="font-thai text-xl">
              🎮 เข้าใจแล้ว เริ่มเล่นเลย!
            </span>
          </Button>

          <Button variant="secondary" size="md" fullWidth onClick={onBack}>
            <span className="font-thai">← กลับหน้าหลัก</span>
          </Button>
        </motion.div>

        {/* Footer Message */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p className="font-thai text-white text-lg">
            🌟 สนุกกับการเรียนรู้ภาษาจีน! 🌟
          </p>
          <p className="font-chinese text-yellow-300 text-2xl mt-2">
            学习愉快！加油！
          </p>
          <p className="font-display text-white/80 text-base mt-1">
            Have fun learning Chinese!
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default HowToPlayScreen;
