// Dice.tsx
// ลูกเต๋าแบบจีน - Chinese Style Animated Dice Component
// 3D animated dice with Chinese characters

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface DiceProps {
  value: number;
  isRolling: boolean;
  onRollComplete?: (value: number) => void;
  disabled?: boolean;
}

const Dice: React.FC<DiceProps> = ({
  value,
  isRolling,
  onRollComplete,
  disabled = false,
}) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [rotation, setRotation] = useState({ x: 0, y: 0, z: 0 });

  // Chinese numbers for dice faces
  const chineseNumbers: Record<number, string> = {
    1: "一",
    2: "二",
    3: "三",
    4: "四",
    5: "五",
    6: "六",
  };

  // Dice dot patterns (for visual variety)
  const dotPatterns: Record<number, number[][]> = {
    1: [[1, 1]], // center
    2: [[0, 0], [2, 2]], // diagonal
    3: [[0, 0], [1, 1], [2, 2]], // diagonal
    4: [[0, 0], [0, 2], [2, 0], [2, 2]], // corners
    5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]], // corners + center
    6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]], // 2 columns
  };

  useEffect(() => {
    if (isRolling) {
      // Animate rolling
      const interval = setInterval(() => {
        setDisplayValue(Math.floor(Math.random() * 6) + 1);
        setRotation({
          x: Math.random() * 360,
          y: Math.random() * 360,
          z: Math.random() * 360,
        });
      }, 100);

      // Stop rolling after 1 second
      const timeout = setTimeout(() => {
        clearInterval(interval);
        setDisplayValue(value);
        setRotation({ x: 0, y: 0, z: 0 });
        if (onRollComplete) {
          onRollComplete(value);
        }
      }, 1000);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    } else {
      setDisplayValue(value);
      setRotation({ x: 0, y: 0, z: 0 });
    }
  }, [isRolling, value, onRollComplete]);

  const getDiceColor = (val: number) => {
    const colors = [
      "from-red-400 to-red-600", // 1
      "from-orange-400 to-orange-600", // 2
      "from-yellow-400 to-yellow-600", // 3
      "from-green-400 to-green-600", // 4
      "from-blue-400 to-blue-600", // 5
      "from-purple-400 to-purple-600", // 6
    ];
    return colors[(val - 1) % colors.length];
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Dice Container */}
      <motion.div
        className="relative perspective-1000"
        animate={{
          scale: isRolling ? [1, 1.2, 1] : 1,
        }}
        transition={{
          duration: 0.3,
          repeat: isRolling ? Infinity : 0,
        }}
      >
        <motion.div
          className={`
            w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32
            rounded-2xl
            bg-gradient-to-br ${getDiceColor(displayValue)}
            shadow-2xl
            border-4 border-white/30
            flex items-center justify-center
            relative
            ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
          `}
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) rotateZ(${rotation.z}deg)`,
            transformStyle: "preserve-3d",
          }}
          animate={{
            rotateX: rotation.x,
            rotateY: rotation.y,
            rotateZ: rotation.z,
          }}
          transition={{
            duration: isRolling ? 0.1 : 0.5,
            ease: "easeOut",
          }}
          whileHover={!disabled && !isRolling ? { scale: 1.1 } : {}}
          whileTap={!disabled && !isRolling ? { scale: 0.95 } : {}}
        >
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-2xl bg-white opacity-0"
            animate={{
              opacity: isRolling ? [0, 0.3, 0] : 0,
            }}
            transition={{
              duration: 0.5,
              repeat: isRolling ? Infinity : 0,
            }}
          />

          {/* Chinese Number */}
          <motion.div
            className="text-white font-chinese text-5xl sm:text-6xl md:text-7xl font-bold drop-shadow-lg z-10"
            animate={{
              scale: isRolling ? [1, 0.8, 1] : 1,
            }}
            transition={{
              duration: 0.2,
              repeat: isRolling ? Infinity : 0,
            }}
          >
            {chineseNumbers[displayValue]}
          </motion.div>

          {/* Decorative Dots (subtle background) */}
          <div className="absolute inset-0 p-3 opacity-20">
            <div className="grid grid-cols-3 gap-2 h-full">
              {Array.from({ length: 9 }).map((_, idx) => {
                const row = Math.floor(idx / 3);
                const col = idx % 3;
                const shouldShow = dotPatterns[displayValue].some(
                  ([r, c]) => r === row && c === col
                );
                return (
                  <div
                    key={idx}
                    className={`
                      rounded-full bg-white
                      ${shouldShow ? "opacity-100" : "opacity-0"}
                    `}
                  />
                );
              })}
            </div>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-1 left-1 w-3 h-3 rounded-full bg-white/40" />
          <div className="absolute top-1 right-1 w-3 h-3 rounded-full bg-white/40" />
          <div className="absolute bottom-1 left-1 w-3 h-3 rounded-full bg-white/40" />
          <div className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-white/40" />
        </motion.div>

        {/* Shadow */}
        <motion.div
          className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-4 bg-black/20 rounded-full blur-md"
          animate={{
            scale: isRolling ? [1, 1.2, 1] : 1,
            opacity: isRolling ? [0.2, 0.4, 0.2] : 0.2,
          }}
          transition={{
            duration: 0.3,
            repeat: isRolling ? Infinity : 0,
          }}
        />
      </motion.div>

      {/* Value Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={displayValue}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-center"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
            <div className="text-3xl font-bold text-gray-800">{displayValue}</div>
            <div className="text-sm font-thai text-gray-600">
              {isRolling ? "กำลังทอย..." : "แต้ม"}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Rolling Animation Sparkles */}
      {isRolling && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            >
              ✨
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dice;
