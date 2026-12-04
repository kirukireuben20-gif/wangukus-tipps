import React, { useEffect, useRef, useState } from 'react';

export default function ChickenMascot({
  size = 'lg',
  position = 'bottom-right',
  showThumbsUp = true,
  animateOnHover = true,
  className = ''
}) {
  const [isVisible, setIsVisible] = useState(true);
  const [thumbsUpState, setThumbsUpState] = useState('idle'); // idle -> pop -> bounce
  const animationRef = useRef(null);

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
    xl: 'w-40 h-40'
  };

  const positionClasses = {
    'bottom-right': 'fixed bottom-6 right-6',
    'bottom-left': 'fixed bottom-6 left-6',
    'top-right': 'fixed top-20 right-6',
    'top-left': 'fixed top-20 left-6',
    'inline': 'inline-block'
  };

  const zIndex = position.startsWith('fixed') ? 'z-40' : '';

  useEffect(() => {
    // Random idle animations
    const idleInterval = setInterval(() => {
      if (thumbsUpState === 'idle' && Math.random() < 0.3) {
        setThumbsUpState('pop');
        setTimeout(() => setThumbsUpState('idle'), 800);
      }
    }, 8000);

    return () => clearInterval(idleInterval);
  }, [thumbsUpState]);

  const handleMouseEnter = () => {
    if (animateOnHover && thumbsUpState === 'idle') {
      setThumbsUpState('bounce');
      setTimeout(() => setThumbsUpState('idle'), 1000);
    }
  };

  const handleClick = () => {
    setThumbsUpState('pop');
    setTimeout(() => setThumbsUpState('idle'), 600);

    // Play a subtle sound
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1); // E5
      osc.frequency.setValueAtTime(784, ctx.currentTime + 0.2); // G5
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {}
  };

  // SVG for the chicken mascot
  const ChickenSVG = ({ className = '', thumbsUp = false }) => (
    <svg
      viewBox="0 0 120 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Wanguku chicken mascot"
    >
      <defs>
        <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <linearGradient id="wingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fcd34d" />
        </linearGradient>
        <radialGradient id="eyeGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1f2937" />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Body */}
      <ellipse
        cx="60" cy="85" rx="35" ry="30"
        fill="url(#bodyGradient)"
        stroke="#fbbf24"
        strokeWidth="1.5"
      />

      {/* Wing */}
      <path
        d="M45 75 Q30 70 35 95 Q45 100 55 90 Q50 80 45 75"
        fill="url(#wingGradient)"
        stroke="#fbbf24"
        strokeWidth="1"
        className="wing"
      />

      {/* Head */}
      <ellipse
        cx="90" cy="50" rx="22" ry="20"
        fill="url(#bodyGradient)"
        stroke="#fbbf24"
        strokeWidth="1.5"
      />

      {/* Comb */}
      <path
        d="M82 35 Q85 25 88 35 Q91 22 94 35 Q97 28 100 35"
        fill="#dc2626"
        stroke="#b91c1c"
        strokeWidth="1"
      />

      {/* Beak */}
      <path
        d="M105 50 Q120 50 105 58 Q105 50 105 50"
        fill="#f59e0b"
        stroke="#d97706"
        strokeWidth="1"
      />

      {/* Eye */}
      <circle cx="96" cy="46" r="5" fill="url(#eyeGradient)" />
      <circle cx="97" cy="45" r="2" fill="white" opacity="0.8" />

      {/* Cheek */}
      <ellipse cx="100" cy="58" rx="6" ry="4" fill="#fecaca" opacity="0.6" />

      {/* Legs */}
      <g stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round">
        <path d="M50 110 L45 125" />
        <path d="M50 125 L40 135" className="toe" />
        <path d="M50 125 L55 135" className="toe" />
        <path d="M65 110 L70 125" />
        <path d="M70 125 L65 135" className="toe" />
        <path d="M70 125 L75 135" className="toe" />
      </g>

      {/* Thumbs Up */}
      {thumbsUp && (
        <g className="thumbs-up-group" transform="translate(100, 40)" filter="url(#glow)">
          <rect x="8" y="20" width="12" height="25" rx="4" fill="#22c55e" />
          <ellipse cx="14" cy="15" rx="10" ry="8" fill="#22c55e" />
          <ellipse cx="4" cy="18" rx="5" ry="7" fill="#22c55e" />
          <ellipse cx="24" cy="18" rx="5" ry="7" fill="#22c55e" />
          {/* Sparkle */}
          <g className="sparkles">
            <circle cx="5" cy="5" r="2" fill="white" className="sparkle-1" />
            <circle cx="25" cy="10" r="1.5" fill="white" className="sparkle-2" />
            <circle cx="15" cy="0" r="1.5" fill="white" className="sparkle-3" />
          </g>
        </g>
      )}

      <style jsx>{`
        .wing {
          animation: wingFlap 4s ease-in-out infinite;
          transform-origin: 55px 90px;
        }
        @keyframes wingFlap {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-8deg); }
        }
        .thumbs-up-group {
          animation: thumbsUpPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          transform-origin: 14px 35px;
        }
        .thumbs-up-group.pop {
          animation: thumbsUpPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .thumbs-up-group.bounce {
          animation: thumbsUpBounce 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes thumbsUpPop {
          0% { transform: scale(0) rotate(-30deg); opacity: 0; }
          50% { transform: scale(1.2) rotate(10deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes thumbsUpBounce {
          0%, 100% { transform: scale(1) rotate(0deg); }
          30% { transform: scale(1.15) rotate(-15deg); }
          60% { transform: scale(1.1) rotate(10deg); }
        }
        .sparkles circle {
          animation: sparkle 1s ease-in-out infinite;
        }
        .sparkle-1 { animation-delay: 0s; }
        .sparkle-2 { animation-delay: 0.2s; }
        .sparkle-3 { animation-delay: 0.4s; }
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1.5); }
        }
      `}</style>
    </svg>
  );

  // CSS classes based on thumbsUpState
  const thumbsUpClasses = {
    idle: '',
    pop: 'pop',
    bounce: 'bounce'
  }[thumbsUpState] || '';

  return (
    <div
      className={`${positionClasses[position]} ${sizeClasses[size]} ${zIndex} ${className}`}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      style={{ cursor: animateOnHover ? 'pointer' : 'default' }}
      role="button"
      aria-label="Wanguku mascot - click for a surprise"
      tabIndex={animateOnHover ? 0 : -1}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <div className="relative filter drop-shadow-[0_10px_30px_rgba(34,197,94,0.3)]">
        <ChickenSVG
          className={`${sizeClasses[size]} ${thumbsUpClasses}`}
          thumbsUp={showThumbsUp}
        />
        {/* Floating label */}
        {showThumbsUp && (
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Click me!
          </div>
        )}
      </div>
    </div>
  );
}

// Floating version that moves around
export function FloatingChickenMascot({ className = '' }) {
  const [position, setPosition] = useState({ x: 85, y: 85 }); // percentage
  const [direction, setDirection] = useState({ x: 1, y: 1 });

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(prev => {
        const newX = prev.x + direction.x * (Math.random() * 2 + 0.5);
        const newY = prev.y + direction.y * (Math.random() * 2 + 0.5);

        let nextDirX = direction.x;
        let nextDirY = direction.y;

        if (newX >= 90) nextDirX = -1;
        if (newX <= 10) nextDirX = 1;
        if (newY >= 90) nextDirY = -1;
        if (newY <= 10) nextDirY = 1;

        setDirection({ x: nextDirX, y: nextDirY });

        return {
          x: Math.max(10, Math.min(90, newX)),
          y: Math.max(10, Math.min(90, newY))
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [direction]);

  return (
    <div className={`fixed ${className} pointer-events-none z-30`} style={{
      left: `${position.x}%`,
      top: `${position.y}%`,
      transform: 'translate(-50%, -50%)'
    }}>
      <ChickenMascot size="sm" showThumbsUp={false} animateOnHover={false} />
    </div>
  );
}