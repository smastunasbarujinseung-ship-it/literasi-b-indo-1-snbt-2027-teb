import React from 'react';
import { ArrowRight, Maximize2, Minimize2, RotateCcw, Timer } from 'lucide-react';
import coverHeroImg from '../assets/images/cover_literasi_snbt_1798632629822.jpg';
import { COVER_MOTIVATION } from '../data/motivations';
import { AppFooter } from './AppFooter';

interface CoverPageProps {
  latihanAnsweredCount: number;
  tryoutCompleted: boolean;
  tryoutStarted: boolean;
  isFullscreen: boolean;
  onStartLatihan: () => void;
  onStartTryout: () => void;
  onViewResults: () => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({
  latihanAnsweredCount,
  tryoutCompleted,
  tryoutStarted,
  isFullscreen,
  onStartLatihan,
  onStartTryout,
  onViewResults,
  onToggleFullscreen,
  onRequestReset,
}) => {
  const hasProgress = latihanAnsweredCount > 0 || tryoutStarted || tryoutCompleted;

  return (
    <div className="min-h-screen flex flex-col bg-[#071022] text-white">
      {/* Subtle Top Utility Strip */}
      <header className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
        <div className="text-sm font-semibold tracking-tight text-white/95 whitespace-nowrap shrink-0">
          Mister Jonas
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {hasProgress && (
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 hover:bg-white/10 px-3 py-2 text-xs font-semibold text-white/85 transition-colors whitespace-nowrap shrink-0"
              aria-label="Reset Progres"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">RESET PROGRES</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Keluar Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Cover Composition */}
      <main className="flex-1 flex items-center">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-7 animate-cover-in">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-medium text-[#22D3EE] tracking-wide">
                  Platform Latihan dan Try Out SNBT 2027
                </p>

                <h1 className="text-[clamp(2rem,4vw,3.45rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white balance-text">
                  Literasi dalam Bahasa Indonesia{' '}
                  <span className="text-[#D4A853]">Gacor Mister Jonas 1</span>
                </h1>

                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl">
                  “Baca dengan teliti, berpikir kritis, jawab dengan strategi. SNBT 2027 bukan sekadar mimpi!”
                </p>
              </div>

              {/* Clean unboxed exam overview metadata */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-[13px] text-[#94A3B8] border-y border-white/10 py-3.5">
                <span className="text-white/90 font-medium">Pengajar: Mister Jonas</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">30 Soal Asli PDF</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">7 Teks Stimulus</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">42,5 Menit</span>
                <span aria-hidden="true">·</span>
                <span>Simulasi IRT 200–800</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 animate-cover-in-delay-1">
                <button
                  type="button"
                  onClick={onStartLatihan}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-7 py-4 text-sm font-bold tracking-wide shadow-lg shadow-[#2563EB]/25 transition-all hover:-translate-y-0.5 min-h-[52px] whitespace-nowrap"
                >
                  <span>MULAI LATIHAN</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onStartTryout}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4A853]/70 bg-[#D4A853]/10 hover:bg-[#D4A853]/20 text-[#FDE68A] px-7 py-4 text-sm font-bold tracking-wide transition-all hover:-translate-y-0.5 min-h-[52px] whitespace-nowrap"
                >
                  <Timer className="w-4 h-4" aria-hidden="true" />
                  <span>{tryoutStarted && !tryoutCompleted ? 'LANJUTKAN TRY OUT' : 'MULAI TRY OUT'}</span>
                </button>
              </div>

              {/* Quiet resume / last result link */}
              {(latihanAnsweredCount > 0 || tryoutCompleted) && (
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#94A3B8] animate-cover-in-delay-2">
                  {latihanAnsweredCount > 0 && (
                    <span className="tabular-nums">
                      Progres latihan tersimpan: <strong className="text-white">{latihanAnsweredCount}/30</strong> soal
                    </span>
                  )}
                  {tryoutCompleted && (
                    <button
                      type="button"
                      onClick={onViewResults}
                      className="text-[#22D3EE] hover:text-[#67E8F9] font-semibold underline underline-offset-4"
                    >
                      Lihat hasil try out terakhir
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Right Visual Anchor Column */}
            <div className="lg:col-span-6 animate-cover-in-delay-1">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0D1C3A] shadow-2xl shadow-black/40">
                <img
                  src={coverHeroImg}
                  alt="Visualisasi literasi Bahasa Indonesia, membaca kritis, analisis teks, dan persiapan masuk perguruan tinggi negeri"
                  referrerPolicy="no-referrer"
                  className="w-full h-[260px] sm:h-[360px] lg:h-[440px] object-cover block"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#071022]/85 via-[#071022]/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#D4A853]">
                      Paket Pengenalan UTBK–SNBT
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                      Pembahasan Formal & Cara Cepat · Narator Otomatis
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <AppFooter motivation={COVER_MOTIVATION.footer} dark />
    </div>
  );
};
