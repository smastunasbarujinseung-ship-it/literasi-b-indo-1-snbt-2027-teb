import { NarrationSegment, NarratorStatus } from '../types/exam';
import { stripFormattingToSpeech } from './format';

/**
 * Known English terms/phrases that actually appear in the PDF texts and explanations,
 * allowing bilingual voice switching when reading mixed Indonesian–English passages.
 */
const ENGLISH_PHRASE_PATTERN =
  /\b(Sustainable Development Goals|fear of missing out|scarcity marketing|blind box|Fluida Bingham|Newtonian|non-Newtonian|Blackpink|Pop Mart|influencer|FOMO|SDGs)\b/gi;

const KEEP_INDONESIAN_TERMS = new Set(['fluida bingham']);

/**
 * Splits Indonesian prose into clean Indonesian & English narration segments so
 * Web Speech API automatically switches voice language for English phrases.
 */
export function splitBilingualSegments(rawText: string): NarrationSegment[] {
  const cleanText = stripFormattingToSpeech(rawText);
  if (!cleanText) return [];

  const segments: NarrationSegment[] = [];
  let lastIndex = 0;

  ENGLISH_PHRASE_PATTERN.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = ENGLISH_PHRASE_PATTERN.exec(cleanText)) !== null) {
    const matchedWord = match[0];
    if (KEEP_INDONESIAN_TERMS.has(matchedWord.toLowerCase())) {
      continue;
    }

    if (match.index > lastIndex) {
      const idChunk = cleanText.slice(lastIndex, match.index).trim();
      if (idChunk) {
        segments.push({ text: idChunk, lang: 'id-ID' });
      }
    }

    segments.push({ text: matchedWord, lang: 'en-US' });
    lastIndex = match.index + matchedWord.length;
  }

  if (lastIndex < cleanText.length) {
    const tail = cleanText.slice(lastIndex).trim();
    if (tail) {
      segments.push({ text: tail, lang: 'id-ID' });
    }
  }

  return segments.length > 0 ? segments : [{ text: cleanText, lang: 'id-ID' }];
}

function pickBestVoice(voices: SpeechSynthesisVoice[], lang: 'id-ID' | 'en-US'): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const prefix = lang === 'id-ID' ? 'id' : 'en';

  const candidates = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  if (candidates.length === 0) return null;

  const preferredOrder =
    lang === 'id-ID'
      ? ['google bahasa indonesia', 'gadis', 'ardi', 'damayanti', 'indonesia']
      : ['google us english', 'aria', 'jenny', 'samantha', 'natural', 'en-us'];

  for (const hint of preferredOrder) {
    const hit = candidates.find((v) => v.name.toLowerCase().includes(hint));
    if (hit) return hit;
  }

  return candidates.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) || candidates[0];
}

export type SpeechStateListener = (activeId: string | null, status: NarratorStatus) => void;

class BilingualNarrator {
  private activeId: string | null = null;
  private status: NarratorStatus = 'idle';
  private queue: NarrationSegment[] = [];
  private cursor = 0;
  private rate = 1;
  private listeners = new Set<SpeechStateListener>();
  private generation = 0;

  isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  subscribe(listener: SpeechStateListener): () => void {
    this.listeners.add(listener);
    listener(this.activeId, this.status);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn(this.activeId, this.status));
  }

  getState(): { activeId: string | null; status: NarratorStatus } {
    return { activeId: this.activeId, status: this.status };
  }

  setRate(rate: number): void {
    this.rate = Math.min(1.6, Math.max(0.7, rate));
  }

  play(id: string, rawText: string, rate?: number): void {
    if (!this.isSupported()) return;
    if (typeof rate === 'number') {
      this.setRate(rate);
    }

    // Cancel any active speech so audio never overlaps
    this.stop();

    const segments = splitBilingualSegments(rawText);
    if (segments.length === 0) return;

    this.activeId = id;
    this.status = 'playing';
    this.queue = segments;
    this.cursor = 0;
    this.generation += 1;
    const currentGen = this.generation;
    this.notify();

    this.speakNext(currentGen);
  }

  private speakNext(gen: number): void {
    if (!this.isSupported() || gen !== this.generation) return;
    if (this.cursor >= this.queue.length) {
      this.activeId = null;
      this.status = 'idle';
      this.queue = [];
      this.cursor = 0;
      this.notify();
      return;
    }

    const seg = this.queue[this.cursor];
    const utterance = new SpeechSynthesisUtterance(seg.text);
    utterance.lang = seg.lang;
    utterance.rate = this.rate;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const chosen = pickBestVoice(voices, seg.lang);
    if (chosen) {
      utterance.voice = chosen;
    }

    utterance.onend = () => {
      if (gen !== this.generation) return;
      this.cursor += 1;
      this.speakNext(gen);
    };

    utterance.onerror = () => {
      if (gen !== this.generation) return;
      this.activeId = null;
      this.status = 'idle';
      this.queue = [];
      this.cursor = 0;
      this.notify();
    };

    window.speechSynthesis.speak(utterance);
  }

  pause(): void {
    if (!this.isSupported() || this.status !== 'playing') return;
    window.speechSynthesis.pause();
    this.status = 'paused';
    this.notify();
  }

  resume(): void {
    if (!this.isSupported() || this.status !== 'paused') return;
    window.speechSynthesis.resume();
    this.status = 'playing';
    this.notify();
  }

  stop(): void {
    this.generation += 1;
    this.queue = [];
    this.cursor = 0;
    this.activeId = null;
    this.status = 'idle';
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
    this.notify();
  }
}

export const narrator = new BilingualNarrator();
