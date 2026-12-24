import React, { useContext } from 'react';
import QRContext from '../context/QRContext';
import { DESIGN_PRESETS } from '../utils/presets';
import MiniQRPreview from './MiniQRPreview';
import { IconSparkles, IconCheck } from './Icons';

function PresetsTab() {
  const { applyPreset, dotStyle, qrColor } = useContext(QRContext);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
          Curated Designer Themes ({DESIGN_PRESETS.length} Styles)
        </label>
        <p className="text-xs text-slate-500">
          Harmonious combinations of dot styles, eye contours, and color gradients. Click any card to apply.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3.5">
        {DESIGN_PRESETS.map((preset) => {
          const isActive = dotStyle === preset.settings.dotStyle && qrColor === preset.settings.qrColor;
          return (
            <button
              key={preset.id}
              onClick={() => applyPreset(preset.id)}
              className={`group relative p-3 rounded-2xl border text-center transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98] flex flex-col items-center ${
                isActive
                  ? 'bg-gradient-to-b from-amber-50 to-orange-50 border-orange-500 ring-2 ring-orange-500/30 shadow-md'
                  : 'bg-white hover:bg-slate-50/80 border-slate-200/90 hover:border-orange-300 shadow-xs'
              }`}
            >
              {/* Big Area Preview on Top */}
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-white p-2 border border-slate-200/80 flex items-center justify-center overflow-hidden shadow-2xs group-hover:shadow-xs transition-all">
                <MiniQRPreview preset={preset} size={112} />
              </div>

              {/* Name & Details Cleanly Below */}
              <div className="mt-2.5 w-full text-center">
                <div className="flex items-center justify-center gap-1">
                  <span className={`text-xs font-bold truncate ${
                    isActive ? 'text-orange-950 font-extrabold' : 'text-slate-900 group-hover:text-orange-600'
                  }`}>
                    {preset.name}
                  </span>
                  {isActive && <IconCheck className="w-3.5 h-3.5 text-orange-600 shrink-0" />}
                </div>

                <span className="text-[10px] font-semibold text-slate-400 block mt-0.5">
                  {preset.category}
                </span>

                <div className="mt-2 flex items-center justify-center gap-1 text-[11px] font-bold">
                  {isActive ? (
                    <span className="text-emerald-700">✓ Active</span>
                  ) : (
                    <span className="text-orange-600 group-hover:underline flex items-center gap-1">
                      <IconSparkles className="w-3 h-3 text-amber-500" /> Apply
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default PresetsTab;
