import React, { useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import ThreeHero from './ThreeHero';

export default function NetflixHeroBanner({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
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
    <div className="relative w-full overflow-hidden rounded-3xl mx-auto my-6 max-w-6xl shadow-2xl border border-emerald-500/30">
      {/* Three.js Cinematic Background */}
      <ThreeHero currentLang={currentLang} />

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/90 via-emerald-900/70 to-amber-950/80 z-10" />

      {/* Floating decorative elements */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none z-10" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none z-10" />

      {/* Main Content */}
      <div className="relative z-20 max-w-4xl mx-auto text-center py-20 px-6 md:py-32">
        {!playedTudum ? (
          <div className="animate-fade-in-up space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-300 bg-emerald-900/80 px-4 py-1.5 rounded-full border border-emerald-500/40">
              🎬 Press Play For The Ultimate Farming Experience
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-emerald-100 leading-tight">
              Wanguku's <span className="text-amber-400">Tipps</span> Hub
            </h1>
            <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Kenya's #1 digital poultry masterclass. From backyard brooding to commercial empire.
            </p>
            <button
              onClick={triggerTudum}
              className="btn-glow bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold text-lg px-10 py-5 rounded-2xl shadow-xl transform hover:scale-105 transition-all flex items-center gap-3 mx-auto cursor-pointer border border-emerald-400"
            >
              <span className="text-2xl">🔊</span> TUDUM! Enter The Farm
            </button>
          </div>
        ) : (
          <div className="animate-fade-in-up space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-500/30">
              Welcome to Kenya's #1 Poultry Masterclass
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-white">
              Raise Healthy Birds. Build a Profitable Empire.
            </h1>
            <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Whether you are brooding 10 chicks on a Nairobi balcony or managing 2,000 layers in Naivasha,
              Wanguku gives you step-by-step masterclasses, budgeting tools, video walkthroughs, and direct supplier links.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mt-4">
              <a
                href="#breeds"
                className="btn-glow bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-2xl shadow-lg transition-all text-base flex items-center gap-2"
              >
                <span>🐔</span> Explore Breeds
              </a>
              <a
                href="#calculator"
                className="btn-glow bg-amber-600 hover:bg-amber-500 text-white font-bold px-8 py-4 rounded-2xl border border-amber-400 shadow-lg transition-all text-base flex items-center gap-2"
              >
                <span>💰</span> Calculate Budget
              </a>
            </div>
          </div>
        )}

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto pt-8 border-t border-white/10">
          <div className="glass-dark p-4 rounded-2xl">
            <div className="text-3xl md:text-4xl font-black text-emerald-400">50K+</div>
            <div className="text-xs text-slate-400 uppercase tracking-wide">Farmers Trained</div>
          </div>
          <div className="glass-dark p-4 rounded-2xl">
            <div className="text-3xl md:text-4xl font-black text-amber-400">15+</div>
            <div className="text-xs text-slate-400 uppercase tracking-wide">Video Masterclasses</div>
          </div>
          <div className="glass-dark p-4 rounded-2xl">
            <div className="text-3xl md:text-4xl font-black text-white">47</div>
            <div className="text-xs text-slate-400 uppercase tracking-wide">Counties Covered</div>
          </div>
          <div className="glass-dark p-4 rounded-2xl">
            <div className="text-3xl md:text-4xl font-black text-emerald-300">94%</div>
            <div className="text-xs text-slate-400 uppercase tracking-wide">Success Rate</div>
          </div>
        </div>
      </div>

      {/* Video Modal Popup */}
      {isPlayingVideo && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-slate-900 rounded-3xl max-w-4xl w-full p-4 relative border border-slate-700 shadow-2xl glass-dark">
            <button
              onClick={() => setIsPlayingVideo(false)}
              className="absolute -top-12 right-0 text-white text-2xl font-bold bg-slate-800 w-12 h-12 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors z-10"
            >
              ✕
            </button>
            <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/AE1aNFeV_2s?autoplay=1"
                title="Nursing to Poultry Farming Testimonial"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}