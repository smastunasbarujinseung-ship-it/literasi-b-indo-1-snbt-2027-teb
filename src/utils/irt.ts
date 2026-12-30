import { GroupBreakdown, IRTResult, OptionKey, Question, SkillBreakdown, SkillCategory, StimulusGroup } from '../types/exam';

/**
 * Transparent 1PL / Rasch Item Response Theory Simulation Engine.
 *
 * Model:
 *   P(X_i = 1 | theta, b_i) = 1 / (1 + exp(-(theta - b_i)))
 *
 * Estimation:
 *   Regularized Maximum Likelihood (MAP with Gaussian prior N(0, sigma_prior^2), sigma_prior = 1.4)
 *   solved via Newton-Raphson iterations. The weak Bayesian prior keeps theta finite and
 *   strictly monotonic even for extreme response vectors (0/30 or 30/30), while still
 *   rewarding correct answers on higher-difficulty items more than easy items!
 *
 * Scaling:
 *   Score = clamp(round(500 + 100 * theta), 200, 800)
 *
 * Note: Item difficulty parameters (b_i) are pedagogical estimates for simulation only —
 * not empirically calibrated official SNBT / UTBK IRT parameters.
 */

const PRIOR_STD = 1.4;
const PRIOR_VAR = PRIOR_STD * PRIOR_STD;
const MIN_THETA = -3;
const MAX_THETA = 3;

export function raschProbability(theta: number, difficulty: number): number {
  const z = theta - difficulty;
  // Numerically stable logistic function
  if (z >= 0) {
    const expNeg = Math.exp(-z);
    return 1 / (1 + expNeg);
  }
  const expPos = Math.exp(z);
  return expPos / (1 + expPos);
}

export function estimateThetaRaschMAP(
  responses: Array<{ difficulty: number; correct: boolean }>
): { theta: number; standardError: number } {
  if (responses.length === 0) {
    return { theta: -3, standardError: PRIOR_STD };
  }

  let theta = 0;

  for (let iter = 0; iter < 30; iter++) {
    // Log-posterior first & second derivatives with Gaussian prior N(0, PRIOR_VAR)
    let firstDeriv = -theta / PRIOR_VAR;
    let info = 1 / PRIOR_VAR;

    for (const item of responses) {
      const p = raschProbability(theta, item.difficulty);
      const u = item.correct ? 1 : 0;
      firstDeriv += u - p;
      info += p * (1 - p);
    }

    const step = firstDeriv / info;
    theta = Math.max(MIN_THETA, Math.min(MAX_THETA, theta + step));

    if (Math.abs(step) < 1e-5) {
      break;
    }
  }

  let totalInfo = 1 / PRIOR_VAR;
  for (const item of responses) {
    const p = raschProbability(theta, item.difficulty);
    totalInfo += p * (1 - p);
  }

  const standardError = 1 / Math.sqrt(totalInfo);
  return { theta, standardError };
}

export function thetaToSnbtScale(theta: number): number {
  const raw = Math.round(500 + 100 * theta);
  return Math.max(200, Math.min(800, raw));
}

function buildMotivationMessage(score: number, accuracyPercent: number): string {
  if (score >= 700) {
    return 'Luar biasa! Pemahaman literasi kritismu sudah berada di jalur sangat siap menghadapi SNBT 2027. Pertahankan ketelitian agar tidak terpeleset pada soal pengecoh!';
  }
  if (score >= 600) {
    return 'Performa yang sangat menjanjikan! Kamu sudah menguasai inti bacaan dengan baik. Tinggal mempertajam konsistensi pada soal analisis dan inferensi mendalam.';
  }
  if (score >= 500) {
    return 'Fondasi literasimu sudah terbentuk dengan baik. Setiap soal yang masih meleset adalah peluang emas untuk menaikkan skor simulasi secara signifikan!';
  }
  if (accuracyPercent > 0) {
    return 'Awal yang berani! Skor ini bukan batas kemampuanmu, melainkan titik awal untuk melatih strategi membaca aktif. Ulas pembahasan secara perlahan, lalu coba lagi!';
  }
  return 'Langkah pertama selalu dimulai dari keberanian mencoba. Buka pembahasan setiap soal untuk mengenali pola literasi SNBT 2027 bersama Mister Jonas!';
}

const SKILL_TIPS: Record<SkillCategory, string> = {
  'Informasi Tersurat':
    'Biasakan memindai kata kunci (angka, istilah, nama tokoh/konsep) lalu verifikasi langsung ke kalimat sumber tanpa mengandalkan asumsi.',
  'Inferensi & Simpulan':
    'Tarik simpulan yang memiliki bukti eksplisit di paragraf. Hindari opsi yang terlalu ekstrem (selalu, sepenuhnya, tidak pernah) bila tidak didukung teks.',
  'Makna Kata & Istilah':
    'Substitusikan arti pada opsi ke dalam kalimat asli untuk memastikan konteks dan nuansa maknanya tetap selaras.',
  'Analisis Grafik & Rumus':
    'Baca judul sumbu x dan y beserta titik potongnya terlebih dahulu sebelum melihat opsi jawaban agar tidak terkecoh kemiringan kurva.',
  'Evaluasi & Argumentasi':
    'Uji apakah pernyataan pada opsi mendukung gagasan utama penulis atau justru menentang/mempersempit argumen dalam bacaan.',
  'Unsur Intrinsik & Tujuan Penulis':
    'Perhatikan diksi, majas, dan sudut pandang tokoh untuk membedakan antara watak utama, konflik batin, dan tujuan retoris penulis.',
};

export function evaluateTryOutIRT(
  groups: StimulusGroup[],
  answers: Record<number, OptionKey>
): IRTResult {
  const allQuestions: Question[] = groups.flatMap((g) => g.questions);
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const responses: Array<{ difficulty: number; correct: boolean }> = [];

  const skillMap = new Map<SkillCategory, { correct: number; wrong: number; blank: number; total: number }>();

  const groupBreakdown: GroupBreakdown[] = groups.map((group) => {
    let gCorrect = 0;
    let gWrong = 0;
    let gBlank = 0;

    for (const q of group.questions) {
      const userAns = answers[q.number];
      const isCorrect = userAns === q.correctAnswer;

      if (!skillMap.has(q.skill)) {
        skillMap.set(q.skill, { correct: 0, wrong: 0, blank: 0, total: 0 });
      }
      const skillStat = skillMap.get(q.skill)!;
      skillStat.total += 1;

      if (!userAns) {
        blankCount += 1;
        gBlank += 1;
        skillStat.blank += 1;
        responses.push({ difficulty: q.difficulty, correct: false });
      } else if (isCorrect) {
        correctCount += 1;
        gCorrect += 1;
        skillStat.correct += 1;
        responses.push({ difficulty: q.difficulty, correct: true });
      } else {
        wrongCount += 1;
        gWrong += 1;
        skillStat.wrong += 1;
        responses.push({ difficulty: q.difficulty, correct: false });
      }
    }

    const total = group.questions.length;
    return {
      stimulusId: group.id,
      label: group.label,
      questionRangeLabel: group.questionRangeLabel,
      correct: gCorrect,
      wrong: gWrong,
      blank: gBlank,
      total,
      accuracy: total > 0 ? (gCorrect / total) * 100 : 0,
    };
  });

  const skillBreakdown: SkillBreakdown[] = Array.from(skillMap.entries()).map(([skill, s]) => ({
    skill,
    correct: s.correct,
    wrong: s.wrong,
    blank: s.blank,
    total: s.total,
    accuracy: s.total > 0 ? (s.correct / s.total) * 100 : 0,
  }));

  const { theta, standardError } = estimateThetaRaschMAP(responses);
  const rawIrtScore = thetaToSnbtScale(theta);
  // Guarantee exact floor of 200 when zero answers are correct so students clearly see the scale baseline
  const irtScore = correctCount === 0 ? 200 : rawIrtScore;

  const totalQuestions = allQuestions.length;
  const accuracyPercent = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;

  const sortedByAcc = [...skillBreakdown].sort((a, b) => b.accuracy - a.accuracy);
  const strengths = sortedByAcc.filter((s) => s.accuracy >= 70).map((s) => s.skill);
  const weaknesses = [...skillBreakdown]
    .filter((s) => s.accuracy < 60)
    .sort((a, b) => a.accuracy - b.accuracy)
    .map((s) => s.skill);

  const recommendations: string[] = [];
  if (blankCount > 0) {
    recommendations.push(
      `Terdapat ${blankCount} soal yang belum terjawab. Pada simulasi SNBT tanpa sistem minus, selalu pastikan semua nomor terisi dengan eliminasi terbaik sebelum waktu habis.`
    );
  }
  for (const w of weaknesses.slice(0, 3)) {
    recommendations.push(`${w}: ${SKILL_TIPS[w]}`);
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Semua aspek kompetensi sudah berada di kategori baik! Tingkatkan tantangan dengan mempercepat waktu baca tanpa mengorbankan ketelitian verifikasi kalimat bukti.'
    );
  }

  return {
    theta,
    standardError,
    irtScore,
    correctCount,
    wrongCount,
    blankCount,
    totalQuestions,
    accuracyPercent,
    skillBreakdown,
    groupBreakdown,
    strengths,
    weaknesses,
    recommendations,
    motivationMessage: buildMotivationMessage(irtScore, accuracyPercent),
  };
}
