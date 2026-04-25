# ✦ Ace English Pilot: Elite Edition

A Duolingo-inspired English learning app built with React, Tailwind CSS, and Framer Motion — designed for HK S1 / ET level students.

## Features

| Feature | Description |
|---|---|
| 🧠 **Quiz Mode** | Multiple-choice questions with Duolingo-style 3D buttons, hearts & XP |
| 🪙 **Scratch-off Cards** | Scratch the gold overlay to reveal Chinese translations |
| 🎙 **Shadowing Lab** | Record your voice and compare with British/American TTS |
| 📊 **Live Waveform** | Real-time audio visualizer while recording |
| 🐱 **AI Cat Coach** | Floating cat gives encouragement after every recording |
| 🏆 **Champion Screen** | Trophy burst + confetti animation on quiz completion |

## Tech Stack

- **React 18** — component architecture
- **Tailwind CSS** — utility-first styling with custom Duolingo design tokens
- **Framer Motion** — card pop-in, tab transitions, trophy animations
- **Web Audio API** — real-time waveform visualizer
- **MediaRecorder API** — voice recording
- **SpeechSynthesis API** — British & American TTS

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Word Bank (ET / S1 Phrasal Verbs)

| Word | Type | Chinese |
|---|---|---|
| give up | phrasal verb | 放棄 |
| figure out | phrasal verb | 弄明白 |
| run out of | phrasal verb | 用完 |
| get along with | phrasal verb | 相處融洽 |
| put off | phrasal verb | 推遲 |

## Project Structure

```
src/
├── App.jsx                    # Root + tab navigation
├── index.css                  # Tailwind + custom animations
├── data/
│   └── wordBank.js            # All vocabulary data
└── components/
    ├── QuizScreen.jsx         # Quiz with scratch card
    ├── ShadowingScreen.jsx    # Recording + waveform
    ├── ScratchCard.jsx        # Canvas scratch-off logic
    ├── WaveformVisualizer.jsx # Web Audio waveform canvas
    ├── AICatCoach.jsx         # Floating cat coach
    └── ChampionScreen.jsx     # Trophy + confetti finish
```

## Pushing to GitHub

```bash
git init
git add .
git commit -m "feat: Ace English Pilot Elite Edition — initial release"
git remote add origin https://github.com/YOUR_USERNAME/ace-english-elite.git
git push -u origin main
```
