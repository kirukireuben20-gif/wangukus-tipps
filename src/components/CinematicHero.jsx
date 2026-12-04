import React, { useState } from 'react';

export default function CinematicHero({ currentLang }) {
  const [playedTudum, setPlayedTudum] = useState(false);

  const triggerTudum = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.6);
      gain.gain.setValueAtTime(0.5, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      console.log('Audio autoplay prevented');
    }
    setPlayedTudum(true);
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-amber-950 text-white py-20 px-4 rounded-3xl mx-4 my-6 shadow-2xl border border-emerald-500/30">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {!playedTudum ? (
          <div className="py-8">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-300 bg-emerald-900/80 px-4 py-1.5 rounded-full border border-emerald-500/40">
              🎬 Press Play For The Ultimate Farming Experience
            </span>
            <h1 className="text-4xl md:text-6xl font-black mt-4 mb-6 tracking-tight text-emerald-100">
              Wanguku's <span className="text-amber-400">Tipps</span> Hub
            </h1>
            <button
              onClick={triggerTudum}
              className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold text-lg px-8 py-4 rounded-2xl shadow-xl transform hover:scale-105 transition-all flex items-center gap-3 mx-auto cursor-pointer"
            >
              <span>🔊</span> TUDUM! Enter The Farm
            </button>
          </div>
        ) : (
          <div className="animate-fade-in space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-500/30">
              Welcome to Kenya's #1 Poultry Masterclass
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight">
              Raise Healthy Birds. Build a Profitable Empire.
            </h1>
            <p className="text-sm md:text-base text-emerald-100 max-w-2xl mx-auto leading-relaxed">
              Whether you are brooding 10 chicks on a Nairobi balcony or managing 2,000 layers in Naivasha, Wanguku gives you step-by-step masterclasses, budgeting tools, video walkthroughs, and direct supplier links.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}