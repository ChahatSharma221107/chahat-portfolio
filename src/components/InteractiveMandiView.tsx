import React, { useState } from 'react';
import { TrendingUp, MapPin, Calendar, Database, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { sound } from '../utils/sound';

export const InteractiveMandiView: React.FC = () => {
  const [selectedCommodity, setSelectedCommodity] = useState('Tomato');

  const commoditiesData: Record<
    string,
    {
      state: string;
      district: string;
      market: string;
      minPrice: number;
      modalPrice: number;
      maxPrice: number;
      unit: string;
      trend: 'up' | 'down';
      trendPercent: string;
      points: number[];
      advisory: string;
    }
  > = {
    Tomato: {
      state: 'Andhra Pradesh',
      district: 'Chittoor',
      market: 'Madanapalle Mandi',
      minPrice: 1850,
      modalPrice: 2400,
      maxPrice: 2950,
      unit: '₹ / Quintal',
      trend: 'up',
      trendPercent: '+12.4%',
      points: [1900, 2050, 2150, 2100, 2300, 2400],
      advisory: 'Strong regional demand detected. Modal price trending upward over 7-day rolling average.',
    },
    Onion: {
      state: 'Maharashtra',
      district: 'Nashik',
      market: 'Lasalgaon Mandi',
      minPrice: 1600,
      modalPrice: 2100,
      maxPrice: 2500,
      unit: '₹ / Quintal',
      trend: 'down',
      trendPercent: '-4.8%',
      points: [2350, 2300, 2220, 2180, 2120, 2100],
      advisory: 'Supply arrivals stabilizing. Holding stock in regional cold stores recommended.',
    },
    Wheat: {
      state: 'Punjab',
      district: 'Ludhiana',
      market: 'Khanna Mandi',
      minPrice: 2275,
      modalPrice: 2350,
      maxPrice: 2420,
      unit: '₹ / Quintal',
      trend: 'up',
      trendPercent: '+2.1%',
      points: [2280, 2290, 2310, 2320, 2340, 2350],
      advisory: 'Steady procurement volumes near MSP. Minimal price volatility observed.',
    },
    Cotton: {
      state: 'Gujarat',
      district: 'Rajkot',
      market: 'Rajkot APMC',
      minPrice: 6800,
      modalPrice: 7350,
      maxPrice: 7900,
      unit: '₹ / Quintal',
      trend: 'up',
      trendPercent: '+5.6%',
      points: [6950, 7020, 7150, 7200, 7300, 7350],
      advisory: 'Export inquiries boosting modal valuations across regional APMC terminals.',
    },
  };

  const current = commoditiesData[selectedCommodity];

  return (
    <div className="bg-dark-900/90 border border-slate-800 rounded-xl p-4 sm:p-5 backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-amber-400" />
          <span className="font-mono text-xs font-semibold tracking-wider text-amber-300">
            MANDIMITRA // COMMODITY VALUATION INTELLIGENCE
          </span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/30">
            Kaggle 2026 Ingestion
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
          <span>DAILY APMC SYNC</span>
        </div>
      </div>

      {/* Commodity Selector Buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        {Object.keys(commoditiesData).map((crop) => (
          <button
            key={crop}
            onClick={() => {
              sound.playClick();
              setSelectedCommodity(crop);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              selectedCommodity === crop
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm font-semibold'
                : 'bg-dark-800/80 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            {crop}
          </button>
        ))}
      </div>

      {/* Market Location Details */}
      <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-3 bg-dark-950/60 px-3 py-1.5 rounded border border-slate-800">
        <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
        <span>
          {current.market} ({current.district}, {current.state})
        </span>
      </div>

      {/* Prices Grid */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <div className="p-3 rounded-lg bg-dark-950/80 border border-slate-800 font-mono">
          <div className="text-[10px] text-slate-400">MIN PRICE</div>
          <div className="text-sm sm:text-base font-bold text-slate-200 mt-0.5">
            ₹{current.minPrice.toLocaleString()}
          </div>
          <div className="text-[9px] text-slate-500">{current.unit}</div>
        </div>

        <div className="p-3 rounded-lg bg-dark-950/80 border border-amber-500/30 font-mono relative overflow-hidden">
          <div className="text-[10px] text-amber-400 font-semibold">MODAL PRICE</div>
          <div className="text-base sm:text-lg font-bold text-amber-300 mt-0.5 flex items-center gap-1">
            ₹{current.modalPrice.toLocaleString()}
            {current.trend === 'up' ? (
              <ArrowUpRight className="w-4 h-4 text-emerald-400 inline" />
            ) : (
              <ArrowDownRight className="w-4 h-4 text-rose-400 inline" />
            )}
          </div>
          <div className="text-[9px] text-slate-400">{current.trendPercent} rolling 7d</div>
        </div>

        <div className="p-3 rounded-lg bg-dark-950/80 border border-slate-800 font-mono">
          <div className="text-[10px] text-slate-400">MAX PRICE</div>
          <div className="text-sm sm:text-base font-bold text-slate-200 mt-0.5">
            ₹{current.maxPrice.toLocaleString()}
          </div>
          <div className="text-[9px] text-slate-500">{current.unit}</div>
        </div>
      </div>

      {/* Sparkline Price Trend Chart */}
      <div className="p-3 rounded-lg bg-dark-950 border border-slate-800 mb-3">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
          <span className="flex items-center gap-1 text-slate-300">
            <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
            7-DAY MODAL PRICE TRAJECTORY
          </span>
          <span className="text-[10px] text-slate-500">Price Spread: ₹{current.maxPrice - current.minPrice}</span>
        </div>
        <div className="h-16 w-full flex items-end gap-2 pt-2 px-1">
          {current.points.map((val, idx) => {
            const minV = Math.min(...current.points) * 0.96;
            const maxV = Math.max(...current.points) * 1.04;
            const heightPct = Math.max(15, ((val - minV) / (maxV - minV)) * 100);
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative">
                <div
                  className="w-full rounded-t bg-gradient-to-t from-cyan-600/30 to-cyan-400/80 group-hover:to-amber-400 transition-all duration-300"
                  style={{ height: `${heightPct}%` }}
                />
                <span className="text-[8px] font-mono text-slate-500 group-hover:text-white">
                  D{idx + 1}
                </span>
                {/* Tooltip */}
                <div className="absolute -top-7 opacity-0 group-hover:opacity-100 transition-opacity bg-dark-900 border border-slate-700 text-[9px] font-mono px-1 py-0.5 rounded text-white whitespace-nowrap pointer-events-none z-10">
                  ₹{val}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Advisory Note */}
      <div className="p-2.5 rounded bg-dark-950/60 border border-slate-800 text-xs font-mono text-slate-300 flex items-start gap-2">
        <span className="text-amber-400 font-bold shrink-0">ADVISORY:</span>
        <span className="text-slate-300 text-[11px]">{current.advisory}</span>
      </div>
    </div>
  );
};
