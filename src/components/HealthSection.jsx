import React, { useState } from 'react';
import { TRANSLATIONS } from '../data/translations';

const VAX_SCHEDULE = {
  broiler: [
    { day: 'Day 1', vaccine: 'Marek’s & Newcastle (Hatchery)', route: 'Subcutaneous / Eye drop' },
    { day: 'Day 7', vaccine: 'Gumboro (IBD) 1st Dose', route: 'Drinking water' },
    { day: 'Day 14', vaccine: 'Gumboro (IBD) 2nd Dose', route: 'Drinking water' },
    { day: 'Day 18-21', vaccine: 'Newcastle + IB Booster', route: 'Drinking water / Eye drop' }
  ],
  layer: [
    { day: 'Day 1', vaccine: 'Marek’s Disease', route: 'Injection at hatchery' },
    { day: 'Day 7', vaccine: 'Newcastle Disease (ND) + IB', route: 'Eye drop' },
    { day: 'Day 14', vaccine: 'Gumboro (IBD) Intermediate', route: 'Drinking water' },
    { day: 'Day 21', vaccine: 'Gumboro Booster', route: 'Drinking water' },
    { day: 'Week 6', vaccine: 'Fowl Pox', route: 'Wing web stab' },
    { day: 'Week 8', vaccine: 'Fowl Typhoid', route: 'Intramuscular injection' },
    { day: 'Week 16', vaccine: 'ND + IB Killer Booster', route: 'Injection' }
  ],
  kienyeji: [
    { day: 'Day 1', vaccine: 'Marek’s (if from hatchery)', route: 'Injection' },
    { day: 'Day 7', vaccine: 'Newcastle Disease', route: 'Eye drop' },
    { day: 'Day 14', vaccine: 'Gumboro (IBD)', route: 'Drinking water' },
    { day: 'Day 21', vaccine: 'Newcastle Booster', route: 'Drinking water' },
    { day: 'Week 6', vaccine: 'Fowl Pox', route: 'Wing web stab' }
  ]
};

const SYMPTOMS = [
  { sign: 'Sneezing, gasping for air, nasal discharge', likely: 'Newcastle Disease, Infectious Bronchitis, or CRD', action: 'Isolate sick birds. Call vet immediately. Prevent draft.' },
  { sign: 'White/yellow watery diarrhea, drooping wings', likely: 'Gumboro (IBD) or Coccidiosis', action: 'Check litter dryness, administer vet-approved anticoccidial or supportive multivitamin.' },
  { sign: 'Warts/scabs on comb and wattles', likely: 'Fowl Pox', action: 'Isolate, treat wounds with iodine to prevent secondary infections. Vaccinate uninfected batch.' }
];

export default function HealthSection({ currentLang }) {
  const t = TRANSLATIONS[currentLang];
  const [birdType, setBirdType] = useState('layer');
  const [activeTab, setActiveTab] = useState('vax');

  return (
    <section className="py-12 bg-white px-4 max-w-6xl mx-auto border-t border-amber-100">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-r-xl mb-8 shadow-sm">
        <p className="text-xs md:text-sm text-amber-900 font-semibold">
          {t.vetDisclaimer}
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setActiveTab('vax')}
          className={`px-5 py-2 rounded-full font-bold text-sm ${
            activeTab === 'vax' ? 'bg-amber-900 text-white' : 'bg-slate-100 text-slate-700'
          }`}
        >
          Vaccination Calendar
        </button>
        <button
          onClick={() => setActiveTab('symptoms')}
          className={`px-5 py-2 rounded-full font-bold text-sm ${
            activeTab === 'symptoms' ? 'bg-amber-900 text-white' : 'bg-slate-100 text-slate-700'
          }`}
        >
          Symptom Checker
        </button>
      </div>

      {activeTab === 'vax' ? (
        <div>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-xs font-semibold text-slate-600">Select Flock Type:</span>
            {['broiler', 'layer', 'kienyeji'].map((type) => (
              <button
                key={type}
                onClick={() => setBirdType(type)}
                className={`px-3 py-1 rounded-lg text-xs capitalize font-medium transition-colors ${
                  birdType === type
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {VAX_SCHEDULE[birdType].map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-amber-200 bg-amber-50/30">
                <span className="text-xs font-bold text-amber-700 uppercase bg-amber-100 px-2 py-0.5 rounded">
                  {item.day}
                </span>
                <h4 className="font-bold text-slate-900 mt-2 text-sm">{item.vaccine}</h4>
                <p className="text-xs text-slate-600 mt-1">
                  <strong>Method:</strong> {item.route}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4 max-w-3xl mx-auto">
          {SYMPTOMS.map((item, i) => (
            <div key={i} className="p-4 rounded-xl border border-amber-200 bg-slate-50">
              <h4 className="font-bold text-red-950 text-sm">Symptom: {item.sign}</h4>
              <p className="text-xs text-slate-700 mt-1">
                <strong>Likely Cause:</strong> {item.likely}
              </p>
              <p className="text-xs text-amber-900 font-medium mt-1">
                <strong>Recommended Action:</strong> {item.action}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}