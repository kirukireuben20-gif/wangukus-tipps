import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReducedMotion(true);
      return;
    }

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target;
      const isClickable = target.closest('button, a, input, select, [role="button"]');
      setIsPointer(!!isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isTouch || reducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed z-50 transition-transform duration-75 ease-out"
      style={{
        transform: `translate3d(${position.x - 12}px, ${position.y - 12}px, 0)`
      }}
    >
      <div className={`relative flex items-center justify-center transition-all duration-150 ${isPointer ? 'scale-125' : 'scale-100'}`}>
        <span className="text-xl select-none">{isPointer ? '🐤' : '🥚'}</span>
        <div className="absolute w-8 h-8 rounded-full border border-amber-500 opacity-30 animate-ping" />
      </div>
    </div>
  );
}