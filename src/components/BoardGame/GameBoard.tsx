// GameBoard.tsx
// กระดานเกม - Game Board Component
// Displays the winding path of tiles for the Chinese journey adventure

import React from "react";
import { motion } from "framer-motion";
import { BoardTile } from "../../types/game.types";

interface GameBoardProps {
  tiles: BoardTile[];
  currentTile: number;
  playerPosition: number;
  onTileClick?: (tileId: number) => void;
}

const GameBoard: React.FC<GameBoardProps> = ({
  tiles,
  currentTile,
  playerPosition,
  onTileClick,
}) => {
  const getTileColor = (type: string) => {
    switch (type) {
      case "start":
        return "from-green-400 to-green-600";
      case "finish":
        return "from-gold-400 to-gold-600";
      case "treasure":
        return "from-red-400 to-red-600";
      case "pirate":
        return "from-orange-500 to-orange-700";
      case "map":
        return "from-blue-400 to-blue-600";
      case "volcano":
        return "from-gray-500 to-gray-700";
      case "turtle":
        return "from-pink-400 to-pink-600";
      case "pufferfish":
        return "from-purple-500 to-purple-700";
      case "question":
        return "from-yellow-400 to-yellow-600";
      case "lucky":
        return "from-cyan-400 to-cyan-600";
      default:
        return "from-indigo-300 to-indigo-500";
    }
  };

  const getTileBorderColor = (index: number) => {
    if (index === playerPosition) {
      return "border-gold-500";
    }
    if (index === currentTile) {
      return "border-green-400";
    }
    return "border-white/50";
  };

  const getTileSize = (type: string) => {
    if (type === "start" || type === "finish") {
      return "w-16 h-16 sm:w-20 sm:h-20";
    }
    return "w-14 h-14 sm:w-16 sm:h-16";
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      {/* Board Container */}
      <div className="relative bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 rounded-3xl p-4 sm:p-6 shadow-2xl border-4 border-gold-400">
        {/* Decorative Background Pattern */}
        <div className="absolute inset-0 opacity-10 rounded-3xl overflow-hidden">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,.05) 10px, rgba(0,0,0,.05) 20px)`,
            }}
          />
        </div>

        {/* Path Lines Connection */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 1 }}
        >
          {tiles.slice(0, -1).map((tile, index) => {
            const nextTile = tiles[index + 1];
            if (!nextTile) return null;

            const tileSize = 64; // approximate tile size
            const padding = 24;
            const spacing = 8;

            const x1 = tile.position.x * (tileSize + spacing) + tileSize / 2 + padding;
            const y1 = tile.position.y * (tileSize + spacing) + tileSize / 2 + padding;
            const x2 = nextTile.position.x * (tileSize + spacing) + tileSize / 2 + padding;
            const y2 = nextTile.position.y * (tileSize + spacing) + tileSize / 2 + padding;

            return (
              <motion.line
                key={`line-${index}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#D97706"
                strokeWidth="4"
                strokeDasharray="8,4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              />
            );
          })}
        </svg>

        {/* Tiles Grid */}
        <div className="relative grid grid-cols-6 gap-2" style={{ zIndex: 2 }}>
          {tiles.map((tile, index) => {
            const isPlayerHere = index === playerPosition;
            const isCurrent = index === currentTile;
            const isPassed = index < playerPosition;

            return (
              <motion.div
                key={tile.id}
                className={`
                  ${getTileSize(tile.type)}
                  rounded-xl
                  bg-gradient-to-br ${getTileColor(tile.type)}
                  shadow-lg hover:shadow-xl
                  border-4 ${getTileBorderColor(index)}
                  flex flex-col items-center justify-center
                  relative
                  ${onTileClick ? "cursor-pointer" : ""}
                  ${isPassed ? "opacity-60" : "opacity-100"}
                  transition-all duration-300
                `}
                style={{
                  gridColumn: tile.position.x + 1,
                  gridRow: tile.position.y + 1,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: isPassed ? 0.6 : 1, scale: 1 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.02,
                  type: "spring",
                }}
                whileHover={{ scale: 1.1, zIndex: 10 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onTileClick && onTileClick(tile.id)}
              >
                {/* Player Indicator */}
                {isPlayerHere && (
                  <motion.div
                    className="absolute -top-8 left-1/2 transform -translate-x-1/2 z-20"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 10,
                    }}
                  >
                    <div className="relative">
                      <motion.div
                        className="text-4xl"
                        animate={{
                          y: [0, -10, 0],
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        🐉
                      </motion.div>
                      {/* Glow effect */}
                      <motion.div
                        className="absolute inset-0 rounded-full bg-yellow-400 blur-lg opacity-50"
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 0.7, 0.5],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    </div>
                  </motion.div>
                )}

                {/* Tile Icon */}
                <motion.div
                  className="text-3xl sm:text-4xl mb-0.5"
                  animate={
                    isCurrent
                      ? {
                          scale: [1, 1.2, 1],
                          rotate: [0, 5, -5, 0],
                        }
                      : {}
                  }
                  transition={{
                    duration: 1,
                    repeat: isCurrent ? Infinity : 0,
                  }}
                >
                  {tile.icon}
                </motion.div>

                {/* Tile Number Badge */}
                <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-xs sm:text-sm font-bold text-gray-700">
                    {index}
                  </span>
                </div>

                {/* Special Tile Indicator */}
                {(tile.type === "start" || tile.type === "finish") && (
                  <motion.div
                    className="absolute -top-1 -left-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg"
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                  >
                    <span className="text-xs">
                      {tile.type === "start" ? "🏁" : "🎯"}
                    </span>
                  </motion.div>
                )}

                {/* Current Tile Glow */}
                {isCurrent && (
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-white"
                    animate={{
                      opacity: [0, 0.3, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          <div className="flex items-center gap-1 bg-white/80 rounded-lg px-2 py-1 text-xs sm:text-sm">
            <div className="w-4 h-4 rounded bg-gradient-to-br from-green-400 to-green-600" />
            <span className="font-thai">เริ่ม</span>
          </div>
          <div className="flex items-center gap-1 bg-white/80 rounded-lg px-2 py-1 text-xs sm:text-sm">
            <div className="w-4 h-4 rounded bg-gradient-to-br from-gold-400 to-gold-600" />
            <span className="font-thai">เป้าหมาย</span>
          </div>
          <div className="flex items-center gap-1 bg-white/80 rounded-lg px-2 py-1 text-xs sm:text-sm">
            <div className="w-4 h-4 rounded bg-gradient-to-br from-red-400 to-red-600" />
            <span className="font-thai">ซองแดง</span>
          </div>
          <div className="flex items-center gap-1 bg-white/80 rounded-lg px-2 py-1 text-xs sm:text-sm">
            <div className="w-4 h-4 rounded bg-gradient-to-br from-orange-500 to-orange-700" />
            <span className="font-thai">มังกร</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameBoard;
