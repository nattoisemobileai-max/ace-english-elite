// src/components/ShadowingScreen.jsx
import React, { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WaveformVisualizer from "./WaveformVisualizer";
import AICatCoach from "./AICatCoach";
import { WORD_BANK } from "../data/wordBank";

export default function ShadowingScreen() {
  const [wordIdx, setWordIdx] = useState(0);
  const [accent, setAccent] = useState("gb");
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [catTrigger, setCatTrigger] = useState(0);
  const [recStatus, setRecStatus] = useState("idle"); // idle | recording | done
  const [analyser, setAnalyser] = useState(null);

  const mediaRecRef = useRef(null);
  const audioCtxRef = useRef(null);
  const streamRef = useRef(null);

  const word = WORD_BANK[wordIdx];

  const speakNative = () => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(
      word.word + ". " + word.example
    );
    u.lang = accent === "gb" ? "en-GB" : "en-US";
    u.rate = 0.85;
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) =>
      accent === "gb" ? v.lang.startsWith("en-GB") : v.lang.startsWith("en-US")
    );
    if (match) u.voice = match;
    window.speechSynthesis.speak(u);
  };

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Set up Web Audio analyser
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyserNode = audioCtx.createAnalyser();
      analyserNode.fftSize = 512;
      source.connect(analyserNode);
      setAnalyser(analyserNode);

      const chunks = [];
      const rec = new MediaRecorder(stream);
      mediaRecRef.current = rec;

      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
        if (audioCtxRef.current) audioCtxRef.current.close();
        setAnalyser(null);
        setIsRecording(false);
        setRecStatus("done");
        setCatTrigger((t) => t + 1);
      };

      rec.start();
      setIsRecording(true);
      setRecStatus("recording");
      setAudioUrl(null);
    } catch (err) {
      setRecStatus("idle");
      alert("Microphone access denied. Please allow microphone permissions.");
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecRef.current && mediaRecRef.current.state !== "inactive") {
      mediaRecRef.current.stop();
    }
  }, []);

  const toggleRecord = () => {
    if (recStatus === "recording") stopRecording();
    else { setRecStatus("idle"); startRecording(); }
  };

  const playMyVoice = () => {
    if (audioUrl) new Audio(audioUrl).play();
  };

  const goTo = (dir) => {
    const next = Math.max(0, Math.min(WORD_BANK.length - 1, wordIdx + dir));
    setWordIdx(next);
    setAudioUrl(null);
    setRecStatus("idle");
    setIsRecording(false);
    setAnalyser(null);
  };

  const categoryColors = {
    phrasal_verb: "bg-pink-100 text-pink-700",
    vocabulary: "bg-blue-100 text-blue-700",
    idiom: "bg-amber-100 text-amber-700",
    phrase: "bg-green-100 text-green-700",
  };

  return (
    <div className="min-h-screen bg-duo-bg flex flex-col items-center px-4 pb-32 pt-6">
      {/* Word card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={wordIdx}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -16 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className="duo-card w-full max-w-md p-6 mb-4"
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <span className={`text-xs font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full ${categoryColors[word.category] || "bg-gray-100 text-gray-600"}`}>
                {word.type}
              </span>
            </div>
            <span className="text-xs text-gray-400 font-bold">{wordIdx + 1} / {WORD_BANK.length}</span>
          </div>

          <h2 className="text-4xl font-black text-gray-800 tracking-tight mb-1">{word.word}</h2>
          <p className="text-sm font-mono text-gray-400 mb-3">{word.phonetic}</p>
          <p className="text-base font-bold text-gray-600 mb-4">{word.definition}</p>

          <div className="bg-gray-50 rounded-2xl px-4 py-3 mb-4">
            <p className="text-sm font-semibold text-gray-600 italic">"{word.example}"</p>
          </div>

          {/* Chinese & translation */}
          <div className="flex items-center justify-between bg-green-50 rounded-2xl px-4 py-2.5">
            <span className="text-lg font-black text-green-700">{word.chinese}</span>
            <span className="text-xs font-bold text-green-500">{word.exampleChinese?.slice(0, 22)}…</span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Native voice panel */}
      <div className="duo-card w-full max-w-md p-4 mb-4">
        <p className="text-xs font-extrabold uppercase tracking-widest text-gray-400 mb-3">
          🎙 Native Voice
        </p>
        <div className="flex gap-2 mb-3">
          <button
            onClick={() => setAccent("gb")}
            className={`flex-1 py-2 rounded-xl font-extrabold text-sm border-2 transition-all
              ${accent === "gb" ? "border-duo-blue bg-blue-50 text-duo-blue" : "border-gray-200 text-gray-400"}`}
          >
            🇬🇧 British
          </button>
          <button
            onClick={() => setAccent("us")}
            className={`flex-1 py-2 rounded-xl font-extrabold text-sm border-2 transition-all
              ${accent === "us" ? "border-duo-blue bg-blue-50 text-duo-blue" : "border-gray-200 text-gray-400"}`}
          >
            🇺🇸 American
          </button>
        </div>
        <button
          onClick={speakNative}
          className="btn-duo-blue w-full py-3 flex items-center justify-center gap-2"
        >
          <span>▶</span> Listen to Native Voice
        </button>
      </div>

      {/* Recording panel */}
      <div className="duo-card w-full max-w-md p-4 mb-4">
        <p className="text-xs font-extrabold uppercase tracking-widest text-gray-400 mb-3">
          🎤 My Voice — Shadowing Lab
        </p>

        {/* Waveform */}
        <div className="mb-3">
          <WaveformVisualizer isRecording={isRecording} analyser={analyser} />
        </div>

        <p className="text-center text-xs font-bold text-gray-400 mb-3">
          {recStatus === "idle" && "Tap below, then repeat the word clearly!"}
          {recStatus === "recording" && "🔴 Recording... speak now!"}
          {recStatus === "done" && "✅ Recording saved! Compare with native voice."}
        </p>

        {/* Record button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={toggleRecord}
          className={`w-full py-3.5 rounded-2xl font-extrabold text-white text-base flex items-center justify-center gap-2 transition-all
            ${recStatus === "recording"
              ? "bg-duo-red shadow-duo-red"
              : "bg-gray-700 shadow-[0_5px_0_#333]"}`}
          animate={recStatus === "recording" ? { scale: [1, 1.02, 1] } : {}}
          transition={{ repeat: Infinity, duration: 0.9 }}
        >
          {recStatus === "recording" ? "⏹ Stop Recording" : "⏺ Start Recording"}
        </motion.button>

        {/* Compare row */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={speakNative}
            className="flex-1 py-2.5 rounded-xl border-2 border-duo-blue bg-blue-50 text-duo-blue font-extrabold text-sm hover:bg-blue-100 transition-colors"
          >
            ▶ Native
          </button>
          <button
            onClick={playMyVoice}
            disabled={!audioUrl}
            className="flex-1 py-2.5 rounded-xl border-2 border-purple-400 bg-purple-50 text-purple-600 font-extrabold text-sm hover:bg-purple-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ▶ My Voice
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3 w-full max-w-md">
        <button
          onClick={() => goTo(-1)}
          disabled={wordIdx === 0}
          className="flex-1 py-3 rounded-2xl border-2 border-gray-200 font-extrabold text-gray-600 
            disabled:opacity-30 disabled:cursor-not-allowed hover:border-gray-300 transition-colors bg-white"
        >
          ← Previous
        </button>
        <button
          onClick={() => goTo(1)}
          disabled={wordIdx === WORD_BANK.length - 1}
          className="flex-1 py-3 rounded-2xl border-2 border-gray-200 font-extrabold text-gray-600 
            disabled:opacity-30 disabled:cursor-not-allowed hover:border-gray-300 transition-colors bg-white"
        >
          Next →
        </button>
      </div>

      {/* AI Cat Coach */}
      <AICatCoach trigger={catTrigger} isRecording={isRecording} />
    </div>
  );
}
