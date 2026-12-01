import React, { useState, useEffect } from 'react';

export default function NetflixSplash({ onComplete }) {
  const [animationStage, setAnimationStage] = useState('scattering'); // scattering -> assembling -> tudum -> fading

  useEffect(() => {
    // Play cinematic audio chime
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(100, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.9);
      gain.gain.setValueAtTime(0.8, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.9);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.9);
    } catch (e) {
      console.log('Audio blocked');
    }

    const t1 = setTimeout(() => setAnimationStage('assembling'), 300);
    const t2 = setTimeout(() => setAnimationStage('tudum'), 1500);
    const t3 = setTimeout(() => setAnimationStage('fading'), 2800);
    const t4 = setTimeout(() => onComplete(), 3400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center transition-opacity duration-700 ${animationStage === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="relative flex flex-col items-center">
        {/* Teared-up pieces snapping together into your Pinterest mascot */}
        <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
          <img
            src="/images/mascot.png"
            alt="Wanguku Mascot"
            className={`w-full h-full object-contain filter drop-shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all duration-1000 transform ${
              animationStage === 'scattering'
                ? 'opacity-0 scale-150 rotate-45 translate-x-20 -translate-y-20 filter blur-md'
                : 'opacity-100 scale-100 rotate-0 translate-x-0 translate-y-0 filter blur-0 animate-bounce'
            }`}
            onError={(e) => {
              // Fallback if mascot.png is missing
              e.target.style.display = 'none';
            }}
          />
        </div>
        
        <h1 className={`text-3xl md:text-5xl font-black tracking-widest text-white mt-6 transition-all duration-700 ${animationStage === 'scattering' ? 'opacity-0' : 'opacity-100'}`}>
          WANGUKU'S <span className="text-emerald-400">TIPPS</span>
        </h1>

        {animationStage === 'tudum' && (
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mt-3 animate-pulse">
            🎬 TUDUM — Karibu Mkulima
          </p>
        )}
      </div>
    </div>
  );
}