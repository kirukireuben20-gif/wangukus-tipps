import React, { useState } from 'react';
import { CONFIG } from '../data/config';
import { TRANSLATIONS } from '../data/translations';

const BREEDS_DATA = [
  {
    id: 'kenbro',
    name: 'Kenbro',
    purposeKey: 'dualPurpose',
    maturity: '3 - 4.5 months (Target weight: 1.5 - 2.5kg)',
    feedNeeds: 'Chick Mash (Wk 1-4) → Growers Mash (Wk 5-10) → Finisher/Kienyeji Pellets',
    hardiness: 'High (Suits free-range, semi-intensive, and backyard farming)',
    strengths: 'Fast growth, good scavengers, disease tolerant, tasty meat',
    weaknesses: 'Requires controlled feeding if kept strictly for egg laying',
    suits: 'Farmers wanting both quality meat and steady eggs in small or large spaces.',
    approxPrice: CONFIG.prices.chick.kenbro,
    img: '/images/breeds/kenbro.jpg',
    gallery: [
      '/images/breeds/kenbro.jpg',
      'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=format&fit=crop&w=600&q=80',
      'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=600&q=80'
    ],
    vaxSchedule: 'Day 1: Hatchery vax | Day 7: Newcastle | Day 14: Gumboro | Day 21: Newcastle Booster | Wk 6: Fowl Pox',
    stages: 'Brooding (Wk 1-4) → Growing/Scavenging (Wk 5-12) → Market/Layer (Wk 13+)'
  },
  {
    id: 'sasso',
    name: 'Sasso',
    purposeKey: 'dualPurpose',
    maturity: '3 - 4 months (Rapid muscle development)',
    feedNeeds: 'High protein starter, transitions smoothly to balanced growers mash.',
    hardiness: 'High (Extremely heat tolerant, perfect for hot lowlands like Coast/Ukambani)',
    strengths: 'Tender meat, excellent foraging, highly active',
    weaknesses: "Consumes feed aggressively; must be monitored so they don't waste feed",
    suits: 'Farmers in warmer regions looking for quick meat turn-around.',
    approxPrice: CONFIG.prices.chick.sasso,
    img: '/images/breeds/sasso.jpg',
    gallery: [
      '/images/breeds/sasso.jpg',
      'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=600&q=80'
    ],
    vaxSchedule: 'Day 1: Hatchery vax | Day 7: Newcastle | Day 14: Gumboro | Day 21: Newcastle Booster',
    stages: 'Intensive Brooding (Wk 1-3) → Free Range/Semi-Intensive (Wk 4+)'
  },
  {
    id: 'broiler',
    name: 'Commercial Broiler',
    purposeKey: 'meatOnly',
    maturity: '5 - 6 weeks (Rapid market weight: 2 - 2.5kg)',
    feedNeeds: 'Broiler Starter Crumbs (Wk 1-3) → Broiler Finisher Pellets (Wk 4-6)',
    hardiness: 'Low to Medium (Needs strict bio-security, zero drafts, clean water)',
    strengths: 'Fastest cash return in poultry farming (under 40 days)',
    weaknesses: 'Sensitive to heat stress, respiratory infections, and wet litter',
    suits: 'Commercial farmers with dedicated housing and steady access to quality feed.',
    approxPrice: CONFIG.prices.chick.broiler,
    img: '/images/breeds/broiler.jpg',
    gallery: [
      '/images/breeds/broiler.jpg',
      'https://images.pexels.com/photos/3742308/pexels-photo-3742308.jpeg?auto=format&fit=crop&w=600&q=80'
    ],
    vaxSchedule: 'Day 1: Marek\'s | Day 7: Newcastle | Day 14: Gumboro | Day 21: Newcastle Booster',
    stages: 'Strict Brooding (Wk 1-3) → Heavy Feeding/Finishing (Wk 4-6) → Market'
  },
  {
    id: 'layer',
    name: 'Commercial Layer',
    purposeKey: 'eggOnly',
    maturity: '18 - 20 weeks (First egg onset, laying up to 80% peak)',
    feedNeeds: 'Chick Mash → Growers Mash → Layers Mash (High calcium for strong eggshells)',
    hardiness: 'Medium (Requires calm environment, light management)',
    strengths: 'Daily steady cash flow from egg sales for 12-18 months',
    weaknesses: 'Long waiting period (nearly 5 months) before earning first income',
    suits: 'Urban & rural farmers with secure coops wanting daily income.',
    approxPrice: CONFIG.prices.chick.layer,
    img: '/images/breeds/layer.jpg',
    gallery: [
      '/images/breeds/layer.jpg',
      'https://images.pexels.com/photos/1073180/pexels-photo-1073180.jpeg?auto=format&fit=crop&w=600&q=80'
    ],
    vaxSchedule: 'Day 1: Marek\'s | Day 7: Newcastle | Day 14 & 21: Gumboro | Wk 6: Fowl Pox | Wk 8: Fowl Typhoid | Wk 16: Booster',
    stages: 'Chick (0-8wks) → Grower (9-18wks) → Production/Layer (19wks+)'
  }
];

export default function BreedsGuide({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];
  const [selectedBreed, setSelectedBreed] = useState(null);
  const [activePhoto, setActivePhoto] = useState(0);

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      <div className="mb-12 text-center">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
          Interactive Masterclass Catalog
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-3">
          Kenyan Chicken Breeds Showcase
        </h2>
        <p className="text-slate-600 text-sm md:text-base mt-2 max-w-2xl mx-auto">
          Tap any breed card to open its immersive Netflix-style guide with galleries, feeding rules, and vaccination schedules.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {BREEDS_DATA.map((breed, index) => (
          <div
            key={breed.id}
            onClick={() => { setSelectedBreed(breed); setActivePhoto(0); }}
            className="bg-white rounded-3xl shadow-md border border-emerald-100 overflow-hidden flex flex-col justify-between hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group animate-fade-in-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div>
              <div className="relative w-full h-48 bg-emerald-50 overflow-hidden">
                <img
                  src={breed.img}
                  alt={breed.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500 text-white shadow">
                  {t[breed.purposeKey]}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-extrabold text-slate-900">{breed.name}</h3>
                <p className="text-xs text-slate-600 mt-1">
                  <strong>Maturity:</strong> {breed.maturity}
                </p>
                <p className="text-xs text-emerald-700 font-bold mt-2 flex items-center gap-1">
                  ▶ Open Masterclass
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>KES {breed.approxPrice}/chick</span>
                <span className="font-bold text-emerald-600">{breed.hardiness.split(' ')[0]}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* NETFLIX-STYLE FULL SCREEN BREED EXPERIENCE MODAL */}
      {selectedBreed && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 md:p-6 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[95vh] overflow-y-auto p-6 md:p-10 shadow-2xl relative border border-emerald-200">
            <button
              onClick={() => setSelectedBreed(null)}
              className="absolute top-6 right-6 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 w-12 h-12 rounded-full font-bold text-xl flex items-center justify-center transition-colors z-10 shadow"
            >
              ✕
            </button>

            {/* Gallery Header */}
            <div className="mb-6">
              <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg bg-black">
                <img
                  src={selectedBreed.gallery[activePhoto]}
                  alt={selectedBreed.name}
                  className="w-full h-full object-cover transition-all duration-300"
                />
              </div>
              {/* Thumbnail Selector */}
              <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                {selectedBreed.gallery.map((photo, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhoto(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      activePhoto === idx ? 'border-emerald-500 scale-105 shadow' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={photo} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 inline-block mb-2">
              Breed Masterclass Profile
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-1">
              {selectedBreed.name}
            </h2>
            <p className="text-sm text-slate-600 mb-6 font-medium">Suits: {selectedBreed.suits}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-emerald-50 p-5 rounded-2xl shadow-sm border border-emerald-100">
                <h4 className="font-bold text-emerald-900 mb-1 flex items-center gap-2">🌱 Growth Milestones</h4>
                <p className="text-xs text-slate-700">{selectedBreed.stages} ({selectedBreed.maturity})</p>
              </div>

              <div className="bg-amber-50 p-5 rounded-2xl shadow-sm border border-amber-100">
                <h4 className="font-bold text-amber-900 mb-1 flex items-center gap-2">🌽 Feed Management</h4>
                <p className="text-xs text-slate-700">{selectedBreed.feedNeeds}</p>
              </div>

              <div className="bg-blue-50 p-5 rounded-2xl shadow-sm border border-blue-100 md:col-span-2">
                <h4 className="font-bold text-blue-900 mb-1 flex items-center gap-2">💉 Tailored Vaccination Calendar</h4>
                <p className="text-xs text-slate-700 font-mono bg-blue-100/50 p-3 rounded-xl border border-blue-200">{selectedBreed.vaxSchedule}</p>
              </div>

              <div className="bg-red-50 p-5 rounded-2xl shadow-sm border border-red-100 md:col-span-2">
                <h4 className="font-bold text-red-900 mb-1 flex items-center gap-2">⚡ Strengths & Considerations</h4>
                <div className="space-y-1 text-xs">
                  <p className="text-green-800"><strong>✓ Strengths:</strong> {selectedBreed.strengths}</p>
                  <p className="text-amber-800"><strong>⚠ Watch:</strong> {selectedBreed.weaknesses}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={() => setSelectedBreed(null)}
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-8 py-3.5 rounded-2xl text-sm transition-colors shadow-lg"
              >
                Close Masterclass
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}