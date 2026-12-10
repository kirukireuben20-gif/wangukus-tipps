import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const DISEASES_DATABASE = {
  newcastle: {
    name: 'Newcastle Disease (Kidera)',
    category: 'Viral Infection',
    tagline: 'Highly contagious viral disease affecting respiratory, nervous, and digestive systems.',
    gallery: [
      '/images/diseases/newcastle.jpg',
      '/images/diseases/newcastle-3.jpg'
    ],
    causes: 'Paramyxovirus spread through air, infected droppings, feathers, footwear, and wild birds.',
    spread: 'Extremely fast airborne transmission. Can wipe out 100% of an unvaccinated flock in 3 days.',
    signs: [
      'Twisted necks (torticollis) and paralyzed wings',
      'Greenish or watery white diarrhea',
      'Gasping for air, coughing, and gurgling sounds',
      'Sudden drop in egg production with soft-shelled eggs'
    ],
    immediateActions: [
      'Strict quarantine: Isolate sick birds immediately to prevent whole-flock contamination.',
      'Disinfect coops daily with strong antiviral disinfectants (e.g., Virkon S).',
      'Burn or deep-bury dead carcasses immediately.'
    ],
    homeRemedies: [
      '🔥 Garlic & Ginger Crush: Crush raw garlic and ginger into drinking water to boost natural immunity and clear airways.',
      '🌿 Aloe Vera Extract: Mix fresh aloe vera gel into water to soothe the digestive tract and reduce internal inflammation.'
    ],
    agrovetMeds: [
      { name: 'Newcastle Lasota / Clone Vaccine', price: 'KES 350 - 500 (per 100 doses)' },
      { name: 'Multivitamin & Electrolytes (Anti-stress)', price: 'KES 250 (100g sachet)' },
      { name: 'Broad-spectrum Antibiotic (Prevent secondary infections)', price: 'KES 600' }
    ]
  },
  coccidiosis: {
    name: 'Coccidiosis (Kuhara Damu)',
    category: 'Parasitic Infection',
    tagline: 'Caused by microscopic protozoa (Eimeria) that attack the intestinal lining.',
    gallery: [
      '/images/diseases/coccidiosis.jpg',
      '/images/diseases/coccidiosis-2.jpg',
      '/images/diseases/coccidiosis-3.jpg'
    ],
    causes: 'Warmth, moisture, and poor ventilation in wood shaving litter creating a breeding ground for parasites.',
    spread: 'Ingesting parasite oocysts from wet litter, contaminated feed, or soil.',
    signs: [
      'Distinct blood-stained or mucous-heavy droppings',
      'Ruffled feathers, humped posture, and closed eyes',
      'Pale shanks and severe huddling'
    ],
    immediateActions: [
      '🚨 IMMEDIATE ACTION: Remove all wet wood shavings and replace with completely dry litter.',
      'Administer anti-coccidial medication instantly—delaying by 24 hours can cause heavy flock mortality.'
    ],
    homeRemedies: [
      '🌿 Crushed Neem & Aloe Vera: Can provide mild relief, but severe Coccidiosis requires immediate agrovet intervention.'
    ],
    agrovetMeds: [
      { name: 'Amprolium 20% Powder (e.g. Coccivet / Amproprol)', price: 'KES 550 (100g)' },
      { name: 'Vitamin K Supplement (Stops bleeding)', price: 'KES 300' }
    ]
  },
  fowlpox: {
    name: 'Fowl Pox (Vidonda vya Kuku)',
    category: 'Viral Infection',
    tagline: 'Slow-spreading viral disease causing wart-like scabs on unfeathered skin and inside the mouth.',
    gallery: [
      '/images/diseases/fowlpox.jpg',
      '/images/diseases/fowlpox-2.jpg',
      '/images/diseases/fowlpox-3.jpg'
    ],
    causes: 'Avipoxvirus transmitted primarily through mosquito bites or direct contact through skin scratches.',
    spread: 'Spreads slowly in flocks, especially during the rainy or mosquito-heavy seasons.',
    signs: [
      'Dark, wart-like scabs or bumps on comb, wattles, and around eyes',
      'Canker (yellowish cheesy plaques) inside the mouth and throat (Wet Pox)',
      'Difficulty eating or breathing if plaques block the windpipe',
      'Drop in egg production'
    ],
    immediateActions: [
      'Control mosquitoes in and around the poultry house using safe larvicides or clearing stagnant water.',
      'Do not pick or pull off active scabs (causes bleeding and spreads virus); apply iodine or glycerin instead.'
    ],
    homeRemedies: [
      '🟡 Iodine & Glycerin Mix: Paint the scabs with iodine or a mixture of iodine and glycerin to dry them out safely.',
      '🌿 Lemon juice & Honey: Apply inside the mouth for wet pox to soothe sores and clear throat plaques.'
    ],
    agrovetMeds: [
      { name: 'Fowl Pox Vaccine (Wing-web method)', price: 'KES 400 (100 doses)' },
      { name: 'Vitamin A & Multivitamin Supplements', price: 'KES 300' }
    ]
  },
  coryza: {
    name: 'Infectious Coryza (Swollen Face)',
    category: 'Bacterial Respiratory Disease',
    tagline: 'An acute respiratory infection causing severe facial swelling and foul discharge around the eyes.',
    gallery: [
      '/images/diseases/coryza.jpg',
      '/images/diseases/coryza-2.jpg',
      '/images/diseases/coryza-3.jpg'
    ],
    causes: 'Avibacterium paragallinarum bacteria spread via contaminated drinking water and direct bird contact.',
    spread: 'Spreads rapidly through sneezing droplets in damp, overcrowded, or poorly ventilated coops.',
    signs: [
      'Swelling around the face, eyes, and wattles (often sealing eyes shut)',
      'Foul-smelling, sticky yellow discharge from nostrils and eyes',
      'Gasping, breathing with open beak, and reduced feed intake',
      'Sharp drop in egg production'
    ],
    immediateActions: [
      'Quarantine infected birds immediately away from the rest of the flock.',
      'Wash swollen eyes gently with warm salted water to remove crusts so they can see and eat.',
      'Improve coop ventilation instantly and eliminate ammonia buildup.'
    ],
    homeRemedies: [
      '🧄 Onion & Garlic Juice: Blend onions and garlic with warm water, strain, and administer in drinking water to clear respiratory passages.',
      '🌿 Eucalyptus or Mint Steam: Hang crushed eucalyptus leaves in the coop to help birds breathe easier.'
    ],
    agrovetMeds: [
      { name: 'Tylosin Tartrate Soluble Powder (e.g., Tylan)', price: 'KES 850 (100g)' },
      { name: 'Erythromycin or Doxycycline Antibiotics', price: 'KES 600' }
    ]
  }
};

export default function DiseaseDetailPage() {
  const { diseaseId } = useParams();
  const disease = DISEASES_DATABASE[diseaseId] || DISEASES_DATABASE['newcastle'];
  const [activePhoto, setActivePhoto] = useState(0);

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center border-b border-slate-800">
        <Link to="/diseases" className="text-emerald-400 font-bold hover:underline flex items-center gap-2">
          ← Back to Disease Library
        </Link>
        <span className="text-xs bg-red-950 text-red-300 px-3 py-1 rounded-full border border-red-800">
          Clinical Masterclass
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* LEFT: Multi-Photo Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="w-full h-80 md:h-[450px] rounded-3xl overflow-hidden shadow-2xl bg-black border border-slate-800 relative">
            <img
              src={disease.gallery[activePhoto]}
              alt={disease.name}
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=800&q=80';
              }}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-700 text-xs text-slate-300">
              📸 Actual Field Infection Photo ({activePhoto + 1} of {disease.gallery.length})
            </div>
          </div>
          
          {/* Thumbnail switcher for multiple photos */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {disease.gallery.map((photo, idx) => (
              <button
                key={idx}
                onClick={() => setActivePhoto(idx)}
                className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                  activePhoto === idx ? 'border-emerald-500 scale-105 shadow-lg' : 'border-slate-800 opacity-60 hover:opacity-100'
                }`}
              >
                <img 
                  src={photo} 
                  alt="" 
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=200&q=80'; }}
                  className="w-full h-full object-cover" 
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: Clinical Information */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-red-400 bg-red-950/50 px-3 py-1 rounded-full border border-red-900">
              {disease.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-black mt-3 text-white">{disease.name}</h1>
            <p className="text-slate-400 text-sm mt-2 leading-relaxed">{disease.tagline}</p>
          </div>

          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4 text-xs md:text-sm">
            <div>
              <h4 className="font-bold text-amber-400 mb-1">🔍 Causes & Transmission</h4>
              <p className="text-slate-300">{disease.causes}</p>
              <p className="text-slate-400 mt-1 italic">{disease.spread}</p>
            </div>

            <div>
              <h4 className="font-bold text-red-400 mb-2">⚠️ Visual Symptoms & Signs</h4>
              <ul className="list-disc list-inside space-y-1 text-slate-300">
                {disease.signs.map((sign, i) => (
                  <li key={i}>{sign}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-emerald-400 mb-2">🚨 Immediate Emergency Actions</h4>
              <ul className="list-disc list-inside space-y-1 text-emerald-100">
                {disease.immediateActions.map((act, i) => (
                  <li key={i}>{act}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-amber-300 mb-2">🌿 Kenyan Home Remedies (Organic Backup)</h4>
              <ul className="space-y-2 text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
                {disease.homeRemedies.map((rem, i) => (
                  <li key={i}>{rem}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-blue-400 mb-2">💊 Recommended Agrovet Medications & Prices</h4>
              <div className="space-y-2">
                {disease.agrovetMeds.map((med, i) => (
                  <div key={i} className="flex justify-between items-center bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs">
                    <span className="text-slate-200 font-medium">{med.name}</span>
                    <span className="text-emerald-400 font-bold">{med.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <a
            href={`mailto:hello@wanguku.co.ke?subject=Consult about ${encodeURIComponent(disease.name)}&body=Jambo Wanguku, my birds are showing signs of ${encodeURIComponent(disease.name)}. Please help!`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-2xl text-center block shadow-lg transition-all"
          >
            ✉️ Consult Wanguku by Email regarding {disease.name}
          </a>
        </div>
      </div>
    </div>
  );
}