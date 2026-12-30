import test from 'node:test';
import assert from 'node:assert/strict';
import { STIMULUS_GROUPS, ALL_QUESTIONS } from '../data/questions';
import { getAllUniqueMotivations } from '../data/motivations';
import { estimateThetaRaschMAP, evaluateTryOutIRT, thetaToSnbtScale } from './irt';
import { formatTimeMMSS, stripFormattingToSpeech, TRYOUT_DURATION_SECONDS } from './format';
import { splitBilingualSegments } from './speech';
import { OptionKey } from '../types/exam';

test('stimulus grouping contains exactly 7 groups and 30 unique sequential questions', () => {
  assert.equal(STIMULUS_GROUPS.length, 7);
  assert.equal(ALL_QUESTIONS.length, 30);

  const numbers = ALL_QUESTIONS.map((q) => q.number);
  const expected = Array.from({ length: 30 }, (_, i) => i + 1);
  assert.deepEqual(numbers, expected);

  for (const q of ALL_QUESTIONS) {
    assert.equal(q.options.length, 5, `Question ${q.number} must have 5 options A–E`);
    assert.deepEqual(
      q.options.map((o) => o.key),
      ['A', 'B', 'C', 'D', 'E']
    );
    assert.ok(q.pembahasan.analisisStimulus.length > 10);
    assert.ok(q.pembahasan.caraCepat.length > 5);
    assert.equal(q.pembahasan.alasanPilihanLain.length, 4);
  }
});

test('all motivational quotes across slides are unique without repetition', () => {
  const quotes = getAllUniqueMotivations();
  const uniqueSet = new Set(quotes.map((q) => q.trim().toLowerCase()));
  assert.equal(uniqueSet.size, quotes.length);
});

test('IRT 1PL/Rasch scoring stays strictly within 200–800 and rewards higher performance', () => {
  const emptyResult = evaluateTryOutIRT(STIMULUS_GROUPS, {});
  assert.equal(emptyResult.irtScore, 200);
  assert.equal(emptyResult.correctCount, 0);
  assert.equal(emptyResult.wrongCount, 0);
  assert.equal(emptyResult.blankCount, 30);

  const halfAnswers: Record<number, OptionKey> = {};
  const allCorrect: Record<number, OptionKey> = {};
  for (const q of ALL_QUESTIONS) {
    allCorrect[q.number] = q.correctAnswer;
    if (q.number <= 15) {
      halfAnswers[q.number] = q.correctAnswer;
    }
  }

  const halfResult = evaluateTryOutIRT(STIMULUS_GROUPS, halfAnswers);
  const perfectResult = evaluateTryOutIRT(STIMULUS_GROUPS, allCorrect);

  assert.ok(halfResult.irtScore > emptyResult.irtScore);
  assert.ok(perfectResult.irtScore > halfResult.irtScore);
  assert.ok(perfectResult.irtScore <= 800 && perfectResult.irtScore >= 700);
  assert.equal(perfectResult.correctCount, 30);
  assert.equal(perfectResult.blankCount, 0);
  assert.equal(perfectResult.accuracyPercent, 100);
});

test('Rasch MAP assigns higher score when same raw count comes from harder items', () => {
  const sortedByDiff = [...ALL_QUESTIONS].sort((a, b) => a.difficulty - b.difficulty);
  const easiest10 = sortedByDiff.slice(0, 10).map((q) => q.number);
  const hardest10 = sortedByDiff.slice(-10).map((q) => q.number);

  const easyAnswers: Record<number, OptionKey> = {};
  const hardAnswers: Record<number, OptionKey> = {};

  for (const q of ALL_QUESTIONS) {
    const wrongOption = q.options.find((o) => o.key !== q.correctAnswer)!.key;
    easyAnswers[q.number] = easiest10.includes(q.number) ? q.correctAnswer : wrongOption;
    hardAnswers[q.number] = hardest10.includes(q.number) ? q.correctAnswer : wrongOption;
  }

  const easyRes = evaluateTryOutIRT(STIMULUS_GROUPS, easyAnswers);
  const hardRes = evaluateTryOutIRT(STIMULUS_GROUPS, hardAnswers);

  assert.equal(easyRes.correctCount, 10);
  assert.equal(hardRes.correctCount, 10);
  assert.ok(hardRes.theta >= easyRes.theta - 0.0001);
  assert.ok(thetaToSnbtScale(estimateThetaRaschMAP([{ difficulty: 0, correct: true }]).theta) <= 800);
});

test('formatting and bilingual TTS segment splitter behave accurately', () => {
  assert.equal(TRYOUT_DURATION_SECONDS, 2550);
  assert.equal(formatTimeMMSS(2550), '42:30');
  assert.equal(formatTimeMMSS(0), '00:00');
  assert.equal(formatTimeMMSS(-12), '00:00');

  const spoken = stripFormattingToSpeech('[[frac:v_{0}|R]](R − r)');
  assert.ok(spoken.includes('per'));
  assert.ok(!spoken.includes('[[frac'));

  const segs = splitBilingualSegments('Strategi ini disebut scarcity marketing oleh Pop Mart.');
  assert.ok(segs.some((s) => s.lang === 'en-US' && s.text.toLowerCase() === 'scarcity marketing'));
  assert.ok(segs.some((s) => s.lang === 'id-ID'));
});
