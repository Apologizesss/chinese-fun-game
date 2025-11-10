// HomeScreen Component
// หน้าจอหลักของเกม - Mobile First Design
// Main home screen with dragon animation and Chinese cultural design

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../UI/Button";
import { Sparkles, Volume2, VolumeX, Trophy, HelpCircle } from "lucide-react";

interface HomeScreenProps {
  onStartGame: () => void;
  onShowLevelSelect: () => void;
  onShowHighScore: () => void;
  onShowHowToPlay: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({
  onStartGame,
  onShowLevelSelect,
  onShowHighScore,
  onShowHowToPlay,
  soundEnabled,
  onToggleSound,
}) => {
  const [dragonPosition, setDragonPosition] = useState({ x: 0, y: 0 });

  // Animate dragon floating
  useEffect(() => {
    const interval = setInterval(() => {
      setDragonPosition({
        x: Math.sin(Date.now() / 1000) * 10,
        y: Math.cos(Date.now() / 1500) * 15,
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Floating animation variants
  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  // Title animation variants
  const titleVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  // Button container animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  // Individual button animation
  const buttonVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  // Sparkle animation
  const sparkleVariants = {
    animate: {
      scale: [1, 1.5, 1],
      rotate: [0, 180, 360],
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* Chinatown Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/images/chinatown-bg.jpg)",
        }}
      />

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/40 via-red-800/50 to-red-900/60 backdrop-blur-[0.5px]"></div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-gold-400 rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 border-4 border-gold-400 rounded-full animate-pulse-slow delay-75"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 border-4 border-gold-400 rotate-45 animate-spin-slow"></div>
      </div>

      {/* Floating Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${(i + 1) * 15}%`,
              top: `${(i % 3) * 30 + 10}%`,
            }}
            variants={sparkleVariants}
            animate="animate"
            transition={{ delay: i * 0.3 }}
          >
            <Sparkles className="text-gold-300 w-6 h-6 sm:w-8 sm:h-8" />
          </motion.div>
        ))}
      </div>

      {/* Sound Toggle Button */}
      <motion.button
        className="absolute top-4 right-4 z-50 bg-white/20 backdrop-blur-sm p-3 rounded-full shadow-lg active:scale-95 transition-transform"
        onClick={onToggleSound}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {soundEnabled ? (
          <Volume2 className="w-6 h-6 text-white" />
        ) : (
          <VolumeX className="w-6 h-6 text-white" />
        )}
      </motion.button>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8">
        {/* Title Section */}
        <motion.div
          className="text-center mb-8"
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          {/* English Title */}
          <motion.h1
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-2 drop-shadow-2xl"
            animate={{
              textShadow: [
                "0 0 20px rgba(255, 215, 0, 0.5)",
                "0 0 40px rgba(255, 215, 0, 0.8)",
                "0 0 20px rgba(255, 215, 0, 0.5)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Chinese Fun Game
          </motion.h1>

          {/* Chinese Title */}
          <motion.h2
            className="font-chinese text-3xl sm:text-4xl md:text-5xl font-bold text-gold-300 mb-3 drop-shadow-lg"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            学中文游戏
          </motion.h2>

          {/* Thai Subtitle */}
          <motion.p
            className="font-thai text-lg sm:text-xl md:text-2xl text-gold-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            เกมเรียนภาษาจีนสนุกๆ
          </motion.p>
        </motion.div>

        {/* Dragon Character */}
        <motion.div
          className="my-8 relative"
          variants={floatingVariants}
          animate="animate"
          style={{
            transform: `translate(${dragonPosition.x}px, ${dragonPosition.y}px)`,
          }}
        >
          {/* Dragon Illustration Placeholder */}
          <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80">
            {/* Glow Effect */}
            <motion.div
              className="absolute inset-0 bg-gold-400 rounded-full blur-3xl opacity-30"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Dragon Icon (Emoji as placeholder - replace with actual image) */}
            <div className="absolute inset-0 flex items-center justify-center text-9xl sm:text-[12rem] md:text-[14rem] filter drop-shadow-2xl">
              🐉
            </div>

            {/* Child riding dragon (Emoji as placeholder) */}
            <motion.div
              className="absolute top-1/4 left-1/2 transform -translate-x-1/2 text-5xl sm:text-6xl md:text-7xl"
              animate={{
                rotate: [-5, 5, -5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              👦
            </motion.div>
          </div>
        </motion.div>

        {/* Buttons Container */}
        <motion.div
          className="w-full max-w-md space-y-4 px-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Start Game Button */}
          <motion.div variants={buttonVariants}>
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={onShowLevelSelect}
              className="shadow-2xl text-lg sm:text-xl"
            >
              <span className="font-thai">🎮 เริ่มเกม</span>
            </Button>
          </motion.div>

          {/* High Score Button */}
          <motion.div variants={buttonVariants}>
            <Button
              variant="secondary"
              size="md"
              fullWidth
              onClick={onShowHighScore}
              icon={<Trophy className="w-5 h-5" />}
              className="text-base sm:text-lg"
            >
              <span className="font-thai">🏆 คะแนนสูงสุด</span>
            </Button>
          </motion.div>

          {/* How to Play Button */}
          <motion.div variants={buttonVariants}>
            <Button
              variant="outline"
              size="md"
              fullWidth
              onClick={onShowHowToPlay}
              icon={<HelpCircle className="w-5 h-5" />}
              className="bg-white/90 backdrop-blur-sm hover:bg-white text-base sm:text-lg"
            >
              <span className="font-thai">❓ วิธีเล่น</span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Footer Text */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <p className="font-thai text-white/80 text-sm sm:text-base">
            สนุกไปกับการเรียนภาษาจีน 🇨🇳
          </p>
          <p className="font-thai text-gold-300 text-xs sm:text-sm mt-1">
            ออกแบบเพื่อมือถือ • Mobile First Design
          </p>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default HomeScreen;
