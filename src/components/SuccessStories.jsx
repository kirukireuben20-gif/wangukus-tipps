import React, { useState } from 'react';

// Using the most popular poultry masterclasses with high-quality YouTube thumbnails
const STORIES = [
  { 
    id: 1, 
    youtubeId: "AE1aNFeV_2s", // Nursing to Poultry story
    title: "I Left My Nursing Job for Poultry Farming",
    profit: "SUCCESS STORY"
  },
  { 
    id: 2, 
    youtubeId: "mNbmoRQMjHE", // Commercial Broiler Masterclass
    title: "Broiler Farming Step-by-Step Guide",
    profit: "MARKET READY"
  },
  { 
    id: 3, 
    youtubeId: "rnTvKsZlmoc", // Kienyeji Profit Strategy
    title: "Kienyeji Chicken Farming Secrets",
    profit: "PROFIT STRATEGY"
  },
  {
    id: 4,
    youtubeId: "zlthhVp7GFw", // Commercial Masterclass
    title: "Commercial Poultry Scaling Masterclass",
    profit: "EXPERT TIPS"
  }
];

export default function SuccessStories() {
  const [activeStory, setActiveStory] = useState(null);

  return (
    <section className="py-12 bg-slate-950 farm-bg-pattern border-b border-slate-900">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
              Trending Masterclasses
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white mt-3 flex items-center gap-2">
              <span className="text-red-600">TOP PICKS:</span> Real Farmer Success
            </h2>
        </div>
        
        <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar">
          {STORIES.map(s => (
            <div 
              key={s.id} 
              onClick={() => setActiveStory(s)}
              className="min-w-[280px] md:min-w-[340px] group cursor-pointer"
            >
              <div className="relative h-48 rounded-3xl overflow-hidden border-2 border-slate-800 group-hover:border-emerald-500 transition-all duration-500 shadow-2xl">
                {/* AUTOMATIC YOUTUBE THUMBNAIL */}
                <img 
                  src={`https://img.youtube.com/vi/${s.youtubeId}/maxresdefault.jpg`} 
                  alt={s.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  onError={(e) => { e.target.src = `https://img.youtube.com/vi/${s.youtubeId}/hqdefault.jpg`; }}
                />
                
                {/* Play Icon */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/10 transition-colors">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 scale-90 group-hover:scale-100 transition-transform">
                        <span className="text-white text-lg ml-1">▶</span>
                    </div>
                </div>

                <div className="absolute bottom-4 left-4 z-20">
                    <span className="text-[10px] font-black bg-emerald-600 text-white px-2.5 py-1 rounded-lg uppercase shadow-lg">
                        {s.profit}
                    </span>
                </div>
              </div>
              <h3 className="text-white font-black mt-4 text-sm leading-tight group-hover:text-emerald-400 transition-colors">
                  {s.title}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {activeStory && (
        <div className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-slate-900 rounded-[2.5rem] max-w-4xl w-full p-4 md:p-8 relative border border-slate-800 shadow-2xl">
            <button
              onClick={() => setActiveStory(null)}
              className="absolute -top-12 right-0 text-white text-2xl font-bold bg-slate-800 w-12 h-12 rounded-full flex items-center justify-center hover:bg-red-600 transition-all"
            >
              ✕
            </button>
            <div className="w-full aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl border border-slate-700">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${activeStory.youtubeId}?autoplay=1`}
                title={activeStory.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <h3 className="text-2xl font-black text-white mt-6">{activeStory.title}</h3>
          </div>
        </div>
      )}
    </section>
  );
}