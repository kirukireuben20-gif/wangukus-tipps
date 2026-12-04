import React from 'react';
import { HOUSING_LIST, HOUSING_COMPARISON_VIDEO } from '../data/housingData';

const HousingPage = () => {
  const categories = HOUSING_LIST;

  return (
    <section className="py-16 px-4">
      <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8">
        🏠 Chicken Housing Systems
      </h1>
      <p className="text-slate-600 text-lg md:text-xl mb-12">
        Choose the right housing system for your farm size and region. Each system has pros, cons, and specifications to help you decide.
      </p>

      {categories.map((category) => (
        <div key={category.id} className="mb-12 bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
          <div className="flex items-center justify-between mb-4">
            <div className="text-2xl font-bold text-slate-900">
              {category.title}
            </div>
            <div className="text-lg text-slate-800">
              {category.icon}
            </div>
          </div>

          <p className="text-slate-600 mb-6">{category.description}</p>

          <div className="flex justify-between">
            <div className="w-1/2">
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-48 object-contain rounded-xl shadow-md mb-4"
                loading="lazy"
              />
            </div>
            <div className="w-1/2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {category.images.map((imageSrc, index) => (
                  <img
                    key={index}
                    src={imageSrc}
                    alt={`${category.title} image ${index + 1}`}
                    className="w-24 h-24 object-cover rounded-xl shadow-md hover:shadow-xl transition-transform duration-300"
                    loading="lazy"
                  />
                ))}
              </div>

              <div className="mt-6 space-y-4">
                <h3 className="text-lg font-bold text-slate-800">Key Specs</h3>
                <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
                  {category.specs.map((spec) => (
                    <li key={spec.label} className="text-[11px]">
                      {spec.label}: {spec.value}
                    </li>
                  ))}
                </ul>

                <div className="mt-4">
                  <h3 className="text-lg font-bold text-slate-800">Pros & Cons</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                      <h4 className="font-bold text-emerald-800 mb-2">✅ Pros</h4>
                      <ul className="text-xs text-slate-700 space-y-2 list-disc list-inside">
                        {category.pros.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                      <h4 className="font-bold text-amber-800 mb-2">⚠️ Cons</h4>
                      <ul className="text-xs text-slate-700 space-y-2 list-disc list-inside">
                        {category.cons.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side-by-side comparison video section */}
          <div className="mt-12 p-6 bg-slate-50 rounded-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              🎬 Side-by-Side Comparison
            </h3>
            <div className="aspect-video aspect-video-wide rounded-xl shadow-xl border border-white/10">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${HOUSING_COMPARISON_VIDEO.id}?autoplay=0`}
                title={HOUSING_COMPARISON_VIDEO.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-slate-600 text-sm mt-4">
              {HOUSING_COMPARISON_VIDEO.desc}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default HousingPage;
