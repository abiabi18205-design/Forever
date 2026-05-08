'use client';
import { useEffect, useRef } from 'react';

interface Star {
  x: number; y: number; r: number;
  alpha: number; speed: number; color: string;
}

const COLORS = ['#ffffff', '#ffe4e1', '#ffd700', '#e6e6fa', '#ffc0cb'];

export default function Stars({ count = 160 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const shootRef = useRef<{ x:number; y:number; vx:number; vy:number; alpha:number } | null>(null);
  const lastShootRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let raf: number;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    starsRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      alpha: Math.random(),
      speed: (Math.random() * 0.01 + 0.003) * (Math.random() > 0.5 ? 1 : -1),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of starsRef.current) {
        s.alpha += s.speed;
        if (s.alpha > 1 || s.alpha < 0) s.speed *= -1;
        s.alpha = Math.max(0.08, Math.min(1, s.alpha));
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Shooting star
      if (now - lastShootRef.current > 5000 && !shootRef.current) {
        lastShootRef.current = now;
        shootRef.current = {
          x: Math.random() * canvas.width * 0.6,
          y: Math.random() * canvas.height * 0.4,
          vx: 7, vy: 4, alpha: 1,
        };
      }
      if (shootRef.current) {
        const s = shootRef.current;
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12);
        grad.addColorStop(0, `rgba(255,255,255,${s.alpha})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 12, s.y - s.vy * 12);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.stroke();
        s.x += s.vx; s.y += s.vy; s.alpha -= 0.025;
        if (s.alpha <= 0) shootRef.current = null;
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}
    />
  );
}
