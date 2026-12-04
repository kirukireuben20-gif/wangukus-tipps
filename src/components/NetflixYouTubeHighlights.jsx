import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const VIDEOS = [
  { id: 'AE1aNFeV_2s', title: 'I Left Nursing for Poultry Farming', desc: 'Real Kenyan farmer story: From nursing job to millions in eggs.' },
  { id: 'zlthhVp7GFw', title: 'Commercial Poultry Masterclass', desc: 'Expert secrets on scaling up your chicken farming business in Kenya.' },
  { id: 'FQuEmsxTLvM', title: 'Maximizing Flock Profits', desc: 'Strategies on cutting down feed waste and boosting market sales.' },
  { id: 'b9uW9B3ZYMs', title: 'Advanced Poultry Management', desc: 'Deep dive into biosecurity, housing, and disease prevention.' },
  { id: 'xZS1A_nMw94', title: 'Complete DIY Brooder Setup (Ep 1)', desc: 'How to build a safe, low-cost brooder for day-old chicks.' },
  { id: 'ZQeTajpAg48', title: 'Brooding Temperature & Lighting', desc: 'Managing heat sources and reading chick behavior correctly.' },
  { id: 'tdSjrWARl1E', title: 'Chicks Brooding Mistakes to Avoid', desc: 'Preventing huddling, drafts, and early chick mortality.' },
  { id: 'Itu3o4KoBeY', title: 'Small Space & Balcony Brooding', desc: 'Practical guide for urban farmers starting small.' },
  { id: '_GlNQP6v3io', title: 'Advanced Brooder Construction', desc: 'Building durable housing units for 200+ chicks.' },
  { id: '327d6-D2igA', title: 'Feeding & Watering Chicks on Day 1', desc: 'Proper introduction to starter mash and glucose water.' },
  { id: 'hOu_CowCrIg', title: 'Managing Wood Shavings & Litter', desc: 'Keeping the brooder floor dry and preventing coccidiosis.' },
  { id: '7PgfEt9lC-A', title: 'Transitioning from Brooding to Growing', desc: 'When and how to move pullets out of the strict heat zone.' },
  { id: 'PAYazPn0GHQ', title: 'Professional Brooder Hygiene & Cleanout', desc: 'Disinfecting between batches to stop stubborn bacteria.' },
  { id: 'TdoUKtxHcsk', title: 'Kenyan Poultry Feed Formulation', desc: 'Mixing raw ingredients like Omena and maize meal safely.' },
  { id: 'xSsai9OUKXQ', title: 'Layer Vaccination & Medication Schedule', desc: 'A complete timeline of vaccines from week 1 to 18.' },
  { id: '-aINbBgo1es', title: 'Handling Disease Outbreaks in the Coop', desc: 'Immediate emergency actions when Newcastle or Coccidiosis strikes.' }
];

export default function NetflixYouTubeHighlights() {
  const [activeVideo, setActiveVideo] = useState(null);
  const scrollRef = useRef(null);

  const openVideo = (video) => setActiveVideo(video);
  const closeVideo = () => setActiveVideo(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-slate-950 py-16 px-6 border-y border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
              🎬 Video Masterclasses
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-4 mb-2">
              Watch & Learn: From Brooder to Profit
            </h2>
            <p className="text-slate-400 text-sm">
              Explore step-by-step video tutorials.
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3 flex-shrink-0 mt-2 md:mt-0">
            <button
              onClick={() => scroll(-1)}
              className="p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all shadow-lg backdrop-blur-sm border border-white/10"
              aria-label="Previous videos"
            >
              <span className="text-xl font-bold">‹</span>
            </button>
            <button
              onClick={() => scroll(1)}
              className="p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all shadow-lg backdrop-blur-sm border border-white/10"
              aria-label="Next videos"
            >
              <span className="text-xl font-bold">›</span>
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth"
        >
          {VIDEOS.map((video) => (
            <div
              key={video.id}
              className="flex-shrink-0 w-72 md:w-80 group cursor-pointer"
              onClick={() => openVideo(video)}
            >
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl border border-slate-700 group-hover:border-emerald-500 transition-all mb-3 bg-slate-900">
                <img
                  src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.style.backgroundColor = '#1e293b';
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/10 transition-colors">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <span className="text-white font-bold text-sm">▶</span>
                  </div>
                </div>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2">{video.title}</h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-1">{video.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl max-w-4xl w-full p-4 md:p-6 relative border border-slate-700 shadow-2xl animate-fade-in">
            <button onClick={closeVideo} className="absolute -top-12 right-0 text-white text-2xl font-bold bg-slate-800 w-12 h-12 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors">✕</button>
            <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl border border-slate-700">
              <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1`} title={activeVideo.title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
            <h3 className="text-xl font-bold text-white mt-4">{activeVideo.title}</h3>
          </div>
        </div>
      )}
    </div>
  );
}