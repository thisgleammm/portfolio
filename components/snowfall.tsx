"use client";

import * as React from "react";
import { useTheme } from "next-themes";

// Dec 1 – Jan 6, every year. Checked in the browser so static pages don't bake in the build date.
export function isSnowSeason(d: Date) {
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
}

export function Snowfall() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const colorRef = React.useRef("#94a3b8");
  const { resolvedTheme } = useTheme();

  React.useEffect(() => {
    // White flakes vanish on the light background, so use slate there.
    colorRef.current = resolvedTheme === "dark" ? "#ffffff" : "#94a3b8";
  }, [resolvedTheme]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (
      !canvas ||
      !ctx ||
      !isSnowSeason(new Date()) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const flakes = Array.from({ length: width < 768 ? 40 : 80 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 1,
      speed: Math.random() * 0.5 + 0.3,
      phase: Math.random() * Math.PI * 2,
    }));

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // Scale by elapsed time so 120Hz screens don't snow twice as fast; cap after a hidden tab resumes.
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = colorRef.current;
      ctx.beginPath();
      for (const f of flakes) {
        f.y += f.speed * f.r * dt;
        f.phase += 0.01 * dt;
        f.x += Math.sin(f.phase) * 0.4 * dt;
        if (f.y > height + f.r) {
          f.y = -f.r;
          f.x = Math.random() * width;
        }
        ctx.moveTo(f.x + f.r, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      }
      ctx.fill();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full opacity-70"
    />
  );
}
