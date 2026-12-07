"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Snowflake } from "lucide-react";
import styles from "./ChristmasSnow.module.css";

const PREFERENCE_KEY = "portfolio:christmas-snow";
const FRAME_INTERVAL = 1000 / 30;

interface Flake {
  x: number;
  y: number;
  size: number;
  speed: number;
  phase: number;
  angle: number;
  spin: number;
  opacity: number;
  crystal: boolean;
}

/** Six branching arms echo the reference, drawn once and reused each frame. */
function makeCrystal() {
  const sprite = document.createElement("canvas");
  sprite.width = 96;
  sprite.height = 96;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;

  ctx.translate(48, 48);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  for (let arm = 0; arm < 6; arm++) {
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -40);
    for (const [height, branch] of [[16, 10], [26, 9], [34, 6]]) {
      ctx.moveTo(0, -height);
      ctx.lineTo(-branch, -height - branch);
      ctx.moveTo(0, -height);
      ctx.lineTo(branch, -height - branch);
    }
    ctx.rotate(Math.PI / 3);
  }
  // A fine blue edge keeps white crystals legible over the light sections too.
  ctx.strokeStyle = "rgba(92, 155, 192, 0.7)";
  ctx.lineWidth = 4.5;
  ctx.stroke();
  ctx.strokeStyle = "#f2fbff";
  ctx.lineWidth = 2.7;
  ctx.stroke();
  return sprite;
}

export default function ChristmasSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(true);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setMotionAllowed(!preference.matches);
    syncMotion();
    preference.addEventListener("change", syncMotion);
    try {
      setEnabled(sessionStorage.getItem(PREFERENCE_KEY) !== "off");
    } catch {
      // The control still works when browser storage is unavailable.
    }
    setReady(true);
    return () => preference.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (!ready || !enabled || !motionAllowed) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const crystal = makeCrystal();
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let lastDraw = 0;
    let elapsed = 0;

    function resize() {
      if (!canvas || !ctx) return;
      width = document.documentElement.clientWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = width < 640 ? 30 : width < 1024 ? 50 : 76;
      flakes = Array.from({ length: count }, (_, index) => {
        const depth = Math.random();
        const isCrystal = index % 3 === 0;
        return {
          x: Math.random() * width,
          y: ((index + Math.random()) / count) * height,
          size: isCrystal ? 13 + depth * 18 : 1.5 + depth * 3,
          speed: 12 + depth * 29,
          phase: Math.random() * Math.PI * 2,
          angle: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.24,
          opacity: isCrystal ? 0.45 + depth * 0.3 : 0.25 + depth * 0.3,
          crystal: isCrystal,
        };
      });
    }

    function draw(now: number) {
      if (!ctx) return;
      frame = window.requestAnimationFrame(draw);
      if (lastDraw && now - lastDraw < FRAME_INTERVAL) return;
      const delta = lastDraw ? Math.min((now - lastDraw) / 1000, 0.06) : 0;
      lastDraw = now;
      elapsed += delta;
      ctx.clearRect(0, 0, width, height);

      const breeze = Math.sin(elapsed * 0.17) * 5;
      for (const flake of flakes) {
        flake.y += flake.speed * delta;
        flake.x += (breeze + Math.sin(elapsed * 0.5 + flake.phase) * 9) * delta;
        flake.angle += flake.spin * delta;
        if (flake.y > height + flake.size) {
          flake.y = -flake.size;
          flake.x = Math.random() * width;
        }
        if (flake.x < -32) flake.x = width + 32;
        if (flake.x > width + 32) flake.x = -32;

        // Quieter through the middle, with more visible crystals at the edges.
        const edge = Math.min(1, Math.abs(flake.x - width / 2) / (width * 0.4));
        ctx.globalAlpha = flake.opacity * (0.55 + edge * 0.45);
        if (flake.crystal) {
          ctx.save();
          ctx.translate(flake.x, flake.y);
          ctx.rotate(flake.angle);
          ctx.drawImage(crystal, -flake.size / 2, -flake.size / 2, flake.size, flake.size);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.size / 2, 0, Math.PI * 2);
          ctx.fillStyle = "#e7f6ff";
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function syncVisibility() {
      window.cancelAnimationFrame(frame);
      lastDraw = 0;
      if (!document.hidden) frame = window.requestAnimationFrame(draw);
    }

    resize();
    syncVisibility();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, [enabled, motionAllowed, ready]);

  function toggleSnow() {
    const next = !enabled;
    setEnabled(next);
    try {
      sessionStorage.setItem(PREFERENCE_KEY, next ? "on" : "off");
    } catch {
      // Session persistence is optional; pausing never depends on it.
    }
  }

  if (!ready || !motionAllowed) return null;

  return (
    <>
      {enabled && <canvas ref={canvasRef} className={styles.snow} aria-hidden="true" />}
      <button
        type="button"
        className={styles.control}
        onClick={toggleSnow}
        aria-label={enabled ? "Pause Christmas snowfall" : "Resume Christmas snowfall"}
        aria-pressed={enabled}
        title={enabled ? "Pause Christmas snowfall" : "Resume Christmas snowfall"}
      >
        <Snowflake size={19} strokeWidth={1.6} aria-hidden="true" className={styles.icon} />
        <span>{enabled ? "Pause snow" : "Let it snow"}</span>
        {enabled ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
      </button>
    </>
  );
}
