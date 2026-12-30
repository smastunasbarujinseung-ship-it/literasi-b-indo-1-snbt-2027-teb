import { StimulusGroup } from '../../types/exam';

export const teks4Group: StimulusGroup = {
  id: 'teks-4',
  label: 'Teks 4',
  printedHeading: 'Teks 4 untuk soal nomor 13–16',
  questionRangeLabel: 'Soal 13–17',
  editorialNote:
    'Catatan tata letak PDF: judul asli mencetak “nomor 13–16”, tetapi soal nomor 17 pada halaman 6 membahas keputusan Presiden B.J. Habibie dan referendum Timor-Timur. Karena itu soal 17 ditampilkan bersama Teks 4 agar stimulus selalu berdampingan dengan seluruh soal terkait.',
  paragraphs: [],
  source: '(Diadaptasi dari Buku Teks Sejarah Indonesia, Kemendikbud, 2018)',
  stimulusSheetImage: {
    src: '/assets/stimuli/teks4_stimulus.png',
    alt: 'Teks 4 dari PDF asli mengenai pelaksanaan referendum Timor-Timur pada masa pemerintahan Presiden B.J. Habibie.',
    caption: 'Naskah asli PDF Teks 4 (digunakan untuk Soal 13–17).',
  },
  narrationSummary:
    'Teks empat membahas pelaksanaan referendum Timor-Timur pada masa Presiden B.J. Habibie. Setelah integrasi tahun 1975 yang tidak memperoleh pengakuan internasional dan menghadapi resolusi PBB, Indonesia menawarkan opsi otonomi luas dalam perundingan tripartit. Karena pihak penolak tetap menuntut referendum dan demi mencapai perdamaian, Indonesia menyetujui jajak pendapat pada 30 Agustus 1999 dengan hasil 78,5 persen memilih kemerdekaan, lalu menyetujui pasukan multinasional sebagai komitmen terhadap demokrasi, hak asasi manusia, dan tanggung jawab internasional.',
  questions: [
    {
      number: 13,
      stimulusId: 'teks-4',
      stem: 'Alasan utama pemerintah Indonesia menyetujui pelaksanaan referendum di Timor-Timur pada tahun 1999 adalah….',
      options: [
        { key: 'A', text: 'untuk mendapatkan pengakuan internasional terhadap integrasi Timor-Timur' },
        { key: 'B', text: 'karena pemerintah Indonesia ingin menghentikan subsidi ke Timor-Timur' },
        { key: 'C', text: 'agar masyarakat Timor-Timur dapat memilih otonomi atau kemerdekaan' },
        { key: 'D', text: 'karena Indonesia didesak oleh dunia internasional' },
        { key: 'E', text: 'untuk memutuskan apakah Indonesia tetap mempertahankan Timor-Timur' },
      ],
      correctAnswer: 'C',
      skill: 'Informasi Tersurat',
      difficulty: 0.25,
      pembahasan: {
        analisisStimulus:
          'Paragraf kedua menjelaskan bahwa pihak-pihak yang menolak integrasi tetap menginginkan referendum untuk menentukan nasib mereka, antara memilih otonomi atau kemerdekaan. Menyadari sulitnya mencapai perdamaian jika konflik terus berlanjut, pemerintah Indonesia akhirnya menyetujui jajak pendapat.',
        intiPermasalahan:
          'Menentukan alasan utama di balik persetujuan pelaksanaan referendum tahun 1999 sesuai alur paragraf kedua.',
        alasanBenar:
          'Referendum disetujui agar konflik segera berhenti dengan memberi rakyat Timor-Timur ruang menentukan nasib sendiri, yakni memilih antara opsi otonomi atau kemerdekaan (opsi C).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Pengakuan internasional merupakan persoalan sejak 1975, bukan tujuan tunggal jajak pendapat saat opsi otonomi ditolak.' },
          { key: 'B', reason: 'Bacaan menyebut subsidi besar sebagai pengorbanan sejak 1975, bukan alasan menghentikan subsidi.' },
          { key: 'D', reason: 'Tekanan resolusi PBB memang melatarbelakangi konteks, namun kalimat langsung yang menjelaskan persetujuan jajak pendapat di paragraf 2 adalah konflik yang berlanjut serta tuntutan memilih otonomi atau kemerdekaan.' },
          { key: 'E', reason: 'Keputusan berada di tangan rakyat Timor-Timur melalui pilihan otonomi atau kemerdekaan, bukan semata keputusan sepihak Indonesia.' },
        ],
        strategiBerpikir:
          'Perhatikan kalimat yang paling dekat dengan klausa “akhirnya memilih untuk menyetujui pelaksanaan jajak pendapat” di paragraf kedua.',
        caraCepat:
          'Baca 1 kalimat sebelum kata “jajak pendapat” → “memilih otonomi atau kemerdekaan” → opsi C.',
        tipsJebakan:
          'Opsi D terlihat sangat menggoda karena PBB disebut di paragraf 1, tetapi perhatikan perbedaan antara latar belakang masalah (P1) dan alasan langsung keputusan referendum (P2).',
      },
    },
    {
      number: 14,
      stimulusId: 'teks-4',
      stem: 'Berdasarkan bacaan di atas yang dimaksud dengan "resolusi-resolusi PBB" adalah….',
      options: [
        { key: 'A', text: 'keputusan yang dibuat oleh pemerintah Indonesia untuk menjaga perdamaian' },
        { key: 'B', text: 'tuntutan internasional yang mendesak penyelesaian masalah Timor-Timur' },
        { key: 'C', text: 'seruan dari negara-negara anggota PBB agar Indonesia mengakui kedaulatan Timor-Timur' },
        { key: 'D', text: 'pernyataan dukungan negara-negara anggota PBB terhadap integrasi Timor-Timur ke Indonesia' },
        { key: 'E', text: 'seruan dari anggota Dewan Keamanan PBB untuk mengadakan referendum di Timor-Timur' },
      ],
      correctAnswer: 'B',
      skill: 'Makna Kata & Istilah',
      difficulty: -0.5,
      pembahasan: {
        analisisStimulus:
          'Kalimat terakhir paragraf pertama menyatakan secara eksplisit: “posisi negara sering kali dipojokkan oleh resolusi-resolusi PBB yang mendesak penyelesaian masalah Timor-Timur.”',
        intiPermasalahan:
          'Menafsirkan makna frasa “resolusi-resolusi PBB” secara tepat berdasarkan konteks kalimat pada teks.',
        alasanBenar:
          'Frasa tersebut langsung diterangkan oleh klausa “yang mendesak penyelesaian masalah Timor-Timur”, sehingga artinya paling tepat adalah tuntutan internasional yang mendesak penyelesaian masalah Timor-Timur (opsi B).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, resolusi PBB bukan keputusan buatan pemerintah Indonesia.' },
          { key: 'C', reason: 'Terlalu spesifik dan tidak tertulis demikian dalam paragraf pertama.' },
          { key: 'D', reason: 'Bertolak belakang dengan teks karena integrasi justru tidak pernah mendapat pengakuan internasional.' },
          { key: 'E', reason: 'Teks tidak menyebut Dewan Keamanan secara spesifik pada frasa tersebut.' },
        ],
        strategiBerpikir:
          'Cari definisi kontekstual tepat setelah frasa bertanda kutip muncul di dalam paragraf.',
        caraCepat:
          '“resolusi-resolusi PBB yang mendesak penyelesaian masalah Timor-Timur” ≈ opsi B (parafrasa paling akurat).',
        tipsJebakan:
          'Jangan menambahkan istilah lembaga (mis. “Dewan Keamanan”) yang tidak disebut di teks bila ada opsi parafrasa yang persis sesuai.',
      },
    },
    {
      number: 15,
      stimulusId: 'teks-4',
      stem: 'Menurut bacaan, pernyataan yang paling tepat tentang opsi otonomi luas dan referendum adalah….',
      options: [
        { key: 'A', text: 'otonomi luas menekankan kekuasaan pemerintah pusat, sedangkan referendum diatur oleh PBB' },
        { key: 'B', text: 'otonomi luas dan referendum pada dasarnya sama karena keduanya tetap dalam wilayah Indonesia' },
        { key: 'C', text: 'otonomi luas memberikan kedaulatan penuh, sedangkan referendum hanya memberikan pilihan integrasi' },
        { key: 'D', text: 'keduanya merupakan bagian dari upaya Indonesia dalam menunjukkan komitmen terhadap demokrasi dan hak asasi manusia' },
        { key: 'E', text: 'otonomi luas memberikan kebebasan internal tanpa memisahkan diri, sementara referendum memberikan pilihan kemerdekaan' },
      ],
      correctAnswer: 'E',
      skill: 'Evaluasi & Argumentasi',
      difficulty: 0.05,
      pembahasan: {
        analisisStimulus:
          'Paragraf kedua membedakan opsi otonomi luas (solusi dalam kerangka integrasi yang ditawarkan Indonesia) dengan referendum (jajak pendapat antara memilih otonomi atau kemerdekaan).',
        intiPermasalahan:
          'Membandingkan hakikat dan konsekuensi politik antara opsi otonomi luas dan referendum.',
        alasanBenar:
          'Otonomi luas memberi keleluasaan pengelolaan internal tanpa melepaskan diri dari Indonesia, sedangkan referendum membuka pilihan bagi rakyat untuk menentukan nasib sendiri termasuk memilih kemerdekaan (opsi E).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, otonomi luas justru memberi kewenangan daerah yang luas, bukan semata memusatkan kekuasaan di pusat.' },
          { key: 'B', reason: 'Salah, referendum tidak menjamin tetap berada di dalam wilayah Indonesia karena memuat opsi kemerdekaan.' },
          { key: 'C', reason: 'Makna keduanya terbalik: otonomi luas bukan kedaulatan penuh, dan referendum tidak hanya menawarkan integrasi.' },
          { key: 'D', reason: 'Kurang tepat dibanding E; teks secara eksplisit menyoroti perbedaan pilihan antara otonomi dan kemerdekaan.' },
        ],
        strategiBerpikir:
          'Periksa kata kontras (“sedangkan” / “sementara”) dan cocokkan definisi masing-masing istilah secara berpasangan.',
        caraCepat:
          'Otonomi = tetap di Indonesia (kebebasan internal); Referendum = ada pilihan merdeka → langsung opsi E.',
        tipsJebakan:
          'Pada soal perbandingan dua konsep, selalu cek apakah klausa pertama dan kedua tidak tertukar maknanya.',
      },
    },
    {
      number: 16,
      stimulusId: 'teks-4',
      stem: 'Dampak positif dari keputusan Presiden B.J. Habibie dalam menerima hasil referendum Timor-Timur adalah….',
      options: [
        { key: 'A', text: 'meningkatkan stabilitas ekonomi di wilayah Indonesia lainnya' },
        { key: 'B', text: 'membangun citra Indonesia sebagai negara yang menghargai demokrasi' },
        { key: 'C', text: 'menurunkan konflik dengan negara tetangga yang mendukung Timor-Timur' },
        { key: 'D', text: 'mengurangi kebutuhan anggaran pertahanan di Indonesia secara drastis' },
        { key: 'E', text: 'mengurangi tekanan dunia internasional terhadap Indonesia' },
      ],
      correctAnswer: 'B',
      skill: 'Informasi Tersurat',
      difficulty: -0.3,
      pembahasan: {
        analisisStimulus:
          'Paragraf keempat secara tegas menyimpulkan: “Dengan menerima hasil referendum, pemerintah Habibie memberikan contoh bahwa Indonesia adalah negara yang demokratis, menghargai hak setiap bangsa untuk merdeka, serta berperan sebagai anggota masyarakat internasional yang bertanggung jawab.”',
        intiPermasalahan:
          'Menemukan dampak positif yang secara tersurat ditegaskan pada bagian penutup teks.',
        alasanBenar:
          'Sikap menerima hasil jajak pendapat secara langsung menunjukkan dan membangun citra Indonesia sebagai negara yang menjunjung tinggi demokrasi (opsi B).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Dampak stabilitas ekonomi wilayah lain tidak disebutkan dalam bacaan.' },
          { key: 'C', reason: 'Teks tidak menyebut konflik spesifik dengan negara tetangga pendukung Timor-Timur.' },
          { key: 'D', reason: 'Pengurangan drastis anggaran pertahanan tidak tercantum di dalam teks.' },
          { key: 'E', reason: 'Walau bernada masuk akal di luar teks, paragraf 4 secara eksplisit menekankan keteladanan sebagai negara demokratis dan menghargai hak bangsa untuk merdeka.' },
        ],
        strategiBerpikir:
          'Hubungkan pertanyaan tentang “keputusan menerima hasil referendum” langsung dengan kalimat pertama paragraf keempat yang memuat frasa sama.',
        caraCepat:
          'Cari frasa “menerima hasil referendum” di paragraf 4 → ketemu kata “demokratis” → opsi B.',
        tipsJebakan:
          'Opsi A, D, dan E adalah asumsi logis di luar teks. Dalam Literasi Bahasa Indonesia, pilih simpulan yang paling dekat dengan kalimat penegas penulis.',
      },
    },
    {
      number: 17,
      stimulusId: 'teks-4',
      stem: 'Keputusan Presiden B.J. Habibie untuk menyetujui pelaksanaan referendum di Timor-Timur dinilai sebagai tindakan bijaksana dalam konteks nasional dan internasional karena….',
      options: [
        { key: 'A', text: 'referendum tersebut digunakan untuk menambah wilayah kekuasaan Indonesia melalui aneksasi yang sah.' },
        { key: 'B', text: 'keputusan itu membuktikan kemampuan Indonesia dalam menolak tekanan dari dunia internasional.' },
        { key: 'C', text: 'referendum membebaskan pemerintah Indonesia dari tanggung jawab ekonomi terhadap daerah yang tidak mengakui integrasi.' },
        { key: 'D', text: 'keputusan ini menunjukkan komitmen Indonesia terhadap prinsip demokrasi, penghormatan hak asasi manusia, dan tanggung jawab sebagai anggota masyarakat internasional.' },
        { key: 'E', text: 'Presiden Habibie ingin mempercepat transisi kekuasaan ke pemerintahan selanjutnya tanpa memikirkan dampaknya.' },
      ],
      correctAnswer: 'D',
      skill: 'Evaluasi & Argumentasi',
      difficulty: -0.7,
      pembahasan: {
        analisisStimulus:
          'Paragraf ketiga dan keempat bersama-sama menegaskan tiga nilai utama: komitmen menghormati hak asasi manusia, keteladanan negara demokratis, dan pemenuhan tanggung jawab sebagai anggota masyarakat internasional.',
        intiPermasalahan:
          'Menyimpulkan alasan penulis menilai kebijakan Presiden B.J. Habibie sebagai tindakan yang bijaksana.',
        alasanBenar:
          'Opsi D merangkum secara utuh ketiga pilar penilaian positif penulis di paragraf ketiga dan keempat: prinsip demokrasi, penghormatan HAM, dan tanggung jawab internasional.',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, referendum justru membuka peluang pelepasan wilayah, bukan aneksasi baru.' },
          { key: 'B', reason: 'Salah, kebijakan tersebut justru merespons tanggung jawab internasional, bukan menolak tekanan.' },
          { key: 'C', reason: 'Salah, teks tidak menyatakan referendum dimaksudkan untuk melepas beban ekonomi.' },
          { key: 'E', reason: 'Salah dan bernada negatif; bertentangan dengan penilaian penulis bahwa langkah itu berani dan bijaksana.' },
        ],
        strategiBerpikir:
          'Cocokkan nada penilaian penulis (positif/apresiatif) dengan pernyataan komprehensif di paragraf penutup.',
        caraCepat:
          'Kata kunci “bijaksana” + “konteks nasional & internasional” → langsung selaras dengan “demokrasi, HAM, masyarakat internasional” (opsi D).',
        tipsJebakan:
          'Eliminasi segera opsi yang bertentangan dengan nada apresiatif penulis (seperti opsi E yang berbunyi “tanpa memikirkan dampaknya”).',
      },
    },
  ],
};
