import React from 'react';
import { Wifi, Battery, Signal, MapPin, ChevronLeft } from 'lucide-react';
import { MOSQUE_INFO } from '../data/mockData';

const APP_THEMES = {
  madrasa: {
    headerBg: 'bg-[#0B4F3C]',
    pillActive: 'bg-white text-[#0B4F3C] shadow-sm',
    navActive: 'text-[#0B4F3C]',
    dot: 'bg-[#0B4F3C]',
  },
  parents: {
    headerBg: 'bg-[#854D0E]',
    pillActive: 'bg-white text-[#854D0E] shadow-sm',
    navActive: 'text-[#B45309]',
    dot: 'bg-[#B45309]',
  },
  noor: {
    headerBg: 'bg-[#065F46]',
    pillActive: 'bg-white text-[#065F46] shadow-sm',
    navActive: 'text-[#059669]',
    dot: 'bg-[#059669]',
  },
};

export default function MobileShell({
  activeApp,
  onSwitchApp,
  tabs,
  activeTab,
  onSelectTab,
  canGoBack,
  onBack,
  children,
}) {
  const theme = APP_THEMES[activeApp];
  const currentTabLabel = tabs.find((t) => t.id === activeTab)?.label || 'Home';

  return (
    <div className="min-h-dvh w-full bg-[#0F172A] flex items-center justify-center sm:p-4">
      <div className="w-full max-w-[393px] h-dvh sm:h-[844px] sm:max-h-[94dvh] bg-[#FAF8F3] sm:rounded-[44px] sm:border-[8px] sm:border-slate-900 sm:ring-1 sm:ring-white/10 sm:shadow-[0_28px_90px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden relative">
        {/* Top Header */}
        <header className={`${theme.headerBg} text-white transition-colors duration-300 shrink-0`}>
          {/* Status Bar */}
          <div className="flex items-center justify-between px-5 pt-2.5 pb-1 text-[11px] font-semibold tracking-tight opacity-90 relative">
            <span>5:31</span>
            <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-2 w-24 h-5 rounded-full bg-black/85" />
            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4" />
            </div>
          </div>

          {/* Back Navigation + Brand */}
          <div className="px-3.5 pt-1 pb-3">
            <div className="flex items-center justify-between mb-2.5 gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={onBack}
                  disabled={!canGoBack}
                  aria-label="Back"
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all border ${
                    canGoBack
                      ? 'bg-white/20 border-white/25 text-white hover:bg-white/30 active:scale-95 cursor-pointer'
                      : 'bg-white/5 border-white/10 text-white/35 cursor-default'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="w-8 h-8 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center font-arabic text-base font-bold text-amber-300 shrink-0">
                  نور
                </div>
                <div className="min-w-0">
                  <h1 className="text-sm font-bold leading-tight tracking-tight truncate">
                    {canGoBack && activeTab !== 'home' ? currentTabLabel : 'NOOR'}
                  </h1>
                  <p className="text-[11px] text-white/80 flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-amber-300 shrink-0" />
                    {MOSQUE_INFO.name} • Erode
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 text-amber-200 border border-white/15 shrink-0">
                {activeApp === 'madrasa' && 'Teacher'}
                {activeApp === 'parents' && 'Parent'}
                {activeApp === 'noor' && 'Community'}
              </span>
            </div>

            {/* 3-App Segmented Switcher */}
            <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-black/20 backdrop-blur-sm">
              {[
                { id: 'madrasa', label: 'Madrasa' },
                { id: 'parents', label: 'Parents' },
                { id: 'noor', label: 'Noor' },
              ].map((app) => {
                const isActive = activeApp === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => onSwitchApp(app.id)}
                    className={`py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? theme.pillActive
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {app.label}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="shrink-0 bg-white border-t border-stone-200/80 px-2 pt-1.5 pb-2">
          <div className="grid grid-cols-4 gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors cursor-pointer ${
                    isActive ? theme.navActive : 'text-stone-400 hover:text-stone-600'
                  }`}
                >
                  <div className="relative">
                    <Icon className="w-5 h-5" strokeWidth={isActive ? 2.3 : 1.8} />
                    {isActive && (
                      <span
                        className={`absolute -top-1 -right-1.5 w-1.5 h-1.5 rounded-full ${theme.dot}`}
                      />
                    )}
                  </div>
                  <span className={`text-[10px] mt-1 ${isActive ? 'font-bold' : 'font-medium'}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
          {/* Mobile Home Indicator */}
          <div className="hidden sm:flex justify-center mt-2">
            <div className="w-28 h-1 rounded-full bg-stone-300" />
          </div>
        </nav>
      </div>
    </div>
  );
}
