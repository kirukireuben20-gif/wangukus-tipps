import React, { useState, useRef } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const STORIES = [
  {
    id: 1,
    youtubeId: "AE1aNFeV_2s",
    title: "I Left My Nursing Job for Poultry Farming",
    subtitle: "From nurse to poultry millionaire",
    profit: "SUCCESS STORY",
    duration: "12 min"
  },
  {
    id: 2,
    youtubeId: "mNbmoRQMjHE",
    title: "Broiler Farming Step-by-Step Guide",
    subtitle: "Complete commercial setup",
    profit: "MARKET READY",
    duration: "18 min"
  },
  {
    id: 3,
    youtubeId: "rnTvKsZlmoc",
    title: "Kienyeji Chicken Farming Secrets",
    subtitle: "Profitable indigenous breeds",
    profit: "PROFIT STRATEGY",
    duration: "15 min"
  },
  {
    id: 4,
    youtubeId: "zlthhVp7GFw",
    title: "Commercial Poultry Scaling Masterclass",
    subtitle: "Scale from 100 to 10,000 birds",
    profit: "EXPERT TIPS",
    duration: "22 min"
  }
];

export default function SuccessStories({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];
  const [activeStory, setActiveStory] = useState(null);
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 bg-slate-950 farm-bg-pattern border-y border-slate-900">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
              {t.successStoriesTitle}
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-3 flex items-center gap-2">
              <span className="text-red-500">TOP PICKS:</span> Real Farmer Success Stories
            </h2>
            <p className="text-slate-400 mt-2 text-sm">Watch Kenyan farmers share their journey from startup to profit.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} className="p-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition-all">
              <ChevronLeft size={24} />
            </button>
            <button onClick={() => scroll(1)} className="p-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition-all">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex gap-6 overflow-x-auto pb-8 no-scrollbar scroll-smooth">
          {STORIES.map((s, index) => (
            <div
              key={s.id}
              onClick={() => setActiveStory(s)}
              className="min-w-[280px] md:min-w-[340px] group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-56 rounded-3xl overflow-hidden border-2 border-slate-800 group-hover:border-emerald-500 transition-all duration-500 shadow-2xl glass-dark">
                <img
                  src={`https://img.youtube.com/vi/${s.youtubeId}/mqdefault.jpg`}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/320x180/1e293b/ffffff?text=Video+Unavailable'; }}
                  loading="lazy"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Play Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 scale-90 group-hover:scale-100 transition-transform shadow-2xl">
                    <span className="text-white text-xl ml-1">▶</span>
                  </div>
                </div>

                {/* Badges */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between z-20">
                  <span className="text-[10px] font-black bg-emerald-600 text-white px-3 py-1 rounded-lg uppercase shadow-lg">
                    {s.profit}
                  </span>
                  <span className="text-[10px] font-bold bg-amber-500 text-amber-950 px-3 py-1 rounded-lg shadow-lg">
                    {s.duration}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-white font-black text-sm leading-tight group-hover:text-emerald-400 transition-colors">
                  {s.title}
                </h3>
                <p className="text-slate-400 text-xs mt-1">{s.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {activeStory && (
        <div className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-slate-900 rounded-[2.5rem] max-w-4xl w-full p-4 md:p-8 relative border border-slate-800 shadow-2xl glass-dark">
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
            <p className="text-slate-400 mt-2">{activeStory.subtitle}</p>
          </div>
        </div>
      )}
    </section>
  );
}