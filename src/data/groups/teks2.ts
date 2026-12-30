import { StimulusGroup } from '../../types/exam';

export const teks2Group: StimulusGroup = {
  id: 'teks-2',
  label: 'Teks 2',
  printedHeading: 'Teks 2 untuk soal nomor 5–8',
  questionRangeLabel: 'Soal 5–8',
  paragraphs: [],
  source: '(Diadaptasi dari berbagai sumber)',
  stimulusSheetImage: {
    src: '/assets/stimuli/teks2_stimulus.png',
    alt: 'Teks 2 dari PDF asli tentang dinamika fluida, fluida Newtonian, dan fluida Bingham beserta grafik tegangan geser terhadap laju regangan geser.',
    caption: 'Naskah asli PDF Teks 2 (Soal 5–8) beserta grafik hubungan tegangan geser (σ) dan laju regangan geser (s).',
  },
  image: {
    src: '/assets/stimuli/teks2_fluida_graph.png',
    alt: 'Grafik perbandingan tegangan geser (σ) terhadap laju regangan geser (s) untuk Fluida Bingham dan Fluida Newtonian.',
    caption: 'Grafik asli PDF: Perbandingan Fluida Bingham dan Fluida Newtonian (klik untuk memperbesar).',
  },
  narrationSummary:
    'Teks dua membahas dinamika fluida, meliputi tegangan geser dan laju regangan geser. Untuk aliran dalam pipa, laju regangan geser adalah turunan kecepatan terhadap posisi radial r, yaitu d v per d r. Fluida dibagi menjadi fluida Newtonian dengan viskositas dinamis konstan dan fluida non-Newtonian seperti fluida Bingham yang memiliki tegangan luluh awal sigma nol sebelum mulai mengalir.',
  questions: [
    {
      number: 5,
      stimulusId: 'teks-2',
      stem: 'Fluida Bingham mengalir dengan kelajuan geser tidak nol ketika nilai tegangan geser yang bekerja pada fluida….',
      options: [
        { key: 'A', text: '= 0', spokenText: 'sama dengan nol' },
        { key: 'B', text: '> 0', spokenText: 'lebih dari nol' },
        { key: 'C', text: '< 0', spokenText: 'kurang dari nol' },
        { key: 'D', text: '> σ₀', spokenText: 'lebih dari sigma nol' },
        { key: 'E', text: '< σ₀', spokenText: 'kurang dari sigma nol' },
      ],
      correctAnswer: 'D',
      skill: 'Analisis Grafik & Rumus',
      difficulty: -0.35,
      pembahasan: {
        analisisStimulus:
          'Pada grafik hubungan tegangan geser (σ) pada sumbu vertikal dan laju regangan geser (s) pada sumbu horizontal, garis Fluida Bingham tidak bermula dari titik asal (0, 0), melainkan dari titik (0, σ₀).',
        intiPermasalahan:
          'Menentukan syarat nilai tegangan geser agar fluida Bingham memiliki laju regangan geser s > 0 (mulai mengalir).',
        alasanBenar:
          'Dari grafik tampak bahwa ketika s = 0, tegangan geser fluida Bingham sudah sebesar σ₀. Nilai s mulai bernilai positif (tidak nol) hanya ketika tegangan geser σ melampaui σ₀ (σ > σ₀).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Jika σ = 0, fluida Bingham sama sekali belum mengalami regangan geser.' },
          { key: 'B', reason: 'Syarat σ > 0 berlaku untuk fluida Newtonian yang garisnya dimulai dari (0, 0), bukan fluida Bingham.' },
          { key: 'C', reason: 'Tegangan geser negatif tidak ditunjukkan pada grafik sebagai kondisi mengalirnya fluida Bingham.' },
          { key: 'E', reason: 'Saat σ < σ₀, fluida Bingham belum mencapai tegangan luluh sehingga tetap diam (s = 0).' },
        ],
        strategiBerpikir:
          'Lihat titik potong garis kurva dengan sumbu vertikal σ. Titik potong itu menunjukkan batas minimum gaya sebelum fluida mulai bergerak.',
        caraCepat:
          'Titik awal garis Fluida Bingham di σ₀ → agar s ≠ 0, harus > σ₀ (opsi D).',
        tipsJebakan:
          'Jangan mencampuradukkan syarat mulai mengalir fluida Newtonian (> 0) dengan fluida Bingham (> σ₀).',
      },
    },
    {
      number: 6,
      stimulusId: 'teks-2',
      stem: 'Kecepatan partikel fluida di pusat pipa dari fluida yang laju regangan gesernya disebutkan dalam bacaan sama dengan…..',
      options: [
        { key: 'A', text: '[[frac:v_{0}|R]](R − r)', spokenText: 'v nol per R dikali R dikurangi r' },
        { key: 'B', text: '[[frac:−v_{0}|R]]', spokenText: 'negatif v nol per R' },
        { key: 'C', text: '[[frac:v_{0}^{2}|R]]', spokenText: 'v nol kuadrat per R' },
        { key: 'D', text: '[[frac:v_{0}|R]]', spokenText: 'v nol per R' },
        { key: 'E', text: 'v_{0}', spokenText: 'v nol' },
      ],
      correctAnswer: 'E',
      skill: 'Analisis Grafik & Rumus',
      difficulty: 0.45,
      pembahasan: {
        analisisStimulus:
          'Paragraf pertama memberikan rumus kecepatan aliran fluida di dalam pipa pada posisi radial r dari pusat pipa: v(r) = v₀(R − r)/R.',
        intiPermasalahan:
          'Menghitung nilai v(r) tepat di pusat pipa, yaitu ketika jarak radial r dari pusat pipa bernilai 0.',
        alasanBenar:
          'Dengan menyubstitusikan r = 0 ke dalam persamaan v(r) = v₀(R − r)/R, diperoleh v(0) = v₀(R − 0)/R = v₀(R/R) = v₀.',
        alasanPilihanLain: [
          { key: 'A', reason: 'Masih menyisakan variabel r; ini bentuk umum persamaan kecepatan, belum disubstitusi r = 0.' },
          { key: 'B', reason: 'Nilai −v₀/R adalah laju regangan geser (dv/dr), bukan kecepatan fluida.' },
          { key: 'C', reason: 'Tidak sesuai dengan dimensi maupun hasil substitusi persamaan kecepatan.' },
          { key: 'D', reason: 'Merupakan besar laju regangan geser tanpa tanda negatif, bukan kecepatan di pusat pipa.' },
        ],
        strategiBerpikir:
          'Pahami arti fisik setiap simbol: “posisi radial r dari pusat pipa” berarti pusat pipa adalah r = 0.',
        caraCepat:
          'Pusat pipa → r = 0 → coret r di v₀(R − r)/R → R saling menghabiskan → tersisa v₀ (opsi E).',
        tipsJebakan:
          'Banyak peserta buru-buru memilih opsi B karena melihat angka −v₀/R paling menonjol di akhir paragraf 1.',
      },
    },
    {
      number: 7,
      stimulusId: 'teks-2',
      stem: 'Pernyataan yang menunjukkan perbedaan fluida Bingham dengan fluida Newtonian yang benar adalah…..',
      options: [
        { key: 'A', text: 'Fluida Bingham mengalir dengan laju regangan tidak nol meskipun tegangan geser yang diberikan kecil' },
        { key: 'B', text: 'Fluida Bingham memiliki viskositas dinamis yang membesar seiring dengan membesarnya tegangan geser yang diberikan' },
        { key: 'C', text: 'Fluida Bingham mengalir dengan laju regangan konstan jika tegangan geser yang diberikan sama dengan σ₀', spokenText: 'Fluida Bingham mengalir dengan laju regangan konstan jika tegangan geser yang diberikan sama dengan sigma nol' },
        { key: 'D', text: 'Fluida Bingham memiliki viskositas dinamis yang konstan jika tegangan geser yang diberikan lebih dari σ₀', spokenText: 'Fluida Bingham memiliki viskositas dinamis yang konstan jika tegangan geser yang diberikan lebih dari sigma nol' },
        { key: 'E', text: 'Fluida Bingham mengalir dengan laju regangan tidak nol hanya jika tegangan geser yang diberikan kurang dari σ₀', spokenText: 'Fluida Bingham mengalir dengan laju regangan tidak nol hanya jika tegangan geser yang diberikan kurang dari sigma nol' },
      ],
      correctAnswer: 'D',
      skill: 'Analisis Grafik & Rumus',
      difficulty: 0.75,
      pembahasan: {
        analisisStimulus:
          'Catatan teks asli: pada kalimat terakhir paragraf kedua tertulis “fluida Bingham dan fluida non-Newtonian”, namun pada grafik berlabel jelas “Fluida Bingham” dan “Fluida Newtonian”. Keduanya berupa garis lurus sejajar, di mana Fluida Bingham memotong sumbu vertikal di σ₀.',
        intiPermasalahan:
          'Menafsirkan sifat kemiringan (gradien) garis lurus pada grafik Fluida Bingham untuk σ > σ₀ dibandingkan dengan Fluida Newtonian.',
        alasanBenar:
          'Setelah melewati tegangan luluh σ₀ (σ > σ₀), hubungan σ dan s pada Fluida Bingham berbentuk garis lurus dengan kemiringan tetap, yakni σ = σ₀ + η·s. Artinya, laju pertambahan tegangan geser terhadap laju regangan geser (viskositas plastis/dinamis efektif η) bernilai konstan ketika σ > σ₀.',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, jika tegangan geser kecil (≤ σ₀), Fluida Bingham tidak mengalir.' },
          { key: 'B', reason: 'Salah, kemiringan kurva linier tidak membesar saat tegangan dinaikkan; rasio total σ/s justru menurun menuju η.' },
          { key: 'C', reason: 'Salah, tepat pada σ = σ₀ laju regangan geser masih 0 (belum mengalir).' },
          { key: 'E', reason: 'Salah, syarat mengalir justru σ > σ₀, bukan kurang dari σ₀.' },
        ],
        strategiBerpikir:
          'Uji bentuk geometri kurva pada grafik: garis lurus = gradien konstan. Perhatikan juga batas keberlakuannya (σ > σ₀).',
        caraCepat:
          'Eliminasi A, C, E (bertentangan dengan titik potong σ₀) dan B (grafik linier, bukan melengkung ke atas) → tersisa D.',
        tipsJebakan:
          'Perhatikan perbedaan antara “sama dengan σ₀” (diam) dan “lebih dari σ₀” (mulai mengalir dengan gradien konstan).',
      },
    },
    {
      number: 8,
      stimulusId: 'teks-2',
      stem: 'Memperbesar tegangan geser pada fluida Bingham menyebabkan…..',
      options: [
        { key: 'A', text: 'Viskositas dinamis η meningkat', spokenText: 'Viskositas dinamis eta meningkat' },
        { key: 'B', text: 'Viskositas dinamis η menurun', spokenText: 'Viskositas dinamis eta menurun' },
        { key: 'C', text: 'Laju regangan geser berubah dari 0 sampai (σ − σ₀)/η', spokenText: 'Laju regangan geser berubah dari 0 sampai sigma dikurangi sigma nol per eta' },
        { key: 'D', text: 'Laju regangan geser menurun' },
        { key: 'E', text: 'Laju regangan geser tetap sebesar (σ − σ₀)/η', spokenText: 'Laju regangan geser tetap sebesar sigma dikurangi sigma nol per eta' },
      ],
      correctAnswer: 'C',
      skill: 'Analisis Grafik & Rumus',
      difficulty: 0.9,
      pembahasan: {
        analisisStimulus:
          'Dari grafik Fluida Bingham diperoleh persamaan garis σ = σ₀ + η·s, sehingga laju regangan geser s = (σ − σ₀)/η untuk σ > σ₀ dan s = 0 untuk σ ≤ σ₀.',
        intiPermasalahan:
          'Menganalisis perubahan laju regangan geser (s) saat tegangan geser (σ) diperbesar secara bertahap pada fluida Bingham.',
        alasanBenar:
          'Ketika tegangan geser diperbesar dari kondisi diam hingga melampaui σ₀ ke nilai σ, laju regangan geser s ikut berubah naik secara linier dari 0 hingga mencapai (σ − σ₀)/η.',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, parameter viskositas plastis η pada garis lurus tersebut bersifat konstan.' },
          { key: 'B', reason: 'Salah, η adalah kemiringan konstan garis Fluida Bingham.' },
          { key: 'D', reason: 'Salah, grafik miring naik ke kanan sehingga s justru meningkat ketika σ diperbesar.' },
          { key: 'E', reason: 'Salah, kata “tetap” tidak sesuai karena s akan terus bertambah seiring membesarnya σ.' },
        ],
        strategiBerpikir:
          'Arahkan mata dari kiri ke kanan pada grafik: semakin tinggi nilai σ di atas σ₀, semakin besar nilai s di sumbu mendatar.',
        caraCepat:
          'σ naik → s naik dari 0 sampai (σ − σ₀)/η (bukan tetap, bukan turun) → opsi C.',
        tipsJebakan:
          'Opsi C dan E terlihat hampir sama persis; kata pembedanya adalah “berubah dari 0 sampai” vs “tetap sebesar”.',
      },
    },
  ],
};
