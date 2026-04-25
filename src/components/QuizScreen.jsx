// src/components/QuizScreen.jsx
import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScratchCard from "./ScratchCard";
import { WORD_BANK, WRONG_DEFINITIONS } from "../data/wordBank";

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function buildChoices(word) {
  const wrongs = shuffle(WRONG_DEFINITIONS).slice(0, 3);
  return shuffle([word.definition, ...wrongs]);
}

export default function QuizScreen({ onComplete }) {
  const words = WORD_BANK;
  const [qi, setQi] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [choices, setChoices] = useState(() => buildChoices(words[0]));
  const [scratchRevealed, setScratchRevealed] = useState(false);

  const currentWord = words[qi];
  const progressPct = Math.round((qi / words.length) * 100);

  const handleAnswer = useCallback(
    (choice) => {
      if (answered) return;
      setAnswered(true);
      setSelectedAnswer(choice);
      const ok = choice === currentWord.definition;
      setIsCorrect(ok);
      if (ok) {
        setXp((x) => x + 20);
        setCorrect((c) => c + 1);
      } else {
        setHearts((h) => Math.max(0, h - 1));
        setWrong((w) => w + 1);
      }
    },
    [answered, currentWord]
  );

  const handleNext = () => {
    const nextQi = qi + 1;
    if (nextQi >= words.length || hearts <= 0) {
      onComplete({ correct, wrong, xp: xp + (isCorrect ? 0 : 0), total: words.length });
      return;
    }
    setQi(nextQi);
    setAnswered(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setScratchRevealed(false);
    setChoices(buildChoices(words[nextQi]));
  };

  const speakWord = () => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(currentWord.word + ". " + currentWord.example);
    u.lang = "en-GB";
    u.rate = 0.88;
    const voices = window.speechSynthesis.getVoices();
    const gbVoice = voices.find((v) => v.lang.startsWith("en-GB"));
    if (gbVoice) u.voice = gbVoice;
    window.speechSynthesis.speak(u);
  };

  const choiceVariant = (choice) => {
    if (!answered) return "default";
    if (choice === currentWord.definition) return "correct";
    if (choice === selectedAnswer) return "wrong";
    return "dim";
  };

  const choiceStyle = {
    default: "border-2 border-gray-200 bg-white text-gray-700 hover:border-duo-blue hover:bg-blue-50",
    correct: "border-2 border-duo-green bg-green-50 text-green-800",
    wrong: "border-2 border-duo-red bg-red-50 text-red-800",
    dim: "border-2 border-gray-100 bg-gray-50 text-gray-400",
  };

  return (
    <div className="min-h-screen bg-duo-bg flex flex-col items-center px-4 pb-24 pt-6">
      {/* Header */}
      <div className="w-full max-w-md mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex gap-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className="text-xl">{i < hearts ? "❤️" : "🖤"}</span>
            ))}
          </div>
          <span className="text-sm font-extrabold text-duo-green">{xp} XP</span>
          <span className="text-sm font-bold text-gray-400">{qi + 1} / {words.length}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={qi}
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="duo-card w-full max-w-md p-6 mb-5"
        >
          <div className="text-xs font-extrabold uppercase tracking-widest text-gray-400 mb-3">
            What does this mean?
          </div>

          {/* Word display */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <h2 className="text-4xl font-black text-gray-800 tracking-tight leading-tight">
                {currentWord.word}
              </h2>
              <span className="text-sm font-bold text-gray-400 italic">{currentWord.type}</span>
              <span className="text-xs font-mono text-gray-400 ml-2">{currentWord.phonetic}</span>
            </div>
            {/* British TTS button */}
            <button
              onClick={speakWord}
              className="flex-shrink-0 w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-lg hover:bg-blue-100 transition-colors"
              title="British pronunciation"
            >
              🔊
            </button>
          </div>

          {/* Example sentence */}
          <div className="bg-gray-50 rounded-2xl px-4 py-3 mb-5">
            <p className="text-sm font-semibold text-gray-600 italic leading-relaxed">
              "{currentWord.example}"
            </p>
          </div>

          {/* Scratch card */}
          <div className="flex flex-col items-center">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
              {scratchRevealed || answered ? "Chinese Translation" : "Scratch to peek!"}
            </p>
            <ScratchCard
              chinese={currentWord.chinese}
              phonetic={currentWord.phonetic}
              revealed={answered}
              onFirstScratch={() => setScratchRevealed(true)}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Answer choices */}
      <div className="w-full max-w-md flex flex-col gap-3 mb-4">
        {choices.map((choice, i) => (
          <motion.button
            key={choice}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            disabled={answered}
            onClick={() => handleAnswer(choice)}
            className={`w-full text-left px-4 py-3.5 rounded-2xl font-bold text-sm transition-all duration-150 
              cursor-pointer ${choiceStyle[choiceVariant(choice)]}`}
            whileTap={!answered ? { scale: 0.97 } : {}}
          >
            <span className="inline-block w-7 h-7 rounded-lg bg-gray-100 text-gray-500 text-xs font-extrabold 
              text-center leading-7 mr-3 flex-shrink-0">
              {["A", "B", "C", "D"][i]}
            </span>
            {choice}
          </motion.button>
        ))}
      </div>

      {/* Feedback + continue */}
      <AnimatePresence>
        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`w-full max-w-md rounded-2xl p-4 flex items-center gap-3 mb-4
              ${isCorrect ? "bg-green-50 border-2 border-duo-green" : "bg-red-50 border-2 border-duo-red"}`}
          >
            <span className="text-2xl">{isCorrect ? "✅" : "❌"}</span>
            <div className="flex-1">
              <p className={`font-extrabold text-sm ${isCorrect ? "text-green-700" : "text-red-700"}`}>
                {isCorrect ? "Excellent! +20 XP" : "Not quite! Try to remember this one."}
              </p>
              {!isCorrect && (
                <p className="text-xs text-red-500 font-semibold mt-0.5">
                  Correct: {currentWord.definition}
                </p>
              )}
            </div>
            <button
              onClick={handleNext}
              className={isCorrect ? "btn-duo-green py-2 px-5 text-sm" : "btn-duo-red py-2 px-5 text-sm"}
            >
              {qi + 1 >= words.length || hearts <= 0 ? "Finish 🎯" : "Continue →"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
