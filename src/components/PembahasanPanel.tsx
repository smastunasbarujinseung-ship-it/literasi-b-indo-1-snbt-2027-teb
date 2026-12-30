import React from 'react';
import { CheckCircle2, Compass, Lightbulb, ShieldAlert, Zap } from 'lucide-react';
import { Question } from '../types/exam';
import { NarratorBar } from './NarratorBar';
import { RichText } from './RichText';

interface PembahasanPanelProps {
  question: Question;
  speechRate: number;
  onRateChange: (rate: number) => void;
}

export const PembahasanPanel: React.FC<PembahasanPanelProps> = ({
  question,
  speechRate,
  onRateChange,
}) => {
  const { pembahasan, correctAnswer } = question;
  const correctOpt = question.options.find((o) => o.key === correctAnswer);

  const formalNarration = [
    `Pembahasan formal soal nomor ${question.number}.`,
    `Kunci jawaban yang benar adalah ${correctAnswer}${correctOpt ? `: ${correctOpt.spokenText || correctOpt.text}` : ''}.`,
    `Analisis stimulus: ${pembahasan.analisisStimulus}`,
    `Inti permasalahan: ${pembahasan.intiPermasalahan}`,
    `Mengapa benar: ${pembahasan.alasanBenar}`,
    `Mengapa pilihan lain tidak tepat: ${pembahasan.alasanPilihanLain
      .map((d) => `Pilihan ${d.key}: ${d.reason}`)
      .join(' ')}`,
    `Strategi berpikir: ${pembahasan.strategiBerpikir}`,
  ].join(' ');

  const fastNarration = [
    `Pembahasan cara cepat soal nomor ${question.number}.`,
    `${pembahasan.caraCepat}`,
    `Tips agar tidak terjebak: ${pembahasan.tipsJebakan}`,
  ].join(' ');

  return (
    <div
      className="mt-5 rounded-xl border border-[#BFDBFE] bg-[#F8FAFF] overflow-hidden animate-panel-reveal"
      data-testid={`pembahasan-${question.number}`}
    >
      {/* Top Key Banner */}
      <div className="px-4 sm:px-5 py-3.5 bg-[#0B1528] text-white flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0" aria-hidden="true" />
          <span className="text-xs sm:text-sm font-bold">
            Kunci Jawaban: <span className="text-[#FDE68A]">{correctAnswer}</span>
          </span>
        </div>
        <span className="text-[11px] text-[#CBD5E1]">
          Kompetensi: {question.skill}
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-5 text-[14px] leading-relaxed text-[#1E293B]">
        {/* Section A: Pembahasan Formal */}
        <div className="space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h4 className="text-sm font-bold text-[#0B1528]">
              A. Pembahasan Formal
            </h4>
            <NarratorBar
              id={`formal-${question.number}`}
              label="Audio Formal"
              text={formalNarration}
              rate={speechRate}
              onRateChange={onRateChange}
              compact
            />
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div className="rounded-lg bg-white border border-[#DCE5F2] p-3.5">
              <p className="text-xs font-bold text-[#2563EB] mb-1">Analisis Stimulus</p>
              <p><RichText text={pembahasan.analisisStimulus} /></p>
            </div>

            <div className="rounded-lg bg-white border border-[#DCE5F2] p-3.5">
              <p className="text-xs font-bold text-[#2563EB] mb-1">Inti Permasalahan</p>
              <p><RichText text={pembahasan.intiPermasalahan} /></p>
            </div>

            <div className="rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] p-3.5">
              <p className="text-xs font-bold text-[#047857] mb-1">
                Alasan Jawaban {correctAnswer} Benar
              </p>
              <p className="text-[#064E3B]"><RichText text={pembahasan.alasanBenar} /></p>
            </div>

            <div className="rounded-lg bg-white border border-[#DCE5F2] p-3.5">
              <p className="text-xs font-bold text-[#475569] mb-2">
                Analisis Pilihan Lain yang Tidak Tepat
              </p>
              <ul className="space-y-1.5">
                {pembahasan.alasanPilihanLain.map((item) => (
                  <li key={item.key} className="flex items-start gap-2 text-[13.5px]">
                    <span className="font-mono font-semibold text-[#DC2626] shrink-0 mt-0.5">
                      {item.key}.
                    </span>
                    <span className="text-[#334155]">
                      <RichText text={item.reason} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-2.5 rounded-lg bg-white border border-[#DCE5F2] p-3.5">
              <Compass className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold text-[#0E7490] mb-0.5">Strategi Berpikir</p>
                <p><RichText text={pembahasan.strategiBerpikir} /></p>
              </div>
            </div>
          </div>
        </div>

        {/* Section B: Pembahasan Cara Cepat */}
        <div className="pt-4 border-t border-[#DCE5F2] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h4 className="text-sm font-bold text-[#0B1528] inline-flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#B48324]" aria-hidden="true" />
              B. Pembahasan Cara Cepat
            </h4>
            <NarratorBar
              id={`fast-${question.number}`}
              label="Audio Cara Cepat"
              text={fastNarration}
              rate={speechRate}
              onRateChange={onRateChange}
              compact
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg bg-[#FFFBEB] border border-[#FDE68A] p-3.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#92400E] mb-1">
                <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                Langkah Cepat SNBT
              </p>
              <p className="text-[#451A03] font-medium">
                <RichText text={pembahasan.caraCepat} />
              </p>
            </div>

            <div className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] p-3.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#991B1B] mb-1">
                <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                Tips Hindari Jebakan
              </p>
              <p className="text-[#7F1D1D]">
                <RichText text={pembahasan.tipsJebakan} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
