import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from '../data/translations';

const MARKET_ITEMS = [
  { icon: '🥚', label: 'Nairobi Egg Tray (30 pcs)', basePrice: 450, unit: 'KES', trend: 'stable' },
  { icon: '🐔', label: 'Live Broiler (1.5-2kg)', basePrice: 500, unit: 'KES/kg', trend: 'up' },
  { icon: '🐓', label: 'Kienyeji Mature (2-3kg)', basePrice: 1100, unit: 'KES/kg', trend: 'up' },
  { icon: '🌽', label: 'Maize Germ 50kg', basePrice: 2800, unit: 'KES/bag', trend: 'down' },
  { icon: '🥣', label: 'Chick Mash 50kg', basePrice: 3200, unit: 'KES/bag', trend: 'stable' },
  { icon: '🌾', label: 'Layers Mash 50kg', basePrice: 3100, unit: 'KES/bag', trend: 'stable' },
  { icon: '🪵', label: 'Wood Shavings (Bale)', basePrice: 250, unit: 'KES/bale', trend: 'up' },
  { icon: '🔥', label: 'Charcoal 50kg', basePrice: 2200, unit: 'KES/bag', trend: 'stable' }
];

export default function MarketTicker({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];
  const [prices, setPrices] = useState(() =>
    MARKET_ITEMS.map(item => ({
      ...item,
      currentPrice: item.basePrice + Math.floor(Math.random() * 50) - 25
    }))
  );
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => prev.map(item => {
        const change = Math.floor(Math.random() * 30) - 15;
        const newPrice = Math.max(100, item.currentPrice + change);
        return { ...item, currentPrice: newPrice };
      }));
      setLastUpdate(new Date());
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const getTrendIcon = (item) => {
    if (item.currentPrice > item.basePrice) return { icon: '📈', color: 'text-emerald-500', label: 'Up' };
    if (item.currentPrice < item.basePrice) return { icon: '📉', color: 'text-red-500', label: 'Down' };
    return { icon: '➡️', color: 'text-amber-500', label: 'Stable' };
  };

  return (
    <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-emerald-100 py-3 px-4 border-b border-emerald-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-2">
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="bg-emerald-600 text-white px-2 py-1 rounded text-[10px] font-bold animate-pulse flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              LIVE MARKET
            </span>
            <span className="text-xs font-bold text-emerald-300">🇰🇪 Kenya Wholesale Prices</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-emerald-400">
            <span>Updated: {lastUpdate.toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit' })}</span>
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          </div>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-6 whitespace-nowrap min-w-max pb-2" role="marquee" aria-label="Market prices">
            {prices.map((item, index) => {
              const trend = getTrendIcon(item);
              const changePct = (((item.currentPrice - item.basePrice) / item.basePrice) * 100).toFixed(1);
              return (
                <div
                  key={index}
                  className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-emerald-900/50 rounded-xl border border-emerald-800/50 shadow-sm transition-all hover:shadow-emerald-500/10 hover:border-emerald-600/50"
                >
                  <span className="text-base">{item.icon}</span>
                  <span className="text-xs font-medium text-emerald-200 hidden sm:inline">{item.label}</span>
                  <span className="text-sm font-black text-white">
                    {item.currentPrice.toLocaleString()} {item.unit}
                  </span>
                  <span className={`${trend.color} text-[10px] font-bold flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-900/50`}>
                    {trend.icon} {trend.label}
                    {changePct !== '0.0' && (
                      <span className="text-[9px]">({changePct > 0 ? '+' : ''}{changePct}%)</span>
                    )}
                  </span>
                </div>
              );
            })}
            {/* Duplicate for seamless marquee effect */}
            {prices.map((item, index) => {
              const trend = getTrendIcon(item);
              const changePct = (((item.currentPrice - item.basePrice) / item.basePrice) * 100).toFixed(1);
              return (
                <div
                  key={`dup-${index}`}
                  className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-emerald-900/50 rounded-xl border border-emerald-800/50 shadow-sm"
                >
                  <span className="text-base">{item.icon}</span>
                  <span className="text-xs font-medium text-emerald-200 hidden sm:inline">{item.label}</span>
                  <span className="text-sm font-black text-white">
                    {item.currentPrice.toLocaleString()} {item.unit}
                  </span>
                  <span className={`${trend.color} text-[10px] font-bold flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-900/50`}>
                    {trend.icon} {trend.label}
                    {changePct !== '0.0' && (
                      <span className="text-[9px]">({changePct > 0 ? '+' : ''}{changePct}%)</span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}