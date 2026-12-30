import { StimulusGroup } from '../../types/exam';

export const teks7Group: StimulusGroup = {
  id: 'teks-7',
  label: 'Teks 7',
  printedHeading: 'Teks 7 untuk soal nomor 25–29',
  questionRangeLabel: 'Soal 26–30',
  editorialNote:
    'Catatan tata letak PDF: judul asli mencetak “nomor 25–29”, namun seluruh lima soal cerpen tentang tokoh Aku, Pak Lurah, Srimulat, dan Mas Yoyon berada pada nomor 26–30. Pengelompokan disesuaikan agar Teks 7 mendampingi kelima soalnya.',
  paragraphs: [],
  source: '(Diadaptasi dari https://www.jawapos.com/)',
  stimulusSheetImage: {
    src: '/assets/stimuli/teks7_stimulus.png',
    alt: 'Teks 7 dari PDF asli berupa penggalan cerpen mengenai perasaan berkecamuk tokoh Aku yang akan pulang dari perantauan studi banding di Jerman.',
    caption: 'Naskah asli PDF Teks 7 (digunakan untuk Soal 26–30).',
  },
  narrationSummary:
    'Teks tujuh adalah penggalan cerpen tentang tokoh Aku yang hampir sebulan berada di perantauan untuk studi banding pembangunan berkelanjutan di Jerman sebagai asisten Pak Lurah. Lima hari menjelang kepulangan, hatinya berkecamuk antara merindukan tanah air beserta makanan kesukaannya dan rasa enggan pulang karena menilai hidup lebih layak di negeri orang daripada menghadapi kesulitan di kampung halaman. Ia merasa beruntung bisa menggantikan Srimulat yang batal karena kecemburuan Bu Lurah dan Mas Yoyon yang jatuh sakit lumpuh sebelah.',
  questions: [
    {
      number: 26,
      stimulusId: 'teks-7',
      stem: 'Tokoh Aku enggan pulang karena….',
      options: [
        { key: 'A', text: 'ketidakrinduan pada kehidupan di tanah kelahiran' },
        { key: 'B', text: 'kesulitan hidup yang selama ini dijalani tokoh Aku' },
        { key: 'C', text: 'kekecewaan pada kondisi kemiskinan desa kelahiran' },
        { key: 'D', text: 'ketidakadilan dalam lingkungan pekerjaan' },
        { key: 'E', text: 'kekecewaan pada pola pikir masyarakat desa' },
      ],
      correctAnswer: 'B',
      skill: 'Unsur Intrinsik & Tujuan Penulis',
      difficulty: 0.0,
      pembahasan: {
        analisisStimulus:
          'Paragraf pertama menuturkan bahwa di balik rasa kangen pada tanah air, muncul perasaan enggan pulang. Tokoh Aku menilai pepatah “lebih baik hujan batu di negeri sendiri” hanya omong kosong orang yang tak pernah merasakan kesulitan hidup, dan lebih memilih “hujan emas di luar negeri daripada menjadi cacing melata di tanah air sendiri”.',
        intiPermasalahan:
          'Menentukan penyebab batiniah utama di balik keengganan tokoh Aku pulang ke kampung halaman.',
        alasanBenar:
          'Keengganan pulang tokoh Aku berakar pada kesulitan hidup yang selama ini ia rasakan di tanah air sendiri, tercermin dari metafora “cacing melata” dan sindirannya pada orang yang tak pernah merasakan kesulitan hidup (opsi B).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, paragraf pertama jelas menyebut ia masih kangen tanah air dan rindu makanan kesukaannya.' },
          { key: 'C', reason: 'Kurang tepat; paragraf kedua justru menyatakan desa mereka dianggap berhasil bangkit dari kemiskinan.' },
          { key: 'D', reason: 'Salah, konflik Srimulat dan Bu Lurah justru membuat tokoh Aku mendapat keberuntungan berangkat.' },
          { key: 'E', reason: 'Tidak menjadi alasan utama keengganannya pulang dalam paragraf pertama.' },
        ],
        strategiBerpikir:
          'Baca tiga kalimat sesudah munculnya frasa “enggan pulang” untuk menemukan alasan langsung yang diungkapkan tokoh Aku.',
        caraCepat:
          '“enggan pulang” → “tak pernah merasakan kesulitan hidup” & “cacing melata” → opsi B.',
        tipsJebakan:
          'Opsi C memanfaatkan kata “kemiskinan” di paragraf 2, padahal konteksnya desa justru telah “bangkit dari kemiskinan”.',
      },
    },
    {
      number: 27,
      stimulusId: 'teks-7',
      stem: 'Majas yang digunakan untuk menggambarkan perubahan nasib tokoh Aku adalah….',
      options: [
        { key: 'A', text: 'metafora untuk menggambarkan nasib sebagai sesuatu yang dapat "terbang"' },
        { key: 'B', text: 'alegori untuk menunjukkan tokoh lain yang menjadi sumber keberuntungan' },
        { key: 'C', text: 'hiperbola untuk melebih-lebihkan peran nasib dalam membawa tokoh pergi' },
        { key: 'D', text: 'simile untuk membandingkan nasib tokoh dengan sesuatu yang beruntung' },
        { key: 'E', text: 'personifikasi untuk menyampaikan peran nasib dalam kehidupan tokoh' },
      ],
      correctAnswer: 'E',
      skill: 'Unsur Intrinsik & Tujuan Penulis',
      difficulty: 0.35,
      pembahasan: {
        analisisStimulus:
          'Kalimat terakhir paragraf pertama berbunyi: “Nasib mujur membawaku terbang ke sini.”',
        intiPermasalahan:
          'Mengidentifikasi majas yang tepat pada ungkapan “Nasib mujur membawaku terbang ke sini.”',
        alasanBenar:
          'Kata “nasib” adalah konsep abstrak yang diperlakukan seolah-olah memiliki sifat atau tindakan manusiawi/makhluk hidup, yaitu “membawa” seseorang. Pemberian sifat manusia kepada benda atau konsep abstrak merupakan ciri khas majas **personifikasi** (opsi E).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Kurang tepat secara definisi majas; yang “terbang” adalah tokoh Aku (“membawaku terbang”), bukan nasibnya.' },
          { key: 'B', reason: 'Salah, alegori adalah kiasan panjang berupa cerita utuh bermakna simbolis.' },
          { key: 'C', reason: 'Salah, ungkapan ini lebih menekankan penginsanan “nasib” yang membawa tokoh, bukan pembesar-besaran berlebihan.' },
          { key: 'D', reason: 'Salah, simile memerlukan kata pembanding eksplisit seperti “bagai”, “seperti”, atau “laksana”.' },
        ],
        strategiBerpikir:
          'Identifikasi subjek abstrak + kata kerja aktif khas manusia: “Nasib mujur” (abstrak) + “membawaku” (tindakan hidup) = personifikasi.',
        caraCepat:
          'Tak ada kata “bagai/seperti” (bukan simile), bukan cerita panjang (bukan alegori), benda abstrak bertindak → Personifikasi (E).',
        tipsJebakan:
          'Perhatikan siapa yang “terbang” pada kalimat “membawaku terbang”: bukan nasibnya, melainkan tokoh Aku.',
      },
    },
    {
      number: 28,
      stimulusId: 'teks-7',
      stem: 'Tujuan penulis menggambarkan konflik batin tokoh dalam cerita tersebut adalah….',
      options: [
        { key: 'A', text: 'menggambarkan dilema atas keraguan tokoh Aku untuk pulang sehingga pembaca memahami kompleksitas perasaan tokoh' },
        { key: 'B', text: 'menunjukkan bahwa tokoh Aku adalah pribadi yang sulit puas dengan keadaan yang dianugerahkan kepadanya' },
        { key: 'C', text: 'memperlihatkan bahwa tokoh Aku memiliki pandangan positif dan negatif terhadap kampung halamannya' },
        { key: 'D', text: 'menekankan bahwa keinginan tokoh Aku tinggal di negeri asing selalu lebih baik daripada tinggal di kampung halaman' },
        { key: 'E', text: 'menyoroti konflik tokoh Aku dengan tokoh lain dalam cerita yang membuat cerita lebih realistis dengan kehidupan sehari-hari' },
      ],
      correctAnswer: 'A',
      skill: 'Unsur Intrinsik & Tujuan Penulis',
      difficulty: 0.15,
      pembahasan: {
        analisisStimulus:
          'Kalimat pembuka paragraf pertama menyatakan: “Perasaanku berkecamuk. Di satu sisi aku kangen pada tanah air tercinta... Namun, di sisi lain menyelusup sebersit perasaan enggan pulang.”',
        intiPermasalahan:
          'Menafsirkan fungsi naratif (tujuan pengarang) dalam menampilkan pertentangan batin tokoh utama.',
        alasanBenar:
          'Konflik batin ditampilkan untuk memperlihatkan dilema nyata antara kerinduan emosional pada tanah air dan pertimbangan kesulitan hidup, sehingga pembaca memahami kedalaman serta kompleksitas perasaan tokoh Aku (opsi A).',
        alasanPilihanLain: [
          { key: 'B', reason: 'Salah, terkesan menghakimi watak tokoh sebagai tidak bersyukur; justru teks menekankan rasa “kubilang mujur”.' },
          { key: 'C', reason: 'Kurang dalam dibanding A; fokus utamanya bukan sekadar daftar positif-negatif kampung, melainkan dilema keraguan untuk pulang.' },
          { key: 'D', reason: 'Salah, penulis tidak menetapkan kesimpulan mutlak “selalu lebih baik” — ia justru mengawali dengan perasaan berkecamuk.' },
          { key: 'E', reason: 'Salah, konflik batin adalah konflik internal tokoh Aku sendiri, bukan perseteruan tokoh Aku dengan tokoh lain.' },
        ],
        strategiBerpikir:
          'Bedakan antara tujuan sastra yang empatik dan netral (memahami kompleksitas tokoh) dengan pernyataan yang menghakimi atau terlalu sempit.',
        caraCepat:
          '“Perasaanku berkecamuk” = dilema batin → memahami kompleksitas perasaan tokoh (opsi A).',
        tipsJebakan:
          'Hindari opsi yang memakai kata penghakiman sepihak (“sulit puas”) atau klaim mutlak (“selalu lebih baik”).',
      },
    },
    {
      number: 29,
      stimulusId: 'teks-7',
      stem: 'Cara tokoh utama menghadapi konflik batin antara keinginan untuk tetap tinggal di negeri asing dan kerinduan terhadap kampung halaman adalah….',
      options: [
        { key: 'A', text: 'mengabaikan rasa rindu dan tinggal lebih lama di negeri asing' },
        { key: 'B', text: 'merenungi konflik yang berkecamuk dalam hati tanpa mengambil keputusan' },
        { key: 'C', text: 'mengingat kembali keberuntungan yang membawanya ke negeri orang' },
        { key: 'D', text: 'memilih pulang karena merasa bertanggung jawab atas kampung halaman' },
        { key: 'E', text: 'memutuskan untuk tidak pulang dan merencanakan karier baru di negeri asing' },
      ],
      correctAnswer: 'C',
      skill: 'Unsur Intrinsik & Tujuan Penulis',
      difficulty: 0.7,
      pembahasan: {
        analisisStimulus:
          'Setelah mengungkapkan dilema rindu versus enggan pulang di paragraf pertama, tokoh Aku menutup paragraf dengan kalimat “Nasib mujur membawaku terbang ke sini.” lalu seluruh paragraf kedua menceritakan ulang rangkaian keberuntungan yang membuatnya berangkat ke Jerman menggantikan Srimulat dan Mas Yoyon.',
        intiPermasalahan:
          'Mengamati langkah nyata atau sikap batin yang tampak dilakukan tokoh Aku dalam penggalan teks setelah konflik batin diutarakan.',
        alasanBenar:
          'Alih-alih menceritakan keputusan final untuk menetap atau melarikan diri, dalam penggalan teks ini tokoh Aku meredakan gejolak batinnya dengan menengok kembali perjalanan serta keberuntungan (“nasib mujur”, “ketiban pulung”) yang mengantarnya ke Jerman (opsi C).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, belum ada tindakan nyata memperpanjang masa tinggal di negeri asing dalam teks.' },
          { key: 'B', reason: 'Kurang tepat karena paragraf kedua tidak berhenti di perenungan kosong, melainkan aktif mengisahkan kembali keberuntungannya.' },
          { key: 'D', reason: 'Salah, tidak ada pernyataan bahwa ia mantap memilih pulang karena tanggung jawab.' },
          { key: 'E', reason: 'Salah, teks sama sekali tidak menceritakan rencana karier baru di Jerman.' },
        ],
        strategiBerpikir:
          'Cermati alur perpindahan dari paragraf 1 ke paragraf 2: apa yang dilakukan narator tepat setelah menyampaikan kegelisahannya?',
        caraCepat:
          'P1: dilema → P2: kilas balik “kubilang mujur... ketiban pulung” → opsi C.',
        tipsJebakan:
          'Jangan berasumsi tokoh sudah memutuskan tinggal atau pulang permanen; berpeganglah strictly pada isi penggalan dua paragraf yang tersedia.',
      },
    },
    {
      number: 30,
      stimulusId: 'teks-7',
      stem: 'Penggambaran tokoh utama berikut yang paling sesuai dengan isi cerpen adalah….',
      options: [
        { key: 'A', text: 'ambisius karena ia selalu berusaha untuk mengungguli rekan-rekan di desa dalam semua bidang' },
        { key: 'B', text: 'tertutup karena ia tidak pernah membagikan perasaannya kepada orang lain di sekitarnya' },
        { key: 'C', text: 'tidak berpendirian karena ia terus-menerus bimbang dan tidak mampu membuat keputusan' },
        { key: 'D', text: 'egois karena ia tidak peduli dengan kehidupan di kampung halaman dan hanya mementingkan dirinya sendiri' },
        { key: 'E', text: 'realistis karena ia menyadari bahwa peluang hidup lebih baik mungkin ada di negeri asing' },
      ],
      correctAnswer: 'E',
      skill: 'Unsur Intrinsik & Tujuan Penulis',
      difficulty: -0.2,
      pembahasan: {
        analisisStimulus:
          'Tokoh Aku menilai peribahasa lama secara kritis (“itu hanya omong kosong orang yang tak pernah merasakan kesulitan hidup”) dan mengakui bahwa “lebih baik mendapat hujan emas di luar negeri daripada menjadi cacing melata di tanah air sendiri”.',
        intiPermasalahan:
          'Menarik watak atau karakter tokoh Aku yang paling objektif dan didukung bukti kalimat di dalam cerpen.',
        alasanBenar:
          'Tokoh Aku bersikap realistis/pragmatis: meski tetap mencintai tanah air dan makanan khasnya, ia mengakui kenyataan hidup bahwa peluang kesejahteraan di negeri asing jauh lebih menjanjikan daripada kesulitan di kampung halaman (opsi E).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, ia berangkat karena menggantikan dua orang lain (kebetulan/ketiban pulung), bukan karena ambisi menyingkirkan rekan.' },
          { key: 'B', reason: 'Salah, tidak ada bukti bahwa ia tidak pernah bercerita kepada orang lain.' },
          { key: 'C', reason: 'Salah, ia justru punya pendirian tegas terhadap peribahasa lama dan paham apa yang lebih baik bagi kehidupannya.' },
          { key: 'D', reason: 'Salah, ia tetap merindukan tanah air tercinta dan makanan kesukaannya.' },
        ],
        strategiBerpikir:
          'Cari sifat yang bernada netral/objektif dan selaras langsung dengan cara tokoh Aku menimbang romantisme vs realitas kesulitan hidup.',
        caraCepat:
          'Kritis pada pepatah + sadar peluang hidup lebih baik di luar negeri → Realistis (opsi E).',
        tipsJebakan:
          'Opsi A–D semuanya bernada negatif dan berlebihan (“selalu”, “tidak pernah”, “terus-menerus”, “tidak peduli”). Opsi E paling terukur dan didukung bukti tekstual.',
      },
    },
  ],
};
