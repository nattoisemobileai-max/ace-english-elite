// src/App.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import QuizScreen from "./components/QuizScreen";
import ShadowingScreen from "./components/ShadowingScreen";
import ChampionScreen from "./components/ChampionScreen";

const TABS = [
  { id: "quiz", label: "Quiz", emoji: "🧠" },
  { id: "shadow", label: "Shadowing Lab", emoji: "🎙" },
];

export default function App() {
  const [tab, setTab] = useState("quiz");
  const [champion, setChampion] = useState(null); // null | stats object

  const handleQuizComplete = (stats) => {
    setChampion(stats);
  };

  const handleRestart = () => {
    setChampion(null);
    setTab("quiz");
  };

  if (champion) {
    return <ChampionScreen stats={champion} onRestart={handleRestart} />;
  }

  return (
    <div className="min-h-screen bg-duo-bg flex flex-col">
      {/* App header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-lg mx-auto px-4 pt-3 pb-0">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl select-none">✦</span>
            <div>
              <h1 className="text-lg font-black text-gray-800 leading-none">Ace English Pilot</h1>
              <p className="text-xs font-bold text-duo-green">Elite Edition</p>
            </div>
            <div className="ml-auto flex items-center gap-1.5 bg-green-50 rounded-full px-3 py-1 border border-green-200">
              <span className="text-sm">🔥</span>
              <span className="text-sm font-extrabold text-duo-green">Day 1</span>
            </div>
          </div>

          {/* Tab bar */}
          <div className="flex">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 pb-3 pt-1 text-sm font-extrabold
                  border-b-2 transition-all duration-150
                  ${tab === t.id
                    ? "border-duo-green text-duo-green"
                    : "border-transparent text-gray-400 hover:text-gray-600"
                  }`}
              >
                <span>{t.emoji}</span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Screen content */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {tab === "quiz" && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <QuizScreen onComplete={handleQuizComplete} />
            </motion.div>
          )}
          {tab === "shadow" && (
            <motion.div
              key="shadow"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <ShadowingScreen />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
