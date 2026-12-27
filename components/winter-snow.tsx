"use client";

import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  sway: number;
  swaySpeed: number;
  phase: number;
  opacity: number;
  color: string;
  shape: "pixel" | "diamond" | "plus" | "little-plus";
}

const COLORS = ["#fafaf9", "#f5f5f4", "#fafaf9", "#fef3c7", "#ffd45c"];

function makeFlake(w: number, h: number, initial: boolean): Flake {
  const roll = Math.random();
  const kind =
    roll < 0.56
      ? "pixel"
      : roll < 0.82
        ? "diamond"
        : roll < 0.94
          ? "little-plus"
          : "plus";
  const size =
    kind === "pixel"
      ? Math.random() < 0.35
        ? 1
        : 2
      : kind === "diamond"
        ? 3
        : 2;
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];

  return {
    x: Math.random() * w,
    y: initial ? Math.random() * h : -12 - Math.random() * 30,
    size,
    speed: kind === "plus" ? 14 + Math.random() * 20 : 20 + Math.random() * 34,
    drift: (Math.random() - 0.45) * 8,
    sway: 5 + Math.random() * 12,
    swaySpeed: 0.35 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.18 + Math.random() * 0.28,
    color,
    shape: kind,
  };
}

function drawFlake(ctx: CanvasRenderingContext2D, flake: Flake, time: number) {
  const x = Math.round(
    flake.x + Math.sin(time * flake.swaySpeed + flake.phase) * flake.sway,
  );
  const y = Math.round(flake.y);
  const s = flake.size;

  ctx.globalAlpha = flake.opacity;
  ctx.fillStyle = flake.color;

  if (flake.shape === "pixel") {
    ctx.fillRect(x, y, s, s);
  } else if (flake.shape === "diamond") {
    ctx.fillRect(x + 1, y, 1, 1);
    ctx.fillRect(x, y + 1, 3, 1);
    ctx.fillRect(x + 1, y + 2, 1, 1);
  } else if (flake.shape === "little-plus") {
    ctx.fillRect(x, y - 1, 1, 3);
    ctx.fillRect(x - 1, y, 3, 1);
  } else {
    ctx.fillRect(x, y - 2, 2, 6);
    ctx.fillRect(x - 2, y, 6, 2);
  }
}

/** Light pixel snowfall shown only during December-March. */
export function WinterSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (document.documentElement.dataset.winter !== "true") return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let raf = 0;
    let last = 0;
    let elapsed = 0;
    let running = false;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const flake of flakes) drawFlake(ctx, flake, elapsed);
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;

      const target = Math.max(
        28,
        Math.min(66, Math.round((width * height) / 26000)),
      );
      if (flakes.length < target) {
        while (flakes.length < target)
          flakes.push(makeFlake(width, height, !reduceMotion));
      } else if (flakes.length > target) {
        flakes = flakes.slice(0, target);
      }

      if (reduceMotion) draw();
    };

    const tick = (now: number) => {
      if (!running) return;
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += delta;

      for (const flake of flakes) {
        flake.y += flake.speed * delta;
        flake.x += flake.drift * delta;
        if (flake.y > height + 12) {
          flake.y = -12 - Math.random() * 20;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 16) flake.x = -16;
        if (flake.x < -16) flake.x = width + 16;
      }

      draw();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduceMotion || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="winter-snow" />;
}
