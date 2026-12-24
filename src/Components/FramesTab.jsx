import React, { useContext } from 'react';
import QRContext from '../context/QRContext';
import { IconCheck, IconCamera } from './Icons';

const FRAME_STYLES = [
  {
    id: 'none',
    name: 'Clean QR',
    desc: 'Pure QR code without frame',
    previewSvg: `
      <rect x="5" y="5" width="30" height="30" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="9" y="9" width="8" height="8" rx="1.5" fill="#ea580c"/>
      <rect x="23" y="9" width="8" height="8" rx="1.5" fill="#ea580c"/>
      <rect x="9" y="23" width="8" height="8" rx="1.5" fill="#ea580c"/>
    `
  },
  {
    id: 'sketch-card',
    name: 'Sketchbook Card',
    desc: 'Artist dashed border & pencil note',
    previewSvg: `
      <rect x="4" y="2" width="32" height="36" rx="4" fill="#fdfbf7" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,2"/>
      <rect x="8" y="6" width="24" height="22" rx="2" fill="#faf8f5" stroke="#cbd5e1" stroke-width="1"/>
      <rect x="11" y="31" width="18" height="3" rx="1" fill="#64748b"/>
    `
  },
  {
    id: 'badge-bottom',
    name: 'Bottom Pill Badge',
    desc: 'Stylish "SCAN ME" pill beneath code',
    previewSvg: `
      <rect x="4" y="3" width="32" height="34" rx="6" fill="#ea580c"/>
      <rect x="8" y="6" width="24" height="20" rx="3" fill="#ffffff"/>
      <rect x="11" y="29" width="18" height="5" rx="2.5" fill="#ffffff"/>
    `
  },
  {
    id: 'banner-top',
    name: 'Top Header Banner',
    desc: 'Top header bar with icon and text',
    previewSvg: `
      <rect x="4" y="3" width="32" height="34" rx="6" fill="#0284c7"/>
      <rect x="10" y="6" width="20" height="4" rx="2" fill="#ffffff"/>
      <rect x="8" y="13" width="24" height="21" rx="3" fill="#ffffff"/>
    `
  },
  {
    id: 'polaroid',
    name: 'Polaroid Instant Card',
    desc: 'Classic white photo card layout',
    previewSvg: `
      <rect x="4" y="2" width="32" height="36" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="7" y="5" width="26" height="24" rx="2" fill="#f1f5f9"/>
      <rect x="12" y="32" width="16" height="3" rx="1.5" fill="#94a3b8"/>
    `
  },
  {
    id: 'card',
    name: 'Modern Designer Card',
    desc: 'Card with title header and footer',
    previewSvg: `
      <rect x="4" y="2" width="32" height="36" rx="6" fill="#1e293b"/>
      <rect x="10" y="5" width="20" height="3" rx="1.5" fill="#ffffff"/>
      <rect x="8" y="10" width="24" height="20" rx="3" fill="#ffffff"/>
      <rect x="12" y="32" width="16" height="2" rx="1" fill="#94a3b8"/>
    `
  },
  {
    id: 'phone',
    name: 'Smartphone Mockup',
    desc: 'Simulated phone display screen',
    previewSvg: `
      <rect x="6" y="2" width="28" height="36" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/>
      <rect x="15" y="4" width="10" height="2" rx="1" fill="#334155"/>
      <rect x="9" y="8" width="22" height="22" rx="3" fill="#f8fafc"/>
    `
  },
];

const QUICK_TEXTS = [
  '✎ SCAN WITH CAMERA',
  'SCAN ME',
  'HANDMADE WITH LOVE',
  'VIEW MENU & ORDER',
  'FOLLOW OUR ART',
  'CONNECT TO WIFI',
];

const POPULAR_FRAME_COLORS = [
  '#fdfbf7', // Sketchbook Ivory
  '#ea580c', // Vivid Orange
  '#f59e0b', // Sunshine Yellow
  '#0284c7', // Sky Blue
  '#475569', // Graphite
  '#78350f', // Sepia
  '#0f172a', // Midnight
  '#ffffff', // White
];

function FramesTab() {
  const {
    frameStyle,
    setFrameStyle,
    frameText,
    setFrameText,
    frameSubtext,
    setFrameSubtext,
    frameBgColor,
    setFrameBgColor,
    frameTextColor,
    setFrameTextColor,
  } = useContext(QRContext);

  return (
    <div className="space-y-6">
      {/* 1. Frame Style Selector with Visual Cards */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Step 1: Choose Presentation Frame
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {FRAME_STYLES.map((f) => {
            const isSelected = frameStyle === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFrameStyle(f.id)}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col items-center justify-center ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-blue-500/10 border-orange-500 text-slate-900 font-bold ring-1 ring-orange-500/30 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center mb-2"
                  dangerouslySetInnerHTML={{ __html: `<svg viewBox="0 0 40 40" class="w-10 h-10">${f.previewSvg}</svg>` }}
                />
                <span className="text-xs font-bold text-center block truncate w-full">{f.name}</span>
                <p className="text-[10px] text-slate-500 text-center mt-0.5 line-clamp-1">{f.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Frame Customization Inputs */}
      {frameStyle !== 'none' && (
        <div className="p-5 rounded-3xl bg-slate-50/70 border border-slate-200/90 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
            Step 2: Customize Call-to-Action & Colors
          </h4>

          {/* Primary Frame Text */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Call-to-Action Badge Text
            </label>
            <input
              type="text"
              value={frameText}
              onChange={(e) => setFrameText(e.target.value)}
              placeholder="SCAN ME"
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-orange-500 font-semibold shadow-xs"
            />
            {/* Quick Text Pills */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {QUICK_TEXTS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFrameText(t)}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-orange-50 hover:border-orange-200 hover:text-orange-900 transition-colors cursor-pointer shadow-2xs"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Subtitle */}
          {(frameStyle === 'card' || frameStyle === 'banner-top') && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Secondary Instruction Text
              </label>
              <input
                type="text"
                value={frameSubtext}
                onChange={(e) => setFrameSubtext(e.target.value)}
                placeholder="Point your smartphone camera to visit"
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-orange-500 font-medium shadow-xs"
              />
            </div>
          )}

          {/* Frame Colors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Frame Background Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={frameBgColor}
                  onChange={(e) => setFrameBgColor(e.target.value)}
                  className="w-10 h-10 rounded-xl cursor-pointer bg-white border border-slate-300 p-0.5 shadow-xs"
                />
                <input
                  type="text"
                  value={frameBgColor}
                  onChange={(e) => setFrameBgColor(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 font-mono shadow-xs font-medium"
                />
              </div>
              <div className="flex items-center gap-2 mt-2">
                {POPULAR_FRAME_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setFrameBgColor(c)}
                    style={{ backgroundColor: c }}
                    className={`w-5 h-5 rounded-full border border-slate-300 hover:scale-125 transition-transform cursor-pointer ${
                      frameBgColor.toLowerCase() === c.toLowerCase() ? 'ring-2 ring-orange-500 scale-110' : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Frame Text Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={frameTextColor}
                  onChange={(e) => setFrameTextColor(e.target.value)}
                  className="w-10 h-10 rounded-xl cursor-pointer bg-white border border-slate-300 p-0.5 shadow-xs"
                />
                <input
                  type="text"
                  value={frameTextColor}
                  onChange={(e) => setFrameTextColor(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 font-mono shadow-xs font-medium"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FramesTab;
