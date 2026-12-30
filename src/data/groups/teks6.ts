import { StimulusGroup } from '../../types/exam';

export const teks6Group: StimulusGroup = {
  id: 'teks-6',
  label: 'Teks 6',
  printedHeading: 'teks 6 untuk soal nomor 21–24',
  questionRangeLabel: 'Soal 22–25',
  editorialNote:
    'Catatan tata letak PDF: judul asli mencetak “nomor 21–24”, namun soal yang membahas penambangan pasir laut adalah nomor 22–25 pada halaman 8. Pengelompokan disesuaikan agar stimulus selalu tampil berdampingan dengan soal-soalnya.',
  paragraphs: [],
  source: '(Diadaptasi dari https://www.kompas.id/)',
  stimulusSheetImage: {
    src: '/assets/stimuli/teks6_stimulus.png',
    alt: 'Teks 6 dari PDF asli mengenai ancaman penambangan pasir laut di Indonesia, SDGs, RZWP3K, dan partisipasi masyarakat pesisir.',
    caption: 'Naskah asli PDF Teks 6 (digunakan untuk Soal 22–25).',
  },
  narrationSummary:
    'Teks enam membahas ancaman penambangan pasir laut tak terkendali di Indonesia yang dapat merusak ekosistem pesisir, memicu abrasi, dan menenggelamkan pulau-pulau kecil. Penulis menekankan pengendalian terpadu yang sejalan dengan Sustainable Development Goals atau SDGs, penerapan RZWP3K, kajian sedimentasi hulu sungai, serta edukasi dan partisipasi aktif masyarakat pesisir demi keberlanjutan lingkungan dan kesejahteraan nelayan.',
  questions: [
    {
      number: 22,
      stimulusId: 'teks-6',
      stem: 'Pendekatan pengendalian penambangan pasir laut di Indonesia yang sejalan dengan Tujuan Pembangunan Berkelanjutan/SDGs adalah….',
      options: [
        { key: 'A', text: 'pengkajian terhadap sumber penyebab sedimentasi laut yang berasal dari daratan' },
        { key: 'B', text: 'penanganan secara terpadu dan menyeluruh dengan mengikutsertakan masyarakat' },
        { key: 'C', text: 'pelaksanaan edukasi kepada masyarakat tentang pentingnya kelestarian pesisir' },
        { key: 'D', text: 'pengembangan sistem peringatan dini bahaya eksploitasi penambangan pasir laut' },
        { key: 'E', text: 'pemanfaatan secara berkelanjutan untuk mendukung pembangunan berkelanjutan' },
      ],
      correctAnswer: 'B',
      skill: 'Inferensi & Simpulan',
      difficulty: 0.4,
      pembahasan: {
        analisisStimulus:
          'Paragraf kedua menyebut strategi tepat dan terintegrasi yang sejalan dengan SDGs untuk melindungi lingkungan sekaligus kesejahteraan masyarakat pesisir. Paragraf ketiga menambahkan penyelesaian komprehensif (ekonomi, sosial, lingkungan, tata ruang), dan paragraf keempat menekankan edukasi serta partisipasi masyarakat agar inklusif dan berkelanjutan.',
        intiPermasalahan:
          'Merangkum pendekatan pengendalian yang paling utuh dan sesuai dengan semangat SDGs berdasarkan keseluruhan bacaan.',
        alasanBenar:
          'Opsi B paling komprehensif karena memadukan strategi terintegrasi/menyeluruh (ekonomi, sosial, lingkungan, tata ruang) dan keikutsertaan aktif masyarakat pesisir sebagai elemen inklusif SDGs.',
        alasanPilihanLain: [
          { key: 'A', reason: 'Terlalu sempit; kajian sedimentasi hanya satu bagian pendukung di paragraf ketiga.' },
          { key: 'C', reason: 'Terlalu parsial; edukasi disebut bersama partisipasi dan kebijakan terpadu.' },
          { key: 'D', reason: 'Tidak disebutkan dalam bacaan mengenai sistem peringatan dini.' },
          { key: 'E', reason: 'Bersifat tautologis/kurang spesifik (berkelanjutan untuk mendukung pembangunan berkelanjutan) dan tidak menjelaskan bentuk pendekatannya.' },
        ],
        strategiBerpikir:
          'Untuk soal simpulan kebijakan dari beberapa paragraf, cari opsi yang mencakup dimensi paling lengkap tanpa mengulang kalimat secara melingkar.',
        caraCepat:
          'Gabungkan kata kunci P2 (“terintegrasi”), P3 (“komprehensif”), P4 (“partisipasi masyarakat”) → paling pas opsi B.',
        tipsJebakan:
          'Hati-hati pada opsi A dan C yang benar secara fakta tetapi terlalu sempit (hanya mewakili satu kalimat), serta opsi E yang mengulang kata “berkelanjutan” dua kali.',
      },
    },
    {
      number: 23,
      stimulusId: 'teks-6',
      stem: 'Maksud ungkapan "Indonesia kaya akan biodiversitas" dalam bacaan adalah….',
      options: [
        { key: 'A', text: 'ekosistem lautnya beraneka macam' },
        { key: 'B', text: 'jenis tambang pasir laut beraneka ragam' },
        { key: 'C', text: 'sumber daya alam laut melimpah' },
        { key: 'D', text: 'keanekaragaman hayati laut melimpah' },
        { key: 'E', text: 'sumber daya alam pesisir tak terbatas' },
      ],
      correctAnswer: 'D',
      skill: 'Makna Kata & Istilah',
      difficulty: -0.8,
      pembahasan: {
        analisisStimulus:
          'Pada paragraf pertama tertulis: “Sebagai negara kepulauan yang kaya akan biodiversitas, Indonesia harus bijak dalam mengelola sumber daya ini agar kerusakan ekologis tidak terjadi.”',
        intiPermasalahan:
          'Menjelaskan padanan makna istilah *biodiversitas* dalam konteks kelautan dan ekosistem pesisir Indonesia.',
        alasanBenar:
          'Kata *biodiversitas* berasal dari *bio* (hayati/kehidupan) dan *diversitas* (keanekaragaman). Dalam konteks laut dan pesisir pada paragraf pertama, maknanya adalah keanekaragaman hayati laut melimpah (opsi D).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Kurang tepat dibanding D; ekosistem hanya satu bagian dari makna biodiversitas (gen, spesies, dan ekosistem).' },
          { key: 'B', reason: 'Salah, pasir laut adalah benda abiotik (bahan tambang), bukan hayati.' },
          { key: 'C', reason: 'Terlalu luas karena sumber daya alam mencakup unsur non-hayati seperti mineral dan energi.' },
          { key: 'E', reason: 'Salah dan bertentangan dengan semangat teks; sumber daya pesisir terbatas sehingga terancam rusak.' },
        ],
        strategiBerpikir:
          'Uraikan akar kata serapan ilmiah: bio = hayati/makhluk hidup, diversitas = keanekaragaman.',
        caraCepat:
          'Biodiversitas = keanekaragaman hayati → langsung cocok dengan opsi D.',
        tipsJebakan:
          'Jangan tertukar antara “sumber daya alam” (umum, termasuk abiotik) dan “keanekaragaman hayati” (khusus makhluk hidup).',
      },
    },
    {
      number: 24,
      stimulusId: 'teks-6',
      stem: 'Berdasarkan bacaan, salah satu kelebihan argumen yang disampaikan adalah….',
      options: [
        { key: 'A', text: 'penyelesaian masalah abrasi tanpa memperhatikan aspek lain yang terkait' },
        { key: 'B', text: 'penekanan pada peran masyarakat pesisir dalam pengendalian penambangan pasir laut' },
        { key: 'C', text: 'penggunaan strategi yang parsial untuk menyelesaikan masalah penambangan pasir laut' },
        { key: 'D', text: 'penerapan RZWP3K tanpa mempertimbangkan dampak sosial' },
        { key: 'E', text: 'pendekatan yang hanya menekankan dampak ekonomi bagi masyarakat pesisir' },
      ],
      correctAnswer: 'B',
      skill: 'Evaluasi & Argumentasi',
      difficulty: -0.65,
      pembahasan: {
        analisisStimulus:
          'Paragraf keempat menegaskan bahwa melalui edukasi dan partisipasi masyarakat, pengendalian penambangan pasir laut dapat lebih efektif, inklusif, dan berkelanjutan.',
        intiPermasalahan:
          'Mengidentifikasi kekuatan/kelebihan argumen penulis dalam mengatasi masalah penambangan pasir laut.',
        alasanBenar:
          'Menempatkan masyarakat pesisir sebagai subjek aktif (bukan sekadar korban) menjadikan solusi lebih inklusif dan berkelanjutan (opsi B).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, teks justru menekankan pendekatan komprehensif lintas aspek.' },
          { key: 'C', reason: 'Salah, teks menolak strategi parsial dan menyerukan strategi terintegrasi.' },
          { key: 'D', reason: 'Salah, teks menekankan pertimbangan aspek sosial, ekonomi, lingkungan, dan tata ruang.' },
          { key: 'E', reason: 'Salah, penulis menyoroti keseimbangan aspek lingkungan dan sosial, bukan ekonomi semata.' },
        ],
        strategiBerpikir:
          'Amati kata bernuansa negatif/sempit di opsi lain (“tanpa memperhatikan”, “parsial”, “hanya menekankan”).',
        caraCepat:
          'Coret opsi bernada sempit/eksklusif (A, C, D, E) → otomatis tersisa B.',
        tipsJebakan:
          'Pada soal kelebihan argumen, opsi yang menggunakan kata pembatas mutlak (“hanya”, “tanpa”) hampir pasti merupakan pengecoh.',
      },
    },
    {
      number: 25,
      stimulusId: 'teks-6',
      stem: 'Jika penambangan pasir laut di Indonesia tidak dikendalikan dengan baik, prediksi yang paling mungkin terjadi dalam jangka panjang berdasarkan isi bacaan adalah….',
      options: [
        { key: 'A', text: 'hilangnya biodiversitas laut sepenuhnya dalam 10 tahun ke depan akibat eksploitasi berlebih' },
        { key: 'B', text: 'pulau-pulau kecil tenggelam karena abrasi disertai meningkatnya kemiskinan di kalangan masyarakat pesisir' },
        { key: 'C', text: 'perbaikan ekosistem laut akibat sedimentasi dari aktivitas di hulu sungai yang berlangsung secara alami' },
        { key: 'D', text: 'pemanfaatan sumber daya kelautan akan lebih berkelanjutan dengan partisipasi masyarakat yang terus meningkat' },
        { key: 'E', text: 'peningkatan konflik sosial di wilayah pesisir karena masyarakat tidak dilibatkan dalam pengambilan keputusan' },
      ],
      correctAnswer: 'B',
      skill: 'Inferensi & Simpulan',
      difficulty: 0.2,
      pembahasan: {
        analisisStimulus:
          'Paragraf pertama menyebut dampak langsung penambangan tak terkendali: kerusakan ekosistem, abrasi, dan menenggelamkan pulau-pulau kecil. Paragraf kedua menegaskan nelayan dan perempuan nelayan sering menjadi korban utama kerusakan lingkungan terhadap kesejahteraannya.',
        intiPermasalahan:
          'Menarik prediksi jangka panjang yang paling logis dan berdasar langsung pada fakta paragraf pertama dan kedua.',
        alasanBenar:
          'Kombinasi tenggelamnya pulau-pulau kecil akibat abrasi (paragraf 1) dan terganggunya kesejahteraan nelayan/perempuan nelayan (paragraf 2) yang berujung pada meningkatnya kemiskinan pesisir adalah prediksi paling akurat sesuai teks (opsi B).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, teks tidak pernah menyebut tenggat waktu “10 tahun” ataupun klaim ekstrem “hilang sepenuhnya”.' },
          { key: 'C', reason: 'Salah, justru berlawanan arah karena penambangan tak terkendali merusak ekosistem.' },
          { key: 'D', reason: 'Salah, itu adalah kondisi ideal bila dikendalikan dengan baik, bukan jika tidak dikendalikan.' },
          { key: 'E', reason: 'Tidak sekuat B karena teks secara langsung menyebut abrasi, pulau tenggelam, dan kesejahteraan nelayan — bukan konflik sosial sebagai dampak utama.' },
        ],
        strategiBerpikir:
          'Gabungkan akibat ekologis (P1) dan akibat sosial-ekonomi bagi korban utama (P2) dengan tetap menghindari angka waktu karangan.',
        caraCepat:
          '“pulau kecil tenggelam + abrasi” (P1) + “nelayan rugi/miskin” (P2) → opsi B.',
        tipsJebakan:
          'Waspadai angka spesifik buatan seperti “dalam 10 tahun” di opsi A karena tidak ada data waktunya di bacaan.',
      },
    },
  ],
};
