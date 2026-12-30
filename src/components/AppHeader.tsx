import React from 'react';
import { Clock, Home, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { AppScreen } from '../types/exam';
import { formatTimeMMSS } from '../utils/format';

interface AppHeaderProps {
  screen: AppScreen;
  headerMotivation: string;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onGoHome: () => void;
  onRequestReset: () => void;
  remainingSeconds?: number;
}

const MODE_LABELS: Record<AppScreen, string> = {
  cover: 'Beranda',
  latihan: 'Mode Latihan',
  tryout: 'Mode Try Out',
  results: 'Hasil Try Out',
  review: 'Tinjau Pembahasan',
};

export const AppHeader: React.FC<AppHeaderProps> = ({
  screen,
  headerMotivation,
  isFullscreen,
  onToggleFullscreen,
  onGoHome,
  onRequestReset,
  remainingSeconds,
}) => {
  const isTryout = screen === 'tryout';
  const isLowTime = isTryout && typeof remainingSeconds === 'number' && remainingSeconds <= 300;

  return (
    <header className="sticky top-0 z-30 bg-[#0B1528] text-white border-b border-white/10 shadow-sm">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        {/* Left: Home & App Name */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
            aria-label="Kembali ke beranda"
            title="Kembali ke beranda"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-[15px] font-bold tracking-tight truncate text-white">
              Literasi dalam Bahasa Indonesia Gacor Mister Jonas 1
            </h1>
            <p className="hidden lg:block text-[11px] text-[#94A3B8] truncate">
              {MODE_LABELS[screen]}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {headerMotivation}
            </p>
          </div>
        </div>

        {/* Right: Timer (Try Out) + Fullscreen + Reset */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {isTryout && typeof remainingSeconds === 'number' && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs sm:text-sm font-semibold tabular-nums whitespace-nowrap shrink-0 border ${
                isLowTime
                  ? 'bg-[#DC2626]/20 border-[#F87171]/60 text-[#FECACA]'
                  : 'bg-[#2563EB]/20 border-[#60A5FA]/40 text-[#E0F2FE]'
              }`}
              aria-live="polite"
              aria-label={`Sisa waktu ujian ${formatTimeMMSS(remainingSeconds)}`}
              data-testid="tryout-timer"
            >
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{formatTimeMMSS(remainingSeconds)}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 hover:bg-white/10 text-white/90 px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
            aria-label="Reset Progres"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">RESET PROGRES</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
            title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden md:inline">Keluar Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden md:inline">Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
