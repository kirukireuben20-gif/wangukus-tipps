import React, { useState } from 'react';

export default function NetflixHeroBanner() {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  return (
    <div className="relative w-full bg-slate-950 text-white overflow-hidden rounded-3xl mx-auto my-6 max-w-6xl shadow-2xl border border-slate-800">
      {/* Background Banner Image / Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10" />
      <img
        src="https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=format&fit=crop&w=1400&q=80"
        alt="Farmer Testimonial"
        className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105 animate-pulse duration-1000"
      />

      <div className="relative z-20 p-8 md:p-16 max-w-2xl flex flex-col justify-center min-h-[420px]">
        <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-500/30 w-max mb-4">
          🔥 Trending Masterclass | Farmer Success Story
        </span>
        
        <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-3">
          "I Left My Nursing Job to Make Millions in Poultry Farming"
        </h1>
        
        <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-6">
          Watch how one Kenyan nurse transitioned full-time into commercial layer and broiler farming. Real talk on starting capital, avoiding losses, and managing feed costs.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setIsPlayingVideo(true)}
            className="bg-white hover:bg-slate-200 text-slate-950 font-extrabold px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg text-sm"
          >
            <span>▶</span> Play Testimonial
          </button>
          
          <a
            href="#breeds"
            className="bg-slate-800/80 hover:bg-slate-700 text-white font-bold px-6 py-3 rounded-xl border border-slate-600 transition-all text-sm flex items-center gap-2"
          >
            <span>ℹ️</span> Browse Breeds Hub
          </a>
        </div>
      </div>

      {/* Video Modal Popup */}
      {isPlayingVideo && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl max-w-3xl w-full p-4 relative border border-slate-700 shadow-2xl">
            <button
              onClick={() => setIsPlayingVideo(false)}
              className="absolute -top-12 right-0 text-white text-2xl font-bold bg-slate-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-700"
            >
              ✕
            </button>
            <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black">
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