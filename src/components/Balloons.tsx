'use client';
import { useEffect, useState } from 'react';

const PALETTE = [
  { body: '#ff6b9d', shine: '#ffb3d1' },
  { body: '#c77dff', shine: '#e0aaff' },
  { body: '#ffd700', shine: '#fff176' },
  { body: '#ff4757', shine: '#ff8da1' },
  { body: '#2ed573', shine: '#96f7c0' },
  { body: '#1e90ff', shine: '#74b9ff' },
  { body: '#ff7f50', shine: '#ffb396' },
  { body: '#ff69b4', shine: '#ffb6c1' },
  { body: '#a29bfe', shine: '#d0c8ff' },
  { body: '#fd79a8', shine: '#fdcfe8' },
];

interface Balloon {
  body: string; shine: string;
  left: number; size: number;
  delay: number; drift: number;
}

function BalloonSVG({ body, shine, size }: Pick<Balloon,'body'|'shine'|'size'>) {
  return (
    <svg width={size} height={size * 1.6} viewBox="0 0 60 96" fill="none">
      <ellipse cx="30" cy="32" rx="24" ry="28" fill={body} />
      <ellipse cx="21" cy="21" rx="9" ry="11" fill={shine} opacity={0.45} />
      <path d="M30 60 Q36 67 30 72 Q24 67 30 60" fill={body} />
      <path d="M30 72 Q36 80 28 88 Q33 91 30 96" stroke="#ccc" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

export default function Balloons({ active = true }: { active?: boolean }) {
  const [balloons, setBalloons] = useState<Balloon[]>([]);

  useEffect(() => {
    if (!active) return;
    setBalloons(
      Array.from({ length: 14 }, (_, i) => ({
        ...PALETTE[i % PALETTE.length],
        left:  Math.random() * 94 + 2,
        size:  Math.random() * 28 + 36,
        delay: Math.random() * 1.5,
        drift: (Math.random() - 0.5) * 120,
      }))
    );
  }, [active]);

  if (!active || !balloons.length) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 5 }}>
      {balloons.map((b, i) => (
        <div
          key={i}
          className="anim-float-up"
          style={{
            position: 'absolute',
            left: `${b.left}%`,
            bottom: '-10px',
            '--dur': `${(b.size / 10 + 5).toFixed(1)}s`,
            '--delay': `${b.delay.toFixed(2)}s`,
            '--drift': `${b.drift}px`,
          } as React.CSSProperties}
        >
          <BalloonSVG body={b.body} shine={b.shine} size={b.size} />
        </div>
      ))}
    </div>
  );
}
