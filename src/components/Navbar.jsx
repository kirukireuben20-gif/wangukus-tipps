import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TRANSLATIONS } from '../data/translations';

const QUICK_LINKS = [
  { label: 'Broilers', href: '/breed/broiler', icon: '🍗' },
  { label: 'Layers', href: '/breed/layer', icon: '🥚' },
  { label: 'Kienyeji', href: '/breed/kienyeji', icon: '🐔' },
  { label: 'Kenbro', href: '/breed/kenbro', icon: '🌾' },
  { label: 'Sasso', href: '/breed/sasso', icon: '🔥' },
  { label: 'Brooding Tips', href: '/#daily', icon: '🌡️' },
  { label: 'Diseases', href: '/diseases', icon: '🚨' },
  { label: 'Calculator', href: '/#calculator', icon: '💰' }
];

export default function Navbar({ currentLang, setLanguage }) {
  const t = TRANSLATIONS[currentLang];
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchTerm.trim().toLowerCase();
    if (!term) return;

    if (term.includes('broiler')) navigate('/breed/broiler');
    else if (term.includes('layer') || term.includes('egg')) navigate('/breed/layer');
    else if (term.includes('kienyeji') || term.includes('indigenous')) navigate('/breed/kienyeji');
    else if (term.includes('kenbro')) navigate('/breed/kenbro');
    else if (term.includes('sasso')) navigate('/breed/sasso');
    else if (term.includes('brood') || term.includes('heat') || term.includes('chick')) {
      const el = document.getElementById('daily');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else navigate('/#daily');
    } else if (term.includes('feed') || term.includes('mix')) {
      const el = document.getElementById('formulator');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else navigate('/#formulator');
    } else if (term.includes('disease') || term.includes('sick') || term.includes('vaccin') || term.includes('vax')) {
      navigate('/diseases');
    } else if (term.includes('budget') || term.includes('cost') || term.includes('calc') || term.includes('price')) {
      const el = document.getElementById('calculator');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else navigate('/#calculator');
    } else {
      navigate('/#breeds');
    }
    setSearchTerm('');
    setIsSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 text-white shadow-lg backdrop-blur-md border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity shrink-0">
          <span className="text-2xl">🐔</span>
          <span className="font-black text-lg md:text-xl tracking-tight text-white">
            Wanguku's Tipps
          </span>
        </Link>

        {/* Search Bar - Desktop */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-4 relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search breeds, brooding, diseases, feeds..."
            className="w-full bg-slate-900 text-white placeholder-slate-500 text-xs rounded-full pl-9 pr-4 py-2 border border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
          />
          <span className="absolute left-3 top-2 text-slate-500 text-sm">🔍</span>
          {searchTerm && (
            <button
              type="submit"
              className="absolute right-2 top-1.5 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full hover:bg-emerald-500"
            >
              Go
            </button>
          )}
        </form>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Mobile Search Toggle */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white"
            aria-label="Search"
          >
            🔍
          </button>

          {/* Language Switcher */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
            {['EN', 'SW', 'SHENG'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                  currentLang === lang
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Search Bar Expand */}
      {isSearchOpen && (
        <div className="md:hidden px-4 pb-3 border-t border-slate-800 pt-2">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search breeds, brooding, diseases..."
              className="w-full bg-slate-900 text-white placeholder-slate-500 text-xs rounded-full pl-9 pr-4 py-2 border border-slate-700 focus:outline-none focus:border-emerald-500"
              autoFocus
            />
            <span className="absolute left-3 top-2 text-slate-500 text-sm">🔍</span>
          </form>
        </div>
      )}

      {/* Quick Access Bar */}
      <div className="bg-slate-900/80 border-t border-slate-800/60 px-4 py-1.5 overflow-x-auto no-scrollbar">
        <div className="max-w-6xl mx-auto flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold text-slate-500 shrink-0">Quick jump:</span>
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-xs text-slate-300 hover:text-emerald-400 whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-800/80 hover:bg-slate-800 transition-colors flex items-center gap-1 border border-slate-700/50"
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}