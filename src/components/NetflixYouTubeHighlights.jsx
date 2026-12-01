import React, { useState } from 'react';

const VIDEOS = [
  // Highlights & General Masterclasses
  {
    id: 'AE1aNFeV_2s',
    title: 'I Left Nursing for Poultry Farming',
    desc: 'Real Kenyan farmer story: From nursing job to millions in eggs.',
  },
  {
    id: 'zlthhVp7GFw',
    title: 'Commercial Poultry Masterclass',
    desc: 'Expert secrets on scaling up your chicken farming business in Kenya.',
  },
  {
    id: 'FQuEmsxTLvM',
    title: 'Maximizing Flock Profits',
    desc: 'Strategies on cutting down feed waste and boosting market sales.',
  },
  {
    id: 'b9uW9B3ZYMs',
    title: 'Advanced Poultry Management',
    desc: 'Deep dive into biosecurity, housing, and disease prevention.',
  },
  
  // Brooder Videos (DIY & Setup)
  {
    id: 'xZS1A_nMw94',
    title: 'Complete DIY Brooder Setup (Ep 1)',
    desc: 'How to build a safe, low-cost brooder for day-old chicks.',
  },
  {
    id: 'ZQeTajpAg48',
    title: 'Brooding Temperature & Lighting',
    desc: 'Managing heat sources and reading chick behavior correctly.',
  },
  {
    id: 'tdSjrWARl1E',
    title: 'Chicks Brooding Mistakes to Avoid',
    desc: 'Preventing huddling, drafts, and early chick mortality.',
  },
  {
    id: 'Itu3o4KoBeY',
    title: 'Small Space & Balcony Brooding',
    desc: 'Practical guide for urban farmers starting small.',
  },
  {
    id: '_GlNQP6v3io',
    title: 'Advanced Brooder Construction',
    desc: 'Building durable housing units for 200+ chicks.',
  },
  {
    id: '327d6-D2igA',
    title: 'Feeding & Watering Chicks on Day 1',
    desc: 'Proper introduction to starter mash and glucose water.',
  },
  {
    id: 'hOu_CowCrIg',
    title: 'Managing Wood Shavings & Litter',
    desc: 'Keeping the brooder floor dry and preventing coccidiosis.',
  },
  {
    id: '7PgfEt9lC-A',
    title: 'Transitioning from Brooding to Growing',
    desc: 'When and how to move pullets out of the strict heat zone.',
  },
  {
    id: 'PAYazPn0GHQ',
    title: 'Professional Brooder Hygiene & Cleanout',
    desc: 'Disinfecting between batches to stop stubborn bacteria.',
  },

  // Additional Expert Guides
  {
    id: 'TdoUKtxHcsk',
    title: 'Kenyan Poultry Feed Formulation',
    desc: 'Mixing raw ingredients like Omena and maize meal safely.',
  },
  {
    id: 'xSsai9OUKXQ',
    title: 'Layer Vaccination & Medication Schedule',
    desc: 'A complete timeline of vaccines from week 1 to 18.',
  },
  {
    id: '-aINbBgo1es',
    title: 'Handling Disease Outbreaks in the Coop',
    desc: 'Immediate emergency actions when Newcastle or Coccidiosis strikes.',
  }
];

export default function NetflixYouTubeHighlights() {
  const [activeVideo, setActiveVideo] = useState(null);

  const openVideo = (video) => setActiveVideo(video);
  const closeVideo = () => setActiveVideo(null);

  return (
    <div className="bg-slate-950 py-12 px-4 border-y border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
              🎬 Video Masterclasses & Brooder Guides
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white mt-2 mb-1">
              Watch & Learn: From Brooder to Profit
            </h2>
            <p className="text-slate-500 text-xs md:text-sm">
              Explore step-by-step video tutorials on DIY brooding, feeding, and disease control.
            </p>
          </div>
          <div className="flex items-center gap-4 text-slate-400 text-xs hidden sm:flex">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> HD Streaming
            </span>
            <span>🇰🇪</span>
          </div>
        </div>

        {/* Horizontal Netflix Scroll Carousel */}
        <div
          className="overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory whitespace-nowrap cursor-grab active:cursor-grabbing"
          onWheel={(e) => {
            if (e.deltaY === 0) return;
            e.currentTarget.scrollLeft += e.deltaY;
          }}
        >
          {VIDEOS.map((video) => (
            <div
              key={video.id}
              className="inline-block snap-start w-72 md:w-96 lg:w-[420px] mx-2 group cursor-pointer align-top"
              onClick={() => openVideo(video)}
            >
              {/* YouTube Poster Card */}
              <div className="relative w-full h-40 md:h-56 lg:h-[236px] rounded-2xl overflow-hidden shadow-xl border border-slate-700 group-hover:border-emerald-500 transition-all mb-2 bg-black">
                <img
                  src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
                  }}
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/0 transition-colors">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center pl-1 shadow-lg group-hover:scale-110 transition-transform">
                    <span className="text-white font-bold text-sm">▶</span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black via-black/60 to-transparent">
                  <span className="text-xs font-bold text-white block truncate">{video.title}</span>
                </div>
              </div>
              <p className="text-slate-400 text-xs md:text-sm font-medium leading-tight whitespace-normal">{video.desc}</p>
            </div>
          ))}
          {/* Empty spacer for smooth scroll */}
          <div className="w-16 md:w-24 inline-block" />
        </div>

        <div className="mt-4 text-center">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">
            Swipe left & right to explore all 15+ video masterclasses →
          </p>
        </div>
      </div>

      {/* Netflix Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl max-w-3xl w-full p-4 md:p-6 relative border border-slate-800 shadow-2xl animate-fade-in">
            <button
              onClick={closeVideo}
              className="absolute top-4 right-4 text-white text-2xl font-bold bg-slate-800 w-12 h-12 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors z-20"
            >
              ✕
            </button>

            <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl mb-4 border border-slate-700">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <h3 className="text-xl font-bold text-white mb-2">{activeVideo.title}</h3>
            <p className="text-slate-400 text-sm mb-6">{activeVideo.desc}</p>

            <button
              onClick={closeVideo}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-2xl transition-colors shadow-lg"
            >
              Close Video
            </button>
          </div>
        </div>
      )}
    </div>
  );
}