// src/components/WaveformVisualizer.jsx
import React, { useRef, useEffect } from "react";

export default function WaveformVisualizer({ isRecording, analyser }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    if (!isRecording || !analyser) {
      // Draw idle flat line
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "#e5e7eb";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, H / 2);
      ctx.lineTo(W, H / 2);
      ctx.stroke();
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }

    const bufferLength = analyser.fftSize;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animRef.current = requestAnimationFrame(draw);
      analyser.getByteTimeDomainData(dataArray);

      ctx.clearRect(0, 0, W, H);

      // Background glow strip
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "rgba(88,204,2,0.05)");
      bg.addColorStop(1, "rgba(88,204,2,0.02)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Waveform
      const grad = ctx.createLinearGradient(0, 0, W, 0);
      grad.addColorStop(0, "#58CC02");
      grad.addColorStop(0.5, "#1CB0F6");
      grad.addColorStop(1, "#CE82FF");

      ctx.lineWidth = 2.5;
      ctx.strokeStyle = grad;
      ctx.beginPath();

      const sliceWidth = W / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * H) / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceWidth;
      }
      ctx.lineTo(W, H / 2);
      ctx.stroke();

      // Mirror waveform for symmetry effect
      ctx.strokeStyle = "rgba(88,204,2,0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      x = 0;
      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = H - (v * H) / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceWidth;
      }
      ctx.lineTo(W, H / 2);
      ctx.stroke();
    };

    draw();

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isRecording, analyser]);

  return (
    <div className="w-full rounded-2xl overflow-hidden bg-gray-50 border border-gray-200" style={{ height: 80 }}>
      <canvas
        ref={canvasRef}
        width={600}
        height={80}
        style={{ width: "100%", height: 80, display: "block" }}
      />
    </div>
  );
}
