import React, { useState, useMemo } from 'react';
import { CONFIG } from '../data/config';
import { TRANSLATIONS } from '../data/translations';

export default function BudgetCalc({ currentLang }) {
  const t = TRANSLATIONS[currentLang];
  
  const [breed, setBreed] = useState('broiler');
  const [numBirds, setNumBirds] = useState(100);
  const [chickPrice, setChickPrice] = useState(CONFIG.prices.chick.broiler);
  const [mortalityRate, setMortalityRate] = useState(5);
  const [sellingPrice, setSellingPrice] = useState(CONFIG.prices.matureBirdSellingPrice.broiler);

  const handleBreedChange = (newBreed) => {
    setBreed(newBreed);
    setChickPrice(CONFIG.prices.chick[newBreed] || 100);
    setSellingPrice(CONFIG.prices.matureBirdSellingPrice[newBreed] || 500);
  };

  const calculations = useMemo(() => {
    const totalChickCost = numBirds * chickPrice;
    
    let feedBagsNeeded = 0;
    if (breed === 'broiler') feedBagsNeeded = Math.ceil(numBirds * 0.09);
    else if (breed === 'layer') feedBagsNeeded = Math.ceil(numBirds * 0.18);
    else feedBagsNeeded = Math.ceil(numBirds * 0.12);

    const avgFeedBagPrice = CONFIG.prices.feedBag50kg.chickMash;
    const totalFeedCost = feedBagsNeeded * avgFeedBagPrice;

    const vaccineCost = Math.ceil(numBirds / 1000) * CONFIG.prices.vaccinePer1000Doses;
    const sundriesCost = numBirds * 30;

    const totalStartupCapital = totalChickCost + totalFeedCost + vaccineCost + sundriesCost;

    const effectiveBirds = Math.floor(numBirds * (1 - mortalityRate / 100));
    const grossRevenue = effectiveBirds * sellingPrice;
    const expectedProfit = grossRevenue - totalStartupCapital;

    return {
      totalStartupCapital,
      totalFeedCost,
      totalChickCost,
      vaccineCost,
      sundriesCost,
      effectiveBirds,
      grossRevenue,
      expectedProfit
    };
  }, [breed, numBirds, chickPrice, mortalityRate, sellingPrice]);

  const handleWhatsAppExport = () => {
    const text = encodeURIComponent(
      `Jambo Wanguku! Here is my farm budget summary:\n- Breed: ${breed}\n- Birds: ${numBirds}\n- Estimated Capital: KES ${calculations.totalStartupCapital}\n- Expected Profit: KES ${calculations.expectedProfit}\nCan you review this for me?`
    );
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section className="py-12 bg-amber-100/40 px-4 max-w-6xl mx-auto rounded-3xl my-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-amber-950">{t.calcTitle}</h2>
        <p className="text-xs md:text-sm text-amber-800 mt-1">
          Plan your farm expenses and estimate profits before buying chicks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-amber-200 shadow-sm space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Select Breed</label>
            <select
              value={breed}
              onChange={(e) => handleBreedChange(e.target.value)}
              className="w-full p-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500"
            >
              <option value="broiler">Broiler</option>
              <option value="layer">Layer</option>
              <option value="kenbro">Kenbro</option>
              <option value="sasso">Sasso</option>
              <option value="kienyeji">Improved Kienyeji</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{t.birdsCount}</label>
              <input
                type="number"
                value={numBirds}
                onChange={(e) => setNumBirds(Math.max(1, parseInt(e.target.value) || 0))}
                className="w-full p-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{t.chickCost}</label>
              <input
                type="number"
                value={chickPrice}
                onChange={(e) => setChickPrice(parseFloat(e.target.value) || 0)}
                className="w-full p-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Mortality Rate (%)</label>
              <input
                type="number"
                value={mortalityRate}
                onChange={(e) => setMortalityRate(parseFloat(e.target.value) || 0)}
                className="w-full p-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Expected Sale Price/Bird (KES)</label>
              <input
                type="number"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(parseFloat(e.target.value) || 0)}
                className="w-full p-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-amber-950 text-amber-50 p-6 rounded-2xl shadow-md flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-4">
              Financial Summary
            </h3>

            <div className="space-y-3 border-b border-amber-800 pb-4">
              <div className="flex justify-between text-xs md:text-sm">
                <span className="text-amber-200">Day-old Chicks Cost:</span>
                <span className="font-semibold">KES {calculations.totalChickCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs md:text-sm">
                <span className="text-amber-200">Estimated Total Feed:</span>
                <span className="font-semibold">KES {calculations.totalFeedCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs md:text-sm">
                <span className="text-amber-200">Vaccines & Sundries:</span>
                <span className="font-semibold">KES {(calculations.vaccineCost + calculations.sundriesCost).toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-4 space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-amber-300">{t.estCapital}:</span>
                <span className="text-xl font-bold text-white">
                  KES {calculations.totalStartupCapital.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-amber-300">{t.expectedProfit}:</span>
                <span className={`text-2xl font-extrabold ${calculations.expectedProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  KES {calculations.expectedProfit.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleWhatsAppExport}
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs md:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              💬 Discuss on WhatsApp
            </button>
            <button
              onClick={() => window.print()}
              className="bg-amber-800 hover:bg-amber-700 text-amber-100 font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors"
            >
              📄 Print / Save
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}