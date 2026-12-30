import React from 'react';
import { Award, BookOpenCheck, CheckCircle2, Home, Info, RotateCcw, TrendingUp, XCircle } from 'lucide-react';
import { IRTResult } from '../types/exam';
import { formatPercent } from '../utils/format';

interface ResultsPageProps {
  result: IRTResult;
  onViewPembahasan: () => void;
  onRetakeTryout: () => void;
  onGoHome: () => void;
}

const SCORE_MIN = 200;
const SCORE_MAX = 800;

export const ResultsPage: React.FC<ResultsPageProps> = ({
  result,
  onViewPembahasan,
  onRetakeTryout,
  onGoHome,
}) => {
  const ratio = Math.max(0, Math.min(1, (result.irtScore - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)));
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - ratio * 0.75); // 270-degree arc gauge

  const gaugeColor =
    result.irtScore >= 650
      ? '#059669'
      : result.irtScore >= 500
      ? '#2563EB'
      : result.irtScore >= 380
      ? '#D97706'
      : '#0891B2';

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      {/* Top Score Hero Card */}
      <section className="bg-[#0B1528] text-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Gauge */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <div className="relative w-[220px] h-[220px] flex items-center justify-center">
              <svg viewBox="0 0 220 220" className="w-full h-full" aria-hidden="true">
                <circle
                  cx="110"
                  cy="110"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="16"
                  strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
                  strokeLinecap="round"
                  transform="rotate(135 110 110)"
                />
                <circle
                  cx="110"
                  cy="110"
                  r={radius}
                  fill="none"
                  stroke={gaugeColor}
                  strokeWidth="16"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  strokeLinecap="round"
                  transform="rotate(135 110 110)"
                  style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pt-2">
                <span className="text-[10px] font-semibold tracking-wider text-[#22D3EE] uppercase">
                  Estimasi Skor
                </span>
                <span
                  className="font-mono text-5xl font-bold tabular-nums text-white mt-0.5"
                  data-testid="irt-score-value"
                >
                  {result.irtScore}
                </span>
                <span className="text-xs text-[#94A3B8] font-mono tabular-nums mt-0.5">
                  Rentang 200–800
                </span>
              </div>
            </div>
          </div>

          {/* Right: Summary & Actions */}
          <div className="lg:col-span-8 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#D4A853]">
                Literasi dalam Bahasa Indonesia Gacor Mister Jonas 1
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                ESTIMASI SKOR SIMULASI IRT
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {result.motivationMessage}
              </p>
            </div>

            {/* Clean KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="rounded-xl bg-white/8 border border-white/10 p-3.5">
                <p className="text-[11px] text-[#94A3B8]">Benar</p>
                <p className="font-mono text-2xl font-bold text-[#34D399] tabular-nums mt-0.5">
                  {result.correctCount}
                </p>
              </div>
              <div className="rounded-xl bg-white/8 border border-white/10 p-3.5">
                <p className="text-[11px] text-[#94A3B8]">Salah</p>
                <p className="font-mono text-2xl font-bold text-[#F87171] tabular-nums mt-0.5">
                  {result.wrongCount}
                </p>
              </div>
              <div className="rounded-xl bg-white/8 border border-white/10 p-3.5">
                <p className="text-[11px] text-[#94A3B8]">Tidak Dijawab</p>
                <p className="font-mono text-2xl font-bold text-[#FBBF24] tabular-nums mt-0.5">
                  {result.blankCount}
                </p>
              </div>
              <div className="rounded-xl bg-white/8 border border-white/10 p-3.5">
                <p className="text-[11px] text-[#94A3B8]">Ketepatan</p>
                <p className="font-mono text-2xl font-bold text-[#22D3EE] tabular-nums mt-0.5">
                  {formatPercent(result.accuracyPercent)}
                </p>
              </div>
            </div>

            {/* Primary Result CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onViewPembahasan}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-3 text-[13px] font-bold transition-colors min-h-[46px] whitespace-nowrap"
              >
                <BookOpenCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                LIHAT PEMBAHASAN
              </button>
              <button
                type="button"
                onClick={onRetakeTryout}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4A853]/70 bg-[#D4A853]/10 hover:bg-[#D4A853]/20 text-[#FDE68A] px-4 py-3 text-[13px] font-bold transition-colors min-h-[46px] whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                ULANGI TRY OUT
              </button>
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 hover:bg-white/10 text-white px-4 py-3 text-[13px] font-semibold transition-colors min-h-[46px] whitespace-nowrap"
              >
                <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
                KEMBALI KE BERANDA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent IRT Methodology Disclosure */}
      <div className="flex items-start gap-3 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-3.5 text-xs sm:text-[13px] text-[#1E3A8A] leading-relaxed">
        <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Catatan Metodologi Simulasi IRT:</strong> Skor di atas bukan skor resmi SNBT atau skor IRT
          terkalibrasi empiris nasional, melainkan estimasi simulasi model <strong>1PL/Rasch</strong> dengan
          regularisasi Bayesian MAP (prior N(0, 1,4²)) menggunakan asumsi parameter tingkat kesulitan butir{' '}
          <span className="font-mono">b</span> untuk tujuan latihan. Estimasi kemampuan{' '}
          <span className="font-mono tabular-nums">θ = {result.theta.toFixed(2)}</span> (SE{' '}
          <span className="font-mono tabular-nums">{result.standardError.toFixed(2)}</span>), diskalakan ke{' '}
          <span className="font-mono">500 + 100θ</span> dalam rentang 200–800.
        </p>
      </div>

      {/* Charts Grid: Per Teks & Per Kompetensi */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Per Stimulus Text Bar Chart (SVG) */}
        <section className="bg-white rounded-2xl border border-[#DCE5F2] p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#0B1528]">Grafik Performa per Teks</h3>
              <p className="text-xs text-[#64748B]">Persentase jawaban benar untuk setiap kelompok stimulus</p>
            </div>
            <TrendingUp className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 460 220" className="w-full h-auto min-w-[320px]" role="img" aria-label="Grafik batang performa per teks bacaan">
              {[0, 25, 50, 75, 100].map((tick) => {
                const y = 175 - (tick / 100) * 145;
                return (
                  <g key={tick}>
                    <line x1="42" x2="446" y1={y} y2={y} stroke="#E2E8F0" strokeDasharray={tick === 0 ? undefined : '3 3'} />
                    <text x="34" y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                      {tick}%
                    </text>
                  </g>
                );
              })}

              {result.groupBreakdown.map((g, i) => {
                const slot = (446 - 48) / result.groupBreakdown.length;
                const barW = 32;
                const x = 48 + i * slot + (slot - barW) / 2;
                const barH = Math.max(2, (g.accuracy / 100) * 145);
                const y = 175 - barH;
                const fill = g.accuracy >= 70 ? '#059669' : g.accuracy >= 45 ? '#2563EB' : '#DC2626';
                return (
                  <g key={g.stimulusId}>
                    <rect x={x} y={y} width={barW} height={barH} rx="6" fill={fill} opacity={g.correct === 0 ? 0.35 : 0.92} />
                    <text
                      x={x + barW / 2}
                      y={y - 6}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fill="#0F172A"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {g.correct}/{g.total}
                    </text>
                    <text x={x + barW / 2} y="196" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">
                      {g.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>

        {/* Per Competency Breakdown */}
        <section className="bg-white rounded-2xl border border-[#DCE5F2] p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#0B1528]">Analisis Kompetensi Literasi</h3>
              <p className="text-xs text-[#64748B]">Ketepatan berdasarkan jenis keterampilan membaca kritis</p>
            </div>
            <Award className="w-5 h-5 text-[#B48324]" aria-hidden="true" />
          </div>

          <div className="space-y-3.5">
            {result.skillBreakdown.map((s) => {
              const barColor = s.accuracy >= 70 ? 'bg-[#059669]' : s.accuracy >= 45 ? 'bg-[#2563EB]' : 'bg-[#DC2626]';
              return (
                <div key={s.skill} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                    <span className="font-semibold text-[#0F172A]">{s.skill}</span>
                    <span className="font-mono text-[#475569] tabular-nums whitespace-nowrap">
                      {s.correct}/{s.total} · {formatPercent(s.accuracy)}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${barColor} transition-all duration-500`}
                      style={{ width: `${s.accuracy}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Strengths, Weaknesses & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <section className="bg-white rounded-2xl border border-[#DCE5F2] p-5 shadow-sm space-y-3">
          <h3 className="inline-flex items-center gap-2 text-sm font-bold text-[#047857]">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Sudah Dikuasai
          </h3>
          {result.strengths.length > 0 ? (
            <ul className="space-y-2 text-sm text-[#1E293B]">
              {result.strengths.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="text-[#059669] font-bold">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#64748B] leading-relaxed">
              Belum ada aspek di atas 70%. Fokuskan latihan pada pembahasan bertahap untuk membangun penguasaan awal.
            </p>
          )}
        </section>

        <section className="bg-white rounded-2xl border border-[#DCE5F2] p-5 shadow-sm space-y-3">
          <h3 className="inline-flex items-center gap-2 text-sm font-bold text-[#B91C1C]">
            <XCircle className="w-4 h-4" aria-hidden="true" />
            Perlu Ditingkatkan
          </h3>
          {result.weaknesses.length > 0 ? (
            <ul className="space-y-2 text-sm text-[#1E293B]">
              {result.weaknesses.map((w) => (
                <li key={w} className="flex items-center gap-2">
                  <span className="text-[#DC2626] font-bold">!</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#065F46] leading-relaxed">
              Tidak ada aspek di bawah 60%. Kinerja belajarmu sudah merata — terus pertahankan ritme!
            </p>
          )}
        </section>

        <section className="bg-white rounded-2xl border border-[#DCE5F2] p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-[#0B1528]">Rekomendasi Strategi Belajar</h3>
          <ul className="space-y-2.5 text-[13.5px] text-[#334155] leading-relaxed">
            {result.recommendations.map((rec, idx) => (
              <li key={idx} className="border-b border-[#F1F5F9] last:border-b-0 pb-2 last:pb-0">
                {rec}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};
