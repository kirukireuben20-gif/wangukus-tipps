import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TRANSLATIONS } from '../data/translations';
import { BREED_LIST } from '../data/breedData';

export default function BreedsGuide({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? BREED_LIST
    : BREED_LIST.filter((b) => b.purposeKey === filter);

  return (
    <section className="py-4">
      <div className="mb-10 text-center">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
          Complete Breed Library
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-white mt-3">
          Choose Your Breed — Full Masterclass Guide
        </h2>
        <p className="text-slate-400 text-sm md:text-base mt-2 max-w-2xl mx-auto">
          Each breed has its own dedicated page with feeding tables, vaccination schedules, housing systems,
          disease prevention, and everything a beginner needs to succeed.
        </p>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {[
          { key: 'all', label: 'All Breeds' },
          { key: 'meatOnly', label: 'Meat Production' },
          { key: 'eggOnly', label: 'Egg Production' },
          { key: 'dualPurpose', label: 'Dual Purpose' }
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              filter === f.key
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((breed, index) => (
          <Link
            key={breed.id}
            to={`/breed/${breed.id}`}
            className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden flex flex-col hover:border-emerald-500/50 hover:scale-[1.02] hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 group animate-fade-in-up"
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <div className="relative w-full h-52 overflow-hidden bg-slate-800">
              <img
                src={breed.img}
                alt={breed.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
                onError={(e) => {
                  e.target.src = 'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=600&q=80';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <span className="absolute top-3 left-3 text-[10px] font-black px-2.5 py-1 rounded-full bg-emerald-600 text-white shadow">
                {breed.purpose}
              </span>
              <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-1 rounded-full bg-slate-950/80 text-slate-200 border border-slate-700">
                KES {breed.price}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <h3 className="text-xl font-black text-white group-hover:text-emerald-400 transition-colors">
                {breed.name}
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed flex-1">
                {breed.tagline}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
                <div className="bg-slate-800/60 rounded-lg p-2 border border-slate-700/50">
                  <div className="text-slate-500 font-bold uppercase tracking-wide text-[9px]">Maturity</div>
                  <div className="text-slate-200 font-semibold mt-0.5">{breed.maturity}</div>
                </div>
                <div className="bg-slate-800/60 rounded-lg p-2 border border-slate-700/50">
                  <div className="text-slate-500 font-bold uppercase tracking-wide text-[9px]">Market Weight</div>
                  <div className="text-slate-200 font-semibold mt-0.5">{breed.targetWeight}</div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-emerald-400 text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Open Full Guide <span>→</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-400">No breeds match this filter.</p>
          <button
            onClick={() => setFilter('all')}
            className="mt-4 text-emerald-400 font-bold text-sm hover:underline"
          >
            Show all breeds
          </button>
        </div>
      )}
    </section>
  );
}