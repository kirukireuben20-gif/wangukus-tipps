import React, { useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import ChickenMascot from './ChickenMascot';
import ThreeHero from './ThreeHero';

const VIDEO_BY_ID = {
  AE1aNFeV_2s: {
    title: 'I Left Nursing for Poultry Farming',
    desc: 'Real Kenyan farmer story: From nursing job to millions in eggs.',
    duration: '14 min',
  },
  b9uW9B3ZYMs: {
    title: 'Advanced Poultry Management',
    desc: 'Deep dive into biosecurity, housing, and disease prevention.',
    duration: '18 min',
  },
  ZQeTajpAg48: {
    title: 'Brooding Temperature & Lighting',
    desc: 'Managing heat sources and reading chick behavior correctly.',
    duration: '12 min',
  },
  FQuEmsxTLvM: {
    title: 'Maximizing Flock Profits',
    desc: 'Strategies on cutting down feed waste and boosting market sales.',
    duration: '20 min',
  },
  xZS1A_nMw94: {
    title: 'Complete DIY Brooder Setup (Ep 1)',
    desc: 'How to build a safe, low-cost brooder for day-old chicks.',
    duration: '16 min',
  },
  TdoUKtxHcsk: {
    title: 'Kenyan Poultry Feed Formulation',
    desc: 'Mixing raw ingredients like Omena and maize meal safely.',
    duration: '15 min',
  },
  tdSjrWARl1E: {
    title: 'Chicks Brooding Mistakes to Avoid',
    desc: 'Preventing huddling, drafts, and early chick mortality.',
    duration: '13 min',
  },
  zlthhVp7GFw: {
    title: 'Commercial Poultry Masterclass',
    desc: 'Expert secrets on scaling up your chicken farming business in Kenya.',
    duration: '22 min',
  },
  Itu3o4KoBeY: {
    title: 'Small Space & Balcony Brooding',
    desc: 'Practical guide for urban farmers starting small.',
    duration: '10 min',
  },
  _GlNQP6v3io: {
    title: 'Advanced Brooder Construction',
    desc: 'Building durable housing units for 200+ chicks.',
    duration: '17 min',
  },
  '327d6-D2igA': {
    title: 'Feeding & Watering Chicks on Day 1',
    desc: 'Proper introduction to starter mash and glucose water.',
    duration: '9 min',
  },
  xSsai9OUKXQ: {
    title: 'Layer Vaccination & Medication Schedule',
    desc: 'A complete timeline of vaccines from week 1 to 18.',
    duration: '11 min',
  },
  '-aINbBgo1es': {
    title: 'Handling Disease Outbreaks in the Coop',
    desc: 'Immediate emergency actions when Newcastle or Coccidiosis strikes.',
    duration: '15 min',
  },
  hOu_CowCrIg: {
    title: 'Managing Wood Shavings & Litter',
    desc: 'Keeping the brooder floor dry and preventing coccidiosis.',
    duration: '8 min',
  },
  '7PgfEt9lC-A': {
    title: 'Transitioning from Brooding to Growing',
    desc: 'When and how to move pullets out of the strict heat zone.',
    duration: '13 min',
  },
  PAYazPn0GHQ: {
    title: 'Professional Brooder Hygiene & Cleanout',
    desc: 'Disinfecting between batches to stop stubborn bacteria.',
    duration: '11 min',
  },
};

const VIEW_COUNTS = {
  AE1aNFeV_2s: 963762,
  b9uW9B3ZYMs: 458717,
  ZQeTajpAg48: 388643,
  FQuEmsxTLvM: 285884,
  xZS1A_nMw94: 256466,
  TdoUKtxHcsk: 76692,
  tdSjrWARl1E: 24099,
  zlthhVp7GFw: 5548,
  Itu3o4KoBeY: 3779,
  _GlNQP6v3io: 3551,
  '327d6-D2igA': 1961,
  xSsai9OUKXQ: 1846,
  '-aINbBgo1es': 1807,
  hOu_CowCrIg: 1118,
  '7PgfEt9lC-A': 1035,
  PAYazPn0GHQ: 1027,
};

const FEATURED_VIDEO_IDS = [
  'AE1aNFeV_2s',
  'b9uW9B3ZYMs',
  'ZQeTajpAg48',
  'FQuEmsxTLvM',
  'xZS1A_nMw94',
  'TdoUKtxHcsk',
  'tdSjrWARl1E',
  'zlthhVp7GFw',
  'Itu3o4KoBeY',
  '_GlNQP6v3io',
  '327d6-D2igA',
  'xSsai9OUKXQ',
  '-aINbBgo1es',
  'hOu_CowCrIg',
  '7PgfEt9lC-A',
  'PAYazPn0GHQ',
];

const FEATURED_VIDEOS = FEATURED_VIDEO_IDS.map((id) => {
  const v = VIDEO_BY_ID[id];
  const views = VIEW_COUNTS[id];
  const viewsText =
    views >= 1000000
      ? `${(views / 1000000).toFixed(1)}M+ Views`
      : views >= 1000
        ? `${(views / 1000).toFixed(0)}K+ Views`
        : `${views.toLocaleString()} Views`;
  return {
    id,
    ...v,
    subtitle: `🔥 ${viewsText}`,
    badge: views >= 100000 ? '🏆 Top Masterclass' : '⭐ Expert Choice',
    views,
  };
});

export default function NetflixFeaturedBanner({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlayingModal, setIsPlayingModal] = useState(false);
  const activeVideo = FEATURED_VIDEOS[activeIndex];

  return (
    <section className="relative w-full overflow-hidden">
      {/* ThreeHero Background Layer - Controlled Height */}
      <div className="absolute inset-0 z-0 h-[600px] md:h-[700px] opacity-40">
        <ThreeHero currentLang={currentLang} />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto pt-10 pb-16 px-6">
        <div className="bg-white/80 backdrop-blur-md rounded-[3rem] shadow-2xl border border-emerald-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">

            {/* Info Column */}
            <div className="lg:col-span-7 p-8 md:p-14 flex flex-col justify-center space-y-6">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-emerald-200">
                <span>👋</span> Karibu Mkulima | Welcome Farmer
              </div>

              <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 leading-tight">
                {activeVideo.title}
              </h1>

              <p className="text-emerald-700 font-bold text-lg italic">
                {activeVideo.subtitle}
              </p>

              <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-xl">
                {activeVideo.desc}
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => setIsPlayingModal(true)}
                  className="btn-glow bg-emerald-600 hover:bg-emerald-500 text-white font-black px-10 py-5 rounded-2xl shadow-xl transition-all transform hover:scale-105 text-lg"
                >
                  ▶ Watch Masterclass
                </button>
                <button
                  onClick={() => setActiveIndex((i) => (i + 1) % FEATURED_VIDEOS.length)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-8 py-5 rounded-2xl border border-slate-200 transition-all text-sm uppercase tracking-widest"
                >
                  Next Story
                </button>
              </div>

              {/* Stats Overlay */}
              <div className="pt-8 border-t border-slate-100 flex gap-10">
                <div>
                  <div className="text-3xl font-black text-slate-900">
                    {activeVideo.views.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Views</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-emerald-600">{activeVideo.duration}</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Duration</div>
                </div>
              </div>
            </div>

            {/* Cinematic Player Column */}
            <div className="lg:col-span-5 relative bg-slate-900 overflow-hidden">
              <div
                className="absolute inset-0 cursor-pointer group"
                onClick={() => setIsPlayingModal(true)}
              >
                <img
                  src={`https://img.youtube.com/vi/${activeVideo.id}/hqdefault.jpg`}
                  alt="Feature"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-1000"
                  onError={(e) => { e.target.src = `https://img.youtube.com/vi/${activeVideo.id}/mqdefault.jpg`; }}
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 scale-90 group-hover:scale-100 transition-transform shadow-2xl">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center pl-1 shadow-inner">
                      <span className="text-white text-3xl">▶</span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-6 right-6">
                  <span className="bg-black/60 backdrop-blur-md text-white text-xs font-black px-4 py-1.5 rounded-full border border-white/10">
                    {activeVideo.duration}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isPlayingModal && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-slate-900 rounded-[3rem] max-w-5xl w-full p-4 md:p-8 relative border border-white/10 shadow-2xl overflow-hidden">
            <button
              onClick={() => setIsPlayingModal(false)}
              className="absolute top-6 right-6 text-white text-3xl font-bold bg-white/10 hover:bg-red-600 w-12 h-12 rounded-full flex items-center justify-center transition-all z-20"
            >
              ✕
            </button>
            <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/5">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-8 px-4">
               <h3 className="text-3xl font-black text-white mb-2">{activeVideo.title}</h3>
               <p className="text-slate-400 text-lg leading-relaxed">{activeVideo.desc}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}