import React, { useContext } from 'react';
import QRContext from '../context/QRContext';
import { IconCheck } from './Icons';

const DOT_STYLES = [
  { id: 'rounded', name: 'Rounded Dots', desc: 'Smooth modern rounded matrix' },
  { id: 'dots', name: 'Circular Dots', desc: 'Classic circular bubbles' },
  { id: 'classy', name: 'Classy Angles', desc: 'Diamond geometric accents' },
  { id: 'classy-rounded', name: 'Classy Rounded', desc: 'Curved diamond hybrid' },
  { id: 'extra-rounded', name: 'Pill Bubbles', desc: 'Ultra-smooth rounded pills' },
  { id: 'square', name: 'Standard Square', desc: 'Sharp traditional matrix' },
];

const POPULAR_COLORS = [
  '#ea580c', // Vivid Orange
  '#f59e0b', // Sunshine Yellow
  '#10b981', // Emerald Green
  '#0284c7', // Sky Blue
  '#2563eb', // Royal Blue
  '#16a34a', // Forest Green
  '#0f172a', // Midnight Slate
  '#ffffff', // Pure White
];

function PatternTab() {
  const {
    dotStyle,
    setDotStyle,
    qrShape,
    setQrShape,
    useDotGradient,
    setUseDotGradient,
    qrColor,
    setQrColor,
    qrColor2,
    setQrColor2,
    gradientType,
    setGradientType,
    gradientRotation,
    setGradientRotation,
    bgColor,
    setBgColor,
    transparentBg,
    setTransparentBg,
    margin,
    setMargin,
  } = useContext(QRContext);

  return (
    <div className="space-y-6">
      {/* 1. Dot Styles */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Step 1: Choose Dot Pattern Style
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {DOT_STYLES.map((d) => {
            const isSelected = dotStyle === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setDotStyle(d.id)}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-blue-500/10 border-orange-500 text-slate-900 font-bold ring-1 ring-orange-500/30 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{d.name}</span>
                  {isSelected && <IconCheck className="w-3.5 h-3.5 text-orange-600" />}
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">{d.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. QR Code Overall Shape */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Step 2: Overall QR Frame Shape
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'square', name: 'Square Matrix', desc: 'Standard high-capacity square frame' },
            { id: 'circle', name: 'Circular Disc', desc: 'Modern circular radial disc boundary' },
          ].map((sh) => {
            const isSelected = qrShape === sh.id;
            return (
              <button
                key={sh.id}
                onClick={() => setQrShape(sh.id)}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-blue-500/10 border-orange-500 text-slate-900 font-bold ring-1 ring-orange-500/30 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{sh.name}</span>
                  {isSelected && <IconCheck className="w-3.5 h-3.5 text-orange-600" />}
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">{sh.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Dot Colors & Gradients */}
      <div className="p-5 rounded-3xl bg-slate-50/70 border border-slate-200/90 space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
            Step 3: Pattern Colors & Gradients
          </label>
          <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 shadow-xs">
            <button
              type="button"
              onClick={() => setUseDotGradient(false)}
              className={`text-xs px-3 py-1 rounded-lg transition-all font-bold cursor-pointer ${
                !useDotGradient ? 'bg-orange-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Single Color
            </button>
            <button
              type="button"
              onClick={() => setUseDotGradient(true)}
              className={`text-xs px-3 py-1 rounded-lg transition-all font-bold cursor-pointer ${
                useDotGradient ? 'bg-orange-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Gradient
            </button>
          </div>
        </div>

        {/* Color pickers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {useDotGradient ? 'Gradient Start (Primary)' : 'Primary Color'}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={qrColor}
                onChange={(e) => setQrColor(e.target.value)}
                className="w-10 h-10 rounded-xl cursor-pointer bg-white border border-slate-300 p-0.5 shadow-xs"
              />
              <input
                type="text"
                value={qrColor}
                onChange={(e) => setQrColor(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 font-mono shadow-xs font-medium"
              />
            </div>
            {/* Swatches */}
            <div className="flex items-center gap-2 mt-2">
              {POPULAR_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setQrColor(c)}
                  style={{ backgroundColor: c }}
                  className={`w-5 h-5 rounded-full border border-slate-300 hover:scale-125 transition-transform cursor-pointer ${
                    qrColor.toLowerCase() === c.toLowerCase() ? 'ring-2 ring-orange-500 scale-110' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          {useDotGradient && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Gradient End (Secondary)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={qrColor2}
                  onChange={(e) => setQrColor2(e.target.value)}
                  className="w-10 h-10 rounded-xl cursor-pointer bg-white border border-slate-300 p-0.5 shadow-xs"
                />
                <input
                  type="text"
                  value={qrColor2}
                  onChange={(e) => setQrColor2(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 font-mono shadow-xs font-medium"
                />
              </div>
              {/* Swatches */}
              <div className="flex items-center gap-2 mt-2">
                {POPULAR_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setQrColor2(c)}
                    style={{ backgroundColor: c }}
                    className={`w-5 h-5 rounded-full border border-slate-300 hover:scale-125 transition-transform cursor-pointer ${
                      qrColor2.toLowerCase() === c.toLowerCase() ? 'ring-2 ring-orange-500 scale-110' : ''
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Gradient Controls */}
        {useDotGradient && (
          <div className="pt-3 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Gradient Direction
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['linear', 'radial'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setGradientType(t)}
                    className={`text-xs py-2 rounded-xl border capitalize transition-all font-bold cursor-pointer ${
                      gradientType === t
                        ? 'bg-orange-50 border-orange-500 text-orange-950 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {gradientType === 'linear' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700">Gradient Angle</label>
                  <span className="text-xs font-mono font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
                    {gradientRotation}°
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="15"
                  value={gradientRotation}
                  onChange={(e) => setGradientRotation(Number(e.target.value))}
                  className="w-full cursor-pointer mt-2"
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4. Background Styling */}
      <div className="p-5 rounded-3xl bg-slate-50/70 border border-slate-200/90 space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
            Step 4: QR Canvas Background
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-800 cursor-pointer font-bold">
            <input
              type="checkbox"
              checked={transparentBg}
              onChange={(e) => setTransparentBg(e.target.checked)}
              className="rounded border-slate-300 text-orange-600 focus:ring-orange-500 w-4 h-4 cursor-pointer"
            />
            <span>Transparent Background</span>
          </label>
        </div>

        {!transparentBg && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Background Fill Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={bgColor.startsWith('#') ? bgColor : `#${bgColor}`}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-10 h-10 rounded-xl cursor-pointer bg-white border border-slate-300 p-0.5 shadow-xs"
                />
                <input
                  type="text"
                  value={bgColor.startsWith('#') ? bgColor : `#${bgColor}`}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 font-mono shadow-xs font-medium"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700">QR Padding Margin</label>
                <span className="text-xs font-mono font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
                  {margin}px
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                step="2"
                value={margin}
                onChange={(e) => setMargin(Number(e.target.value))}
                className="w-full cursor-pointer mt-2"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PatternTab;
