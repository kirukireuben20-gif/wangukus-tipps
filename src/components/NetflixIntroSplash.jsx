import React, { useEffect, useState } from 'react';

export default function NetflixIntroSplash({ onComplete }) {
  const [stage, setStage] = useState('loading'); // loading -> n-animation -> tudum -> logo -> complete
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    // Play TUDUM sound
    const playTudum = () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.7);
        gain.gain.setValueAtTime(0.6, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.7);
      } catch (e) {
        console.log('Audio autoplay prevented');
      }
    };

    // Stage 1: Initial load
    const t1 = setTimeout(() => setStage('n-draw'), 300);

    // Stage 2: N drawing animation
    const t2 = setTimeout(() => {
      setStage('tudum');
      playTudum();
    }, 1800);

    // Stage 3: Logo reveal
    const t3 = setTimeout(() => {
      setStage('logo-reveal');
      setShowLogo(true);
    }, 2800);

    // Stage 4: Complete
    const t4 = setTimeout(() => {
      setStage('complete');
      onComplete();
    }, 4200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  if (stage === 'complete') return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden">
      {/* Background gradient that shifts */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 via-black to-amber-950/20" />

      {/* Netflix-style N Animation */}
      {stage === 'n-draw' || stage === 'tudum' || stage === 'logo-reveal' ? (
        <div className="relative w-72 h-72 flex items-center justify-center">
          {/* The N letter that draws itself */}
          <svg className="w-full h-full" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="nGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22c55e" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>
            </defs>

            {/* Left vertical bar of N */}
            <rect
              x="50" y="40" width="24" height="120"
              fill="url(#nGradient)"
              className="n-bar"
              style={{
                transformOrigin: 'center',
                animation: stage === 'n-draw' ? 'drawBar 1s cubic-bezier(0.4, 0, 0.2, 1) forwards' : 'none',
                opacity: stage === 'n-draw' ? 0 : 1
              }}
            />

            {/* Diagonal bar of N */}
            <polygon
              points="74,40 74,160 98,160 98,40"
              fill="url(#nGradient)"
              className="n-diagonal"
              style={{
                transformOrigin: 'center',
                animation: stage === 'n-draw' ? 'drawDiagonal 1s cubic-bezier(0.4, 0, 0.2, 1) 0.2s forwards' : 'none',
                opacity: stage === 'n-draw' ? 0 : 1
              }}
            />

            {/* Right vertical bar of N */}
            <rect
              x="126" y="40" width="24" height="120"
              fill="url(#nGradient)"
              className="n-bar"
              style={{
                transformOrigin: 'center',
                animation: stage === 'n-draw' ? 'drawBar 1s cubic-bezier(0.4, 0, 0.2, 1) 0.4s forwards' : 'none',
                opacity: stage === 'n-draw' ? 0 : 1
              }}
            />

            {/* Animated rings expanding from center */}
            {stage === 'tudum' && (
              <g className="tudum-rings">
                <circle cx="100" cy="100" r="10" fill="none" stroke="#22c55e" strokeWidth="3" className="ring-1" />
                <circle cx="100" cy="100" r="10" fill="none" stroke="#f59e0b" strokeWidth="3" className="ring-2" />
                <circle cx="100" cy="100" r="10" fill="none" stroke="#ef4444" strokeWidth="3" className="ring-3" />
              </g>
            )}
          </svg>

          <style jsx>{`
            @keyframes drawBar {
              0% { transform: scaleY(0); opacity: 0; }
              50% { opacity: 1; }
              100% { transform: scaleY(1); opacity: 1; }
            }
            @keyframes drawDiagonal {
              0% { transform: scaleX(0) scaleY(0); opacity: 0; }
              50% { opacity: 1; }
              100% { transform: scaleX(1) scaleY(1); opacity: 1; }
            }
            .tudum-rings circle {
              animation: ringExpand 0.8s ease-out forwards;
            }
            .ring-1 { animation-delay: 0s; }
            .ring-2 { animation-delay: 0.1s; }
            .ring-3 { animation-delay: 0.2s; }
            @keyframes ringExpand {
              0% { r: 10; stroke-opacity: 1; stroke-width: 4; }
              100% { r: 100; stroke-opacity: 0; stroke-width: 0; }
            }
          `}</style>
        </div>
      ) : null}

      {/* TUDUM Text Flash */}
      {stage === 'tudum' && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 animate-tudum-text">
          <span className="text-3xl md:text-5xl font-black tracking-widest bg-gradient-to-r from-emerald-400 via-amber-400 to-red-400 bg-clip-text text-transparent">
            TUDUM
          </span>
        </div>
      )}

      {/* Final Logo Reveal */}
      {stage === 'logo-reveal' && showLogo && (
        <div className="absolute inset-0 flex flex-col items-center justify-center animate-logo-reveal">
          {/* Mascot */}
          <div className="relative mb-6">
            <div className="w-32 h-32 md:w-48 md:h-48 relative">
              <img
                src="/images/mascot.svg"
                alt="Wanguku Mascot"
                className="w-full h-full object-contain filter drop-shadow-[0_0_40px_rgba(34,197,94,0.6)]"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0NSIgZmlsbD0iIzIyYzU1ZSIvPjx0ZXh0IHg9IjUwIiB5PSI2NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIzMCIgZmlsbD0id2hpdGUiPuKYiDwvdGV4dD48L3N2Zz4=';
                }}
              />
              {/* Thumbs up animation */}
              <div className="absolute -bottom-2 -right-2 w-12 h-12 md:w-16 md:h-16 animate-thumbs-up">
                <svg viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3" className="w-full h-full">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                </svg>
              </div>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-widest bg-gradient-to-r from-emerald-300 via-amber-300 to-red-300 bg-clip-text text-transparent">
            WANGUKU'S <span className="text-amber-400">TIPPS</span>
          </h1>

          <p className="text-emerald-300 mt-2 text-sm md:text-base font-medium animate-fade-in-up">
            Kenya's #1 Poultry Masterclass
          </p>

          <div className="mt-8 flex items-center justify-center gap-3 animate-pulse">
            <div className="w-2 h-2 bg-emerald-400 rounded-full" />
            <div className="w-2 h-2 bg-amber-400 rounded-full" />
            <div className="w-2 h-2 bg-red-400 rounded-full" />
          </div>
        </div>
      )}

      <style jsx>{`
        .animate-tudum-text {
          animation: tudumFlash 0.8s ease-out forwards;
        }
        @keyframes tudumFlash {
          0% { opacity: 0; transform: translateX(-50%) scale(0.5); }
          20% { opacity: 1; transform: translateX(-50%) scale(1.1); }
          100% { opacity: 1; transform: translateX(-50%) scale(1); }
        }
        .animate-logo-reveal {
          animation: logoReveal 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        @keyframes logoReveal {
          0% { opacity: 0; transform: translateY(30px) scale(0.9); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-thumbs-up {
          animation: thumbsUp 1.5s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
        }
        @keyframes thumbsUp {
          0%, 100% { transform: rotate(-15deg) scale(1); }
          50% { transform: rotate(10deg) scale(1.1); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}