'use client';
import { useState, useRef, useEffect } from 'react';
import { BIRTHDAY_NAME } from '@/lib/config';

interface Props { isVisible: boolean; onSuccess: (name: string) => void; }

export default function NameModal({ isVisible, onSuccess }: Props) {
  const [name, setName]       = useState('');
  const [error, setError]     = useState('');
  const [shake, setShake]     = useState(false);
  const [success, setSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isVisible) setTimeout(() => inputRef.current?.focus(), 350);
  }, [isVisible]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = name.trim();
    if (!v) { triggerError("Please enter your name 💕"); return; }
    if (v.toLowerCase() === BIRTHDAY_NAME.toLowerCase()) {
      setSuccess(true); setError('');
      setTimeout(() => onSuccess(v), 1100);
    } else {
      triggerError("Hmm, that doesn't seem right… try again! 🌙");
    }
  };

  const triggerError = (msg: string) => {
    setError(msg); setShake(true);
    setTimeout(() => setShake(false), 550);
  };

  if (!isVisible) return null;

  return (
    <div style={{
      position:'fixed', inset:0, zIndex:50,
      display:'flex', alignItems:'center', justifyContent:'center', padding:'1rem',
    }}>
      {/* backdrop */}
      <div style={{ position:'absolute', inset:0, backdropFilter:'blur(10px)', background:'rgba(10,0,28,.72)' }} />

      {/* card */}
      <div
        className={`glass-card ${shake ? 'anim-shake' : 'anim-slide-up'}`}
        style={{ position:'relative', width:'100%', maxWidth:'420px', padding:'44px 38px' }}
      >
        {/* decorative sparkles */}
        {[['-14px','8px'],['-10px','auto','8px'],['-6px','14px']].map(([t,r,l],i)=>(
          <div key={i} className="anim-sparkle" style={{
            position:'absolute', top: t, right: r ?? undefined, left: l ?? undefined,
            width:'9px', height:'9px', borderRadius:'50%',
            background:['#ffd700','#c77dff','#ff69b4'][i],
            '--dur':`${1.4+i*.5}s`,'--delay':`${i*.4}s`,
          } as React.CSSProperties} />
        ))}

        {/* header */}
        <div style={{ textAlign:'center', marginBottom:'26px' }}>
          <div style={{ fontSize: success ? '64px' : '52px', lineHeight:1.15, transition:'font-size .3s' }}>
            {success ? '🌟' : '🎂'}
          </div>
          <h2 style={{
            marginTop:'14px', fontSize:'1.65rem', fontWeight:900,
            background:'linear-gradient(135deg,#ffd700,#ff69b4,#c77dff)',
            WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent',
          }}>
            {success ? `Welcome! ✨` : 'Who are you? 💫'}
          </h2>
          <p style={{ color:'rgba(255,255,255,.55)', marginTop:'8px', fontSize:'.88rem', lineHeight:1.5 }}>
            {success
              ? 'Get ready for something very special…'
              : 'Enter your first name to unlock your surprise 🎁'}
          </p>
        </div>

        {!success ? (
          <form onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={name}
              placeholder="Your first name…"
              onChange={e => { setName(e.target.value); setError(''); }}
              style={{
                width:'100%', padding:'14px 18px',
                background:'rgba(255,255,255,.07)',
                border:`2px solid ${error ? 'rgba(255,99,132,.65)' : 'rgba(255,255,255,.15)'}`,
                borderRadius:'14px', color:'#fff', fontSize:'1rem', outline:'none',
                transition:'border-color .2s, box-shadow .2s', boxSizing:'border-box',
                boxShadow: error ? '0 0 0 4px rgba(255,99,132,.1)' : '',
              }}
              onFocus={e => { e.target.style.borderColor='rgba(199,125,255,.65)'; e.target.style.boxShadow='0 0 0 4px rgba(199,125,255,.15)'; }}
              onBlur={e  => { if (!error) { e.target.style.borderColor='rgba(255,255,255,.15)'; e.target.style.boxShadow=''; } }}
            />
            {error && (
              <p style={{ color:'#ff8096', fontSize:'.8rem', marginTop:'8px', paddingLeft:'4px', animation:'slide-up-fade .2s ease' }}>
                {error}
              </p>
            )}
            <button
              type="submit"
              style={{
                marginTop:'18px', width:'100%', padding:'14px',
                background:'linear-gradient(135deg,#c77dff,#ff69b4)',
                border:'none', borderRadius:'14px', color:'#fff',
                fontSize:'1rem', fontWeight:800, cursor:'pointer',
                letterSpacing:'1.5px', textTransform:'uppercase',
                boxShadow:'0 8px 26px rgba(199,125,255,.45)',
                transition:'transform .15s, box-shadow .15s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform='translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow='0 14px 36px rgba(199,125,255,.65)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform=''; (e.currentTarget as HTMLElement).style.boxShadow='0 8px 26px rgba(199,125,255,.45)'; }}
            >
              Let me in ✨
            </button>
          </form>
        ) : (
          <div style={{ display:'flex', justifyContent:'center' }}>
            <div className="anim-bounce-in" style={{
              width:'60px', height:'60px', borderRadius:'50%',
              background:'linear-gradient(135deg,#2ed573,#1e90ff)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'28px',
            }}>✓</div>
          </div>
        )}
      </div>
    </div>
  );
}
