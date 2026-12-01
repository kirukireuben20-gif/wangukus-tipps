import React, { useState } from 'react';

export default function FeedFormulator() {
  const [bags, setBags] = useState(5);

  // Commercial 50kg bag average price
  const commercialPrice = bags * 3100;

  // DIY Home formulation approx cost for 50kg bag (Maize meal, Omena, Pollard, Lime, Premix)
  const diyPrice = bags * 2350;
  const savings = commercialPrice - diyPrice;

  return (
    <div className="bg-amber-950/20 text-slate-900 p-8 rounded-3xl border-2 border-amber-400 shadow-xl my-10 max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
          💰 Cost-Saving Calculator
        </span>
        <h3 className="text-2xl font-black mt-3 text-amber-950">Commercial Feed vs. Home Mixing</h3>
        <p className="text-xs text-amber-900 mt-1">See how much you save by formulating your own feed using local ingredients.</p>
      </div>

      <div className="max-w-xs mx-auto mb-8">
        <label className="block text-xs font-bold text-slate-700 mb-1">Number of 50kg Bags Needed:</label>
        <input
          type="number"
          min="1"
          value={bags}
          onChange={(e) => setBags(Math.max(1, parseInt(e.target.value) || 1))}
          className="w-full p-3 text-center text-lg font-black border-2 border-amber-400 rounded-xl bg-white"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
        <div className="bg-white p-6 rounded-2xl border border-amber-200 shadow-sm">
          <span className="text-xs text-slate-500 font-bold uppercase">Buying Commercial Feed</span>
          <h4 className="text-2xl font-black text-slate-900 mt-2">KES {commercialPrice.toLocaleString()}</h4>
          <p className="text-[11px] text-slate-500 mt-1">Standard factory bagged mash/pellets</p>
        </div>

        <div className="bg-emerald-900 text-white p-6 rounded-2xl shadow-md">
          <span className="text-xs text-emerald-300 font-bold uppercase">Mixing at Home (DIY)</span>
          <h4 className="text-2xl font-black text-emerald-400 mt-2">KES {diyPrice.toLocaleString()}</h4>
          <p className="text-[11px] text-emerald-200 mt-1 font-bold">You Save: KES {savings.toLocaleString()}! 🎉</p>
        </div>
      </div>
    </div>
  );
}