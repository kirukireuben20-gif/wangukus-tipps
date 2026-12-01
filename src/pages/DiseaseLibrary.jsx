import React from 'react';
import { Link } from 'react-router-dom';

const DISEASES_DATA = [
  {
    id: 'newcastle',
    category: 'Viral (Deadly)',
    name: 'Newcastle Disease (Kidera)',
    shortDesc: 'The most feared viral disease in Kenya. Causes high mortality within days.',
    img: '/images/diseases/newcastle.jpg',
    severity: 'Critical 🚨'
  },
  {
    id: 'coccidiosis',
    category: 'Parasitic',
    name: 'Coccidiosis (Kuhara Damu)',
    shortDesc: 'Bloody diarrhea caused by wet litter and warm humid conditions.',
    img: '/images/diseases/coccidiosis.jpg',
    severity: 'High 🩸'
  },
  {
    id: 'fowlpox',
    category: 'Viral Pox',
    name: 'Fowl Pox (Vidonda vya Kuku)',
    shortDesc: 'Wart-like scabs on the comb, wattles, and around eyes.',
    img: '/images/diseases/fowlpox.jpg',
    severity: 'Moderate ⚠️'
  },
  {
    id: 'coryza',
    category: 'Bacterial Respiratory',
    name: 'Infectious Coryza (Swollen Face)',
    shortDesc: 'Acute respiratory infection causing severe facial swelling and eye discharge.',
    img: '/images/diseases/coryza.jpg',
    severity: 'Severe ⚠️'
  }
];

export default function DiseaseLibrary() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="text-emerald-400 font-bold hover:underline">← Back to Farm Hub</Link>
        <div className="mt-6 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest bg-red-950 text-red-400 px-3 py-1 rounded-full border border-red-800">
            Veterinary Emergency Hub
          </span>
          <h1 className="text-4xl md:text-5xl font-black mt-3 mb-2">Flock Disease Masterclass</h1>
          <p className="text-slate-400 text-sm">Click any disease card to open visual galleries, local herbal remedies, and agrovet pricing in KES.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DISEASES_DATA.map((d) => (
            <Link
              key={d.id}
              to={`/disease/${d.id}`}
              className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-emerald-500 hover:scale-105 transition-all duration-300 group flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="relative w-full h-52 bg-black overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.name}
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=600&q=80';
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 text-[10px] font-black px-2.5 py-1 rounded-full bg-red-600 text-white shadow">
                    {d.severity}
                  </span>
                  <span className="absolute bottom-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full bg-slate-950/80 text-emerald-400 border border-slate-700">
                    {d.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-black text-white group-hover:text-emerald-400 transition-colors">{d.name}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{d.shortDesc}</p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  ▶ Open Clinical Masterclass →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}