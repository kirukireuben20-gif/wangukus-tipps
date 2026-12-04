import React from 'react';

export default function BroodingGuide() {
  return (
    <section className="py-16 bg-mint-50/80 px-4 max-w-6xl mx-auto border-t border-mint-200 my-8 rounded-3xl">
      <div className="text-center mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-mint-800 bg-mint-200 px-3.5 py-1.5 rounded-full">
          Video Masterclass & DIY Setup
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-mint-950 mt-3">
          How to Build a Brooder & Plan Feeds Like a Pro
        </h2>
        <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto mt-2">
          Watch these recommended video guides and follow our proven setup steps whether you are farming on a balcony or a 5-acre farm.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Video 1: DIY Brooder */}
        <div className="bg-white rounded-3xl p-6 shadow-md border border-mint-200 flex flex-col justify-between">
          <div>
            <div className="w-full h-56 rounded-2xl overflow-hidden bg-black mb-4 relative shadow">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/videoseries?list=PL_example1"
                title="DIY Brooder Setup"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Ep. 1: Building a Low-Cost Home Brooder</h3>
            <p className="text-xs text-slate-600 mt-1">
              Learn how to set up cardboards, wood shavings, and a safe heat bulb source for your first 100 chicks without spending a fortune.
            </p>
          </div>
        </div>

        {/* Video 2: Feed Planning */}
        <div className="bg-white rounded-3xl p-6 shadow-md border border-mint-200 flex flex-col justify-between">
          <div>
            <div className="w-full h-56 rounded-2xl overflow-hidden bg-black mb-4 relative shadow">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/videoseries?list=PL_example2"
                title="Feed Planning & Cost Reduction"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Ep. 2: Feed Budgeting & Avoiding Aflatoxins</h3>
            <p className="text-xs text-slate-600 mt-1">
              Feeds account for 70% of farming costs. Discover how to calculate bags needed per cycle, proper storage, and cost-saving tips.
            </p>
          </div>
        </div>
      </div>

      {/* Written Steps for Balcony & Shamba */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-mint-200 shadow-sm">
          <span className="text-2xl font-black text-mint-700">01</span>
          <h4 className="font-bold text-slate-900 text-lg mt-2 mb-2">Balcony & Urban Setup</h4>
          <p className="text-xs text-slate-700 leading-relaxed">
            Use plastic storage crates or reinforced cardboard boxes lined with dry wood shavings. Keep away from cold drafts and neighborhood cats.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-mint-200 shadow-sm">
          <span className="text-2xl font-black text-mint-700">02</span>
          <h4 className="font-bold text-slate-900 text-lg mt-2 mb-2">Temperature & Bedding</h4>
          <p className="text-xs text-slate-700 leading-relaxed">
            Maintain 32°C–35°C in Week 1. Use 2–3 inches of wood shavings. Check chick behavior: if they crowd under the bulb, they're cold!
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-mint-200 shadow-sm">
          <span className="text-2xl font-black text-mint-700">03</span>
          <h4 className="font-bold text-slate-900 text-lg mt-2 mb-2">Biosecurity & Hygiene</h4>
          <p className="text-xs text-slate-700 leading-relaxed">
            Wash drinkers and feeders daily with clean water and mild disinfectant. Restrict casual visitors from entering your brooding room.
          </p>
        </div>
      </div>
    </section>
  );
}