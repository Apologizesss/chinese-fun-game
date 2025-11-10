// ModeSelectScreen.tsx
// หน้าจอเลือกโหมดเกม - Game Mode Selection Screen
// Choose between Quiz Mode and Board Game Mode

import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, Zap, Dice6, Trophy, Map } from "lucide-react";
import Button from "../UI/Button";
import { GameMode } from "../../types/game.types";

interface ModeSelectScreenProps {
  onSelectMode: (mode: GameMode) => void;
  onBack: () => void;
}

const ModeSelectScreen: React.FC<ModeSelectScreenProps> = ({
  onSelectMode,
  onBack,
}) => {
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

  const gameModes = [
    {
      id: "quiz" as GameMode,
      title: "Quiz Mode",
      titleThai: "โหมดตอบคำถาม",
      icon: <Zap className="w-16 h-16" />,
      emoji: "⚡",
      description: "Fast-paced question & answer game",
      descriptionThai: "ตอบคำถามให้เร็วที่สุดภายในเวลาที่กำหนด",
      features: [
        { icon: "⏱️", text: "60 วินาที", en: "60 seconds" },
        { icon: "❤️", text: "3 ชีวิต", en: "3 lives" },
        { icon: "🔥", text: "Combo x2", en: "Combo x2" },
        { icon: "⭐", text: "3 ดาว", en: "3 stars" },
      ],
      gradient: "from-purple-500 via-pink-500 to-red-500",
      glowColor: "shadow-purple-500/50",
    },
    {
      id: "boardGame" as GameMode,
      title: "Board Game",
      titleThai: "โหมดกระดาน",
      icon: <Dice6 className="w-16 h-16" />,
      emoji: "🎲",
      description: "Journey through China learning adventure",
      descriptionThai: "เดินทางผ่านประเทศจีนพร้อมเรียนรู้ไปด้วยกัน",
      features: [
        { icon: "🐉", text: "ผจญภัย", en: "Adventure" },
        { icon: "🎲", text: "ทอยลูกเต๋า", en: "Roll dice" },
        { icon: "🧧", text: "สะสมซองแดง", en: "Collect red envelopes" },
        { icon: "🏔️", text: "ถึงกำแพงจีน", en: "Reach Great Wall" },
      ],
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
      glowColor: "shadow-blue-500/50",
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

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/60 via-purple-900/70 to-pink-900/60 backdrop-blur-[0.5px]"></div>

      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 border-4 border-gold-300 rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 border-4 border-gold-300 rotate-45 animate-spin-slow"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.button
            className="p-3 bg-white/20 backdrop-blur-md rounded-full shadow-lg active:scale-95 transition-transform"
            onClick={onBack}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </motion.button>

          <motion.div
            className="text-center flex-1"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white drop-shadow-lg">
              Choose Game Mode
            </h1>
            <p className="font-thai text-gold-300 text-xl sm:text-2xl mt-1">
              เลือกโหมดเกม
            </p>
          </motion.div>

          <div className="w-12"></div>
        </div>

        {/* Game Mode Cards */}
        <motion.div
          className="flex-1 flex flex-col items-center justify-center gap-6 max-w-4xl mx-auto w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {gameModes.map((mode, index) => (
            <motion.div
              key={mode.id}
              variants={cardVariants}
              className="w-full"
              whileHover={{ scale: 1.03, y: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                onClick={() => onSelectMode(mode.id)}
                className={`
                  w-full bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8
                  shadow-2xl ${mode.glowColor} hover:shadow-3xl
                  border-4 border-white/50 hover:border-gold-400
                  transition-all duration-300 group
                `}
              >
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  {/* Icon Section */}
                  <div
                    className={`
                    flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32
                    rounded-2xl bg-gradient-to-br ${mode.gradient}
                    flex items-center justify-center
                    shadow-lg group-hover:shadow-2xl
                    transform group-hover:scale-110 transition-all duration-300
                  `}
                  >
                    <div className="text-white">{mode.icon}</div>
                  </div>

                  {/* Content Section */}
                  <div className="flex-1 text-center sm:text-left">
                    {/* Title */}
                    <div className="mb-3">
                      <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-800 mb-1 flex items-center justify-center sm:justify-start gap-2">
                        <span className="text-4xl">{mode.emoji}</span>
                        {mode.title}
                      </h2>
                      <p className="font-thai text-xl sm:text-2xl text-gray-600">
                        {mode.titleThai}
                      </p>
                    </div>

                    {/* Description */}
                    <div className="mb-4">
                      <p className="font-display text-gray-600 text-base sm:text-lg">
                        {mode.description}
                      </p>
                      <p className="font-thai text-gray-500 text-sm sm:text-base mt-1">
                        {mode.descriptionThai}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {mode.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="bg-gray-100 rounded-xl p-3 flex flex-col items-center justify-center"
                        >
                          <span className="text-2xl mb-1">{feature.icon}</span>
                          <span className="font-thai text-xs sm:text-sm text-gray-700 font-semibold">
                            {feature.text}
                          </span>
                          <span className="font-display text-xs text-gray-500">
                            {feature.en}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Arrow Icon */}
                  <div className="flex-shrink-0 hidden sm:block">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transform group-hover:translate-x-2 transition-all duration-300">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Info Footer */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 inline-block">
            <p className="font-thai text-white text-sm sm:text-base">
              💡 เคล็ดลับ: ทั้งสองโหมดช่วยฝึกภาษาจีนได้อย่างสนุกสนาน!
            </p>
            <p className="font-display text-gold-300 text-xs sm:text-sm mt-1">
              Tip: Both modes help you learn Chinese while having fun!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ModeSelectScreen;
