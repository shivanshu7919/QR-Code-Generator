import React, { useContext, useState, useRef } from 'react';
import QRContext from '../context/QRContext';
import { DESIGN_PRESETS } from '../utils/presets';
import MiniQRPreview from './MiniQRPreview';
import { IconCheck } from './Icons';

function DesignsGallery() {
  const { applyPreset, dotStyle, qrColor } = useContext(QRContext);
  const [filter, setFilter] = useState('all');
  const scrollContainerRef = useRef(null);

  const categories = [
    { id: 'all', label: `All Styles (${DESIGN_PRESETS.length})` },
    { id: 'Hand-Drawn', label: '✎ Hand-Drawn & Sketched' },
    { id: 'Vibrant', label: 'Vibrant' },
    { id: 'Warm Sun', label: 'Warm Sun' },
    { id: 'Fresh Green', label: 'Fresh Green' },
    { id: 'Ocean Blue', label: 'Ocean Blue' },
    { id: 'Minimal', label: 'Minimal' },
  ];

  const filteredPresets = filter === 'all'
    ? DESIGN_PRESETS
    : DESIGN_PRESETS.filter((p) => p.category === filter);

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -280 : 280;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-xs space-y-4">
      {/* Header with Title and Scroll Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-blue-500" />
            <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
              Featured Design Styles <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">{DESIGN_PRESETS.length} Styles</span>
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Click any design preview to instantly apply its colors, patterns, and corner eye styles
          </p>
        </div>

        {/* Scroll Arrows */}
        <div className="flex items-center gap-1.5 self-end sm:self-auto">
          <button
            type="button"
            onClick={() => handleScroll('left')}
            title="Scroll left"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors cursor-pointer text-sm font-bold active:scale-95 shadow-2xs"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => handleScroll('right')}
            title="Scroll right"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors cursor-pointer text-sm font-bold active:scale-95 shadow-2xs"
          >
            ›
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilter(c.id)}
            className={`text-xs font-semibold px-3 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap ${
              filter === c.id
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs font-bold'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Big Visual Preview Shelf (Vertical Card: Big Preview on Top, Name Below) */}
      <div
        ref={scrollContainerRef}
        className="flex items-stretch gap-3 overflow-x-auto pb-2 pt-1 scroll-smooth"
      >
        {filteredPresets.map((preset) => {
          const isActive = dotStyle === preset.settings.dotStyle && qrColor === preset.settings.qrColor;
          return (
            <button
              key={preset.id}
              onClick={() => applyPreset(preset.id)}
              className={`group shrink-0 flex flex-col items-center p-3 rounded-2xl border text-center transition-all cursor-pointer hover:scale-[1.03] active:scale-[0.98] w-[124px] sm:w-[136px] ${
                isActive
                  ? 'bg-gradient-to-b from-amber-50 to-orange-50/80 border-orange-500 ring-2 ring-orange-500/30 shadow-md'
                  : 'bg-slate-50/50 hover:bg-white border-slate-200/90 hover:border-orange-300 hover:shadow-xs'
              }`}
            >
              {/* Big Area Preview on Top */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white p-1.5 border border-slate-200/80 flex items-center justify-center overflow-hidden shadow-2xs group-hover:shadow-xs transition-all">
                <MiniQRPreview preset={preset} size={96} />
              </div>

              {/* Name & Details Cleanly Below */}
              <div className="mt-2.5 w-full flex flex-col items-center">
                <div className="flex items-center justify-center gap-1 w-full">
                  <span className={`text-xs font-bold truncate max-w-full block ${
                    isActive ? 'text-orange-950 font-extrabold' : 'text-slate-800 group-hover:text-orange-600'
                  }`}>
                    {preset.name}
                  </span>
                  {isActive && <IconCheck className="w-3.5 h-3.5 text-orange-600 shrink-0" />}
                </div>
                <span className="text-[10px] text-slate-400 font-medium truncate block mt-0.5">
                  {preset.category}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default DesignsGallery;
