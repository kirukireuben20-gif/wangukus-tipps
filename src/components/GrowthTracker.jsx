import React, { useState, useMemo } from 'react';
import { TRANSLATIONS } from '../data/translations';

const STANDARDS = {
  broiler: [0.04, 0.18, 0.45, 0.9, 1.5, 2.2],
  layer: [0.03, 0.12, 0.3, 0.5, 0.8, 1.2],
  kienyeji: [0.03, 0.1, 0.25, 0.4, 0.6, 0.9]
};

const BREED_LABELS = {
  broiler: 'Broiler (Meat)',
  layer: 'Layer (Eggs)',
  kienyeji: 'Kienyeji (Dual)'
};

export default function GrowthTracker({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];
  const [breed, setBreed] = useState('broiler');
  const [week, setWeek] = useState(1);
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const targetWeight = useMemo(() => STANDARDS[breed]?.[week - 1] || 0, [breed, week]);
  const weightNum = parseFloat(weight);

  const checkGrowth = () => {
    if (!weightNum || weightNum <= 0) return;
    const target = targetWeight;
    const diff = ((weightNum - target) / target) * 100;
    let status, color, tip, icon;

    if (diff < -15) {
      status = 'Severely Underweight';
      color = 'text-red-500';
      icon = '🚨';
      tip = 'Immediate action needed: Increase protein %, check for worms/coccidiosis, reduce stocking density.';
    } else if (diff < -10) {
      status = 'Underweight';
      color = 'text-amber-500';
      icon = '⚠️';
      tip = 'Increase protein in feed, check for parasites, ensure adequate feeder space.';
    } else if (diff > 15) {
      status = 'Overweight';
      color = 'text-amber-500';
      icon = '⚖️';
      tip = 'Good growth but monitor fat deposition. Reduce energy density if layers.';
    } else if (diff > 10) {
      status = 'Slightly Heavy';
      color = 'text-emerald-500';
      icon = '✅';
      tip = 'Excellent growth! Maintain current program. Ensure balanced nutrition.';
    } else {
      status = 'Perfect Weight';
      color = 'text-emerald-500';
      icon = '🎯';
      tip = 'Your feeding program is on point! Keep consistent feed quality and water access.';
    }

    const newResult = { status, color, tip, icon, diff: diff.toFixed(1), target, actual: weightNum };
    setResult(newResult);
    setHistory(prev => [{ ...newResult, week, breed, date: new Date().toLocaleDateString() }, ...prev].slice(0, 10));
  };

  const handleSampleData = (sampleWeight) => {
    setWeight(sampleWeight.toString());
    setTimeout(checkGrowth, 100);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in-up">
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white p-6 md:p-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">📊</span>
          <h3 className="text-2xl md:text-3xl font-black">Growth Tracker</h3>
        </div>
        <p className="text-emerald-100 text-sm">Track weekly weights against breed standards. Spot issues early.</p>
      </div>

      <div className="p-6 md:p-8 space-y-6">
        {/* Input Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-2">Breed & Week</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select
                onChange={(e) => { setBreed(e.target.value); setWeek(1); setResult(null); }}
                className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                {Object.entries(BREED_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
              <div className="relative">
                <input
                  type="number"
                  min="1"
                  max="6"
                  value={week}
                  onChange={(e) => setWeek(Math.min(6, Math.max(1, parseInt(e.target.value) || 1)))}
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl font-medium text-center focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 pr-10"
                  placeholder="Week 1-6"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">Week</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-2">Actual Weight (kg)</label>
            <div className="relative">
              <input
                type="number"
                step="0.01"
                min="0"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl font-medium text-center focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 pr-10"
                placeholder="e.g. 0.45"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">kg</span>
            </div>
          </div>
        </div>

        {/* Target Weight Reference */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide">Target Weight:</span>
              <div className="text-2xl font-black text-emerald-700">{targetWeight} kg</div>
              <span className="text-xs text-emerald-600">(Week {week} {BREED_LABELS[breed]})</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleSampleData(targetWeight * 0.85)}
                className="text-xs bg-white border border-emerald-200 text-emerald-700 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition-colors"
              >
                -15% (Under)
              </button>
              <button
                onClick={() => handleSampleData(targetWeight)}
                className="text-xs bg-emerald-600 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Target
              </button>
              <button
                onClick={() => handleSampleData(targetWeight * 1.15)}
                className="text-xs bg-white border border-emerald-200 text-emerald-700 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition-colors"
              >
                +15% (Over)
              </button>
            </div>
          </div>
        </div>

        {/* Analyze Button */}
        <button
          onClick={checkGrowth}
          disabled={!weightNum || weightNum <= 0}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl text-lg transition-all shadow-lg hover:shadow-emerald-500/30 flex items-center justify-center gap-2"
        >
          <span>🔍</span> Analyze Growth
        </button>

        {/* Result */}
        {result && (
          <div className={`p-6 rounded-2xl border-l-8 animate-fade-in-up ${result.color.replace('text-', 'bg-').replace('500', '50')} border-${result.color.replace('text-', '')}-500`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{result.icon}</span>
                <div>
                  <h4 className={`text-2xl font-black ${result.color}`}>{result.status}</h4>
                  <p className="text-sm text-slate-600">
                    Actual: <span className="font-bold">{result.actual} kg</span> | Target: <span className="font-bold">{result.target} kg</span> | Variance: <span className="font-bold">{result.diff}%</span>
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Week {week} • {BREED_LABELS[breed]}</p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-white/50 rounded-xl">
              <p className="text-sm text-slate-700"><strong>Recommendation:</strong> {result.tip}</p>
            </div>
          </div>
        )}

        {/* History */}
        {history.length > 0 && (
          <div className="border-t border-slate-200 pt-6">
            <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">📜 Recent Checks</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
                    <th className="pb-2">Date</th>
                    <th className="pb-2">Breed</th>
                    <th className="pb-2">Week</th>
                    <th className="pb-2">Actual</th>
                    <th className="pb-2">Target</th>
                    <th className="pb-2">Variance</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.map((h, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="py-2 text-slate-600">{h.date}</td>
                      <td className="py-2 text-slate-600 capitalize">{h.breed}</td>
                      <td className="py-2 text-slate-600">{h.week}</td>
                      <td className="py-2 font-medium">{h.actual} kg</td>
                      <td className="py-2 text-slate-500">{h.target} kg</td>
                      <td className="py-2 font-bold">{h.diff > 0 ? '+' : ''}{h.diff}%</td>
                      <td className="py-2">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                          h.diff < -10 ? 'bg-red-100 text-red-700' :
                          h.diff < 0 ? 'bg-amber-100 text-amber-700' :
                          h.diff > 10 ? 'bg-amber-100 text-amber-700' :
                          'bg-emerald-100 text-emerald-700'
                        }`}>
                          {h.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Standards Reference */}
        <details className="group">
          <summary className="cursor-pointer flex items-center justify-between p-3 bg-slate-50 rounded-xl">
            <span className="text-sm font-medium text-slate-700">📋 View All Breed Standards (Week 1-6)</span>
            <span className="text-emerald-600 group-open:rotate-180 transition-transform">▼</span>
          </summary>
          <div className="p-4 space-y-3">
            {Object.entries(STANDARDS).map(([b, weights]) => (
              <div key={b} className="bg-slate-50 rounded-xl p-3">
                <div className="font-bold text-slate-900 mb-2 capitalize">{b}</div>
                <div className="flex flex-wrap gap-2">
                  {weights.map((w, i) => (
                    <span key={i} className="text-xs bg-white px-2 py-1 rounded border border-slate-200">
                      Wk {i+1}: {w} kg
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}