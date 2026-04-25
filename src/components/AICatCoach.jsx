// src/components/AICatCoach.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CAT_ENCOURAGEMENTS } from "../data/wordBank";

export default function AICatCoach({ trigger, isRecording }) {
  const [showBubble, setShowBubble] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (trigger > 0) {
      const msg = CAT_ENCOURAGEMENTS[Math.floor(Math.random() * CAT_ENCOURAGEMENTS.length)];
      setMessage(msg);
      setShowBubble(true);
      const t = setTimeout(() => setShowBubble(false), 4500);
      return () => clearTimeout(t);
    }
  }, [trigger]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Speech bubble */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            key="bubble"
            initial={{ opacity: 0, y: 10, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="bg-white rounded-2xl rounded-br-sm shadow-lg border border-gray-100 px-4 py-3 max-w-xs"
          >
            <p className="text-sm font-bold text-gray-700 leading-snug">{message}</p>
            {/* Bubble tail */}
            <div
              className="absolute bottom-0 right-4 w-3 h-3 bg-white border-r border-b border-gray-100"
              style={{ transform: "translateY(50%) rotate(45deg)" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cat button */}
      <motion.button
        className={`w-16 h-16 rounded-full shadow-lg border-4 flex items-center justify-center text-3xl select-none
          ${isRecording
            ? "border-red-400 bg-red-50 shadow-red-200"
            : "border-duo-green bg-green-50 shadow-green-200"
          }`}
        animate={isRecording ? { scale: [1, 1.08, 1] } : {}}
        transition={{ repeat: Infinity, duration: 0.7 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => {
          const msg = CAT_ENCOURAGEMENTS[Math.floor(Math.random() * CAT_ENCOURAGEMENTS.length)];
          setMessage(msg);
          setShowBubble(true);
          setTimeout(() => setShowBubble(false), 4000);
        }}
        title="Tap me for encouragement!"
      >
        {isRecording ? "🎙️" : "🐱"}
      </motion.button>
    </div>
  );
}
