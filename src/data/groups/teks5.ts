import { StimulusGroup } from '../../types/exam';

export const teks5Group: StimulusGroup = {
  id: 'teks-5',
  label: 'Teks 5',
  printedHeading: 'Teks 5 untuk soal nomor 17–20',
  questionRangeLabel: 'Soal 18–21',
  editorialNote:
    'Catatan tata letak PDF: judul asli mencetak “nomor 17–20”, namun isi soal yang merujuk pada boneka Labubu dan strategi pemasaran Pop Mart adalah soal nomor 18–21 (soal 21 berada di bagian atas halaman 7 sebelum Teks 6). Pengelompokan disesuaikan agar stimulus tetap bersama seluruh soalnya.',
  paragraphs: [],
  source: '(Diadaptasi dari https://www.kumparan.com/)',
  stimulusSheetImage: {
    src: '/assets/stimuli/teks5_stimulus.png',
    alt: 'Teks 5 dari PDF asli mengenai fenomena popularitas boneka Labubu, Pop Mart, blind box, pengaruh Lisa Blackpink, FOMO, dan scarcity marketing.',
    caption: 'Naskah asli PDF Teks 5 (digunakan untuk Soal 18–21).',
  },
  narrationSummary:
    'Teks lima mengulas popularitas boneka Labubu dari perusahaan Pop Mart yang didirikan Wang Ning. Strategi pemasaran utamanya mencakup blind box atau kotak kejutan yang memicu minat koleksi, dorongan fear of missing out atau FOMO setelah unggahan Lisa dari Blackpink di Instagram pada April 2024, serta scarcity marketing berupa produksi terbatas sehingga harga jual dan permintaan meningkat.',
  questions: [
    {
      number: 18,
      stimulusId: 'teks-5',
      stem: 'Fakta mengenai boneka Labubu yang benar menurut bacaan adalah….',
      options: [
        { key: 'A', text: 'Labubu pertama kali diproduksi di Korea' },
        { key: 'B', text: 'Thailand merupakan negara dengan penggemar Labubu terbanyak' },
        { key: 'C', text: 'Labubu sangat populer karena masyarakat sangat membutuhkannya' },
        { key: 'D', text: 'Blackpink berperan besar meningkatkan popularitas Labubu' },
        { key: 'E', text: 'Pop Mart menggunakan cerita karakter Labubu sebagai strategi pemasaran utama' },
      ],
      correctAnswer: 'D',
      skill: 'Informasi Tersurat',
      difficulty: -0.25,
      pembahasan: {
        analisisStimulus:
          'Paragraf ketiga menyatakan bahwa kepopuleran boneka Labubu semakin meningkat setelah Lisa dari Blackpink mengunggahnya di Instagram pada April 2024. Selain itu, strategi utama yang disebutkan di paragraf kedua adalah *blind box*.',
        intiPermasalahan:
          'Memilih pernyataan faktual yang benar-benar didukung oleh isi bacaan.',
        alasanBenar:
          'Keterlibatan Lisa dari Blackpink melalui unggahan Instagram terbukti secara tersurat meningkatkan kepopuleran Labubu (opsi D).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, teks tidak menyebutkan negara asal produksi pertama Labubu adalah Korea.' },
          { key: 'B', reason: 'Salah, teks hanya menyebut menarik perhatian besar di Thailand, tanpa mengklaim jumlah penggemar “terbanyak”.' },
          { key: 'C', reason: 'Salah, popularitasnya didorong desain unik, *blind box*, FOMO, dan kelangkaan — bukan kebutuhan pokok masyarakat.' },
          { key: 'E', reason: 'Salah, teks menyebut cerita karakter yang kuat sebagai ciri produk, sedangkan strategi pemasaran utamanya adalah *blind box* dan *scarcity marketing*.' },
        ],
        strategiBerpikir:
          'Lakukan pengecekan fakta (fact-check) tiap opsi satu per satu ke kalimat sumber di teks.',
        caraCepat:
          'Buang klaim superlatif/tak berdasar (Korea, terbanyak, sangat membutuhkan) → pilih D (Blackpink/Lisa menaikkan popularitas).',
        tipsJebakan:
          'Waspadai kata “terbanyak” pada opsi B — superlatif tanpa data eksplisit di teks hampir selalu salah pada soal SNBT.',
      },
    },
    {
      number: 19,
      stimulusId: 'teks-5',
      stem: 'Istilah "blind box" pada bacaan memiliki makna….',
      options: [
        { key: 'A', text: 'cara perancangan metode produksi yang memanfaatkan konsep kelangkaan' },
        { key: 'B', text: 'cara penjualan dengan kemasan tanpa memberikan kepastian jenis barangnya' },
        { key: 'C', text: 'tingkat penyebaran popularitas ke banyak negara tanpa arah yang pasti' },
        { key: 'D', text: 'strategi pemasaran yang mengandalkan produksi dengan jumlah tidak tentu' },
        { key: 'E', text: 'metode penjualan barang kepada konsumen secara acak' },
      ],
      correctAnswer: 'B',
      skill: 'Makna Kata & Istilah',
      difficulty: -0.55,
      pembahasan: {
        analisisStimulus:
          'Paragraf kedua menjelaskan secara langsung: “*blind box* atau kotak kejutan yang menciptakan elemen ketidakpastian sehingga menarik minat konsumen.”',
        intiPermasalahan:
          'Menafsirkan makna istilah *blind box* berdasarkan penjelasan langsung penulis di paragraf kedua.',
        alasanBenar:
          'Kotak kejutan (*blind box*) berarti produk dikemas sedemikian rupa sehingga pembeli tidak mengetahui pasti varian/jenis barang di dalamnya sebelum membuka kemasan (opsi B).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, itu merujuk pada *scarcity marketing*, bukan *blind box*.' },
          { key: 'C', reason: 'Salah, sama sekali tidak terkait dengan konsep kotak kejutan.' },
          { key: 'D', reason: 'Salah, produksi terbatas (*scarcity*) berbeda dengan ketidakpastian isi kemasan.' },
          { key: 'E', reason: 'Kurang tepat karena yang acak adalah isi/varian di dalam kemasan, bukan siapa konsumennya.' },
        ],
        strategiBerpikir:
          'Terjemahkan makna literal istilah Inggris (“blind” = tertutup/tak terlihat, “box” = kotak) lalu kaitkan dengan kata “ketidakpastian” di teks.',
        caraCepat:
          'Blind box = kotak kejutan = kemasan tanpa kepastian jenis isinya → opsi B.',
        tipsJebakan:
          'Opsi E tampak mirip karena memuat kata “acak”, tetapi perhatikan objeknya: “penjualan ... secara acak” berbeda dengan “kemasan tanpa kepastian jenis barangnya”.',
      },
    },
    {
      number: 20,
      stimulusId: 'teks-5',
      stem: 'Faktor utama yang memengaruhi permintaan konsumen akibat unggahan influencer di media sosial menurut bacaan adalah….',
      options: [
        { key: 'A', text: 'harga produk itu sendiri' },
        { key: 'B', text: 'harga produk serupa' },
        { key: 'C', text: 'pendapatan konsumen' },
        { key: 'D', text: 'ekspektasi konsumen' },
        { key: 'E', text: 'tren/selera konsumen' },
      ],
      correctAnswer: 'E',
      skill: 'Inferensi & Simpulan',
      difficulty: 0.1,
      pembahasan: {
        analisisStimulus:
          'Paragraf ketiga mengaitkan unggahan Lisa Blackpink di Instagram dengan kalimat: “Tren ini didorong oleh *fear of missing out* (FOMO). Dengan menciptakan eksklusivitas dan memanfaatkan pengaruh media sosial, produsen berhasil memengaruhi konsumen untuk membeli Labubu.”',
        intiPermasalahan:
          'Mengaitkan fenomena FOMO dan pengaruh media sosial dalam bacaan dengan faktor ekonomi penentu permintaan konsumen.',
        alasanBenar:
          'Unggahan *influencer* memicu tren sosial dan perubahan selera/minat masyarakat untuk tidak ketinggalan zaman (FOMO), sehingga faktor utama permintaan di sini adalah tren/selera konsumen (opsi E).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Salah, unggahan *influencer* tidak mengubah harga barang itu sendiri secara langsung.' },
          { key: 'B', reason: 'Salah, bacaan tidak membahas perbandingan harga produk substitusi/serupa.' },
          { key: 'C', reason: 'Salah, tidak ada pembahasan kenaikan atau penurunan pendapatan konsumen.' },
          { key: 'D', reason: 'Kurang tepat dibanding E; FOMO dan viralitas media sosial secara langsung mendorong tren dan selera beli konsumen saat itu.' },
        ],
        strategiBerpikir:
          'Hubungkan petunjuk kata “Tren ini didorong oleh FOMO” dengan determinan non-harga pada teori permintaan ekonomi.',
        caraCepat:
          'Influencer + Instagram + FOMO = tren/selera konsumen (opsi E).',
        tipsJebakan:
          'Ingat dalam ekonomi: perubahan selera/tren **menggeser** kurva permintaan meskipun harga produk belum berubah.',
      },
    },
    {
      number: 21,
      stimulusId: 'teks-5',
      stem: 'Kenaikan harga Labubu akibat strategi scarcity marketing pada bacaan dapat ditunjukkan dalam diagram permintaan dan penawaran melalui….',
      options: [
        { key: 'A', text: 'pergeseran kurva permintaan ke kanan' },
        { key: 'B', text: 'pergeseran kurva permintaan ke kiri' },
        { key: 'C', text: 'pergeseran kurva permintaan dan penawaran ke kiri' },
        { key: 'D', text: 'pergeseran kurva permintaan dan penawaran ke kanan' },
        { key: 'E', text: 'pergeseran kurva permintaan kiri dan kurva penawaran ke kanan' },
      ],
      correctAnswer: 'A',
      skill: 'Analisis Grafik & Rumus',
      difficulty: 0.85,
      pembahasan: {
        analisisStimulus:
          'Paragraf keempat menjelaskan bahwa Pop Mart memproduksi Labubu dalam jumlah terbatas (*scarcity marketing*). Hal ini memicu rasa urgensi sehingga “harga Labubu menjadi naik seiring tingginya permintaan.”',
        intiPermasalahan:
          'Menentukan arah pergeseran kurva permintaan dan/atau penawaran yang menyebabkan kenaikan harga sesuai mekanisme pada bacaan.',
        alasanBenar:
          'Kalimat penutup secara eksplisit menekankan kenaikan harga terjadi **seiring tingginya permintaan** (konsumen rela menunggu lama akibat urgensi/FOMO). Dalam diagram permintaan–penawaran, kenaikan permintaan ditunjukkan oleh pergeseran kurva permintaan ke kanan (opsi A), sehingga harga keseimbangan naik.',
        alasanPilihanLain: [
          { key: 'B', reason: 'Salah, pergeseran permintaan ke kiri justru menurunkan permintaan dan harga.' },
          { key: 'C', reason: 'Salah, jika permintaan bergeser ke kiri maka permintaan turun, bertentangan dengan “tingginya permintaan”.' },
          { key: 'D', reason: 'Salah, pergeseran penawaran ke kanan berarti pasokan melimpah dan menekan harga turun.' },
          { key: 'E', reason: 'Salah, kombinasi ini (permintaan turun, pasokan naik) membuat harga jatuh drastis.' },
        ],
        strategiBerpikir:
          'Cek dulu arah perubahan kuantitas permintaan pada kalimat akhir teks (“tingginya permintaan” → D ke kanan), lalu cek opsi yang tidak bertentangan.',
        caraCepat:
          'Tingginya permintaan → D geser kanan. Satu-satunya opsi yang menggeser D ke kanan tanpa membuat S melimpah adalah opsi A.',
        tipsJebakan:
          'Jangan memilih C hanya karena melihat kata “scarcity” (kelangkaan); periksa pasangan katanya — opsi C justru memindahkan permintaan ke kiri (turun)!',
      },
    },
  ],
};
