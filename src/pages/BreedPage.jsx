import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TRANSLATIONS } from '../data/translations';
import { BREED_DATA } from '../data/breedData';
import { CONFIG } from '../data/config';

export default function BreedPage({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];
  const { breedId } = useParams();
  const breed = BREED_DATA[breedId] || BREED_DATA['broiler'];
  const accent = BREED_DATA[breedId]?.accent || 'emerald';
  const accentClasses =
    accent === 'red'
      ? { badge: 'bg-red-100 text-red-800 border-red-200', solid: 'bg-red-600', ring: 'ring-red-200' }
      : accent === 'amber'
        ? { badge: 'bg-amber-100 text-amber-800 border-amber-200', solid: 'bg-amber-600', ring: 'ring-amber-200' }
        : { badge: 'bg-emerald-100 text-emerald-800 border-emerald-200', solid: 'bg-emerald-600', ring: 'ring-emerald-200' };
  const [activePhoto, setActivePhoto] = useState(0);
  const [chickCount, setChickCount] = useState(1);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-slate-700 font-semibold hover:text-slate-900 transition-colors"
          >
            ← Back to All Breeds
          </Link>
          <button className="text-slate-400 hover:text-slate-700 transition-colors">
            <span>🐔</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-[400px] md:h-[480px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full bg-slate-100">
          <img
            src={breed.gallery[activePhoto]}
            alt={breed.name}
            className="w-full h-full object-contain transition-all duration-700"
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=800&q=80';
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex items-end p-8 md:p-12">
          <div>
            <span
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${accentClasses.badge} border`}
            >
              🐔 {breed.purpose}
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-white mt-2 mb-2 leading-tight">
              {breed.name}
            </h1>
            <p className="text-lg text-slate-200 max-w-2xl">{breed.tagline}</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <span className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm text-white border border-white/20">
                📏 {breed.maturity}
              </span>
              <span className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm text-white border border-white/20">
                ⚖️ {breed.targetWeight}
              </span>
              <span className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm text-white border border-white/20">
                KES {breed.price}/chick
              </span>
            </div>
          </div>
        </div>

        {/* Thumbnail selector */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/10 backdrop-blur-md border-t border-white/10 justify-center gap-2">
          {breed.gallery.map((photo, idx) => (
            <button
              key={idx}
              onClick={() => setActivePhoto(idx)}
              className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                activePhoto === idx ? 'border-white scale-110 shadow' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={photo} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </section>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Breadcrumbs */}
        <nav className="mb-8 text-xs text-slate-500 flex items-center gap-1">
          <span className="text-slate-300">Breeds</span>
          <span>›</span>
          <span className="text-slate-700 font-medium">{breed.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left column: Primary info */}
          <div className="lg:col-span-8 space-y-8">
            {/* Why Keep This Breed */}
            <section className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className={`p-6 ${accentClasses.solid} text-white`}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">💡</span>
                  <span className="font-bold text-white uppercase tracking-widest text-xs opacity-90">
                    Why Choose {breed.name}?
                  </span>
                </div>
                <p className="text-white/90 text-lg leading-relaxed font-medium">
                  {breed.whyKeep}
                </p>
              </div>
              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <div className="flex flex-wrap gap-4 items-center">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Growth Path</span>
                  <span className="text-slate-700 text-sm font-medium">{breed.stages}</span>
                </div>
              </div>
            </section>

            {/* Feeding Guide */}
            <section id="feeding" className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 bg-slate-900 text-white">
                <h2 className="text-2xl font-black mb-4 flex items-center gap-2">
                  🌽 Feeding Guide
                </h2>
                <div className="flex items-center gap-3 mt-4">
                  <label className="text-slate-300 text-sm font-medium">Number of Chicks:</label>
                  <input
                    type="number"
                    value={chickCount}
                    onChange={(e) => setChickCount(Math.max(1, parseInt(e.target.value) || 1))}
                    min="1"
                    className="bg-slate-800 text-white border border-slate-600 rounded-lg px-3 py-2 w-24 focus:outline-none focus:border-emerald-500"
                  />
                  <span className="text-slate-400 text-xs">× per chick amount = total feed/day</span>
                </div>
                <p className="text-slate-300 text-sm mt-2">
                  Enter your flock size to see exact feed needs.
                </p>
              </div>
              <div className="p-6 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="pb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Stage</th>
                      <th className="pb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Feed Type</th>
                      <th className="pb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Amount per Chick</th>
                      <th className="pb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Total (g/day)</th>
                      <th className="pb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Key Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {breed.feedingTable.map((row, i) => {
                      const perChick = row.amountPerChick ?? 0;
                      const total = perChick * chickCount;
                      return (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 text-sm font-medium text-slate-900">{row.stage}</td>
                          <td className="p-4 text-sm text-slate-700">{row.feed}</td>
                          <td className="p-4 text-sm text-slate-700 font-mono">{perChick}g</td>
                          <td className="p-4 text-sm text-slate-700 font-bold">
                            {total.toLocaleString()} g
                          </td>
                          <td className="p-4 text-sm text-slate-600">{row.note}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Vaccination Guide */}
            <section id="vaccination" className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 bg-red-900 text-white">
                <h2 className="text-2xl font-black mb-4 flex items-center gap-2">
                  💉 Vaccination Schedule
                </h2>
                <p className="text-red-200 text-sm">
                  Every vaccine your flock needs, when to give it, and how to administer it.
                </p>
              </div>
              <div className="p-6 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="pb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Age</th>
                      <th className="pb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Vaccine</th>
                      <th className="pb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Method</th>
                      <th className="pb-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Pro Tip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {breed.vaccinationTable.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 text-sm font-medium text-red-700">{row.age}</td>
                        <td className="p-4 text-sm text-slate-700">{row.vaccine}</td>
                        <td className="p-4 text-sm text-slate-600">{row.method}</td>
                        <td className="p-4 text-sm text-slate-500 italic">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Common Diseases */}
            <section id="diseases" className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 bg-amber-900 text-white">
                <h2 className="text-2xl font-black mb-4 flex items-center gap-2">
                  ⚠️ Common Diseases & Prevention
                </h2>
                <p className="text-amber-200 text-sm">
                  Spot the signs early and know exactly what to do.
                </p>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {breed.commonDiseases.map((disease, i) => (
                  <div key={i} className="bg-slate-50 rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-colors">
                    <div className="flex items-start gap-3 mb-3">
                      <span className="text-2xl">🦠</span>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{disease.name}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">{disease.symptom}</p>
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200">
                      <p className="text-xs text-slate-700 font-medium">
                        <span className="text-slate-400 text-xs uppercase tracking-wider">Prevention:</span>{' '}
                        {disease.prevention}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right column: Housing, pros/cons, tips */}
          <div className="lg:col-span-4 space-y-8">
            {/* Housing Options */}
            <section className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 bg-slate-900 text-white">
                <h2 className="text-2xl font-black mb-4">🏠 Housing Options</h2>
                <p className="text-slate-300 text-sm">Choose the right system for your farm size.</p>
              </div>
              <div className="p-6">
                {breed.housing.map((house, i) => (
                  <div key={i} className="mb-6 last:mb-0">
                    <div className="relative h-48 md:h-56 rounded-xl overflow-hidden mb-3 bg-slate-100">
                      <img
                        src={house.image}
                        alt={house.title}
                        className="w-full h-full object-contain"
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = 'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=800&q=80';
                        }}
                      />
                      <span className="absolute top-2 left-2 bg-slate-900/90 text-white text-xs font-bold px-2 py-1 rounded">
                        {house.title}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1">{house.title}</h4>
                    <p className="text-xs text-slate-600 mb-3 leading-relaxed">{house.description}</p>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {house.pros.map((p, idx) => (
                        <div key={idx} className="bg-emerald-50 rounded-lg p-2">
                          <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">✓ Pro</span>
                          <p className="text-xs text-slate-700 mt-0.5">{p}</p>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {house.cons.map((c, idx) => (
                        <div key={idx} className="bg-amber-50 rounded-lg p-2">
                          <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">⚠ Con</span>
                          <p className="text-xs text-slate-700 mt-0.5">{c}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      {house.specs.map((s, idx) => (
                        <div key={idx} className="flex justify-between text-xs mb-1 text-slate-600">
                          <span className="font-medium">{s.label}</span>
                          <span className="font-bold text-slate-900">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Pros & Cons */}
            <section className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 bg-slate-900 text-white">
                <h2 className="text-2xl font-black mb-4">⚖️ Pros & Cons</h2>
              </div>
              <div className="p-6 grid grid-cols-2 gap-4">
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                  <h4 className="font-bold text-emerald-800 mb-3 flex items-center gap-1">✅ Pros</h4>
                  <ul className="text-xs text-slate-700 space-y-2 list-disc list-inside">
                    {breed.pros.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                  <h4 className="font-bold text-amber-800 mb-3 flex items-center gap-1">⚠️ Cons</h4>
                  <ul className="text-xs text-slate-700 space-y-2 list-disc list-inside">
                    {breed.cons.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Pro Tips */}
            <section className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 bg-slate-900 text-white">
                <h2 className="text-2xl font-black mb-4">💡 Pro Tips from Farmers</h2>
              </div>
              <div className="p-6 space-y-3">
                {breed.proTips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-xl shrink-0">💡</span>
                    <p className="text-xs text-slate-700 leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Order CTA */}
            <a
              href={`https://wa.me/${CONFIG.whatsappNumber}?text=Hi Wanguku, I am interested in buying ${breed.name} chicks. Please share pricing and availability.`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-slate-900 text-white text-center font-bold py-4 rounded-2xl shadow-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
            >
              💬 Order Chicks on WhatsApp
            </a>
          </div>
        </div>
      </main>

      {/* Related Video */}
      {breed.youtubeId && (
        <section className="bg-slate-100 py-12 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              ▶ Related Video Masterclass
            </h2>
            <div className="aspect-video bg-black rounded-3xl overflow-hidden shadow-xl">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${breed.youtubeId}?autoplay=0`}
                title={`${breed.name} masterclass`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}