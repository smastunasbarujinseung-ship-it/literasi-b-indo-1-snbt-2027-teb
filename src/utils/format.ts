import { OptionKey, PersistedProgress, Question } from '../types/exam';

export const TRYOUT_DURATION_SECONDS = 42 * 60 + 30; // 42,5 menit = 2550 detik sesuai PDF
export const TOTAL_QUESTIONS = 30;

export function formatTimeMMSS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

/**
 * Strips inline formatting markers (*italic*, [[frac:a|b]], _{x}, ^{y})
 * into natural readable text for Web Speech API narration.
 */
export function stripFormattingToSpeech(raw: string): string {
  return raw
    .replace(/\[\[frac:([^|\]]+)\|([^\]]+)\]\]/g, (_, num: string, den: string) => {
      return `${cleanSymbolForSpeech(num)} per ${cleanSymbolForSpeech(den)}`;
    })
    .replace(/\^\{([^}]+)\}/g, (_, exp: string) => {
      if (exp === '2') return ' kuadrat';
      if (exp === '3') return ' pangkat tiga';
      return ` pangkat ${exp}`;
    })
    .replace(/_\{([^}]+)\}/g, (_, sub: string) => ` ${sub}`)
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/σ₀/g, 'sigma nol')
    .replace(/σ/g, 'sigma')
    .replace(/η/g, 'eta')
    .replace(/→/g, ' menuju ')
    .replace(/−/g, ' dikurangi ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanSymbolForSpeech(raw: string): string {
  return raw
    .replace(/v_\{0\}\^\{2\}/g, 'v nol kuadrat')
    .replace(/v_\{0\}/g, 'v nol')
    .replace(/\^\{2\}/g, ' kuadrat')
    .replace(/_\{0\}/g, ' nol')
    .replace(/σ₀/g, 'sigma nol')
    .replace(/σ/g, 'sigma')
    .replace(/η/g, 'eta')
    .replace(/−/g, 'negatif ')
    .trim();
}

export function buildQuestionSpeechText(question: Question): string {
  const stemText = question.spokenStem || stripFormattingToSpeech(question.stem);
  const optionsText = question.options
    .map((opt) => {
      const spoken = opt.spokenText || stripFormattingToSpeech(opt.text);
      return `Pilihan ${opt.key}: ${spoken}`;
    })
    .join('. ');
  return `Soal nomor ${question.number}. ${stemText}. ${optionsText}.`;
}

export function createInitialProgress(): PersistedProgress {
  return {
    version: 1,
    latihanAnswers: {},
    tryoutAnswers: {},
    tryoutFlagged: [],
    tryoutRemainingSeconds: TRYOUT_DURATION_SECONDS,
    tryoutStarted: false,
    tryoutCompleted: false,
    tryoutSubmittedAt: null,
    lastGroupIndexLatihan: 0,
    lastGroupIndexTryout: 0,
    speechRate: 1,
  };
}

export function countAnswered(answers: Record<number, OptionKey>): number {
  return Object.keys(answers).length;
}
