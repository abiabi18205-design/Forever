'use client';
import { useState } from 'react';
import type { AppState } from '@/types';
import LandingScreen from '@/components/LandingScreen';
import NameModal from '@/components/NameModal';
import WishScreen from '@/components/WishScreen';

export default function Home() {
  const [state, setState] = useState<AppState>('landing');
  const [name, setName]   = useState('');

  const handleBegin   = () => setState('modal');
  const handleSuccess = (n: string) => { setName(n); setState('wish'); };

  return (
    <div style={{ position: 'relative', width: '100dvw', height: '100dvh', overflow: 'hidden', background: '#0a0015' }}>
      {state === 'landing' && <LandingScreen onBegin={handleBegin} />}
      {state === 'modal'   && <LandingScreen onBegin={handleBegin} />}
      <NameModal isVisible={state === 'modal'} onSuccess={handleSuccess} />
      {state === 'wish'    && <WishScreen name={name} />}
    </div>
  );
}
