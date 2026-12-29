"use client";

import { useEffect, useRef } from "react";

interface Particle {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  phase: number;
  drift: number;
  ring: "outer" | "contour" | "ambient";
}

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Generates an abstract human head-and-shoulders particle silhouette
 * halo positioned symmetrically behind the hero portrait without obscuring the face.
 */
function buildParticles(width: number, height: number): Particle[] {
  const rand = createSeededRandom(20260417);
  const particles: Particle[] = [];
  const cx = width * 0.5;
  const cy = height * 0.48;
  const scale = Math.min(width, height) * 0.44;

  const palette = ["#54E5D0", "#54E5D0", "#54E5D0", "#5596FF", "#5596FF", "#7CEFE0"];

  // 1. Sculpted cranial/head halo silhouette (outer arc around head)
  const headCenterY = cy - scale * 0.34;
  const headRx = scale * 0.48;
  const headRy = scale * 0.58;

  for (let i = 0; i < 650; i++) {
    const angle = -Math.PI * 1.15 + rand() * Math.PI * 1.3;
    const radialSpread = 0.88 + Math.pow(rand(), 0.7) * 0.46;
    const px = cx + Math.cos(angle) * headRx * radialSpread;
    const py = headCenterY + Math.sin(angle) * headRy * radialSpread;

    const isContour = radialSpread < 1.04;
    particles.push({
      baseX: px,
      baseY: py,
      x: px,
      y: py,
      vx: 0,
      vy: 0,
      size: isContour ? 1.15 + rand() * 1.1 : 0.75 + rand() * 1.05,
      alpha: isContour ? 0.42 + rand() * 0.38 : 0.16 + rand() * 0.32,
      color: palette[Math.floor(rand() * palette.length)],
      phase: rand() * Math.PI * 2,
      drift: 1.5 + rand() * 3.8,
      ring: isContour ? "contour" : "outer",
    });
  }

  // 2. Neck & shoulder sweeping arcs fanning left and right behind portrait
  for (let i = 0; i < 950; i++) {
    const side = rand() > 0.5 ? 1 : -1;
    const t = rand(); // 0 = neck edge, 1 = far shoulder
    const shoulderX = cx + side * (scale * 0.32 + Math.pow(t, 0.82) * scale * 0.92);
    const curveDrop = Math.pow(t, 1.35) * scale * 0.62;
    const thickness = (rand() - 0.35) * scale * (0.28 + t * 0.52);
    const px = shoulderX + (rand() - 0.5) * 14;
    const py = cy + scale * 0.24 + curveDrop + thickness;

    // Fade gently toward the bottom edge
    const edgeFactor = Math.max(0.18, 1 - t * 0.55);
    particles.push({
      baseX: px,
      baseY: py,
      x: px,
      y: py,
      vx: 0,
      vy: 0,
      size: 0.75 + rand() * 1.35,
      alpha: (0.14 + rand() * 0.44) * edgeFactor,
      color: side === -1 && rand() > 0.38 ? "#5596FF" : palette[Math.floor(rand() * palette.length)],
      phase: rand() * Math.PI * 2,
      drift: 1.8 + rand() * 4.5,
      ring: "outer",
    });
  }

  // 3. Outer orbital aura stream surrounding portrait silhouette
  for (let i = 0; i < 420; i++) {
    const angle = rand() * Math.PI * 2;
    const r = scale * (0.86 + rand() * 0.48);
    const px = cx + Math.cos(angle) * r * 1.06;
    const py = cy + Math.sin(angle) * r * 1.02;

    particles.push({
      baseX: px,
      baseY: py,
      x: px,
      y: py,
      vx: 0,
      vy: 0,
      size: 0.65 + rand() * 1.0,
      alpha: 0.08 + rand() * 0.26,
      color: rand() > 0.45 ? "#54E5D0" : "#5596FF",
      phase: rand() * Math.PI * 2,
      drift: 2.6 + rand() * 5.2,
      ring: "ambient",
    });
  }

  return particles;
}

export function ParticleSilhouette({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let width = 560;
    let height = 580;
    let particles: Particle[] = [];
    let animId = 0;
    let isVisible = true;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, rect.width || 560);
      height = Math.max(320, rect.height || 580);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = buildParticles(width, height);
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      // Soft radial core ambient glow behind silhouette
      const glow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        width * 0.08,
        width * 0.5,
        height * 0.45,
        width * 0.52,
      );
      glow.addColorStop(0, "rgba(84, 229, 208, 0.14)");
      glow.addColorStop(0.45, "rgba(85, 150, 255, 0.07)");
      glow.addColorStop(1, "rgba(9, 24, 43, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Smooth pointer parallax easing
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const waveX = reducedMotion
          ? 0
          : Math.sin(timeSec * 0.55 + p.phase) * p.drift;
        const waveY = reducedMotion
          ? 0
          : Math.cos(timeSec * 0.42 + p.phase * 1.15) * p.drift * 0.85;

        const parallaxStrength =
          p.ring === "contour" ? 5 : p.ring === "outer" ? 9 : 14;
        const px = p.baseX + waveX + pointer.x * parallaxStrength;
        const py = p.baseY + waveY + pointer.y * parallaxStrength;

        const pulse = reducedMotion
          ? 1
          : 0.78 + 0.22 * Math.sin(timeSec * 0.9 + p.phase);

        ctx.globalAlpha = p.alpha * pulse;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (nowMs: number) => {
      if (!isVisible) {
        animId = 0;
        return;
      }
      drawFrame(nowMs * 0.001);
      if (!reducedMotion) {
        animId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion && animId) {
        window.cancelAnimationFrame(animId);
        animId = 0;
        drawFrame(0);
      } else if (!reducedMotion && isVisible && !animId) {
        animId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animId) {
          if (reducedMotion) {
            drawFrame(0);
          } else {
            animId = window.requestAnimationFrame(tick);
          }
        } else if (!isVisible && animId) {
          window.cancelAnimationFrame(animId);
          animId = 0;
        }
      },
      { threshold: 0.05 },
    );

    resize();
    drawFrame(0);
    if (!reducedMotion) {
      animId = window.requestAnimationFrame(tick);
    }

    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
