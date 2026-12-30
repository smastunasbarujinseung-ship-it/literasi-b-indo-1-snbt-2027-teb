/**
 * Unique, fresh, witty, and motivating SNBT 2027 lines.
 * Every slide (Cover, Teks 1–7, Results, Review) has its own distinct header and footer quote
 * so no motivational sentence is ever repeated across slides.
 */

export interface SlideMotivation {
  header: string;
  footer: string;
}

export const COVER_MOTIVATION: SlideMotivation = {
  header: 'Teks panjang bukan musuh, cuma latihan stamina buat masuk PTN impian.',
  footer: 'Bacaan boleh panjang, semangat jangan pendek — SNBT 2027 sudah menunggumu!',
};

export const GROUP_MOTIVATIONS: Record<string, SlideMotivation> = {
  'teks-1': {
    header: 'Mulai dari susu sapi murni: biarkan gizi literasi mengalir pelan ke otakmu.',
    footer: 'Jangan takut teks panjang, takutlah kalau tidak dibaca sampai titik terakhir!',
  },
  'teks-2': {
    header: 'Fluida saja butuh tegangan luluh untuk mengalir; otakmu cuma butuh satu tarik napas tenang.',
    footer: 'Grafik bukan hiasan dinding — di situlah kunci jawaban sedang melambaikan tangan!',
  },
  'teks-3': {
    header: 'Tenang, cacing hati tidak ikut ujian; yang diuji cuma ketelitianmu membaca siklusnya.',
    footer: 'Otakmu bukan loading lama, mungkin sedang memproses masa depan cerah di kampus negeri!',
  },
  'teks-4': {
    header: 'Belajar dari sejarah: keputusan tepat lahir dari kepala dingin dan analisis menyeluruh.',
    footer: 'Jangan asal memilih opsi, masa depanmu bukan undian berhadiah di minimarket!',
  },
  'teks-5': {
    header: 'Soal ini bukan blind box — petunjuknya jelas tertulis kalau kamu teliti menyisir paragraf.',
    footer: 'Fokus membaca, jangan sampai pikiran ikut liburan duluan sebelum soal terakhir beres!',
  },
  'teks-6': {
    header: 'Jaga konsentrasimu seperti menjaga ekosistem pesisir: stabil, tajam, dan berkelanjutan.',
    footer: 'Yang penting bukan paling cepat klik selesai, tetapi paling tepat memahami isi teks!',
  },
  'teks-7': {
    header: 'Tujuh langkah menuju garis finis: ikuti alur cerita tanpa ikut baper berlebihan.',
    footer: 'Satu soal selesai, satu langkah lebih dekat menuju jaket almamater PTN impian!',
  },
};

export const RESULTS_MOTIVATION: SlideMotivation = {
  header: 'Skor hari ini adalah peta jalan, bukan vonis akhir perjalanan SNBT 2027-mu.',
  footer: 'Gagal paham satu soal? Biasa. Yang luar biasa adalah mau belajar sampai benar-benar paham!',
};

export const REVIEW_MOTIVATION_SUFFIXES: Record<string, string> = {
  'teks-1': 'Melihat kunci setelah mencoba itu bukan menyerah, itu namanya meng-upgrade strategi!',
  'teks-2': 'Rumus dan grafik terasa jauh lebih ramah setelah kamu kenalan dengan logikanya.',
  'teks-3': 'Setiap detail kecil yang terlewat hari ini adalah poin aman saat hari-H SNBT nanti.',
  'teks-4': 'Pengecoh itu pandai berakting, tetapi pembaca kritis selalu tahu mana fakta dan mana jebakan.',
  'teks-5': 'Jangan kena FOMO salah jawab — pahami polanya supaya besok kamu makin percaya diri!',
  'teks-6': 'Evaluasi yang jujur adalah kompas terbaik buat menaklukkan soal literasi tingkat tinggi.',
  'teks-7': 'Cerpen pun punya pesan tersirat; latihanmu hari ini pun sedang menulis kisah suksesmu.',
};

export function getAllUniqueMotivations(): string[] {
  const list: string[] = [COVER_MOTIVATION.header, COVER_MOTIVATION.footer];
  Object.values(GROUP_MOTIVATIONS).forEach((m) => {
    list.push(m.header, m.footer);
  });
  list.push(RESULTS_MOTIVATION.header, RESULTS_MOTIVATION.footer);
  Object.values(REVIEW_MOTIVATION_SUFFIXES).forEach((s) => list.push(s));
  return list;
}
