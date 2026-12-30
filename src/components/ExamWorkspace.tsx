import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Grid3X3, Send, X } from 'lucide-react';
import { OptionKey, StimulusGroup, StimulusImage } from '../types/exam';
import { countAnswered, TOTAL_QUESTIONS } from '../utils/format';
import { QuestionCard } from './QuestionCard';
import { StimulusViewer } from './StimulusViewer';

interface ExamWorkspaceProps {
  groups: StimulusGroup[];
  currentGroupIndex: number;
  mode: 'latihan' | 'tryout' | 'review';
  answers: Record<number, OptionKey>;
  flagged: number[];
  openPembahasanIds: number[];
  speechRate: number;
  onChangeGroup: (index: number) => void;
  onJumpToQuestion: (groupIndex: number, questionNumber: number) => void;
  onSelectOption: (questionNumber: number, option: OptionKey) => void;
  onToggleFlag: (questionNumber: number) => void;
  onTogglePembahasan: (questionNumber: number) => void;
  onRateChange: (rate: number) => void;
  onZoomImage: (image: StimulusImage) => void;
  onRequestFinishTryout: () => void;
  onBackToResults: () => void;
}

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  groups,
  currentGroupIndex,
  mode,
  answers,
  flagged,
  openPembahasanIds,
  speechRate,
  onChangeGroup,
  onJumpToQuestion,
  onSelectOption,
  onToggleFlag,
  onTogglePembahasan,
  onRateChange,
  onZoomImage,
  onRequestFinishTryout,
  onBackToResults,
}) => {
  const [navOpen, setNavOpen] = useState(false);

  const currentGroup = groups[currentGroupIndex];
  const answeredCount = countAnswered(answers);
  const progressPercent = (answeredCount / TOTAL_QUESTIONS) * 100;
  const isTryout = mode === 'tryout';
  const isReview = mode === 'review';
  const flaggedSet = new Set(flagged);

  const handleJump = (qNum: number) => {
    const idx = groups.findIndex((g) => g.questions.some((q) => q.number === qNum));
    if (idx >= 0) {
      onJumpToQuestion(idx, qNum);
      setNavOpen(false);
    }
  };

  return (
    <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-5">
      {/* Workspace Toolbar: Progress + Group Tabs + Navigator Toggle + Submit */}
      <div className="bg-white rounded-2xl border border-[#DCE5F2] p-4 shadow-sm space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
            <span className="font-bold text-[#0B1528]">
              {currentGroup.label} ({currentGroup.questionRangeLabel})
            </span>
            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
            <span className="text-[#475569] tabular-nums">
              Terjawab <strong className="text-[#0F172A]">{answeredCount}</strong>/{TOTAL_QUESTIONS}
            </span>
            {isTryout && flagged.length > 0 && (
              <>
                <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                <span className="text-[#B45309] font-semibold tabular-nums">
                  {flagged.length} ditandai
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setNavOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] hover:bg-[#EFF6FF] hover:border-[#2563EB]/40 text-[#0F172A] px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap min-h-[38px]"
              aria-expanded={navOpen}
            >
              {navOpen ? (
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Grid3X3 className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
              )}
              <span>Navigasi Soal</span>
            </button>

            {isTryout && (
              <button
                type="button"
                onClick={onRequestFinishTryout}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap min-h-[38px]"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Akhiri Try Out</span>
              </button>
            )}

            {isReview && (
              <button
                type="button"
                onClick={onBackToResults}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1528] hover:bg-[#1E293B] text-white px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap min-h-[38px]"
              >
                Kembali ke Hasil
              </button>
            )}
          </div>
        </div>

        {/* Thin Linear Progress Bar */}
        <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden" aria-hidden="true">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Segmented Stimulus Group Switcher */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
          role="tablist"
          aria-label="Pilih kelompok teks bacaan"
        >
          {groups.map((group, idx) => {
            const active = idx === currentGroupIndex;
            const groupDone = group.questions.filter((q) => Boolean(answers[q.number])).length;
            const groupTotal = group.questions.length;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeGroup(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[36px] flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#0B1528] text-white'
                    : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
                }`}
              >
                <span>{group.label}</span>
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    active ? 'text-[#22D3EE]' : groupDone === groupTotal ? 'text-[#059669]' : 'text-[#64748B]'
                  }`}
                >
                  {groupDone}/{groupTotal}
                </span>
              </button>
            );
          })}
        </div>

        {/* Expandable 1–30 Question Number Grid */}
        {navOpen && (
          <div className="pt-3 border-t border-[#E8EEF7] animate-panel-reveal space-y-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#475569]">
              <span className="font-semibold text-[#0F172A]">Keterangan:</span>
              <span>Biru solid = Dijawab</span>
              <span>·</span>
              <span>Kuning = Ditandai tinjau</span>
              <span>·</span>
              <span>Abu-abu = Belum dijawab</span>
              {isReview && (
                <>
                  <span>·</span>
                  <span className="text-[#059669] font-semibold">Hijau = Benar</span>
                  <span>·</span>
                  <span className="text-[#DC2626] font-semibold">Merah = Salah</span>
                </>
              )}
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
              {groups.flatMap((g) =>
                g.questions.map((q) => {
                  const ans = answers[q.number];
                  const isFl = flaggedSet.has(q.number);
                  const isCurrentGroup = g.id === currentGroup.id;

                  let tileClass = 'bg-[#F1F5F9] text-[#334155] border-[#CBD5E1] hover:bg-[#E2E8F0]';
                  if (isReview) {
                    if (ans === q.correctAnswer) {
                      tileClass = 'bg-[#059669] text-white border-[#059669]';
                    } else if (ans) {
                      tileClass = 'bg-[#DC2626] text-white border-[#DC2626]';
                    } else {
                      tileClass = 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]';
                    }
                  } else if (isFl) {
                    tileClass = 'bg-[#FEF3C7] text-[#92400E] border-[#D97706] font-bold';
                  } else if (ans) {
                    tileClass = 'bg-[#2563EB] text-white border-[#2563EB]';
                  }

                  return (
                    <button
                      key={q.number}
                      type="button"
                      onClick={() => handleJump(q.number)}
                      className={`h-10 rounded-lg border font-mono text-xs font-semibold tabular-nums transition-transform hover:scale-[1.04] ${tileClass} ${
                        isCurrentGroup ? 'ring-2 ring-[#0B1528]/30 ring-offset-1' : ''
                      }`}
                      aria-label={`Lompat ke soal ${q.number}${ans ? ', sudah dijawab' : ', belum dijawab'}${
                        isFl ? ', ditandai tinjau' : ''
                      }`}
                    >
                      {q.number}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {/* Main Split-Pane Desktop Layout (Stimulus sticky left, Questions right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        <div className="lg:col-span-6 lg:sticky lg:top-[72px] lg:max-h-[calc(100vh-92px)] lg:overflow-y-auto reading-scroll pr-0 lg:pr-1">
          <StimulusViewer
            group={currentGroup}
            speechRate={speechRate}
            onRateChange={onRateChange}
            onZoomImage={onZoomImage}
          />
        </div>

        <div className="lg:col-span-6 space-y-5">
          {currentGroup.questions.map((question) => (
            <QuestionCard
              key={question.number}
              question={question}
              mode={mode}
              selectedOption={answers[question.number]}
              isFlagged={flaggedSet.has(question.number)}
              isPembahasanOpen={!isTryout && openPembahasanIds.includes(question.number)}
              speechRate={speechRate}
              onSelectOption={onSelectOption}
              onToggleFlag={onToggleFlag}
              onTogglePembahasan={onTogglePembahasan}
              onRateChange={onRateChange}
            />
          ))}

          {/* Group Bottom Navigation */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 pb-2">
            <button
              type="button"
              disabled={currentGroupIndex === 0}
              onClick={() => onChangeGroup(currentGroupIndex - 1)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] disabled:opacity-45 disabled:cursor-not-allowed text-[#0F172A] px-5 py-3 text-sm font-semibold transition-colors min-h-[48px]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Teks Sebelumnya</span>
            </button>

            {currentGroupIndex < groups.length - 1 ? (
              <button
                type="button"
                onClick={() => onChangeGroup(currentGroupIndex + 1)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1528] hover:bg-[#1E3A8A] text-white px-6 py-3 text-sm font-bold transition-colors min-h-[48px]"
              >
                <span>Lanjut ke {groups[currentGroupIndex + 1].label}</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : isTryout ? (
              <button
                type="button"
                onClick={onRequestFinishTryout}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 py-3 text-sm font-bold transition-colors min-h-[48px]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>SELESAIKAN TRY OUT</span>
              </button>
            ) : isReview ? (
              <button
                type="button"
                onClick={onBackToResults}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 py-3 text-sm font-bold transition-colors min-h-[48px]"
              >
                <span>Lihat Ringkasan Hasil</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onChangeGroup(0)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 py-3 text-sm font-bold transition-colors min-h-[48px]"
              >
                <span>Ulas Lagi dari Teks 1</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
