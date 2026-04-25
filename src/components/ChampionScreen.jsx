// src/components/ChampionScreen.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CONFETTI_COLORS = ["#58CC02", "#1CB0F6", "#FFC800", "#FF4B4B", "#CE82FF", "#FF9600"];

function Confetti() {
  const pieces = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    x: Math.random() * 100,
    delay: Math.random() * 0.8,
    size: 6 + Math.random() * 8,
    rotate: Math.random() * 360,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-3xl">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.x}%`,
            top: -12,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            rotate: p.rotate,
          }}
          animate={{
            y: ["0%", "110%"],
            rotate: [p.rotate, p.rotate + 360],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 1.8,
            delay: p.delay,
            ease: "easeIn",
            repeat: Infinity,
            repeatDelay: 1,
          }}
        />
      ))}
    </div>
  );
}

export default function ChampionScreen({ stats, onRestart }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  const perfect = stats.correct === stats.total;

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="relative duo-card p-8 max-w-sm w-full text-center overflow-hidden">
        <Confetti />

        {show && (
          <>
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
              className="text-8xl mb-3 select-none"
            >
              🏆
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-3xl font-black text-gray-800 mb-1"
            >
              {perfect ? "PERFECT!" : "Champion!"}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-500 font-semibold mb-6"
            >
              {perfect
                ? "You answered everything correctly! You're a legend! 🌟"
                : "You completed all questions! Keep practising every day!"}
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-3 mb-6"
            >
              <div className="bg-green-50 rounded-2xl py-3 px-2">
                <div className="text-2xl font-black text-duo-green">{stats.correct}</div>
                <div className="text-xs font-bold text-green-600 uppercase tracking-wide">Correct</div>
              </div>
              <div className="bg-yellow-50 rounded-2xl py-3 px-2">
                <div className="text-2xl font-black text-yellow-500">{stats.xp}</div>
                <div className="text-xs font-bold text-yellow-600 uppercase tracking-wide">XP Earned</div>
              </div>
              <div className="bg-red-50 rounded-2xl py-3 px-2">
                <div className="text-2xl font-black text-duo-red">{stats.wrong}</div>
                <div className="text-xs font-bold text-red-500 uppercase tracking-wide">Mistakes</div>
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.75 }}
              className="btn-duo-green w-full text-lg py-4"
              onClick={onRestart}
            >
              Play Again 🎮
            </motion.button>
          </>
        )}
      </div>
    </div>
  );
}
