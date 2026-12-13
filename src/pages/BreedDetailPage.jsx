import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { speakText } from '../utils/audioReader';
import { TRANSLATIONS } from '../data/translations';
import { CONFIG } from '../data/config';

const BREEDS_DATABASE = {
  kenbro: {
    name: 'Kenbro',
    tagline: 'The ultimate dual-purpose champion for Kenyan backyard and semi-intensive farming.',
    maturity: '3 - 4.5 months',
    targetWeight: '1.5kg - 2.5kg',
    feedingTable: [
      { stage: 'Week 1 - 4', feed: 'Chick Mash', consumption: '1kg/chick' },
      { stage: 'Week 5 - 10', feed: 'Growers Mash', consumption: '4kg/bird' },
      { stage: 'Week 11+', feed: 'Layers Mash', consumption: '130g daily' }
    ],
    vaxTable: [
      { age: 'Day 7', vaccine: 'Newcastle', method: 'Eye drop' },
      { age: 'Day 14', vaccine: 'Gumboro', method: 'Water' }
    ],
    gallery: ['/images/breeds/kenbro.jpg', '/images/breeds/kenbro-2.jpg', '/images/breeds/kenbro-3.jpg', '/images/breeds/kenbro-4.jpg', '/images/breeds/kenbro-5.jpg', '/images/breeds/kenbro-6.jpg'],
    housing: 'Well-ventilated coop with perches. Allow 2 sq ft per bird.',
    proTips: 'Kenbro scavenges very well! Save on feed costs by letting them out in the afternoon.'
  },
  sasso: {
    name: 'Sasso',
    tagline: 'Heavy-built French breed renowned for rapid growth and extreme heat tolerance.',
    maturity: '3 - 4 months',
    targetWeight: '2.0kg - 2.8kg',
    feedingTable: [
      { stage: 'Week 1 - 3', feed: 'Starter Crumbs', consumption: '800g/chick' },
      { stage: 'Week 4 - 12', feed: 'Growers Mash', consumption: '3.5kg/bird' }
    ],
    vaxTable: [
      { age: 'Day 7', vaccine: 'Newcastle', method: 'Eye drop' },
      { age: 'Day 14', vaccine: 'Gumboro', method: 'Water' }
    ],
    gallery: ['/images/breeds/sasso.jpg', '/images/breeds/sasso-2.jpg', '/images/breeds/sasso-3.jpg', '/images/breeds/sasso-4.jpg', '/images/breeds/sasso-5.jpg', '/images/breeds/sasso-6.jpg'],
    housing: 'Thrives in warm lowlands. Ensure shaded outdoor runs.',
    proTips: 'Sasso birds are aggressive eaters. Use anti-spill troughs.'
  },
  broiler: {
    name: 'Broiler',
    tagline: 'Speed king of meat. Ready in 5-6 weeks.',
    maturity: '5 - 6 weeks',
    targetWeight: '2.2kg - 2.8kg',
    feedingTable: [{ stage: 'Wk 1-3', feed: 'Starter', consumption: 'Rapid growth' }, { stage: 'Wk 4-6', feed: 'Finisher', consumption: 'Weight gain' }],
    vaxTable: [{ age: 'Day 7', vaccine: 'Newcastle', method: 'Eye drop' }],
    gallery: ['/images/breeds/broiler.jpg', '/images/breeds/broiler-2.jpg', '/images/breeds/broiler-3.jpg', '/images/breeds/broiler-4.jpg', '/images/breeds/broiler-5.jpg', '/images/breeds/broiler-6.jpg'],
    housing: 'Indoor deep litter. Zero drafts.',
    proTips: 'Change wood shavings immediately if they get damp.'
  },
  layer: {
    name: 'Layer',
    tagline: 'Daily cash-flow machine. 300+ eggs per year.',
    maturity: '18-20 weeks',
    targetWeight: '1.8kg - 2.1kg',
    feedingTable: [{ stage: 'Wk 1-8', feed: 'Chick Mash', consumption: 'Starter' }, { stage: 'Wk 19+', feed: 'Layers Mash', consumption: 'High Calcium' }],
    vaxTable: [{ age: 'Day 7', vaccine: 'Newcastle', method: 'Eye drop' }, { age: 'Wk 16', vaccine: 'Booster', method: 'Injection' }],
    gallery: ['/images/breeds/layer.jpg', '/images/breeds/layer-2.jpg', '/images/breeds/layer-3.jpg', '/images/breeds/layer-4.jpg', '/images/breeds/layer-5.jpg', '/images/breeds/layer-6.jpg'],
    housing: 'Secure coop with nesting boxes (1 box for 5 hens).',
    proTips: 'Never run out of water. Even 4 hours without water stops eggs!'
  }
};

export default function BreedDetailPage({ currentLang }) {
  const { breedId } = useParams();
  const t = TRANSLATIONS[currentLang];
  const breed = BREEDS_DATABASE[breedId] || BREEDS_DATABASE['kenbro'];
  const [activePhoto, setActivePhoto] = useState(0);
  const [activeTab, setActiveTab] = useState('feeding');

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20 farm-bg-pattern">
      <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center border-b border-slate-800">
        <Link to="/" className="text-emerald-400 font-bold hover:underline flex items-center gap-2">← {t.backHome}</Link>
        <button onClick={() => speakText(`${breed.name}. ${breed.proTips}`)} className="bg-emerald-900 text-emerald-200 text-xs font-extrabold px-4 py-2 rounded-xl border border-emerald-700 flex items-center gap-2 shadow"><span>🔊</span> {t.listenAudio}</button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-4">
          <div className="w-full h-80 md:h-[420px] rounded-3xl overflow-hidden shadow-2xl bg-black border border-slate-800">
            <img src={breed.gallery[activePhoto]} alt={breed.name} className="w-full h-full object-cover transition-all duration-500" />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {breed.gallery.map((photo, idx) => (
              <button key={idx} onClick={() => setActivePhoto(idx)} className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${activePhoto === idx ? 'border-emerald-500 scale-105' : 'border-slate-800 opacity-60'}`}><img src={photo} alt="" className="w-full h-full object-cover" /></button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <h1 className="text-4xl font-black text-white">{breed.name}</h1>
          <p className="text-slate-400 text-sm">{breed.tagline}</p>
          
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="flex bg-slate-950">
              <button onClick={() => setActiveTab('feeding')} className={`flex-1 py-3 text-[10px] font-black uppercase ${activeTab === 'feeding' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}>{t.feedingTab}</button>
              <button onClick={() => setActiveTab('vax')} className={`flex-1 py-3 text-[10px] font-black uppercase ${activeTab === 'vax' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}>{t.vaxTab}</button>
              <button onClick={() => setActiveTab('housing')} className={`flex-1 py-3 text-[10px] font-black uppercase ${activeTab === 'housing' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}>{t.housingTab}</button>
            </div>
            <div className="p-5 text-xs">
              {activeTab === 'feeding' && breed.feedingTable.map((row, i) => (
                <div key={i} className="flex justify-between p-3 bg-slate-950 mb-2 rounded-xl border border-slate-800"><span className="text-amber-400 font-bold">{row.stage}</span><span className="text-emerald-400">{row.consumption}</span></div>
              ))}
              {activeTab === 'vax' && breed.vaxTable.map((row, i) => (
                <div key={i} className="flex justify-between p-3 bg-slate-950 mb-2 rounded-xl border border-slate-800"><span className="text-white font-bold">{row.vaccine}</span><span className="text-amber-400">{row.age}</span></div>
              ))}
              {activeTab === 'housing' && <div className="p-2 text-slate-300">{breed.housing} <div className="mt-4 p-3 bg-emerald-950/40 rounded-xl border border-emerald-900 text-emerald-200">Tip: {breed.proTips}</div></div>}
            </div>
          </div>

          <a href={`mailto:hello@wanguku.co.ke?subject=Order ${breed.name}`} target="_blank" rel="noopener noreferrer" className="w-full bg-emerald-600 text-white font-black py-4 rounded-2xl text-center block shadow-2xl">💬 {t.orderWhatsApp}</a>
        </div>
      </div>
    </div>
  );
}