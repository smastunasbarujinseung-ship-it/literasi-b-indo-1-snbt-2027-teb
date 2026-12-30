import React, { useState } from 'react';
import { BookOpen, Info, Maximize2 } from 'lucide-react';
import { StimulusGroup, StimulusImage } from '../types/exam';
import { NarratorBar } from './NarratorBar';
import { RichText } from './RichText';

interface StimulusViewerProps {
  group: StimulusGroup;
  speechRate: number;
  onRateChange: (rate: number) => void;
  onZoomImage: (image: StimulusImage) => void;
}

export const StimulusViewer: React.FC<StimulusViewerProps> = ({
  group,
  speechRate,
  onRateChange,
  onZoomImage,
}) => {
  const [sheetFailed, setSheetFailed] = useState(false);

  const hasSheetImage = Boolean(group.stimulusSheetImage && !sheetFailed);
  const narratorText = hasSheetImage
    ? group.narrationSummary || ''
    : `${group.printedHeading}. ${group.paragraphs.join(' ')}`;

  const narratorLabel = hasSheetImage ? 'Ringkasan Audio Stimulus' : 'Narator Stimulus';

  return (
    <section
      className="bg-white rounded-2xl border border-[#DCE5F2] shadow-sm overflow-hidden flex flex-col"
      aria-label={`Stimulus bacaan ${group.label}`}
    >
      {/* Header */}
      <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-[#E8EEF7] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[#0B1528]">
            <BookOpen className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-bold tracking-tight">
              {group.label} · {group.questionRangeLabel}
            </h2>
          </div>
          {hasSheetImage && group.stimulusSheetImage && (
            <button
              type="button"
              onClick={() => onZoomImage(group.stimulusSheetImage!)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] hover:bg-[#EFF6FF] hover:border-[#2563EB]/40 text-[#0F172A] px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              aria-label={`Perbesar naskah ${group.label}`}
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
              Perbesar Teks
            </button>
          )}
        </div>

        <p className="text-xs text-[#64748B]">
          Judul pada PDF asli: <span className="font-medium text-[#334155]">{group.printedHeading}</span>
        </p>

        {group.editorialNote && (
          <div className="flex items-start gap-2.5 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-2.5 text-xs text-[#78350F] leading-relaxed">
            <Info className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <p>{group.editorialNote}</p>
          </div>
        )}

        {narratorText && (
          <NarratorBar
            id={`stimulus-${group.id}`}
            label={narratorLabel}
            text={narratorText}
            rate={speechRate}
            onRateChange={onRateChange}
            compact
          />
        )}
      </div>

      {/* Body: Either crisp PDF Sheet Image (Teks 2–7) OR Serif Text (Teks 1) */}
      <div className="p-5 sm:p-6 space-y-5">
        {hasSheetImage && group.stimulusSheetImage ? (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onZoomImage(group.stimulusSheetImage!)}
              className="group w-full text-left rounded-xl border border-[#E2E8F0] bg-white overflow-hidden hover:border-[#2563EB]/50 transition-colors focus-visible:outline-2"
              aria-label={`Klik untuk memperbesar stimulus ${group.label}`}
            >
              <img
                src={group.stimulusSheetImage.src}
                alt={group.stimulusSheetImage.alt}
                referrerPolicy="no-referrer"
                onError={() => setSheetFailed(true)}
                className="w-full h-auto block"
              />
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
              <p className="leading-relaxed">
                {group.stimulusSheetImage.caption}
              </p>
              <span className="text-[#2563EB] font-semibold whitespace-nowrap shrink-0">
                Klik naskah untuk zoom
              </span>
            </div>

            {/* Dedicated zoomable graph card for Teks 2 */}
            {group.image && (
              <div className="pt-2 border-t border-[#E8EEF7]">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <p className="text-xs font-semibold text-[#0F172A]">
                    Visualisasi Grafik Terpisah (Resolusi Tinggi)
                  </p>
                  <button
                    type="button"
                    onClick={() => onZoomImage(group.image!)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Perbesar Grafik
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onZoomImage(group.image!)}
                  className="w-full rounded-xl border border-[#DCE5F2] bg-white p-3 hover:border-[#2563EB]/50 transition-colors"
                  aria-label="Perbesar grafik Fluida Bingham dan Fluida Newtonian"
                >
                  <img
                    src={group.image.src}
                    alt={group.image.alt}
                    referrerPolicy="no-referrer"
                    className="w-full max-w-[460px] mx-auto h-auto block"
                  />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4 font-serif text-[16px] sm:text-[17px] leading-[1.82] text-[#1E293B]">
            {group.paragraphs.length > 0 ? (
              group.paragraphs.map((para, i) => (
                <p key={i} className="text-justify sm:text-left">
                  <RichText text={para} />
                </p>
              ))
            ) : (
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm font-sans text-[#475569]">
                Gambar stimulus tidak berhasil dimuat. Pastikan koneksi aset lokal tersedia.
              </div>
            )}
            <p className="text-right font-sans text-xs sm:text-[13px] text-[#64748B] pt-1">
              {group.source}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
