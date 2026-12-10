import React, { useState } from 'react';
import { TRANSLATIONS } from '../data/translations';

const QUESTIONS = [
  {
    id: 'respiratory',
    icon: '🫁',
    question: 'Are your birds gasping, sneezing, or making gurgling sounds?',
    details: 'Look for open-mouth breathing, nasal discharge, coughing, or rattling sounds.',
    yesWeight: { newcastle: 3, ib: 2, crd: 2, coryza: 1 }
  },
  {
    id: 'droppings',
    icon: '💩',
    question: 'Do you see blood, mucus, or unusual colors in droppings?',
    details: 'Blood = coccidiosis. White/yellow watery = Gumboro. Green = Newcastle.',
    yesWeight: { coccidiosis: 3, gumboro: 2, newcastle: 1 }
  },
  {
    id: 'huddling',
    icon: '🐣',
    question: 'Are birds huddling together even when heating is adequate?',
    details: 'Huddling = cold OR sickness. Check for drafts first, then illness.',
    yesWeight: { newcastle: 1, coccidiosis: 1, coryza: 1 }
  },
  {
    id: 'mortality',
    icon: '📈',
    question: 'Has mortality (deaths) increased suddenly in the last 24-48 hours?',
    details: 'Sudden spikes = acute disease (Newcastle, Gumboro). Gradual = chronic.',
    yesWeight: { newcastle: 3, gumboro: 2, coccidiosis: 1 }
  },
  {
    id: 'appetite',
    icon: '🍽️',
    question: 'Have birds stopped eating or drinking normally?',
    details: 'Feed/water refusal is a major red flag for systemic illness.',
    yesWeight: { newcastle: 2, coccidiosis: 2, coryza: 2, gumboro: 1 }
  },
  {
    id: 'appearance',
    icon: '👁️',
    question: 'Any swollen faces, closed eyes, or wart-like scabs on combs/wattles?',
    details: 'Swollen face = Coryza. Scabs = Fowl Pox. Closed eyes = severe respiratory.',
    yesWeight: { coryza: 3, fowlpox: 3, newcastle: 1 }
  }
];

const DIAGNOSES = {
  newcastle: {
    name: 'Newcastle Disease (Kidera)',
    severity: 'CRITICAL 🚨',
    color: 'red',
    icon: '🚨',
    description: 'Highly contagious viral disease. Can wipe out 100% of unvaccinated flock in 3 days.',
    immediate: [
      '🔴 ISOLATE sick birds IMMEDIATELY',
      '🔴 Call County Veterinary Officer NOW',
      '🔴 Burn/deep-bury dead birds',
      '🔴 Disinfect with Virkon S or similar'
    ],
    treatment: 'No cure. Supportive care: vitamins, electrolytes, antibiotics for secondary infections. Prevention via vaccination is key.',
    homeRemedies: [
      'Garlic + ginger crush in water (immune boost)',
      'Aloe vera gel in water (soothes gut)'
    ]
  },
  coccidiosis: {
    name: 'Coccidiosis (Kuhara Damu)',
    severity: 'HIGH 🩸',
    color: 'amber',
    icon: '⚠️',
    description: 'Parasitic infection from wet litter. Causes bloody diarrhea and rapid weight loss.',
    immediate: [
      '🟡 REPLACE ALL WET LITTER NOW',
      '🟡 Give anti-coccidial (Amprolium) TODAY',
      '🟡 Add Vitamin K to stop bleeding',
      '🟡 Improve ventilation & drainage'
    ],
    treatment: 'Amprolium 20% (Coccivet/Amproprol) in water for 5-7 days. Follow with probiotics.',
    homeRemedies: [
      'Crushed neem leaves in feed (mild)',
      'Aloe vera in water (supportive only)'
    ]
  },
  gumboro: {
    name: 'Gumboro / IBD',
    severity: 'HIGH 🦠',
    color: 'amber',
    icon: '⚠️',
    description: 'Viral disease attacking immune system. White watery diarrhea, trembling, death.',
    immediate: [
      '🟡 Isolate affected birds',
      '🟡 Supportive: Multivitamins + electrolytes',
      '🟡 Keep litter DRY',
      '🟡 Vaccinate remaining healthy birds if not done'
    ],
    treatment: 'No specific antiviral. Supportive care only. Vaccination prevention critical.',
    homeRemedies: [
      'Multivitamin stress pack in water',
      'Glucose/electrolyte solution'
    ]
  },
  coryza: {
    name: 'Infectious Coryza (Swollen Face)',
    severity: 'HIGH 😷',
    color: 'amber',
    icon: '⚠️',
    description: 'Bacterial respiratory disease. Severe facial swelling, foul discharge, drop in eggs.',
    immediate: [
      '🟡 QUARANTINE affected birds',
      '🟡 Wash eyes with warm saline',
      '🟡 Antibiotics: Tylosin or Erythromycin',
      '🟡 Improve ventilation, reduce ammonia'
    ],
    treatment: 'Tylosin tartrate (Tylan) in water 3-5 days. Or injectable antibiotics from vet.',
    homeRemedies: [
      'Onion/garlic juice in water (respiratory)',
      'Eucalyptus steam in coop'
    ]
  },
  ib: {
    name: 'Infectious Bronchitis',
    severity: 'MODERATE 🫁',
    color: 'blue',
    icon: 'ℹ️',
    description: 'Respiratory virus. Coughing, sneezing, drop in egg quality. Often secondary to Newcastle.',
    immediate: [
      '🔵 Supportive care only',
      '🔵 Keep warm, reduce stress',
      '🔵 Antibiotics for secondary infection'
    ],
    treatment: 'Supportive. Vaccinate layers at point of lay.',
    homeRemedies: ['Garlic/ginger in water', 'Warm environment']
  },
  crd: {
    name: 'Chronic Respiratory Disease (Mycoplasma)',
    severity: 'MODERATE 🫁',
    color: 'blue',
    icon: 'ℹ️',
    description: 'Bacterial-like organism. Chronic cough, slow growth, triggered by stress.',
    immediate: [
      '🔵 Reduce stressors (cold, ammonia, crowding)',
      '🔵 Tylosin or Tiamulin treatment'
    ],
    treatment: 'Long-term antibiotics. Management improvement essential.',
    homeRemedies: ['Improve ventilation', 'Apple cider vinegar in water']
  },
  fowlpox: {
    name: 'Fowl Pox (Vidonda)',
    severity: 'MODERATE 🦠',
    color: 'orange',
    icon: '🟠',
    description: 'Viral, mosquito-borne. Wart-like scabs on unfeathered areas. Slow spread.',
    immediate: [
      '🟠 Control mosquitoes (larvicide, nets)',
      '🟠 DO NOT pick scabs',
      '🟠 Iodine/glycerin on lesions',
      '🟠 Vaccinate unaffected birds (wing web)'
    ],
    treatment: 'Supportive. Scabs fall off in 2-4 weeks. Wet pox (mouth) needs vet.',
    homeRemedies: ['Iodine on scabs', 'Lemon+honey for mouth lesions']
  }
};

const severityOrder = { red: 0, amber: 1, orange: 2, blue: 3 };

export default function DiagnosticQuiz({ currentLang = 'EN' }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const handleAnswer = (questionId, val) => {
    setAnswers(prev => ({ ...prev, [questionId]: val }));
  };

  const goNext = () => {
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      calculateResult();
    }
  };

  const goPrev = () => {
    if (step > 0) setStep(step - 1);
  };

  const calculateResult = () => {
    const scores = {};
    QUESTIONS.forEach(q => {
      if (answers[q.id]) {
        Object.entries(q.yesWeight).forEach(([disease, weight]) => {
          scores[disease] = (scores[disease] || 0) + weight;
        });
      }
    });

    if (Object.keys(scores).length === 0) {
      setResult({ healthy: true });
      return;
    }

    // Sort by score, then by severity
    const sorted = Object.entries(scores)
      .sort((a, b) => {
        if (b[1] !== a[1]) return b[1] - a[1];
        return severityOrder[DIAGNOSES[a[0]]?.color] - severityOrder[DIAGNOSES[b[0]]?.color];
      });

    const topDiagnosis = sorted[0][0];
    const diagnosis = DIAGNOSES[topDiagnosis];
    setResult({ healthy: false, diagnosis, allScores: sorted });
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
  };

  const currentQ = QUESTIONS[step];
  const progress = ((step + 1) / QUESTIONS.length) * 100;

  if (result) {
    if (result.healthy) {
      return (
        <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-8 max-w-2xl mx-auto animate-fade-in text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-black text-emerald-900 mb-2">Flock Looks Healthy!</h3>
          <p className="text-emerald-700 mb-6">No major warning signs detected. Keep up the good management!</p>
          <div className="bg-white p-4 rounded-xl border border-emerald-100 text-sm text-emerald-800">
            <strong>✅ Continue:</strong> Daily observation, clean water, quality feed, biosecurity
          </div>
          <button onClick={reset} className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl transition-colors">
            Run Another Check
          </button>
        </div>
      );
    }

    const { diagnosis, allScores } = result;
    return (
      <div className="bg-white rounded-3xl shadow-xl border-2 border-2 overflow-hidden animate-fade-in max-w-3xl mx-auto">
        {/* Header */}
        <div className={`bg-gradient-to-r from-${diagnosis.color}-600 to-${diagnosis.color}-700 text-white p-6 md:p-8`}>
          <div className="flex items-start gap-4">
            <span className="text-4xl mt-1">{diagnosis.icon}</span>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest opacity-80">{diagnosis.severity}</span>
              <h3 className="text-2xl md:text-3xl font-black mt-1">{diagnosis.name}</h3>
            </div>
          </div>
          <p className="mt-3 text-${diagnosis.color}-100 text-sm md:text-base">{diagnosis.description}</p>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Immediate Actions */}
          <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
            <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">🚨 IMMEDIATE ACTIONS (Do Today)</h4>
            <ul className="space-y-2 text-sm text-red-800">
              {diagnosis.immediate.map((action, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">→</span>
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatment */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
            <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2">💊 Recommended Treatment</h4>
            <p className="text-sm text-blue-800">{diagnosis.treatment}</p>
          </div>

          {/* Home Remedies */}
          {diagnosis.homeRemedies.length > 0 && (
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
              <h4 className="font-bold text-amber-900 mb-3 flex items-center gap-2">🌿 Supportive Home Remedies</h4>
              <p className="text-xs text-amber-800 italic mb-2">Use alongside veterinary treatment, not as replacement.</p>
              <ul className="space-y-1 text-sm text-amber-800">
                {diagnosis.homeRemedies.map((remedy, i) => (
                  <li key={i} className="flex items-start gap-2">• {remedy}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Differential Diagnosis */}
          {allScores.length > 1 && (
            <details className="group">
              <summary className="cursor-pointer flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <span className="font-medium text-slate-700">🔍 Other Possibilities (Differential Diagnosis)</span>
                <span className="text-emerald-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="p-4 space-y-2">
                {allScores.slice(1, 4).map(([disease, score]) => {
                  const d = DIAGNOSES[disease];
                  return (
                    <div key={disease} className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{d.icon}</span>
                        <div>
                          <p className="font-bold text-slate-900">{d.name}</p>
                          <p className="text-xs text-slate-500">{d.severity}</p>
                        </div>
                      </div>
                      <span className="text-lg font-bold text-emerald-600">Score: {score}</span>
                    </div>
                  );
                })}
              </div>
            </details>
          )}

          {/* Emergency CTA */}
          {['red', 'amber'].includes(diagnosis.color) && (
            <a
              href={`mailto:hello@wanguku.co.ke?subject=Emergency Consult - ${encodeURIComponent(diagnosis.name)}&body=Jambo Wanguku, I suspect ${encodeURIComponent(diagnosis.name)} in my flock. Emergency help needed!`}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gradient-to-r from-red-600 to-red-700 text-white font-bold py-4 rounded-2xl text-center shadow-lg hover:shadow-red-500/30 transition-all"
            >
              ✉️ Emergency Consult by Email →
            </a>
          )}

          <button onClick={reset} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition-colors">
            Run New Diagnosis
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white p-6 md:p-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">🩺</span>
          <h3 className="text-2xl md:text-3xl font-black">Smart Health Diagnostic</h3>
        </div>
        <p className="text-emerald-100">Answer 6 questions. Get instant differential diagnosis with emergency protocols.</p>
      </div>

      {/* Progress */}
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-100">
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-slate-500 mt-1 text-center">Question {step + 1} of {QUESTIONS.length}</p>
      </div>

      <div className="p-6 md:p-8">
        {/* Question */}
        <div className="mb-8">
          <div className="flex items-start gap-4 mb-4">
            <span className="text-4xl mt-1">{currentQ.icon}</span>
            <div>
              <h4 className="text-xl md:text-2xl font-black text-slate-900">{currentQ.question}</h4>
              <p className="text-sm text-slate-500 mt-1">{currentQ.details}</p>
            </div>
          </div>

          {/* Yes/No Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => { handleAnswer(currentQ.id, true); goNext(); }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-5 px-6 rounded-2xl text-lg transition-all shadow-lg hover:shadow-emerald-500/30 flex flex-col items-center gap-2"
            >
              <span className="text-3xl">✅</span>
              <span>YES</span>
            </button>
            <button
              onClick={() => { handleAnswer(currentQ.id, false); goNext(); }}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-5 px-6 rounded-2xl text-lg transition-all border border-slate-200 flex flex-col items-center gap-2"
            >
              <span className="text-3xl">❌</span>
              <span>NO</span>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-4 border-t border-slate-100">
          <button
            onClick={goPrev}
            disabled={step === 0}
            className="px-6 py-3 text-slate-600 font-medium rounded-xl hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            ← Back
          </button>
          <div className="flex gap-2">
            {QUESTIONS.map((_, i) => (
              <button
                key={i}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === step ? 'bg-emerald-600 w-6' : 'bg-slate-300 hover:bg-slate-400'
                }`}
                disabled
              />
            ))}
          </div>
          <div className="w-24" /> {/* spacer */}
        </div>
      </div>
    </div>
  );
}