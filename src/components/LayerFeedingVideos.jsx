import React from 'react';

export default function LayerFeedingVideos() {
  return (
    <section className="py-12 px-4 max-w-6xl mx-auto my-8 bg-emerald-950/5 rounded-3xl border border-emerald-900/10">
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
          Official Masterclass Series
        </span>
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 mt-2">
          Layer Hens Feeding Program (2-Part Series)
        </h2>
        <p className="text-slate-600 text-xs md:text-sm mt-1">
          Master the exact nutrition needed to get 90%+ egg production and prevent egg binding.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Part 1 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <div className="w-full aspect-video rounded-xl overflow-hidden bg-black mb-4">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/l1I7kxq_1ZM"
              title="Layer Feeding Part 1"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <h3 className="font-bold text-slate-900 text-base">Part 1: Chick to Point of Lay Nutrition</h3>
          <p className="text-xs text-slate-600 mt-1">Learn how to transition from Chick Mash to Growers Mash without shocking your pullets.</p>
        </div>

        {/* Part 2 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <div className="w-full aspect-video rounded-xl overflow-hidden bg-black mb-4">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/9dAQgJg9aOc"
              title="Layer Feeding Part 2"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <h3 className="font-bold text-slate-900 text-base">Part 2: Peak Production & Calcium Management</h3>
          <p className="text-xs text-slate-600 mt-1">Master Layers Mash ratios and oyster shell supplementation for strong, crack-free eggshells.</p>
        </div>
      </div>
    </section>
  );
}