'use client';
import { useState, useEffect, useRef } from 'react';
import Stars from './Stars';
import Candles from './Candles';
import Balloons from './Balloons';
import { WISH_MESSAGES, SENDER_NAME } from '@/lib/config';

/* ── Confetti piece ─────────────────────────── */
const CONF_COLORS = ['#ffd700','#ff69b4','#c77dff','#2ed573','#ff4757','#74b9ff','#ff6b35','#fff'];

function Confetti({ active }: { active: boolean }) {
  const pieces = useRef(
    Array.from({ length: 70 }, (_, i) => ({
      left:  Math.random() * 100,
      delay: Math.random() * 1.8,
      dur:   Math.random() * 2.5 + 2.5,
      drift: (Math.random() - .5) * 180,
      color: CONF_COLORS[i % CONF_COLORS.length],
      width: Math.random() * 10 + 6,
      height: Math.random() * 5 + 4,
    }))
  );

  if (!active) return null;
  return (
    <div style={{ position:'fixed', inset:0, pointerEvents:'none', overflow:'hidden', zIndex:6 }}>
      {pieces.current.map((p, i) => (
        <div key={i} style={{
          position:'absolute', top:'-20px',
          left:`${p.left}%`,
          width:`${p.width}px`, height:`${p.height}px`,
          background: p.color, borderRadius: i % 3 === 0 ? '50%' : '2px',
          animation:`confetti-fall ${p.dur}s linear ${p.delay}s forwards`,
          '--drift':`${p.drift}px`,
        } as React.CSSProperties} />
      ))}
    </div>
  );
}

/* ── Firework burst ─────────────────────────── */
function FireworkBurst({ x, y, color }: { x: number; y: number; color: string }) {
  const particles = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2;
    const dist  = 80 + Math.random() * 60;
    return { tx: Math.cos(angle) * dist, ty: Math.sin(angle) * dist };
  });
  return (
    <div style={{ position:'absolute', left: x, top: y, zIndex:7 }}>
      {particles.map((p, i) => (
        <div key={i} style={{
          position:'absolute', width:'6px', height:'6px', borderRadius:'50%', background: color,
          animation:`firework-burst .7s ease-out forwards`,
          '--tx':`${p.tx}px`,'--ty':`${p.ty}px`,
          animationDelay:`${i * .015}s`,
        } as React.CSSProperties} />
      ))}
    </div>
  );
}

/* ── Wish card ──────────────────────────────── */
function WishCard({ text, delay }: { text: string; delay: number }) {
  return (
    <div className="glass-card anim-wish-card" style={{
      padding:'18px 22px', textAlign:'center', fontSize:'.92rem',
      color:'rgba(255,255,255,.88)', lineHeight:1.55, '--delay':`${delay}s`,
    } as React.CSSProperties}>
      {text}
    </div>
  );
}

/* ── Typewriter text ────────────────────────── */
function Typewriter({ text, onDone }: { text: string; onDone?: () => void }) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) { clearInterval(timer); onDone?.(); }
    }, 55);
    return () => clearInterval(timer);
  }, [text, onDone]);
  return <span>{displayed}</span>;
}

/* ── Main WishScreen ────────────────────────── */
const FIREWORK_SPOTS = [
  { x:'10%', y:'20%', color:'#ffd700' },
  { x:'85%', y:'15%', color:'#ff69b4' },
  { x:'50%', y:'8%',  color:'#c77dff' },
  { x:'20%', y:'50%', color:'#2ed573' },
  { x:'78%', y:'45%', color:'#ff4757' },
  { x:'60%', y:'25%', color:'#74b9ff' },
];

export default function WishScreen({ name }: { name: string }) {
  const [blownOut,  setBlownOut]  = useState(false);
  const [showWish,  setShowWish]  = useState(false);
  const [fireworks, setFireworks] = useState(false);
  const [showCards, setShowCards] = useState(false);
  const [balloons,  setBalloons]  = useState(false);
  const [confetti,  setConfetti]  = useState(false);
  const [hint,      setHint]      = useState(true);

  const handleBlow = () => {
    if (blownOut) return;
    setBlownOut(true); setHint(false);
    setTimeout(() => { setFireworks(true); setConfetti(true); }, 400);
    setTimeout(() => setShowWish(true),  900);
    setTimeout(() => setBalloons(true),  1200);
    setTimeout(() => setShowCards(true), 1800);
    setTimeout(() => setFireworks(false), 4500);
  };

  return (
    <div style={{ position:'fixed', inset:0, overflowY:'auto', overflowX:'hidden' }}>
      <Stars />
      <Balloons active={balloons} />
      <Confetti active={confetti} />

      {/* Firework bursts */}
      {fireworks && FIREWORK_SPOTS.map((s, i) => (
        <FireworkBurst key={i}
          x={parseInt(s.x) / 100 * window.innerWidth}
          y={parseInt(s.y) / 100 * window.innerHeight}
          color={s.color}
        />
      ))}

      {/* Content */}
      <div style={{
        position:'relative', zIndex:10,
        minHeight:'100dvh',
        display:'flex', flexDirection:'column',
        alignItems:'center', justifyContent:'center',
        padding:'clamp(16px, 4vw, 48px) clamp(16px, 4vw, 24px)',
        gap: showWish ? '28px' : '18px',
      }}>

        {/* Phase 1: pre-blow header */}
        {!blownOut && (
          <div style={{ textAlign:'center', animation:'slide-up-fade .7s ease both' }}>
            <p style={{ color:'rgba(255,255,255,.5)', fontSize:'.9rem', letterSpacing:'3px', textTransform:'uppercase', marginBottom:'10px' }}>
              ✨ a birthday surprise ✨
            </p>
            <h2 style={{
              fontSize:'clamp(1.6rem,4vw,2.5rem)', fontWeight:900,
              background:'linear-gradient(135deg,#ffd700,#ff69b4)', WebkitBackgroundClip:'text',
              backgroundClip:'text', WebkitTextFillColor:'transparent',
            }}>
              Make a wish, {name}…
            </h2>
          </div>
        )}

        {/* Phase 2: post-blow title */}
        {showWish && (
          <div style={{ textAlign:'center' }}>
            <h1
              className="shimmer-text glow-text"
              style={{ fontSize:'clamp(2.2rem,6vw,4rem)', fontWeight:900, letterSpacing:'-1px', lineHeight:1.15 }}
            >
              <Typewriter text={`Happy Birthday, ${name}! 🎉`} />
            </h1>
            <p style={{ color:'rgba(255,255,255,.6)', marginTop:'10px', fontSize:'clamp(.9rem,2vw,1.05rem)', lineHeight:1.6 }}>
              From {SENDER_NAME}, with all the love in the world 💖
            </p>
          </div>
        )}

        {/* Cake */}
        <div className="anim-cake">
          <Candles blownOut={blownOut} onBlow={handleBlow} />
        </div>

        {/* Hint text */}
        {hint && !blownOut && (
          <p className="anim-drift" style={{
            color:'rgba(255,255,255,.4)', fontSize:'.82rem', letterSpacing:'1px',
            '--dur':'3s',
          } as React.CSSProperties}>
            👆 Click the cake to blow out the candles
          </p>
        )}

        {/* Wish cards */}
        {showCards && (
          <div style={{
            display:'grid',
            gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',
            gap:'14px', maxWidth:'760px', width:'100%', marginTop:'10px',
          }}>
            {WISH_MESSAGES.map((msg, i) => (
              <WishCard key={i} text={msg} delay={i * 0.2} />
            ))}
          </div>
        )}

        {/* Footer */}
        {showWish && (
          <p style={{ color:'rgba(255,255,255,.25)', fontSize:'.75rem', marginTop:'8px' }}>
            🎂 Wishing you an unforgettable birthday 🎂
          </p>
        )}
      </div>
    </div>
  );
}
