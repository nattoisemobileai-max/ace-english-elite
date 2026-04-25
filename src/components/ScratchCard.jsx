// src/components/ScratchCard.jsx
import React, { useRef, useEffect, useState, useCallback } from "react";

export default function ScratchCard({ chinese, phonetic, revealed, onFirstScratch }) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [scratchPct, setScratchPct] = useState(0);
  const [fullyRevealed, setFullyRevealed] = useState(false);
  const hasNotified = useRef(false);

  const W = 320;
  const H = 100;

  // Draw the scratch overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);

    if (revealed || fullyRevealed) {
      // Already revealed — clear
      return;
    }

    // Gold scratch-card overlay
    const gradient = ctx.createLinearGradient(0, 0, W, H);
    gradient.addColorStop(0, "#FFD700");
    gradient.addColorStop(0.5, "#FFC300");
    gradient.addColorStop(1, "#FFB700");
    ctx.fillStyle = gradient;
    ctx.roundRect(0, 0, W, H, 16);
    ctx.fill();

    // Scratch-me text
    ctx.fillStyle = "rgba(180,130,0,0.7)";
    ctx.font = "bold 15px Nunito, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦ Scratch to reveal Chinese! ✦", W / 2, H / 2);
  }, [revealed, fullyRevealed]);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if (e.touches) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const scratch = useCallback(
    (e) => {
      if (!isDrawing || fullyRevealed || revealed) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const { x, y } = getPos(e, canvas);

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";

      // Calculate how much has been scratched
      const imageData = ctx.getImageData(0, 0, W, H);
      let cleared = 0;
      for (let i = 3; i < imageData.data.length; i += 4) {
        if (imageData.data[i] === 0) cleared++;
      }
      const pct = Math.round((cleared / (W * H)) * 100);
      setScratchPct(pct);

      if (!hasNotified.current && pct > 5) {
        hasNotified.current = true;
        if (onFirstScratch) onFirstScratch();
      }

      if (pct > 65 && !fullyRevealed) {
        setFullyRevealed(true);
        ctx.clearRect(0, 0, W, H);
      }
    },
    [isDrawing, fullyRevealed, revealed, onFirstScratch]
  );

  const startDraw = (e) => {
    e.preventDefault();
    setIsDrawing(true);
  };
  const stopDraw = () => setIsDrawing(false);

  const isVisible = fullyRevealed || revealed;

  return (
    <div className="relative flex items-center justify-center my-2" style={{ width: W, maxWidth: "100%" }}>
      {/* Content underneath */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl"
        style={{
          background: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)",
          border: "2px solid #a5d6a7",
        }}
      >
        <span className="text-3xl font-black text-green-800 tracking-tight">{chinese}</span>
        <span className="text-sm text-green-600 font-bold mt-1">{phonetic}</span>
        {isVisible && (
          <span className="text-xs text-green-500 mt-1 font-semibold">✓ Revealed!</span>
        )}
      </div>

      {/* Scratch overlay canvas */}
      {!isVisible && (
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="scratch-canvas relative z-10 rounded-2xl"
          style={{ width: "100%", height: H, display: "block" }}
          onMouseDown={startDraw}
          onMouseMove={scratch}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
          onTouchStart={startDraw}
          onTouchMove={scratch}
          onTouchEnd={stopDraw}
        />
      )}

      {/* Progress hint */}
      {!isVisible && scratchPct > 0 && scratchPct < 65 && (
        <div className="absolute -bottom-6 text-xs text-gray-400 font-bold">
          {scratchPct}% scratched...
        </div>
      )}
    </div>
  );
}
