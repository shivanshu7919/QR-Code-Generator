import React, { useContext, useRef, useState } from 'react';
import QRContext from '../context/QRContext';
import { PRESET_LOGOS } from '../utils/presetIcons';
import { IconUpload, IconTrash, IconCheck, IconSparkles } from './Icons';

const LOGO_SHAPES = [
  { id: 'circle', name: 'Circle', iconSvg: '<circle cx="12" cy="12" r="9" fill="currentColor"/>' },
  { id: 'rounded', name: 'Squircle', iconSvg: '<rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor"/>' },
  { id: 'square', name: 'Square', iconSvg: '<rect x="3" y="3" width="18" height="18" fill="currentColor"/>' },
  { id: 'diamond', name: 'Diamond', iconSvg: '<rect x="12" y="2" width="14" height="14" transform="rotate(45 12 2)" fill="currentColor"/>' },
  { id: 'hexagon', name: 'Hexagon', iconSvg: '<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="currentColor"/>' },
  { id: 'badge', name: 'Star Badge', iconSvg: '<path d="M12 2l2.4 5.3 5.8.6-4.3 4 1.2 5.7-5.1-2.9-5.1 2.9 1.2-5.7-4.3-4 5.8-.6z" fill="currentColor"/>' },
  { id: 'none', name: 'Original', iconSvg: '<rect x="4" y="6" width="16" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>' },
];

const POPULAR_COLORS = [
  '#ffffff', // Clean White
  '#f59e0b', // Sunshine Yellow
  '#ea580c', // Vivid Orange
  '#10b981', // Emerald Green
  '#0284c7', // Sky Blue
  '#2563eb', // Royal Blue
  '#0f172a', // Midnight Slate
];

function LogoStudioTab() {
  const {
    logoSource,
    presetLogoId,
    selectPresetLogo,
    handleLogoUpload,
    removeLogo,
    logoShape,
    setLogoShape,
    logoSize,
    setLogoSize,
    logoMargin,
    setLogoMargin,
    hideBackgroundDots,
    setHideBackgroundDots,
    logoBgColor,
    setLogoBgColor,
    logoBgPadding,
    setLogoBgPadding,
    logoBorder,
    setLogoBorder,
    logoBorderWidth,
    setLogoBorderWidth,
    logoBorderColor,
    setLogoBorderColor,
    logoShadow,
    setLogoShadow,
    processedLogoUrl,
  } = useContext(QRContext);

  const [sourceMode, setSourceMode] = useState('presets'); // 'presets' | 'upload'
  const fileInputRef = useRef(null);

  const onDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleLogoUpload(e.dataTransfer.files[0]);
      setSourceMode('upload');
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Logo Source Mode Selector */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Step 1: Choose Logo or Icon
          </label>
          {logoSource && (
            <button
              onClick={removeLogo}
              className="flex items-center gap-1 text-xs text-red-600 hover:text-red-700 font-bold transition-colors cursor-pointer"
            >
              <IconTrash className="w-3.5 h-3.5" /> Remove Logo
            </button>
          )}
        </div>

        {/* Source Toggle */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200 mb-3">
          <button
            type="button"
            onClick={() => setSourceMode('presets')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              sourceMode === 'presets'
                ? 'bg-white text-orange-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <IconSparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Popular Brand & Vector Icons</span>
          </button>
          <button
            type="button"
            onClick={() => setSourceMode('upload')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              sourceMode === 'upload'
                ? 'bg-white text-orange-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <IconUpload className="w-3.5 h-3.5 text-blue-500" />
            <span>Upload Your Own File</span>
          </button>
        </div>

        {/* Presets Gallery */}
        {sourceMode === 'presets' && (
          <div className="p-4 rounded-3xl bg-slate-50/70 border border-slate-200/90">
            <div className="grid grid-cols-6 sm:grid-cols-9 gap-2">
              {PRESET_LOGOS.map((item) => {
                const isSelected = presetLogoId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => selectPresetLogo(item.id)}
                    title={item.name}
                    className={`group relative flex flex-col items-center justify-center p-2 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-b from-amber-50 to-orange-50 border-orange-500 ring-2 ring-orange-500/30 scale-105 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:scale-105'
                    }`}
                  >
                    <div
                      className="w-7 h-7 flex items-center justify-center transition-transform group-hover:scale-110"
                      dangerouslySetInnerHTML={{ __html: item.svg }}
                    />
                    <span className="text-[10px] text-slate-600 font-medium truncate max-w-full mt-1">
                      {item.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Custom Upload Area */}
        {sourceMode === 'upload' && (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className="group relative cursor-pointer border-2 border-dashed border-amber-300 hover:border-orange-500 rounded-3xl p-6 bg-gradient-to-b from-amber-50/40 to-orange-50/20 hover:bg-amber-50/80 transition-all text-center"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.svg"
              onChange={(e) => e.target.files?.[0] && handleLogoUpload(e.target.files[0])}
              className="hidden"
            />
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-md border border-amber-200 text-orange-500 group-hover:scale-110 flex items-center justify-center transition-transform">
                <IconUpload className="w-6 h-6" />
              </div>
              <p className="text-xs text-slate-900 font-bold">
                Click to browse or drop an image file here
              </p>
              <p className="text-[11px] text-slate-500">
                Supports PNG, JPG, SVG, WebP. Transparent images look best.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 2. Logo Shape Silhouettes with Visual Icons */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Step 2: Choose Badge Shape
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {LOGO_SHAPES.map((sh) => {
            const isSelected = logoShape === sh.id;
            return (
              <button
                key={sh.id}
                onClick={() => setLogoShape(sh.id)}
                className={`flex items-center gap-2.5 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-blue-500/10 border-orange-500 text-slate-900 font-bold ring-1 ring-orange-500/30'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <div
                  className={`w-6 h-6 shrink-0 flex items-center justify-center ${
                    isSelected ? 'text-orange-600' : 'text-slate-400'
                  }`}
                  dangerouslySetInnerHTML={{ __html: `<svg viewBox="0 0 24 24" class="w-5 h-5">${sh.iconSvg}</svg>` }}
                />
                <span className="text-xs font-bold truncate">{sh.name}</span>
                {isSelected && <IconCheck className="w-3.5 h-3.5 text-orange-600 ml-auto shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Badge Background, Border & Padding */}
      <div className="p-5 rounded-3xl bg-slate-50/70 border border-slate-200/90 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
          Step 3: Badge Background, Border & Spacing
        </h4>

        {/* Fill & Padding */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Badge Background Fill
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={logoBgColor}
                onChange={(e) => setLogoBgColor(e.target.value)}
                className="w-10 h-10 rounded-xl cursor-pointer bg-white border border-slate-300 p-0.5 shadow-xs"
              />
              <input
                type="text"
                value={logoBgColor}
                onChange={(e) => setLogoBgColor(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 font-mono shadow-xs"
              />
              <button
                type="button"
                onClick={() => setLogoBgColor('transparent')}
                className={`text-[10px] px-2.5 py-2 rounded-xl border font-bold transition-all cursor-pointer ${
                  logoBgColor === 'transparent'
                    ? 'bg-orange-500 border-orange-500 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                Clear
              </button>
            </div>
            {/* Swatches */}
            <div className="flex items-center gap-2 mt-2">
              {POPULAR_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setLogoBgColor(c)}
                  style={{ backgroundColor: c }}
                  className={`w-5 h-5 rounded-full border border-slate-300 hover:scale-125 transition-transform cursor-pointer ${
                    logoBgColor.toLowerCase() === c.toLowerCase() ? 'ring-2 ring-orange-500 scale-110' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700">Icon Margin Inside Badge</label>
              <span className="text-xs font-mono font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
                {logoBgPadding}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="25"
              step="1"
              value={logoBgPadding}
              onChange={(e) => setLogoBgPadding(Number(e.target.value))}
              className="w-full cursor-pointer mt-2"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Provides white space around the icon so it doesn't touch the badge edge.
            </p>
          </div>
        </div>

        {/* Outline Border Controls */}
        <div className="pt-3 border-t border-slate-200/80">
          <div className="flex items-center justify-between mb-3">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={logoBorder}
                onChange={(e) => setLogoBorder(e.target.checked)}
                className="rounded border-slate-300 text-orange-600 focus:ring-orange-500 w-4 h-4 cursor-pointer"
              />
              <span>Enable Logo Outline Border</span>
            </label>
          </div>

          {logoBorder && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Border Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={logoBorderColor}
                    onChange={(e) => setLogoBorderColor(e.target.value)}
                    className="w-10 h-10 rounded-xl cursor-pointer bg-white border border-slate-300 p-0.5 shadow-xs"
                  />
                  <input
                    type="text"
                    value={logoBorderColor}
                    onChange={(e) => setLogoBorderColor(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 font-mono shadow-xs"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700">Border Thickness</label>
                  <span className="text-xs font-mono font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
                    {logoBorderWidth}px
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  step="1"
                  value={logoBorderWidth}
                  onChange={(e) => setLogoBorderWidth(Number(e.target.value))}
                  className="w-full cursor-pointer mt-2"
                />
              </div>
            </div>
          )}
        </div>

        {/* Shadow & Scale */}
        <div className="pt-3 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Badge Elevation Shadow
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'none', label: 'None' },
                { id: 'subtle', label: 'Soft Shadow' },
                { id: 'glow', label: 'Glow' },
              ].map((sh) => (
                <button
                  key={sh.id}
                  type="button"
                  onClick={() => setLogoShadow(sh.id)}
                  className={`text-xs py-2 px-2 rounded-xl border font-bold transition-all cursor-pointer ${
                    logoShadow === sh.id
                      ? 'bg-orange-50 border-orange-500 text-orange-950 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {sh.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700">Logo Scale in QR</label>
              <span className="text-xs font-mono font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
                {Math.round(logoSize * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0.14"
              max="0.32"
              step="0.01"
              value={logoSize}
              onChange={(e) => setLogoSize(Number(e.target.value))}
              className="w-full cursor-pointer mt-2"
            />
          </div>
        </div>
      </div>

      {/* 4. Processed Badge Preview Status */}
      {processedLogoUrl && (
        <div className="p-3.5 rounded-3xl bg-gradient-to-r from-amber-50 to-orange-50 border border-orange-200 flex items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white p-1 border border-orange-200 shadow-sm flex items-center justify-center overflow-hidden shrink-0">
              <img src={processedLogoUrl} alt="Processed Badge Preview" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">Custom Logo Badge Ready</div>
              <div className="text-[11px] text-slate-600 capitalize">
                Shape: {logoShape} • Border: {logoBorder ? `${logoBorderWidth}px` : 'None'} • Fill: {logoBgColor}
              </div>
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold border border-emerald-300 shrink-0">
            ✓ Embedded in QR
          </span>
        </div>
      )}
    </div>
  );
}

export default LogoStudioTab;
