import React, { useState, useMemo } from 'react';
import { CONFIG } from '../data/config';
import { TRANSLATIONS } from '../data/translations';

const BREED_DEFAULTS = {
  broiler: { cycleWeeks: 6, feedPerBird: 3.5, feedType: 'Broiler Finisher' },
  layer: { cycleWeeks: 72, feedPerBird: 45, feedType: 'Layers Mash' },
  kenbro: { cycleWeeks: 16, feedPerBird: 8, feedType: 'Growers Mash' },
  sasso: { cycleWeeks: 14, feedPerBird: 7, feedType: 'Growers Mash' },
  kienyeji: { cycleWeeks: 20, feedPerBird: 6, feedType: 'Kienyeji Mash' }
};

export default function BudgetCalc({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];

  const [breed, setBreed] = useState('broiler');
  const [numBirds, setNumBirds] = useState(100);
  const [chickPrice, setChickPrice] = useState(CONFIG.prices.chick.broiler);
  const [mortalityRate, setMortalityRate] = useState(5);
  const [sellingPrice, setSellingPrice] = useState(CONFIG.prices.matureBirdSellingPrice.broiler);
  const [feedPrice, setFeedPrice] = useState(CONFIG.prices.feedBag50kg.finisher);

  const handleBreedChange = (newBreed) => {
    setBreed(newBreed);
    setChickPrice(CONFIG.prices.chick[newBreed] || 100);
    setSellingPrice(CONFIG.prices.matureBirdSellingPrice[newBreed] || 500);
    const defaults = BREED_DEFAULTS[newBreed];
    setFeedPrice(CONFIG.prices.feedBag50kg[defaults.feedType.toLowerCase().replace(' ', 'Mash')] || 3000);
  };

  const calculations = useMemo(() => {
    const defaults = BREED_DEFAULTS[breed];
    const totalChickCost = numBirds * chickPrice;

    // Feed calculation: bags needed = (birds * kg per bird) / 50kg per bag
    const feedKgNeeded = numBirds * defaults.feedPerBird;
    const feedBagsNeeded = Math.ceil(feedKgNeeded / 50);
    const totalFeedCost = feedBagsNeeded * feedPrice;

    const vaccineCost = Math.ceil(numBirds / 1000) * CONFIG.prices.vaccinePer1000Doses;
    const sundriesCost = numBirds * 30; // Equipment, litter, meds, etc.
    const charcoalCost = Math.ceil(numBirds / 100) * CONFIG.prices.charcoalPerBag; // Brooding heat
    const shavingsCost = Math.ceil(numBirds / 200) * CONFIG.prices.woodShavingsPerBag;

    const totalStartupCapital = totalChickCost + totalFeedCost + vaccineCost + sundriesCost + charcoalCost + shavingsCost;

    const effectiveBirds = Math.floor(numBirds * (1 - mortalityRate / 100));
    const grossRevenue = effectiveBirds * sellingPrice;
    const expectedProfit = grossRevenue - totalStartupCapital;
    const profitMargin = totalStartupCapital > 0 ? ((expectedProfit / totalStartupCapital) * 100).toFixed(1) : 0;
    const roi = totalStartupCapital > 0 ? ((expectedProfit / totalStartupCapital) * 100).toFixed(1) : 0;

    // Cost per bird
    const costPerBird = totalStartupCapital / numBirds;
    const revenuePerBird = sellingPrice;
    const profitPerBird = expectedProfit / numBirds;

    return {
      totalStartupCapital,
      totalFeedCost,
      totalChickCost,
      vaccineCost,
      sundriesCost,
      charcoalCost,
      shavingsCost,
      feedBagsNeeded,
      feedKgNeeded,
      effectiveBirds,
      grossRevenue,
      expectedProfit,
      profitMargin,
      roi,
      costPerBird,
      revenuePerBird,
      profitPerBird,
      cycleWeeks: defaults.cycleWeeks,
      feedType: defaults.feedType
    };
  }, [breed, numBirds, chickPrice, mortalityRate, sellingPrice, feedPrice]);

  const handleEmailExport = () => {
    const text = encodeURIComponent(
      `📊 *Wanguku's Tipps - Farm Budget Summary*\n\n` +
      `🐔 Breed: ${breed.charAt(0).toUpperCase() + breed.slice(1)}\n` +
      `🔢 Birds: ${numBirds}\n` +
      `📅 Cycle: ${calculations.cycleWeeks} weeks\n\n` +
      `💰 *Costs:*\n` +
      `• Chicks: KES ${calculations.totalChickCost.toLocaleString()}\n` +
      `• Feed (${calculations.feedBagsNeeded} bags): KES ${calculations.totalFeedCost.toLocaleString()}\n` +
      `• Vaccines: KES ${calculations.vaccineCost.toLocaleString()}\n` +
      `• Sundries: KES ${calculations.sundriesCost.toLocaleString()}\n` +
      `• Charcoal: KES ${calculations.charcoalCost.toLocaleString()}\n` +
      `• Shavings: KES ${calculations.shavingsCost.toLocaleString()}\n` +
      `──────────────────\n` +
      `💵 *Total Capital: KES ${calculations.totalStartupCapital.toLocaleString()}*\n\n` +
      `📈 *Returns:*\n` +
      `• Surviving Birds: ${calculations.effectiveBirds}\n` +
      `• Revenue: KES ${calculations.grossRevenue.toLocaleString()}\n` +
      `• Profit: KES ${calculations.expectedProfit.toLocaleString()}\n` +
      `• ROI: ${calculations.roi}%\n\n` +
      `Can you review this for me?`
    );
    window.open(`mailto:hello@wanguku.co.ke?subject=Farm Budget Summary&body=${text}`, '_blank');
  };

  const handleReset = () => {
    setNumBirds(100);
    setMortalityRate(5);
    setChickPrice(CONFIG.prices.chick[breed] || 100);
    setSellingPrice(CONFIG.prices.matureBirdSellingPrice[breed] || 500);
    setFeedPrice(CONFIG.prices.feedBag50kg[BREED_DEFAULTS[breed].feedType.toLowerCase().replace(' ', 'Mash')] || 3000);
  };

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-100 px-3 py-1 rounded-full mb-3">
          {t.calcTitle}
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-slate-900">
          Poultry Startup & Profit Calculator
        </h2>
        <p className="text-slate-600 mt-2 max-w-2xl mx-auto">
          Plan your farm expenses with real Kenyan market prices. Adjust inputs to see instant profit projections.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Panel */}
        <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-3xl border border-amber-100 shadow-sm space-y-6 animate-fade-in-up">
          {/* Breed Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">Breed Type</label>
            <div className="grid grid-cols-5 gap-2">
              {Object.keys(BREED_DEFAULTS).map((b) => (
                <button
                  key={b}
                  onClick={() => handleBreedChange(b)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold capitalize transition-all ${
                    breed === b
                      ? 'bg-emerald-600 text-white shadow-emerald-500/30'
                      : 'bg-slate-50 text-slate-700 hover:bg-emerald-50 border border-slate-200'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Number Inputs */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{t.birdsCount}</label>
              <input
                type="number"
                min="1"
                max="100000"
                value={numBirds}
                onChange={(e) => setNumBirds(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full p-3 text-base font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mortality Rate (%)</label>
              <input
                type="number"
                min="0"
                max="50"
                step="0.5"
                value={mortalityRate}
                onChange={(e) => setMortalityRate(Math.min(50, Math.max(0, parseFloat(e.target.value) || 0)))}
                className="w-full p-3 text-base font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Chick Price (KES)</label>
              <input
                type="number"
                min="1"
                value={chickPrice}
                onChange={(e) => setChickPrice(Math.max(1, parseFloat(e.target.value) || 1))}
                className="w-full p-3 text-base font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sale Price/Bird (KES)</label>
              <input
                type="number"
                min="1"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Math.max(1, parseFloat(e.target.value) || 1))}
                className="w-full p-3 text-base font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Feed Price/Bag 50kg (KES)</label>
            <input
              type="number"
              min="100"
              value={feedPrice}
              onChange={(e) => setFeedPrice(Math.max(100, parseFloat(e.target.value) || 100))}
              className="w-full p-3 text-base font-medium border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>

          <button
            onClick={handleReset}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2.5 px-4 rounded-xl text-sm transition-colors"
          >
            Reset to Defaults
          </button>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-7 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white p-5 rounded-2xl shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider opacity-80">Total Capital</div>
              <div className="text-2xl md:text-3xl font-black mt-1">KES {calculations.totalStartupCapital.toLocaleString()}</div>
              <div className="text-xs opacity-70 mt-1">Per bird: KES {calculations.costPerBird.toFixed(0)}</div>
            </div>
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white p-5 rounded-2xl shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider opacity-80">Expected Revenue</div>
              <div className="text-2xl md:text-3xl font-black mt-1">KES {calculations.grossRevenue.toLocaleString()}</div>
              <div className="text-xs opacity-70 mt-1">Per bird: KES {calculations.revenuePerBird.toLocaleString()}</div>
            </div>
            <div className={`bg-gradient-to-br ${calculations.expectedProfit >= 0 ? 'from-emerald-500 to-emerald-600' : 'from-red-500 to-red-600'} text-white p-5 rounded-2xl shadow-lg`}>
              <div className="text-xs font-bold uppercase tracking-wider opacity-80">Net Profit</div>
              <div className="text-2xl md:text-3xl font-black mt-1">KES {calculations.expectedProfit.toLocaleString()}</div>
              <div className="text-xs opacity-70 mt-1">Per bird: KES {calculations.profitPerBird.toFixed(0)}</div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-5 rounded-2xl shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider opacity-80">ROI / Margin</div>
              <div className="text-2xl md:text-3xl font-black mt-1">{calculations.roi}%</div>
              <div className="text-xs opacity-70 mt-1">{calculations.cycleWeeks} week cycle</div>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="bg-white rounded-3xl border border-amber-100 shadow-sm overflow-hidden">
            <div className="bg-amber-50 border-b border-amber-100 px-6 py-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-800 flex items-center gap-2">
                <span>📋</span> Detailed Cost Breakdown
              </h3>
            </div>
            <div className="divide-y divide-amber-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                <div className="bg-emerald-50/50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 font-medium">CHICKS</div>
                  <div className="text-lg font-black text-emerald-900">KES {calculations.totalChickCost.toLocaleString()}</div>
                  <div className="text-xs text-slate-500">{numBirds} × KES {chickPrice}</div>
                </div>
                <div className="bg-amber-50/50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 font-medium">FEED ({calculations.feedType})</div>
                  <div className="text-lg font-black text-amber-900">KES {calculations.totalFeedCost.toLocaleString()}</div>
                  <div className="text-xs text-slate-500">{calculations.feedBagsNeeded} bags × KES {feedPrice} ({calculations.feedKgNeeded} kg)</div>
                </div>
                <div className="bg-amber-50/50 rounded-xl p-3">
                  <div className="text-xs text-slate-500 font-medium">VACCINES & MEDS</div>
                  <div className="text-lg font-black text-amber-900">KES {calculations.vaccineCost.toLocaleString()}</div>
                  <div className="text-xs text-slate-500">Per 1000 doses: KES {CONFIG.prices.vaccinePer1000Doses}</div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50/50">
                <div className="rounded-xl p-3">
                  <div className="text-xs text-slate-500 font-medium">SUNDRIES (Equipment, Litter)</div>
                  <div className="text-lg font-black text-slate-900">KES {calculations.sundriesCost.toLocaleString()}</div>
                  <div className="text-xs text-slate-500">KES 30/bird</div>
                </div>
                <div className="rounded-xl p-3">
                  <div className="text-xs text-slate-500 font-medium">CHARCOAL (Brooding Heat)</div>
                  <div className="text-lg font-black text-slate-900">KES {calculations.charcoalCost.toLocaleString()}</div>
                  <div className="text-xs text-slate-500">KES {CONFIG.prices.charcoalPerBag}/bag per 100 birds</div>
                </div>
                <div className="rounded-xl p-3">
                  <div className="text-xs text-slate-500 font-medium">WOOD SHAVINGS (Bedding)</div>
                  <div className="text-lg font-black text-slate-900">KES {calculations.shavingsCost.toLocaleString()}</div>
                  <div className="text-xs text-slate-500">KES {CONFIG.prices.woodShavingsPerBag}/bag per 200 birds</div>
                </div>
              </div>
            </div>
            <div className="bg-amber-50 border-t border-amber-200 px-6 py-4">
              <div className="flex justify-between items-baseline">
                <span className="text-sm text-amber-800">{t.estCapital}:</span>
                <span className="text-2xl font-extrabold text-amber-950">KES {calculations.totalStartupCapital.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Revenue Analysis */}
          <div className="bg-white rounded-3xl border border-emerald-100 shadow-sm overflow-hidden">
            <div className="bg-emerald-50 border-b border-emerald-100 px-6 py-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-2">
                <span>📈</span> Revenue Analysis
              </h3>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-emerald-50 rounded-2xl">
                <div className="text-3xl font-black text-emerald-700">{calculations.effectiveBirds}</div>
                <div className="text-xs text-slate-500 mt-1">Surviving Birds</div>
                <div className="text-xs text-slate-400">({mortalityRate}% mortality)</div>
              </div>
              <div className="text-center p-4 bg-amber-50 rounded-2xl">
                <div className="text-3xl font-black text-amber-700">KES {calculations.grossRevenue.toLocaleString()}</div>
                <div className="text-xs text-slate-500 mt-1">Gross Revenue</div>
                <div className="text-xs text-slate-400">{calculations.effectiveBirds} × KES {sellingPrice}</div>
              </div>
              <div className={`text-center p-4 rounded-2xl ${calculations.expectedProfit >= 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
                <div className={`text-3xl font-black ${calculations.expectedProfit >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                  KES {calculations.expectedProfit.toLocaleString()}
                </div>
                <div className="text-xs text-slate-500 mt-1">Net Profit</div>
                <div className="text-xs text-slate-400">ROI: {calculations.roi}%</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleEmailExport}
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-6 rounded-2xl text-base flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-emerald-500/30"
            >
              <span>✉️</span> Share & Discuss by Email
            </button>
            <button
              onClick={() => window.print()}
              className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-2xl text-base flex items-center justify-center gap-2 transition-all"
            >
              <span>📄</span> Print / Save PDF
            </button>
            <button
              onClick={handleReset}
              className="flex-1 bg-white hover:bg-slate-50 text-slate-700 font-bold py-4 px-6 rounded-2xl text-base flex items-center justify-center gap-2 transition-all border border-slate-200"
            >
              <span>🔄</span> Reset
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}