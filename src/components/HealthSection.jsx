import React, { useState } from 'react';
import { TRANSLATIONS } from '../data/translations';

const VAX_SCHEDULE = {
  broiler: [
    { day: 'Day 1', vaccine: 'Marek\'s & Newcastle (Hatchery)', route: 'Subcutaneous / Eye drop' },
    { day: 'Day 7', vaccine: 'Gumboro (IBD) 1st Dose', route: 'Drinking water' },
    { day: 'Day 14', vaccine: 'Gumboro (IBD) 2nd Dose', route: 'Drinking water' },
    { day: 'Day 18-21', vaccine: 'Newcastle + IB Booster', route: 'Drinking water / Eye drop' }
  ],
  layer: [
    { day: 'Day 1', vaccine: 'Marek\'s Disease', route: 'Injection at hatchery' },
    { day: 'Day 7', vaccine: 'Newcastle Disease (ND) + IB', route: 'Eye drop' },
    { day: 'Day 14', vaccine: 'Gumboro (IBD) Intermediate', route: 'Drinking water' },
    { day: 'Day 21', vaccine: 'Gumboro Booster', route: 'Drinking water' },
    { day: 'Week 6', vaccine: 'Fowl Pox', route: 'Wing web stab' },
    { day: 'Week 8', vaccine: 'Fowl Typhoid', route: 'Intramuscular injection' },
    { day: 'Week 16', vaccine: 'ND + IB Killer Booster', route: 'Injection' }
  ],
  kienyeji: [
    { day: 'Day 1', vaccine: 'Marek\'s (if from hatchery)', route: 'Injection' },
    { day: 'Day 7', vaccine: 'Newcastle Disease', route: 'Eye drop' },
    { day: 'Day 14', vaccine: 'Gumboro (IBD)', route: 'Drinking water' },
    { day: 'Day 21', vaccine: 'Newcastle Booster', route: 'Drinking water' },
    { day: 'Week 6', vaccine: 'Fowl Pox', route: 'Wing web stab' }
  ]
};

const SYMPTOMS = [
  {
    icon: '🫁',
    sign: 'Sneezing, gasping for air, nasal discharge',
    likely: 'Newcastle Disease, Infectious Bronchitis, or CRD',
    action: 'Isolate sick birds immediately. Call vet. Prevent drafts. Support with vitamins.',
    severity: 'Critical',
    color: 'red'
  },
  {
    icon: '💩',
    sign: 'Bloody or mucous diarrhea, drooping wings',
    likely: 'Coccidiosis or Gumboro (IBD)',
    action: 'Replace ALL wet litter immediately. Administer anti-coccidial medication. Add Vitamin K.',
    severity: 'High',
    color: 'amber'
  },
  {
    icon: '🦠',
    sign: 'Warts/scabs on comb, wattles, around eyes',
    likely: 'Fowl Pox (Dry form)',
    action: 'Control mosquitoes. Do NOT pick scabs. Apply iodine/glycerin. Vaccinate healthy birds.',
    severity: 'Moderate',
    color: 'orange'
  },
  {
    icon: '😷',
    sign: 'Swollen face/eyes, foul discharge, open-mouth breathing',
    likely: 'Infectious Coryza',
    action: 'Quarantine immediately. Wash eyes with saline. Improve ventilation. Antibiotic treatment needed.',
    severity: 'High',
    color: 'amber'
  },
  {
    icon: '🟢',
    sign: 'Green watery diarrhea, twisted neck, paralysis',
    likely: 'Newcastle Disease (Advanced)',
    action: 'EMERGENCY: Isolate entire flock. Burn/deep-bury dead birds. Disinfect with Virkon S. Call County Vet Officer.',
    severity: 'Critical',
    color: 'red'
  },
  {
    icon: '🥚',
    sign: 'Sudden drop in egg production, soft/rough shells',
    likely: 'Egg Drop Syndrome, IB, or Nutritional Deficiency',
    action: 'Check calcium/phosphorus ratio. Ensure clean water. Reduce stress. Vet diagnosis for viral causes.',
    severity: 'Moderate',
    color: 'blue'
  }
];

const severityColors = {
  Critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  High: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  Moderate: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
};

export default function HealthSection({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];
  const [birdType, setBirdType] = useState('layer');
  const [activeTab, setActiveTab] = useState('vax');

  return (
    <section className="py-16 bg-slate-50/50 px-4 max-w-6xl mx-auto border-y border-slate-200/50">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-3">
          {t.precisionTools}
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-slate-900">
          Health & Vaccination Center
        </h2>
        <p className="text-slate-600 mt-2 max-w-2xl mx-auto">
          Expert vaccination schedules tailored to your breed, plus a visual symptom checker with emergency protocols.
        </p>
      </div>

      {/* Vet Disclaimer */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl mb-8 shadow-sm max-w-4xl mx-auto">
        <p className="text-xs md:text-sm text-amber-900 font-medium flex items-center gap-2">
          <span className="text-lg">⚠️</span>
          {t.vetDisclaimer}
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center gap-3 mb-10">
        <button
          onClick={() => setActiveTab('vax')}
          className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all shadow-sm ${
            activeTab === 'vax'
              ? 'bg-emerald-600 text-white shadow-emerald-500/30'
              : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200'
          }`}
        >
          💉 Vaccination Calendar
        </button>
        <button
          onClick={() => setActiveTab('symptoms')}
          className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all shadow-sm ${
            activeTab === 'symptoms'
              ? 'bg-red-600 text-white shadow-red-500/30'
              : 'bg-white text-slate-700 hover:bg-red-50 border border-slate-200'
          }`}
        >
          🔍 Symptom Checker
        </button>
      </div>

      {/* Vaccination Calendar Tab */}
      {activeTab === 'vax' && (
        <div className="space-y-8">
          {/* Breed Selector */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <span className="text-xs font-semibold text-slate-600">Select Flock Type:</span>
            {['broiler', 'layer', 'kienyeji'].map((type) => (
              <button
                key={type}
                onClick={() => setBirdType(type)}
                className={`px-4 py-2 rounded-xl text-xs capitalize font-medium transition-all ${
                  birdType === type
                    ? 'bg-emerald-600 text-white shadow-emerald-500/30'
                    : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200 shadow-sm'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {/* Schedule Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VAX_SCHEDULE[birdType].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all group animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <span className="text-lg">💉</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-emerald-700 uppercase bg-emerald-50 px-2 py-0.5 rounded">
                      {item.day}
                    </span>
                    <h4 className="font-bold text-slate-900 mt-2 text-sm leading-tight group-hover:text-emerald-700 transition-colors">
                      {item.vaccine}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      <strong>Method:</strong> {item.route}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pro Tips */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 max-w-3xl mx-auto">
            <h4 className="font-bold text-emerald-900 mb-3 flex items-center gap-2">💡 Pro Vaccination Tips</h4>
            <ul className="text-sm text-slate-700 space-y-2 grid grid-cols-1 md:grid-cols-2">
              <li className="flex items-center gap-2">✅ Never vaccinate sick or stressed birds</li>
              <li className="flex items-center gap-2">✅ Use non-chlorinated water for live vaccines</li>
              <li className="flex items-center gap-2">✅ Keep vaccines cold (2-8°C) until use</li>
              <li className="flex items-center gap-2">✅ Vaccinate early morning or late evening</li>
              <li className="flex items-center gap-2">✅ Record batch numbers & dates</li>
              <li className="flex items-center gap-2">✅ Follow withdrawal periods strictly</li>
            </ul>
          </div>
        </div>
      )}

      {/* Symptom Checker Tab */}
      {activeTab === 'symptoms' && (
        <div className="space-y-4 max-w-4xl mx-auto">
          {SYMPTOMS.map((item, i) => (
            <div
              key={i}
              className={`bg-white p-5 rounded-2xl border-l-4 transition-all hover:shadow-lg animate-fade-in-up ${severityColors[item.severity]}`}
              style={{ animationDelay: `${i * 0.05}s`, borderLeftWidth: '6px' }}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <h4 className="font-bold text-slate-900 text-sm">{item.sign}</h4>
                    <span className={`text-[10px] font-black px-2 py-1 rounded-full ${severityColors[item.severity].replace('bg-', 'bg-').replace('text-', 'text-').replace('border-', 'border-')}`}>
                      {item.severity}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 mb-2">
                    <strong>Likely Cause:</strong> {item.likely}
                  </p>
                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl">
                    <strong>Action:</strong> {item.action}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Emergency CTA */}
          <div className="mt-8 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-6 text-center text-white shadow-lg">
            <h4 className="text-xl font-black mb-2">🚨 Flock Emergency?</h4>
            <p className="text-red-100 mb-4 text-sm">Don't wait. Contact a vet immediately for high mortality or neurological signs.</p>
            <a
              href="mailto:hello@wanguku.co.ke?subject=Flock Emergency&body=Jambo Wanguku, I have a flock emergency. Please help!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-red-600 font-bold px-6 py-3 rounded-xl hover:bg-red-50 transition-colors shadow"
            >
              ✉️ Emergency Email Consult
            </a>
          </div>
        </div>
      )}
    </section>
  );
}