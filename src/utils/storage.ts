import { OptionKey, PersistedProgress } from '../types/exam';
import { createInitialProgress, TRYOUT_DURATION_SECONDS } from './format';

const STORAGE_KEY = 'lbi_gacor_mister_jonas_1_progress_v1';
const VALID_OPTIONS = new Set<string>(['A', 'B', 'C', 'D', 'E']);

function sanitizeAnswerMap(raw: unknown): Record<number, OptionKey> {
  const out: Record<number, OptionKey> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const num = Number(k);
    if (Number.isInteger(num) && num >= 1 && num <= 30 && typeof v === 'string' && VALID_OPTIONS.has(v)) {
      out[num] = v as OptionKey;
    }
  }
  return out;
}

export function loadProgress(): PersistedProgress {
  const fallback = createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    if (!parsed || typeof parsed !== 'object') return fallback;

    const flagged = Array.isArray(parsed.tryoutFlagged)
      ? parsed.tryoutFlagged.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= 30)
      : [];

    const remaining =
      typeof parsed.tryoutRemainingSeconds === 'number' &&
      Number.isFinite(parsed.tryoutRemainingSeconds) &&
      parsed.tryoutRemainingSeconds >= 0 &&
      parsed.tryoutRemainingSeconds <= TRYOUT_DURATION_SECONDS
        ? Math.floor(parsed.tryoutRemainingSeconds)
        : TRYOUT_DURATION_SECONDS;

    const speechRate =
      typeof parsed.speechRate === 'number' && parsed.speechRate >= 0.6 && parsed.speechRate <= 1.8
        ? parsed.speechRate
        : 1;

    return {
      version: 1,
      latihanAnswers: sanitizeAnswerMap(parsed.latihanAnswers),
      tryoutAnswers: sanitizeAnswerMap(parsed.tryoutAnswers),
      tryoutFlagged: Array.from(new Set(flagged)),
      tryoutRemainingSeconds: remaining,
      tryoutStarted: Boolean(parsed.tryoutStarted),
      tryoutCompleted: Boolean(parsed.tryoutCompleted),
      tryoutSubmittedAt: typeof parsed.tryoutSubmittedAt === 'string' ? parsed.tryoutSubmittedAt : null,
      lastGroupIndexLatihan:
        typeof parsed.lastGroupIndexLatihan === 'number' && parsed.lastGroupIndexLatihan >= 0 && parsed.lastGroupIndexLatihan <= 6
          ? Math.floor(parsed.lastGroupIndexLatihan)
          : 0,
      lastGroupIndexTryout:
        typeof parsed.lastGroupIndexTryout === 'number' && parsed.lastGroupIndexTryout >= 0 && parsed.lastGroupIndexTryout <= 6
          ? Math.floor(parsed.lastGroupIndexTryout)
          : 0,
      speechRate,
    };
  } catch {
    return fallback;
  }
}

export function saveProgress(progress: PersistedProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors gracefully
  }
}
