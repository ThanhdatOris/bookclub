"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  rotationX: number;
  rotationXSpeed: number;
  shape: "rect" | "ribbon" | "star" | "circle";
  opacity: number;
  decay: number;
  wobble: number;
  wobbleSpeed: number;
  length?: number;
}

interface StageConfettiEffectProps {
  mode?: "victory" | "burst" | "ambient";
  durationSeconds?: number;
  triggerKey?: number; // Increment to force an immediate cannon blast
}

const COLORS = [
  "#FFD700", // Gold
  "#F59E0B", // Amber
  "#FF2A85", // Hot Pink
  "#E11D48", // Crimson Rose
  "#8B5CF6", // Royal Purple
  "#3B82F6", // Electric Blue
  "#10B981", // Emerald
  "#FFFFFF", // Shimmer White
];

export default function StageConfettiEffect({
  mode = "victory",
  durationSeconds = 12,
  triggerKey = 0,
}: StageConfettiEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles: Particle[] = [];
    const startTime = performance.now();
    const maxDurationMs = durationSeconds * 1000;

    // Helper: Spawn dual cannons from bottom corners
    const fireCannons = (count: number = 70) => {
      // Left Cannon (aiming up & right)
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 4 + (Math.random() - 0.5) * 0.45; // ~-45 deg
        const speed = 18 + Math.random() * 22;
        particles.push(createParticle(width * 0.05, height + 20, angle, speed));
      }
      // Right Cannon (aiming up & left)
      for (let i = 0; i < count; i++) {
        const angle = (-3 * Math.PI) / 4 + (Math.random() - 0.5) * 0.45; // ~-135 deg
        const speed = 18 + Math.random() * 22;
        particles.push(createParticle(width * 0.95, height + 20, angle, speed));
      }
    };

    // Helper: Spawn falling rain from top
    const spawnRain = (count: number = 20) => {
      for (let i = 0; i < count; i++) {
        particles.push(createParticle(Math.random() * width, -20, Math.PI / 2, 4 + Math.random() * 6));
      }
    };

    const createParticle = (x: number, y: number, angle: number, speed: number): Particle => {
      const shapeType = Math.random();
      const shape = shapeType > 0.8 ? "ribbon" : shapeType > 0.65 ? "star" : shapeType > 0.5 ? "circle" : "rect";
      return {
        x,
        y,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 3,
        vy: Math.sin(angle) * speed,
        size: shape === "ribbon" ? 6 + Math.random() * 4 : 8 + Math.random() * 8,
        length: shape === "ribbon" ? 20 + Math.random() * 25 : undefined,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.18,
        rotationX: Math.random() * Math.PI * 2,
        rotationXSpeed: (Math.random() - 0.5) * 0.22,
        opacity: 1,
        decay: 0.002 + Math.random() * 0.004,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.08 + Math.random() * 0.08,
        shape,
      };
    };

    // Initial cannon shot
    fireCannons(mode === "victory" ? 90 : 60);

    let lastCannonShot = startTime;
    let lastRainDrop = startTime;

    const render = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      ctx.clearRect(0, 0, width, height);

      // In victory mode, fire repeated cannons every 1.5s and continuous golden rain
      if (mode === "victory" && elapsed < maxDurationMs) {
        if (currentTime - lastCannonShot > 1400) {
          fireCannons(50);
          lastCannonShot = currentTime;
        }
        if (currentTime - lastRainDrop > 250) {
          spawnRain(10);
          lastRainDrop = currentTime;
        }
      }

      // Physics update and render
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // Gravity & drag
        p.vy += 0.45; // Gravity
        p.vx *= 0.985; // Air drag
        p.vy *= 0.985;

        // Wobble drift
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 1.5;
        p.y += p.vy;

        p.rotation += p.rotationSpeed;
        p.rotationX += p.rotationXSpeed;

        if (elapsed > maxDurationMs * 0.7) {
          p.opacity -= p.decay * 3;
        } else {
          p.opacity -= p.decay * 0.4;
        }

        // Draw particle
        if (p.opacity > 0 && p.y < height + 50) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          // 3D perspective flip
          ctx.scale(1, Math.cos(p.rotationX));
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.fillStyle = p.color;

          if (p.shape === "rect") {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 6;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
          } else if (p.shape === "circle") {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === "ribbon" && p.length) {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 4;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(
              p.size,
              p.length * 0.3,
              -p.size,
              p.length * 0.7,
              0,
              p.length
            );
            ctx.lineWidth = p.size * 0.7;
            ctx.strokeStyle = p.color;
            ctx.stroke();
          } else if (p.shape === "star") {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10;
            drawStar(ctx, 0, 0, 5, p.size, p.size / 2);
          }

          ctx.restore();
        } else {
          particles.splice(i, 1);
        }
      }

      if (particles.length > 0 || (mode === "victory" && elapsed < maxDurationMs)) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mode, durationSeconds, triggerKey]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[100] w-full h-full"
    />
  );
}

// 5-Point Star Drawing Helper
function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  spikes: number,
  outerRadius: number,
  innerRadius: number
) {
  let rot = (Math.PI / 2) * 3;
  let x = cx;
  let y = cy;
  const step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
  ctx.fill();
}
