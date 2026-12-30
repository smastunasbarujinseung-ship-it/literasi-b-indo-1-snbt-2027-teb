import { StimulusGroup } from '../../types/exam';

export const teks1Group: StimulusGroup = {
  id: 'teks-1',
  label: 'Teks 1',
  printedHeading: 'Teks 1 untuk soal nomor 1–4',
  questionRangeLabel: 'Soal 1–4',
  paragraphs: [
    'Susu merupakan minuman bergizi tinggi yang dibutuhkan oleh balita untuk dapat tumbuh dan berkembang secara optimal. Namun, susu sering kali digolongkan sebagai minuman yang berharga cukup mahal, terutama sediaan susu yang telah mengalami berbagai proses pengolahan. Di pasaran, susu tersedia dalam bentuk minuman kemasan yang biasanya telah ditambahkan sukrosa serta zat perisai tertentu untuk memberikan variasi rasa. Kandungan gizi dalam susu sangat dipengaruhi oleh jenis ternak yang menghasilkannya, jenis makanan yang dikonsumsi ternak, dan tingkat kesehatan ternak. Setiap 100 mL susu sapi murni rata-rata dapat menghasilkan energi sekitar 259 kJ.',
    'Umumnya, kandungan susu sapi murni menurut berat adalah 87% air, 3,7% lemak, 3,5% protein, 4,9% laktosa, 0,07% mineral, dan sisanya berupa berbagai jenis vitamin, enzim, dan lain-lain. Mineral yang terdapat dalam susu sapi murni di antaranya adalah kalsium, fosfor, natrium, besi, tembaga, dan seng. Kalsium dan fosfor merupakan mineral penting untuk pertumbuhan tulang dan gigi.',
    'Susu juga mengandung vitamin yang larut dalam lemak, yaitu vitamin A, D, E, dan K, serta vitamin yang larut dalam air, yaitu vitamin B dan C. Selain itu, di dalam susu juga terdapat beberapa jenis enzim, seperti peroksidase, katalase, fosfatase, dan lipase. Lipase berfungsi untuk menghidrolisis lipid. Di antara enzim-enzim tersebut, peroksidase dan fosfatase umumnya digunakan sebagai indikator kecukupan pasteurisasi susu karena kedua enzim ini akan rusak pada suhu pasteurisasi, sementara vitamin, mineral, dan enzim lain tidak mengalami perubahan.',
  ],
  source: '(Diadaptasi dari berbagai sumber)',
  questions: [
    {
      number: 1,
      stimulusId: 'teks-1',
      stem: 'Simbol salah satu mineral yang terkandung dalam susu sesuai dengan bacaan di atas adalah….',
      options: [
        { key: 'A', text: 'F' },
        { key: 'B', text: 'N' },
        { key: 'C', text: 'Be' },
        { key: 'D', text: 'Cu' },
        { key: 'E', text: 'Se' },
      ],
      correctAnswer: 'D',
      skill: 'Informasi Tersurat',
      difficulty: -0.9,
      pembahasan: {
        analisisStimulus:
          'Paragraf kedua menyebutkan secara tersurat daftar mineral dalam susu sapi murni, yaitu kalsium (Ca), fosfor (P), natrium (Na), besi (Fe), tembaga (Cu), dan seng (Zn).',
        intiPermasalahan:
          'Mengidentifikasi lambang unsur kimia yang sesuai dengan salah satu mineral yang disebutkan dalam bacaan.',
        alasanBenar:
          'Tembaga memiliki simbol kimia Cu (berasal dari bahasa Latin *cuprum*). Karena tembaga tercantum langsung pada paragraf kedua sebagai mineral susu sapi murni, pilihan D adalah jawaban yang benar.',
        alasanPilihanLain: [
          { key: 'A', reason: 'F adalah simbol fluor (fluorin), tidak disebutkan dalam bacaan.' },
          { key: 'B', reason: 'N adalah simbol nitrogen, tidak disebutkan sebagai mineral susu pada paragraf kedua.' },
          { key: 'C', reason: 'Be adalah simbol berilium, tidak tercantum dalam bacaan.' },
          { key: 'E', reason: 'Se adalah simbol selenium, tidak disebutkan dalam daftar mineral bacaan.' },
        ],
        strategiBerpikir:
          'Temukan daftar mineral pada teks, lalu konversikan setiap nama unsur ke simbol kimianya secara berurutan.',
        caraCepat:
          'Scan kata “mineral” di paragraf 2 → lihat “tembaga” → langsung cocokkan simbol Cu (opsi D).',
        tipsJebakan:
          'Jangan terkecoh dengan F (bukan fosfor; fosfor bersimbol P) atau Se (bukan seng; seng bersimbol Zn).',
      },
    },
    {
      number: 2,
      stimulusId: 'teks-1',
      stem: 'Menurut bacaan, senyawa karbohidrat yang terdapat dalam susu sapi murni adalah….',
      options: [
        { key: 'A', text: 'amilum' },
        { key: 'B', text: 'selulosa' },
        { key: 'C', text: 'sukrosa' },
        { key: 'D', text: 'laktosa' },
        { key: 'E', text: 'vitamin' },
      ],
      correctAnswer: 'D',
      skill: 'Informasi Tersurat',
      difficulty: -0.75,
      pembahasan: {
        analisisStimulus:
          'Paragraf pertama menyebut sukrosa ditambahkan pada susu kemasan. Paragraf kedua merinci komposisi susu sapi murni: air (87%), lemak (3,7%), protein (3,5%), laktosa (4,9%), dan mineral (0,07%).',
        intiPermasalahan:
          'Membedakan karbohidrat alami dalam susu sapi murni dari zat tambahan pada susu kemasan olahan.',
        alasanBenar:
          'Laktosa adalah disakarida (karbohidrat) alami yang terdapat sebesar 4,9% di dalam susu sapi murni sesuai paragraf kedua.',
        alasanPilihanLain: [
          { key: 'A', reason: 'Amilum adalah polisakarida pada tumbuhan dan tidak disebut dalam bacaan.' },
          { key: 'B', reason: 'Selulosa merupakan penyusun dinding sel tumbuhan, bukan kandungan susu.' },
          { key: 'C', reason: 'Sukrosa memang disebut di teks, tetapi sebagai bahan tambahan pada minuman kemasan, bukan susu sapi murni.' },
          { key: 'E', reason: 'Vitamin bukan senyawa karbohidrat.' },
        ],
        strategiBerpikir:
          'Cermati kata kunci “susu sapi murni” agar tidak tertukar dengan kalimat mengenai “minuman kemasan”.',
        caraCepat:
          'Fokus ke kalimat komposisi “susu sapi murni” → satu-satunya karbohidrat di sana adalah laktosa (D).',
        tipsJebakan:
          'Sukrosa sengaja dipasang sebagai pengecoh kuat karena muncul lebih dulu di paragraf pertama.',
      },
    },
    {
      number: 3,
      stimulusId: 'teks-1',
      stem: 'Pernyataan yang benar tentang peroksidase dan lipase yang terdapat dalam susu adalah….',
      options: [
        { key: 'A', text: 'peroksidase dapat menghidrolisis molekul lemak dalam susu' },
        { key: 'B', text: 'lipase merupakan enzim yang terdenaturasi pada suhu pasteurisasi susu' },
        { key: 'C', text: 'peroksidase akan mengalami perubahan warna pada suhu pasteurisasi susu' },
        { key: 'D', text: 'lipase dalam susu akan menghidrolisis molekul laktosa menjadi asam karboksilat' },
        { key: 'E', text: 'peroksidase dan lipase merupakan protein yang berfungsi sebagai biokatalisator' },
      ],
      correctAnswer: 'E',
      skill: 'Inferensi & Simpulan',
      difficulty: -0.25,
      pembahasan: {
        analisisStimulus:
          'Paragraf ketiga menyatakan bahwa susu mengandung beberapa jenis enzim, antara lain peroksidase, katalase, fosfatase, dan lipase. Lipase menghidrolisis lipid, sedangkan peroksidase dan fosfatase rusak pada suhu pasteurisasi.',
        intiPermasalahan:
          'Menarik kesimpulan ilmiah yang benar tentang sifat dasar peroksidase dan lipase berdasarkan informasi bahwa keduanya adalah enzim.',
        alasanBenar:
          'Baik peroksidase maupun lipase digolongkan sebagai enzim. Secara biokimia, enzim tersusun atas protein dan berfungsi mempercepat reaksi biologis (biokatalisator).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Enzim yang menghidrolisis lipid/lemak adalah lipase, bukan peroksidase.' },
          { key: 'B', reason: 'Teks menyatakan enzim yang rusak pada suhu pasteurisasi adalah peroksidase dan fosfatase, sedangkan enzim lain tidak berubah.' },
          { key: 'C', reason: 'Bacaan tidak menyebut perubahan warna peroksidase pada suhu pasteurisasi.' },
          { key: 'D', reason: 'Lipase menghidrolisis lipid (lemak), bukan laktosa (karbohidrat).' },
        ],
        strategiBerpikir:
          'Uji setiap opsi terhadap fungsi masing-masing enzim di teks, lalu hubungkan konsep umum bahwa enzim = protein biokatalisator.',
        caraCepat:
          'Eliminasi A, B, D (fungsi tertukar) dan C (tak ada di teks) → tersisa E yang pasti benar secara definisi enzim.',
        tipsJebakan:
          'Perhatikan teknik penukaran peran antara peroksidase dan lipase di opsi A dan B.',
      },
    },
    {
      number: 4,
      stimulusId: 'teks-1',
      stem: 'Pemanasan susu pada suhu yang sedikit lebih tinggi dari suhu pasteurisasi mengakibatkan….',
      options: [
        { key: 'A', text: 'Hidrolisis molekul lemak sehingga susu menjadi asam lemak dan gliserol' },
        { key: 'B', text: 'Denaturasi sebagian besar protein dan enzim sehingga menurunkan kualitas susu' },
        { key: 'C', text: 'Katabolisme susu sehingga memperkecil kandungan energinya' },
        { key: 'D', text: 'Penurunan kadar kalsium dan fosfor sehingga menurunkan gizi susu' },
        { key: 'E', text: 'Degradasi vitamin dalam susu sehingga menimbulkan bau tidak sedap' },
      ],
      correctAnswer: 'B',
      skill: 'Inferensi & Simpulan',
      difficulty: 0.3,
      pembahasan: {
        analisisStimulus:
          'Pada akhir paragraf ketiga dijelaskan bahwa peroksidase dan fosfatase rusak pada suhu pasteurisasi, sedangkan vitamin, mineral, dan enzim lain tidak mengalami perubahan pada suhu pasteurisasi tersebut.',
        intiPermasalahan:
          'Memprediksi akibat logis apabila susu dipanaskan sedikit melampaui suhu pasteurisasi.',
        alasanBenar:
          'Pemanasan melebihi suhu pasteurisasi akan merusak struktur tiga dimensi (denaturasi) sebagian besar protein dan enzim dalam susu, sehingga mutu gizi dan fungsionalitas susu menurun.',
        alasanPilihanLain: [
          { key: 'A', reason: 'Hidrolisis lemak terjadi karena aktivitas enzim lipase, bukan semata akibat kenaikan suhu melewati pasteurisasi.' },
          { key: 'C', reason: 'Pemanasan termal tidak disebut menyebabkan katabolisme yang menurunkan energi total susu.' },
          { key: 'D', reason: 'Kalsium dan fosfor adalah mineral anorganik yang tahan panas sehingga kadarnya tidak rusak.' },
          { key: 'E', reason: 'Teks tidak menyebutkan bahwa degradasi vitamin menimbulkan bau tidak sedap.' },
        ],
        strategiBerpikir:
          'Pahami komponen susu mana yang paling rentan terhadap panas berlebih (protein dan enzim), bukan mineral.',
        caraCepat:
          'Suhu berlebih → protein & enzim terdenaturasi → langsung pilih B.',
        tipsJebakan:
          'Hati-hati dengan opsi D dan E karena mencampurkan unsur stabil (mineral) atau klaim tak berdasar (bau tidak sedap).',
      },
    },
  ],
};
