import React, { useContext } from 'react';
import QRContext from './context/QRContext';
import Navbar from './Components/Navbar';
import DesignsGallery from './Components/DesignsGallery';
import ContentTab from './Components/ContentTab';
import LogoStudioTab from './Components/LogoStudioTab';
import PatternTab from './Components/PatternTab';
import CornersTab from './Components/CornersTab';
import FramesTab from './Components/FramesTab';
import PresetsTab from './Components/PresetsTab';
import PreviewPanel from './Components/PreviewPanel';
import {
  IconLink,
  IconImage,
  IconPalette,
  IconTarget,
  IconFrame,
  IconSparkles,
} from './Components/Icons';
import './App.css';

const TABS = [
  { id: 'content', label: 'Content', icon: IconLink },
  { id: 'logo', label: 'Logo Studio', icon: IconImage },
  { id: 'pattern', label: 'Colors & Dots', icon: IconPalette },
  { id: 'corners', label: 'Eyes & Corners', icon: IconTarget },
  { id: 'frame', label: 'Frames & Cards', icon: IconFrame },
  { id: 'presets', label: 'All Themes', icon: IconSparkles },
];

function App() {
  const { activeTab, setActiveTab, processedLogoUrl } = useContext(QRContext);

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 selection:bg-amber-400 selection:text-slate-900 flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Designs Gallery & Studio Controls */}
          <div className="lg:col-span-7 xl:col-span-7 space-y-4">
            {/* 1. All Designs Live Visual Strip (Along with all other settings) */}
            <DesignsGallery />

            {/* 2. Studio Tabs Navigation */}
            <div className="bg-white border border-slate-200/90 p-1.5 rounded-2xl shadow-xs">
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1">
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-center transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-blue-600 text-white shadow-xs font-bold'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 font-semibold'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                      <span className="text-xs truncate">
                        {tab.label}
                      </span>
                      {tab.id === 'logo' && processedLogoUrl && !isActive && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500 ml-1 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Active Tab Configuration Card */}
            <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-sm">
              {activeTab === 'content' && <ContentTab />}
              {activeTab === 'logo' && <LogoStudioTab />}
              {activeTab === 'pattern' && <PatternTab />}
              {activeTab === 'corners' && <CornersTab />}
              {activeTab === 'frame' && <FramesTab />}
              {activeTab === 'presets' && <PresetsTab />}
            </div>
          </div>

          {/* Right Column: Sticky Live Preview & Download Panel */}
          <div className="lg:col-span-5 xl:col-span-5">
            <PreviewPanel />
          </div>
        </div>
      </main>

      {/* Clean Footer */}
      <footer className="mt-auto border-t border-slate-200/80 bg-white py-5 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} QR Studio Pro • Professional Vector & Custom Logo QR Generator</p>
          <div className="flex items-center gap-3 text-slate-500 font-medium">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="w-2 h-2 rounded-full bg-blue-500" />
            </span>
            <span>Client-side Private</span>
            <span>•</span>
            <span>High Scannability (Level H)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
