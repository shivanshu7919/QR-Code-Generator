import React, { useContext } from 'react';
import QRContext from '../context/QRContext';
import { IconQrcode, IconRefresh, IconShieldCheck } from './Icons';

function Navbar() {
  const { resetToDefaults } = useContext(QRContext);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 border-b border-slate-200/80 shadow-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-500 to-blue-600 p-0.5 shadow-sm shadow-orange-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center text-orange-600">
              <IconQrcode className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
                QR Studio <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-blue-600 text-white shadow-xs">PRO</span>
              </h1>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              Free custom QR code generator with logo styling & designer frames
            </p>
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <IconShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>High Scannability (Level H)</span>
          </div>

          <button
            onClick={resetToDefaults}
            title="Reset to defaults"
            className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 transition-all font-semibold cursor-pointer active:scale-95"
          >
            <IconRefresh className="w-3.5 h-3.5 text-orange-500" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
