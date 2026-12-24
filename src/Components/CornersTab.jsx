import React, { useContext } from 'react';
import QRContext from '../context/QRContext';
import { IconCheck } from './Icons';

const CORNER_SQUARE_STYLES = [
  { id: 'extra-rounded', name: 'Extra Rounded', desc: 'Smooth curved outer frame' },
  { id: 'dot', name: 'Circle Dot', desc: 'Circular outer ring' },
  { id: 'square', name: 'Square', desc: 'Classic square outer frame' },
  { id: 'classy', name: 'Classy', desc: 'Geometric angular ring' },
];

const CORNER_DOT_STYLES = [
  { id: 'dot', name: 'Circle Dot', desc: 'Circular pupil' },
  { id: 'square', name: 'Square', desc: 'Classic square pupil' },
];

const POPULAR_COLORS = [
  '#0284c7', // Sky Blue
  '#2563eb', // Royal Blue
  '#16a34a', // Forest Green
  '#10b981', // Emerald Green
  '#f59e0b', // Sunshine Yellow
  '#ea580c', // Vivid Orange
  '#0f172a', // Charcoal
  '#ffffff', // White
];

function CornersTab() {
  const {
    customCornerColors,
    setCustomCornerColors,
    cornerSquareStyle,
    setCornerSquareStyle,
    cornerSquareColor,
    setCornerSquareColor,
    cornerDotStyle,
    setCornerDotStyle,
    cornerDotColor,
    setCornerDotColor,
  } = useContext(QRContext);

  return (
    <div className="space-y-6">
      {/* 1. Corner Square (Outer Ring) Style */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Corner Eye Outer Frame Style
        </label>
        <div className="grid grid-cols-2 gap-2">
          {CORNER_SQUARE_STYLES.map((c) => {
            const isSelected = cornerSquareStyle === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setCornerSquareStyle(c.id)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-orange-500 text-orange-950 font-bold shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{c.name}</span>
                  {isSelected && <IconCheck className="w-3.5 h-3.5 text-orange-600" />}
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">{c.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Corner Dot (Inner Pupil) Style */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Corner Eye Inner Pupil Style
        </label>
        <div className="grid grid-cols-2 gap-2">
          {CORNER_DOT_STYLES.map((d) => {
            const isSelected = cornerDotStyle === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setCornerDotStyle(d.id)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-orange-500 text-orange-950 font-bold shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{d.name}</span>
                  {isSelected && <IconCheck className="w-3.5 h-3.5 text-orange-600" />}
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5">{d.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Independent Corner Eye Colors */}
      <div className="p-5 rounded-2xl bg-white border border-amber-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Corner Eye Coloring
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={customCornerColors}
              onChange={(e) => setCustomCornerColors(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
            />
            <span className="font-semibold">Independent Eye Colors</span>
          </label>
        </div>

        {customCornerColors ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {/* Corner Square Color */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Outer Frame Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={cornerSquareColor}
                  onChange={(e) => setCornerSquareColor(e.target.value)}
                  className="w-9 h-9 rounded-lg cursor-pointer bg-slate-50 border border-slate-200 p-0.5"
                />
                <input
                  type="text"
                  value={cornerSquareColor}
                  onChange={(e) => setCornerSquareColor(e.target.value)}
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg bg-slate-50 border border-slate-200 text-slate-900 font-mono"
                />
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                {POPULAR_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCornerSquareColor(c)}
                    style={{ backgroundColor: c }}
                    className={`w-4 h-4 rounded-full border border-slate-300 hover:scale-125 transition-transform ${
                      cornerSquareColor.toLowerCase() === c.toLowerCase() ? 'ring-2 ring-blue-500 scale-110' : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Corner Dot Color */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Inner Pupil Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={cornerDotColor}
                  onChange={(e) => setCornerDotColor(e.target.value)}
                  className="w-9 h-9 rounded-lg cursor-pointer bg-slate-50 border border-slate-200 p-0.5"
                />
                <input
                  type="text"
                  value={cornerDotColor}
                  onChange={(e) => setCornerDotColor(e.target.value)}
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg bg-slate-50 border border-slate-200 text-slate-900 font-mono"
                />
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                {POPULAR_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCornerDotColor(c)}
                    style={{ backgroundColor: c }}
                    className={`w-4 h-4 rounded-full border border-slate-300 hover:scale-125 transition-transform ${
                      cornerDotColor.toLowerCase() === c.toLowerCase() ? 'ring-2 ring-emerald-500 scale-110' : ''
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500">
            Corner eyes automatically inherit the body pattern colors.
          </p>
        )}
      </div>
    </div>
  );
}

export default CornersTab;
