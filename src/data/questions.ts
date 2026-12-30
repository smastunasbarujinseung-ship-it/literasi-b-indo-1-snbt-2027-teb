import { Question, StimulusGroup } from '../types/exam';
import { teks1Group } from './groups/teks1';
import { teks2Group } from './groups/teks2';
import { teks3Group } from './groups/teks3';
import { teks4Group } from './groups/teks4';
import { teks5Group } from './groups/teks5';
import { teks6Group } from './groups/teks6';
import { teks7Group } from './groups/teks7';

export const STIMULUS_GROUPS: StimulusGroup[] = [
  teks1Group,
  teks2Group,
  teks3Group,
  teks4Group,
  teks5Group,
  teks6Group,
  teks7Group,
];

export const ALL_QUESTIONS: Question[] = STIMULUS_GROUPS.flatMap((group) => group.questions);

export function getGroupIndexByQuestionNumber(questionNumber: number): number {
  return STIMULUS_GROUPS.findIndex((g) => g.questions.some((q) => q.number === questionNumber));
}
