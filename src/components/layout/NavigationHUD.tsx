import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  Menu,
  MonitorPlay,
  X,
} from 'lucide-react';
import { SECTIONS } from '../../data/presentationData';

interface NavigationHUDProps {
  activeIndex: number;
  scrollProgress: number;
  presentationMode: boolean;
  onTogglePresentationMode: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onNavigate: (index: number) => void;
}

export function NavigationHUD({
  activeIndex,
  scrollProgress,
  presentationMode,
  onTogglePresentationMode,
  isFullscreen,
  onToggleFullscreen,
  onNavigate,
}: NavigationHUDProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-[#E9EDF2] pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#1677FF] via-[#FF8A00] to-[#E53935] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.round(scrollProgress * 1000) / 10}%` }}
        />
      </div>

      {/* Minimal Presentation Mode Overlay */}
      {presentationMode ? (
        <div className="fixed top-4 right-5 z-50 flex items-center gap-2 rounded-full border border-[#E9EDF2] bg-white/95 px-3 py-1.5 shadow-md backdrop-blur-md">
          <span className="inline-block h-2 w-2 rounded-full bg-[#D7F000] ring-1 ring-[#20252B]/20" />
          <span className="font-mono text-xs font-semibold tracking-wider text-[#20252B]">
            {SECTIONS[activeIndex]?.number} / 0{SECTIONS.length}
          </span>
          <div className="h-3 w-px bg-[#E9EDF2]" />
          <button
            type="button"
            onClick={() => onNavigate(activeIndex - 1)}
            disabled={activeIndex === 0}
            className="rounded p-1 text-[#20252B] hover:text-[#1677FF] disabled:opacity-30"
            title="Previous section"
            aria-label="Previous section"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate(activeIndex + 1)}
            disabled={activeIndex === SECTIONS.length - 1}
            className="rounded p-1 text-[#20252B] hover:text-[#1677FF] disabled:opacity-30"
            title="Next section"
            aria-label="Next section"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="rounded p-1 text-[#20252B] hover:text-[#1677FF]"
            title="Toggle fullscreen (F)"
            aria-label="Toggle fullscreen"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={onTogglePresentationMode}
            className="ml-1 rounded-full bg-[#20252B] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white hover:bg-[#1677FF]"
            title="Exit Presentation Mode (P / Esc)"
          >
            EXIT
          </button>
        </div>
      ) : (
        <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#E9EDF2] bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            {/* Brand Emblem */}
            <button
              type="button"
              onClick={() => onNavigate(0)}
              className="group flex items-center gap-3 text-left"
            >
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#20252B] shadow-sm">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#FF8A00]" fill="none" stroke="currentColor" strokeWidth="2.1">
                  <path d="M3 12h3l2-6 4 12 3-9 2 3h4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="font-display text-sm font-bold tracking-[0.16em] text-[#20252B]">
                  WATT <span className="text-[#1677FF]">DNA</span>
                </div>
                <div className="hidden font-mono text-[10px] tracking-widest text-[#52606D] sm:block">
                  INTELLIGENT ENERGY FINGERPRINTING
                </div>
              </div>
            </button>

            {/* Quick Section Pills (Desktop) */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Presentation sections">
              {SECTIONS.map((sec, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => onNavigate(idx)}
                    className={`rounded-md px-2.5 py-1.5 font-mono text-[11px] tracking-wider transition-colors ${
                      active
                        ? 'bg-[#1677FF]/10 text-[#1677FF] border border-[#1677FF]/30 font-semibold'
                        : 'text-[#52606D] hover:bg-[#F7F8FA] hover:text-[#20252B] border border-transparent'
                    }`}
                  >
                    <span className={active ? 'text-[#FF8A00] mr-1' : 'opacity-60 mr-1'}>{sec.number}</span>
                    {sec.shortLabel}
                  </button>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onTogglePresentationMode}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#20252B] bg-[#20252B] px-3 py-1.5 font-mono text-xs font-medium text-white transition hover:bg-[#1677FF] hover:border-[#1677FF]"
                title="Minimal Presentation Mode (Press P)"
              >
                <MonitorPlay className="h-3.5 w-3.5 text-[#D7F000]" />
                <span>Present</span>
              </button>
              <button
                type="button"
                onClick={onToggleFullscreen}
                className="hidden sm:inline-flex rounded-lg border border-[#E9EDF2] bg-[#F7F8FA] p-2 text-[#20252B] transition hover:border-[#1677FF] hover:text-[#1677FF]"
                title="Toggle Fullscreen (Press F)"
                aria-label="Toggle Fullscreen"
              >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen((v) => !v)}
                className="inline-flex rounded-lg border border-[#E9EDF2] bg-[#F7F8FA] p-2 text-[#20252B] lg:hidden"
                aria-label="Open navigation menu"
              >
                {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {drawerOpen && (
            <div className="border-t border-[#E9EDF2] bg-white px-4 py-4 lg:hidden shadow-lg">
              <div className="grid grid-cols-2 gap-2">
                {SECTIONS.map((sec, idx) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => {
                      onNavigate(idx);
                      setDrawerOpen(false);
                    }}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs ${
                      idx === activeIndex
                        ? 'border-[#1677FF]/40 bg-[#1677FF]/10 text-[#1677FF] font-semibold'
                        : 'border-[#E9EDF2] bg-[#F7F8FA] text-[#20252B]'
                    }`}
                  >
                    <span className="font-mono text-[10px] text-[#FF8A00]">{sec.number}</span>
                    <span className="truncate">{sec.shortLabel}</span>
                  </button>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onTogglePresentationMode();
                    setDrawerOpen(false);
                  }}
                  className="flex-1 rounded-lg bg-[#20252B] py-2 font-mono text-xs font-medium text-white"
                >
                  Presentation Mode (P)
                </button>
              </div>
            </div>
          )}
        </header>
      )}

      {/* Right Vertical Rail (Desktop) */}
      {!presentationMode && (
        <aside
          className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
          aria-label="Section index rail"
        >
          {SECTIONS.map((sec, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigate(idx)}
                className="group flex items-center gap-2.5 py-0.5"
                aria-label={`Jump to ${sec.number} ${sec.title}`}
              >
                <span
                  className={`font-mono text-[10px] font-semibold tracking-widest transition-all duration-200 ${
                    active
                      ? 'opacity-100 text-[#20252B] translate-x-0 bg-white/90 px-2 py-0.5 rounded border border-[#E9EDF2] shadow-sm'
                      : 'opacity-0 translate-x-2 text-[#52606D] group-hover:opacity-100 group-hover:translate-x-0'
                  }`}
                >
                  {sec.number} · {sec.shortLabel.toUpperCase()}
                </span>
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    active
                      ? 'h-2.5 w-6 bg-[#FF8A00] shadow-sm'
                      : 'h-2 w-2 bg-[#CBD5E1] group-hover:bg-[#1677FF]'
                  }`}
                />
              </button>
            );
          })}
        </aside>
      )}
    </>
  );
}
