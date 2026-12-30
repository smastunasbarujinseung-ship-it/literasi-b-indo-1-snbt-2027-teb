import React from 'react';
import { BookOpenCheck, CheckCircle2, ChevronDown, ChevronUp, Flag, XCircle } from 'lucide-react';
import { OptionKey, Question } from '../types/exam';
import { buildQuestionSpeechText } from '../utils/format';
import { NarratorBar } from './NarratorBar';
import { PembahasanPanel } from './PembahasanPanel';
import { RichText } from './RichText';

interface QuestionCardProps {
  question: Question;
  mode: 'latihan' | 'tryout' | 'review';
  selectedOption?: OptionKey;
  isFlagged?: boolean;
  isPembahasanOpen: boolean;
  speechRate: number;
  onSelectOption: (questionNumber: number, option: OptionKey) => void;
  onToggleFlag: (questionNumber: number) => void;
  onTogglePembahasan: (questionNumber: number) => void;
  onRateChange: (rate: number) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  mode,
  selectedOption,
  isFlagged = false,
  isPembahasanOpen,
  speechRate,
  onSelectOption,
  onToggleFlag,
  onTogglePembahasan,
  onRateChange,
}) => {
  const isTryout = mode === 'tryout';
  const showFeedback = (mode === 'latihan' && Boolean(selectedOption)) || mode === 'review';
  const isCorrect = selectedOption === question.correctAnswer;
  const speechText = buildQuestionSpeechText(question);

  return (
    <article
      id={`soal-${question.number}`}
      className={`question-wave-frame scroll-mt-20 ${isFlagged ? 'is-flagged' : ''}`}
      aria-label={`Soal nomor ${question.number}`}
    >
      <div className="question-wave-inner p-5 sm:p-6">
        {/* Top Row: Question Number & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#E8EEF7]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span className="inline-flex items-center justify-center rounded-lg bg-[#0B1528] text-white font-mono text-xs font-bold px-2.5 py-1 tabular-nums">
              Soal {question.number}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#475569]">{question.skill}</span>
            {showFeedback && selectedOption && (
              <>
                <span aria-hidden="true">·</span>
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    isCorrect ? 'text-[#059669]' : 'text-[#DC2626]'
                  }`}
                >
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Benar
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      Kurang Tepat
                    </>
                  )}
                </span>
              </>
            )}
            {mode === 'review' && !selectedOption && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#B45309]">Tidak Dijawab</span>
              </>
            )}
          </div>

          {isTryout && (
            <button
              type="button"
              onClick={() => onToggleFlag(question.number)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[34px] ${
                isFlagged
                  ? 'border-[#D97706] bg-[#FEF3C7] text-[#92400E]'
                  : 'border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[#475569]'
              }`}
              aria-pressed={isFlagged}
              aria-label={
                isFlagged
                  ? `Hapus tanda tinjau soal ${question.number}`
                  : `Tandai soal ${question.number} untuk ditinjau kembali`
              }
            >
              <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-current' : ''}`} aria-hidden="true" />
              {isFlagged ? 'Ditandai Tinjau' : 'Tandai Tinjau'}
            </button>
          )}
        </div>

        {/* Question Stem */}
        <p className="mt-4 text-[15.5px] sm:text-[16.5px] font-semibold leading-[1.65] text-[#0F172A]">
          <RichText text={question.stem} />
        </p>

        {/* Narrator for Question + Options */}
        <div className="mt-3.5">
          <NarratorBar
            id={`question-${question.number}`}
            label={`Narator Soal ${question.number}`}
            text={speechText}
            rate={speechRate}
            onRateChange={onRateChange}
            compact
          />
        </div>

        {/* Options A–E */}
        <fieldset className="mt-4 space-y-2.5" aria-label={`Pilihan jawaban soal nomor ${question.number}`}>
          <legend className="sr-only">Pilihan jawaban soal {question.number}</legend>
          {question.options.map((option) => {
            const isSelected = selectedOption === option.key;
            const isKey = option.key === question.correctAnswer;

            let optionStyle =
              'border-[#DCE5F2] bg-white hover:border-[#2563EB]/60 hover:bg-[#F8FAFF] text-[#0F172A]';
            let letterStyle = 'bg-[#F1F5F9] text-[#0F172A] border-[#CBD5E1]';
            let statusIcon: React.ReactNode = null;

            if (showFeedback) {
              if (isKey) {
                optionStyle = 'border-[#10B981] bg-[#ECFDF5] text-[#064E3B]';
                letterStyle = 'bg-[#059669] text-white border-[#059669]';
                statusIcon = (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#047857] shrink-0 ml-auto">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Kunci</span>
                  </span>
                );
              } else if (isSelected && !isKey) {
                optionStyle = 'border-[#EF4444] bg-[#FEF2F2] text-[#7F1D1D]';
                letterStyle = 'bg-[#DC2626] text-white border-[#DC2626]';
                statusIcon = (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B91C1C] shrink-0 ml-auto">
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Pilihanmu</span>
                  </span>
                );
              } else {
                optionStyle = 'border-[#E2E8F0] bg-[#F8FAFC]/70 text-[#475569]';
              }
            } else if (isSelected) {
              optionStyle = 'border-[#2563EB] bg-[#EFF6FF] text-[#0B1528] ring-1 ring-[#2563EB]/30';
              letterStyle = 'bg-[#2563EB] text-white border-[#2563EB]';
            }

            return (
              <button
                key={option.key}
                type="button"
                disabled={mode === 'review'}
                onClick={() => onSelectOption(question.number, option.key)}
                className={`w-full text-left flex items-center gap-3 rounded-xl border px-3.5 sm:px-4 py-3 sm:py-3.5 transition-all min-h-[50px] ${optionStyle} ${
                  mode === 'review' ? 'cursor-default' : 'active:scale-[0.995]'
                }`}
                aria-pressed={isSelected}
              >
                <span
                  className={`w-8 h-8 rounded-lg border flex items-center justify-center font-mono text-xs sm:text-sm font-bold shrink-0 transition-colors ${letterStyle}`}
                >
                  {option.key}
                </span>
                <span className="text-[14.5px] sm:text-[15.5px] leading-snug font-medium">
                  <RichText text={option.text} />
                </span>
                {statusIcon}
              </button>
            );
          })}
        </fieldset>

        {/* Pembahasan Button (Locked during active Try Out!) */}
        {!isTryout && (
          <div className="mt-5 pt-4 border-t border-[#E8EEF7]">
            <button
              type="button"
              onClick={() => onTogglePembahasan(question.number)}
              aria-expanded={isPembahasanOpen}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors min-h-[44px] ${
                isPembahasanOpen
                  ? 'bg-[#0B1528] text-white hover:bg-[#1E293B]'
                  : 'bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE]'
              }`}
            >
              <BookOpenCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isPembahasanOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
              {isPembahasanOpen ? (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>

            {isPembahasanOpen && (
              <PembahasanPanel
                question={question}
                speechRate={speechRate}
                onRateChange={onRateChange}
              />
            )}
          </div>
        )}
      </div>
    </article>
  );
};
