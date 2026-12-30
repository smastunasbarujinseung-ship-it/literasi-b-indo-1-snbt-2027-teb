export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type AppScreen = 'cover' | 'latihan' | 'tryout' | 'results' | 'review';

export type SkillCategory =
  | 'Informasi Tersurat'
  | 'Inferensi & Simpulan'
  | 'Makna Kata & Istilah'
  | 'Analisis Grafik & Rumus'
  | 'Evaluasi & Argumentasi'
  | 'Unsur Intrinsik & Tujuan Penulis';

export interface QuestionOption {
  key: OptionKey;
  /** Exact display text supporting inline markers: *italic*, [[frac:num|den]], _{sub}, ^{sup} */
  text: string;
  /** Clean plain text for Web Speech API narration (with natural spoken math/terms) */
  spokenText?: string;
}

export interface DistractorExplanation {
  key: OptionKey;
  reason: string;
}

export interface Pembahasan {
  analisisStimulus: string;
  intiPermasalahan: string;
  alasanBenar: string;
  alasanPilihanLain: DistractorExplanation[];
  strategiBerpikir: string;
  caraCepat: string;
  tipsJebakan: string;
}

export interface Question {
  number: number; // 1–30 exact from PDF
  stimulusId: string;
  stem: string;
  spokenStem?: string;
  options: QuestionOption[];
  correctAnswer: OptionKey;
  skill: SkillCategory;
  /** Transparent 1PL/Rasch item difficulty parameter b (assumed prior, range ~ -1.3 to +1.4) */
  difficulty: number;
  pembahasan: Pembahasan;
}

export interface StimulusImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface StimulusGroup {
  id: string;
  label: string; // e.g., "Teks 1"
  printedHeading: string; // Exact heading from PDF
  questionRangeLabel: string; // Actual grouped questions, e.g., "Soal 1–4"
  editorialNote?: string; // Transparent note when PDF heading range is shifted by 1
  paragraphs: string[];
  source: string;
  image?: StimulusImage;
  /** High-resolution clean PDF crop of the full stimulus block for pixel-exact fidelity */
  stimulusSheetImage?: StimulusImage;
  /** Concise original spoken summary used when the stimulus is displayed as an authentic PDF sheet image */
  narrationSummary?: string;
  questions: Question[];
}

export interface PersistedProgress {
  version: number;
  latihanAnswers: Record<number, OptionKey>;
  tryoutAnswers: Record<number, OptionKey>;
  tryoutFlagged: number[];
  tryoutRemainingSeconds: number;
  tryoutStarted: boolean;
  tryoutCompleted: boolean;
  tryoutSubmittedAt: string | null;
  lastGroupIndexLatihan: number;
  lastGroupIndexTryout: number;
  speechRate: number;
}

export interface SkillBreakdown {
  skill: SkillCategory;
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  accuracy: number;
}

export interface GroupBreakdown {
  stimulusId: string;
  label: string;
  questionRangeLabel: string;
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  accuracy: number;
}

export interface IRTResult {
  /** Simulated 1PL/Rasch ability estimate theta in [-3, 3] */
  theta: number;
  /** Standard error of theta estimate */
  standardError: number;
  /** Scaled score strictly clamped to [200, 800] */
  irtScore: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  skillBreakdown: SkillBreakdown[];
  groupBreakdown: GroupBreakdown[];
  strengths: SkillCategory[];
  weaknesses: SkillCategory[];
  recommendations: string[];
  motivationMessage: string;
}

export interface NarrationSegment {
  text: string;
  lang: 'id-ID' | 'en-US';
}

export type NarratorStatus = 'idle' | 'playing' | 'paused';
