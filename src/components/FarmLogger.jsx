import React, { useState, useEffect } from 'react';

export default function FarmLogger() {
  const [eggs, setEggs] = useState(() => localStorage.getItem('wanguku_eggs') || 0);
  const [mortality, setMortality] = useState(() => localStorage.getItem('wanguku_mortality') || 0);
  const [feedBags, setFeedBags] = useState(() => localStorage.getItem('wanguku_feed') || 0);

  useEffect(() => {
    localStorage.setItem('wanguku_eggs', eggs);
    localStorage.setItem('wanguku_mortality', mortality);
    localStorage.setItem('wanguku_feed', feedBags);
  }, [eggs, mortality, feedBags]);

  const sendReportToWhatsApp = () => {
    const text = encodeURIComponent(
      `📊 *My Farm Daily Report*\n- Eggs Collected Today: ${eggs}\n- Mortalities: ${mortality}\n- Feed Consumed: ${feedBags} bags\n\nSent via Wanguku's Tipps App.`
    );
    window.open(`https://wa.me/254700000000?text=${text}`, '_blank');
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl border-2 border-emerald-500 shadow-xl my-8 max-w-4xl mx-auto light-farm-pattern">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
            📋 Digital Coop Notebook
          </span>
          <h3 className="text-2xl font-black text-slate-900 mt-2">Daily Flock Activity Logger</h3>
          <p className="text-xs text-slate-600">Track eggs and mortality without losing paper notebooks. Saved locally on your phone!</p>
        </div>
        <button
          onClick={sendReportToWhatsApp}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-3 rounded-2xl shadow-lg transition-all flex items-center gap-2 flex-shrink-0"
        >
          <span>💬</span> Export Report to WhatsApp
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Eggs */}
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 text-center">
          <span className="text-xs font-bold text-emerald-800 uppercase block mb-1">🥚 Eggs Collected</span>
          <div className="flex items-center justify-center gap-3 mt-2">
            <button onClick={() => setEggs(Math.max(0, Number(eggs) - 1))} className="w-8 h-8 bg-emerald-200 hover:bg-emerald-300 font-bold rounded-xl">-</button>
            <span className="text-2xl font-black text-emerald-950 w-12">{eggs}</span>
            <button onClick={() => setEggs(Number(eggs) + 1)} className="w-8 h-8 bg-emerald-200 hover:bg-emerald-300 font-bold rounded-xl">+</button>
          </div>
        </div>

        {/* Mortality */}
        <div className="bg-red-50 p-4 rounded-2xl border border-red-200 text-center">
          <span className="text-xs font-bold text-red-800 uppercase block mb-1">⚠️ Mortality (Deaths)</span>
          <div className="flex items-center justify-center gap-3 mt-2">
            <button onClick={() => setMortality(Math.max(0, Number(mortality) - 1))} className="w-8 h-8 bg-red-200 hover:bg-red-300 font-bold rounded-xl">-</button>
            <span className="text-2xl font-black text-red-950 w-12">{mortality}</span>
            <button onClick={() => setMortality(Number(mortality) + 1)} className="w-8 h-8 bg-red-200 hover:bg-red-300 font-bold rounded-xl">+</button>
          </div>
        </div>

        {/* Feed */}
        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-center">
          <span className="text-xs font-bold text-amber-800 uppercase block mb-1">🌽 Feed Bags Used</span>
          <div className="flex items-center justify-center gap-3 mt-2">
            <button onClick={() => setFeedBags(Math.max(0, Number(feedBags) - 0.5))} className="w-8 h-8 bg-amber-200 hover:bg-amber-300 font-bold rounded-xl">-</button>
            <span className="text-2xl font-black text-amber-950 w-16">{feedBags}</span>
            <button onClick={() => setFeedBags(Number(feedBags) + 0.5)} className="w-8 h-8 bg-amber-200 hover:bg-amber-300 font-bold rounded-xl">+</button>
          </div>
        </div>
      </div>
    </div>
  );
}