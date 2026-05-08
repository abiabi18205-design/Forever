'use client';
import { useState, useEffect } from 'react';
import Stars from './Stars';

const TITLE = "You've Been Invited".split('');
const FLOATERS = ['🌟','💖','✨','🎈','🌸','🦋','💫','🎀'];

export default function LandingScreen({ onBegin }: { onBegin: () => void }) {
  const [visible, setVisible]   = useState<boolean[]>([]);
  const [subtitle, setSubtitle] = useState(false);
  const [btnShow, setBtnShow]   = useState(false);
  const [hover, setHover]       = useState(false);

  useEffect(() => {
    TITLE.forEach((_, i) => {
      setTimeout(() => setVisible(p => { const n=[...p]; n[i]=true; return n; }), 180 + i * 65);
    });
    const base = 180 + TITLE.length * 65;
    setTimeout(() => setSubtitle(true), base + 300);
    setTimeout(() => setBtnShow(true),  base + 750);
  }, []);

  return (
    <div style={{ position:'fixed', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:10, gap:'28px', padding:'2rem' }}>
      <Stars />

      {/* ambient floating emojis */}
      {FLOATERS.map((e, i) => (
        <div key={i} className="anim-drift" style={{
          position:'absolute',
          left:`${[8,88,15,80,45,6,92,50][i]}%`,
          top:`${[18,22,70,68,12,48,55,82][i]}%`,
          fontSize:`${1.1 + (i%3)*0.4}rem`,
          opacity: 0.35 + (i%3)*0.1,
          '--dur':`${3.5+i*.6}s`,'--delay':`${i*.5}s`,
        } as React.CSSProperties}>{e}</div>
      ))}

      {/* big cake */}
      <div className="anim-drift" style={{ fontSize:'90px', lineHeight:1, filter:'drop-shadow(0 0 24px rgba(255,215,0,.55))', '--dur':'3.2s' } as React.CSSProperties}>
        🎂
      </div>

      {/* animated title */}
      <h1 style={{ fontSize:'clamp(2rem,5vw,3.6rem)', fontWeight:900, letterSpacing:'-1px', textAlign:'center', lineHeight:1.2 }}>
        {TITLE.map((ch, i) => (
          <span key={i} style={{
            display:'inline-block',
            opacity: visible[i] ? 1 : 0,
            transform: visible[i] ? 'translateY(0) scale(1)' : 'translateY(-28px) scale(0.4)',
            transition:'opacity .35s, transform .35s',
            background:'linear-gradient(135deg,#ffd700,#ff69b4,#c77dff)',
            WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent',
          }}>
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </h1>

      {/* subtitle */}
      <p style={{
        fontSize:'clamp(.95rem,2vw,1.15rem)', color:'rgba(255,255,255,.6)',
        textAlign:'center', maxWidth:'380px', lineHeight:1.65,
        opacity: subtitle ? 1 : 0, transform: subtitle ? 'translateY(0)' : 'translateY(22px)',
        transition:'opacity .65s, transform .65s',
      }}>
        Someone special prepared a birthday surprise just for you… ✨
      </p>

      {/* CTA button */}
      <button
        id="btn-open-birthday"
        onClick={onBegin}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          opacity: btnShow ? 1 : 0,
          transform: btnShow ? (hover ? 'translateY(-3px) scale(1.05)' : 'translateY(0) scale(1)') : 'translateY(32px)',
          transition:'opacity .65s, transform .25s, box-shadow .25s',
          padding:'16px 54px',
          background:'linear-gradient(135deg,#c77dff 0%,#ff69b4 100%)',
          border:'none', borderRadius:'50px', color:'#fff',
          fontSize:'1.1rem', fontWeight:800, cursor:'pointer',
          letterSpacing:'2.5px', textTransform:'uppercase',
          boxShadow: hover
            ? '0 20px 52px rgba(199,125,255,.7), 0 0 30px rgba(255,105,180,.5)'
            : '0 12px 36px rgba(199,125,255,.5)',
          position:'relative', overflow:'hidden',
        }}
      >
        Open 🎁
      </button>
    </div>
  );
}
