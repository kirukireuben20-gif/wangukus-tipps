import React, { useState } from 'react';

const STANDARDS = {
  broiler: [0.04, 0.18, 0.45, 0.9, 1.5, 2.2], // Target weights in kg per week
  layer: [0.03, 0.12, 0.3, 0.5, 0.8, 1.2],
  kienyeji: [0.03, 0.1, 0.25, 0.4, 0.6, 0.9]
};

export default function GrowthTracker() {
  const [breed, setBreed] = useState('broiler');
  const [week, setWeek] = useState(1);
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState(null);

  const checkGrowth = () => {
    const target = STANDARDS[breed][week - 1];
    const diff = ((weight - target) / target) * 100;
    if (diff < -10) setResult({ status: "Underweight", color: "text-red-500", tip: "Increase protein and check for worms or overcrowding." });
    else if (diff > 10) setResult({ status: "Overweight", color: "text-amber-500", tip: "Great! But ensure they aren't getting too much fat (affects future laying)." });
    else setResult({ status: "Perfect Weight", color: "text-emerald-500", tip: "Your feeding program is working! Keep it up." });
  };

  return (
    <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-700 shadow-2xl my-10 max-w-4xl mx-auto">
      <h3 className="text-2xl font-black mb-6 flex items-center gap-2">📊 Weight & Growth Tracker</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div>
          <label className="text-xs font-bold text-slate-400 block mb-2">Breed</label>
          <select onChange={(e) => setBreed(e.target.value)} className="w-full bg-slate-800 p-3 rounded-xl border border-slate-600">
            <option value="broiler">Broiler</option>
            <option value="layer">Layer</option>
            <option value="kienyeji">Kienyeji</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-400 block mb-2">Week Number</label>
          <input type="number" min="1" max="6" onChange={(e) => setWeek(e.target.value)} className="w-full bg-slate-800 p-3 rounded-xl border border-slate-600" placeholder="Week 1-6" />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-400 block mb-2">Actual Weight (kg)</label>
          <input type="number" step="0.01" onChange={(e) => setWeight(e.target.value)} className="w-full bg-slate-800 p-3 rounded-xl border border-slate-600" placeholder="e.g. 0.45" />
        </div>
      </div>
      <button onClick={checkGrowth} className="w-full bg-emerald-600 hover:bg-emerald-500 py-4 rounded-2xl font-bold transition-all">Analyze Growth</button>

      {result && (
        <div className="mt-8 p-6 bg-slate-800 rounded-2xl border-l-8 border-emerald-500 animate-fade-in">
          <h4 className={`text-2xl font-black ${result.color}`}>{result.status}</h4>
          <p className="text-slate-300 mt-2 text-sm">{result.tip}</p>
        </div>
      )}
    </div>
  );
}