import React, { useState } from 'react';
import { HOUSING_LIST, HOUSING_COMPARISON_VIDEO } from '../data/housingData';

const HousingPage = () => {
  const categories = HOUSING_LIST;
  const [activeId, setActiveId] = useState(categories[0].id);
  const active = categories.find((c) => c.id === activeId);

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-black text-slate-900 mb-2">Chicken Housing Systems</h1>
        <p className="text-slate-600 text-sm mb-6">
          Four systems compared — pick the one that fits your land, budget and flock size.
        </p>

        {/* Tab selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveId(c.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                activeId === c.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {c.icon} {c.title}
            </button>
          ))}
        </div>

        {/* Active system detail: photo one side, data the other side */}
        {active && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Photo frame with thumbnails below */}
              <div className="p-4 bg-slate-50">
                <div className="rounded-xl overflow-hidden bg-slate-200 h-56 mb-2">
                  <img
                    src={active.image}
                    alt={active.title}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex gap-2">
                  {active.images.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="w-14 h-14 rounded-lg object-cover border border-slate-200"
                      loading="lazy"
                    />
                  ))}
                </div>
              </div>

              <div className="p-4">
                <h2 className="text-lg font-black text-slate-900 mb-1">{active.title}</h2>
                <p className="text-xs text-slate-600 mb-3">{active.description}</p>

                <table className="w-full text-xs mb-3">
                  <tbody>
                    {active.specs.map((s) => (
                      <tr key={s.label} className="border-b border-slate-100 last:border-0">
                        <td className="py-1.5 pr-2 font-bold text-slate-700 w-1/2 align-top">{s.label}</td>
                        <td className="py-1.5 text-slate-600 align-top">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-2">
                    <div className="text-[10px] font-black text-emerald-800 uppercase mb-1">Pros</div>
                    <ul className="text-[11px] text-slate-700 space-y-0.5 list-disc list-inside">
                      {active.pros.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-amber-50 border border-amber-100 rounded-lg p-2">
                    <div className="text-[10px] font-black text-amber-800 uppercase mb-1">Cons</div>
                    <ul className="text-[11px] text-slate-700 space-y-0.5 list-disc list-inside">
                      {active.cons.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Compact side-by-side comparison table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto mb-8">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="text-left p-2 font-bold">System</th>
                <th className="text-left p-2 font-bold">Best For</th>
                <th className="text-left p-2 font-bold">Space / Bird</th>
                <th className="text-left p-2 font-bold">Startup Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {categories.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="p-2 font-bold text-slate-800 whitespace-nowrap">
                    {c.icon} {c.title}
                  </td>
                  <td className="p-2 text-slate-600">{c.bestFor}</td>
                  <td className="p-2 text-slate-600 whitespace-nowrap">{c.specs[0]?.value}</td>
                  <td className="p-2 text-slate-600 whitespace-nowrap">
                    {c.id === 'battery-cage' || c.id === 'modern-house' ? 'High' : 'Low'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Single comparison video at the end */}
        <div className="bg-slate-900 rounded-2xl p-4">
          <h3 className="text-white font-bold text-sm mb-3">🎬 {HOUSING_COMPARISON_VIDEO.title}</h3>
          <div className="aspect-video rounded-xl overflow-hidden max-w-3xl mx-auto">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${HOUSING_COMPARISON_VIDEO.id}?autoplay=0`}
              title={HOUSING_COMPARISON_VIDEO.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="text-slate-400 text-xs mt-3">{HOUSING_COMPARISON_VIDEO.desc}</p>
        </div>
      </div>
    </div>
  );
};

export default HousingPage;
