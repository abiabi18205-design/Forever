'use client';

interface CandleProps {
  color: string;
  lit: boolean;
}

function Flame({ lit }: { lit: boolean }) {
  if (!lit) {
    return (
      <div style={{ height: '32px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '3px', position: 'relative' }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: '5px', height: '5px', borderRadius: '50%',
            background: 'rgba(200,200,220,.55)',
            position: 'absolute',
            bottom: i * 6,
            left: `calc(50% + ${(i - 1) * 5}px)`,
            animation: `smoke-rise 1.6s ease-out ${i * 0.35}s infinite`,
          }} />
        ))}
      </div>
    );
  }
  return (
    <div style={{ height: '32px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', position: 'relative' }}>
      {/* glow halo */}
      <div className="anim-flame" style={{
        position: 'absolute', bottom: 0,
        width: '22px', height: '30px',
        borderRadius: '50% 50% 35% 35%',
        background: 'rgba(255,160,0,.28)',
        filter: 'blur(5px)',
      }} />
      {/* inner flame */}
      <div className="anim-flame" style={{
        width: '10px', height: '20px',
        borderRadius: '50% 50% 30% 30%',
        background: 'linear-gradient(to bottom, #fff 0%, #ffe564 25%, #ffa500 70%, #ff4500 100%)',
        boxShadow: '0 0 10px #ffa500, 0 0 22px #ff8c00, 0 0 5px #fff',
        zIndex: 1,
      }} />
    </div>
  );
}

function SingleCandle({ color, lit }: CandleProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Flame lit={lit} />
      {/* wick */}
      <div style={{ width: '2px', height: '7px', background: '#2a2a2a', borderRadius: '1px' }} />
      {/* body */}
      <div style={{
        width: '13px', height: '48px',
        background: `linear-gradient(160deg, ${color}ee 0%, ${color} 100%)`,
        borderRadius: '4px 4px 2px 2px',
        boxShadow: lit ? `0 0 10px ${color}99, inset 2px 0 5px rgba(255,255,255,.3)` : 'inset 2px 0 4px rgba(255,255,255,.2)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position:'absolute', top:3, left:2, width:'3px', height:14, background:`${color}88`, borderRadius:'0 0 4px 4px' }} />
      </div>
    </div>
  );
}

const CANDLE_COLORS = ['#ff6b9d','#c77dff','#ffd700','#ff6b35','#2ed573','#74b9ff'];

export default function Candles({ blownOut, onBlow }: { blownOut: boolean; onBlow?: () => void }) {
  return (
    <div onClick={onBlow} style={{ cursor: blownOut ? 'default' : 'pointer', userSelect: 'none' }}>

      {/* Candles row */}
      <div style={{ display:'flex', justifyContent:'center', gap:'14px', marginBottom:'-3px', position:'relative', zIndex:2 }}>
        {CANDLE_COLORS.map((c, i) => <SingleCandle key={i} color={c} lit={!blownOut} />)}
      </div>

      {/* Top tier */}
      <div style={{
        width:'210px', height:'58px', margin:'0 auto',
        background:'linear-gradient(135deg,#ff9a9e,#fecfef,#ffd6e7)',
        borderRadius:'14px 14px 4px 4px',
        boxShadow:'0 4px 18px rgba(255,105,180,.4)',
        position:'relative', overflow:'visible',
      }}>
        {/* frosting drips */}
        {[12,32,52,80,108,136,160,178].map((l,i) => (
          <div key={i} style={{ position:'absolute', top:'-9px', left:`${l}px`, width:'14px', height:'17px', background:'rgba(255,255,255,.92)', borderRadius:'0 0 50% 50%' }} />
        ))}
        <div style={{ display:'flex', justifyContent:'space-evenly', alignItems:'center', height:'100%' }}>
          {['💜','🌸','💛','🌸','💜'].map((e,i) => <span key={i} style={{fontSize:'14px'}}>{e}</span>)}
        </div>
      </div>

      {/* Divider strip */}
      <div style={{ width:'230px', height:'9px', margin:'0 auto', background:'linear-gradient(90deg,#fff0,#fff,#fff0)', borderRadius:'2px' }} />

      {/* Middle tier */}
      <div style={{
        width:'270px', height:'68px', margin:'0 auto',
        background:'linear-gradient(135deg,#a18cd1,#fbc2eb)',
        borderRadius:'4px',
        boxShadow:'0 4px 18px rgba(161,140,209,.45)',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <span style={{ fontSize:'24px', letterSpacing:'5px' }}>🌸 🎂 🌸</span>
      </div>

      {/* Divider strip */}
      <div style={{ width:'290px', height:'9px', margin:'0 auto', background:'linear-gradient(90deg,#fff0,#e6e6fa,#fff0)', borderRadius:'2px' }} />

      {/* Bottom tier */}
      <div style={{
        width:'310px', height:'78px', margin:'0 auto',
        background:'linear-gradient(135deg,#f093fb,#f5576c)',
        borderRadius:'4px 4px 14px 14px',
        boxShadow:'0 8px 28px rgba(240,147,251,.55)',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <span style={{ color:'rgba(255,255,255,.92)', fontWeight:800, fontSize:'15px', letterSpacing:'2px', textShadow:'0 2px 8px rgba(0,0,0,.3)' }}>
          ✨ Happy Birthday ✨
        </span>
      </div>

      {/* Plate */}
      <div style={{ width:'330px', height:'18px', margin:'0 auto', background:'linear-gradient(90deg,#ddd,#fff,#ddd)', borderRadius:'50%', boxShadow:'0 5px 14px rgba(0,0,0,.25)' }} />
    </div>
  );
}
