import { StimulusGroup } from '../../types/exam';

export const teks3Group: StimulusGroup = {
  id: 'teks-3',
  label: 'Teks 3',
  printedHeading: 'Teks 3 untuk soal nomor 9–12',
  questionRangeLabel: 'Soal 9–12',
  paragraphs: [],
  source: '(Diadaptasi dari berbagai sumber)',
  stimulusSheetImage: {
    src: '/assets/stimuli/teks3_stimulus.png',
    alt: 'Teks 3 dari PDF asli mengenai cacing hati Fasciola, penyakit Fascioliasis, dan siklus hidupnya pada hewan ternak serta siput air.',
    caption: 'Naskah asli PDF Teks 3 (Soal 9–12).',
  },
  narrationSummary:
    'Teks tiga menjelaskan cacing hati Fasciola yang termasuk kelompok cacing pipih atau Platyhelminthes dan menyebabkan penyakit Fascioliasis pada sapi, kerbau, kambing, serta domba. Siklus hidupnya dimulai dari telur yang keluar bersama feses, menetas di tanah atau air menjadi mirasidium, berkembang menjadi serkaria di tubuh siput air, lalu keluar membentuk larva metaserkaria yang menempel pada tanaman atau rumput hingga termakan ternak.',
  questions: [
    {
      number: 9,
      stimulusId: 'teks-3',
      stem: 'Berdasarkan bacaan, pernyataan yang benar tentang siklus hidup cacing adalah….',
      options: [
        { key: 'A', text: 'Cacing dewasa dalam hewan inang bergerak dari usus menuju hati melalui saluran empedu' },
        { key: 'B', text: 'Telur cacing menetas dalam usus besar hewan inang dan akan keluar bersama feses' },
        { key: 'C', text: 'Perkembangan larva terakhir cacing Fasciola terjadi dalam tubuh siput air' },
        { key: 'D', text: 'Cacing dewasa dalam hewan inang bergerak dari lambung menuju hati melalui saluran empedu' },
        { key: 'E', text: 'Larva cacing dalam hewan inang berpindah dari usus menuju hati melalui pembuluh darah' },
      ],
      correctAnswer: 'A',
      skill: 'Inferensi & Simpulan',
      difficulty: 0.65,
      pembahasan: {
        analisisStimulus:
          'Paragraf kedua menjelaskan bahwa saat rumput masuk ke saluran pencernaan hewan, cacing bermigrasi dari usus ke hati. Cacing dewasa menetap di hati dan bereproduksi. Telur disalurkan ke saluran empedu, masuk ke usus, lalu keluar bersama feses.',
        intiPermasalahan:
          'Menilai kesesuaian setiap pernyataan pada opsi dengan alur siklus hidup cacing yang tercantum dalam bacaan.',
        alasanBenar:
          'Di antara seluruh opsi yang disediakan PDF, opsi A paling selaras dengan informasi jalur organ yang disebut dalam teks (usus – saluran empedu – hati). Opsi lain secara tegas bertentangan dengan bacaan atau memasukkan organ yang sama sekali tidak disebutkan. (Catatan ilmiah tambahan: secara parasitologi murni, fase yang bermigrasi adalah larva muda/juvenile melalui rongga perut, bukan cacing dewasa.)',
        alasanPilihanLain: [
          { key: 'B', reason: 'Salah, teks menyatakan telur menetas menjadi mirasidium di luar tubuh hewan (mencemari tanah dan air), bukan di usus besar.' },
          { key: 'C', reason: 'Salah, perkembangan larva terakhir (metaserkaria) terjadi di luar tubuh siput air, yakni menempel pada tanaman atau rumput.' },
          { key: 'D', reason: 'Salah, bacaan tidak menyebutkan perpindahan dari lambung.' },
          { key: 'E', reason: 'Salah, bacaan tidak menyebut perpindahan melalui pembuluh darah.' },
        ],
        strategiBerpikir:
          'Bandingkan lokasi dan tahap hidup pada setiap opsi langsung dengan urutan kalimat pada paragraf kedua.',
        caraCepat:
          'Coret B (telur menetas di air/tanah), C (metaserkaria di rumput), D (lambung tak disebut), E (pembuluh darah tak disebut) → tersisa A.',
        tipsJebakan:
          'Gunakan prinsip literasi SNBT: selalu utamakan bukti yang benar-benar ada di teks bacaan untuk mengeliminasi opsi yang mengarang organ baru.',
      },
    },
    {
      number: 10,
      stimulusId: 'teks-3',
      stem: 'Berdasarkan siklus hidup cacing Fasciola, jenis makanan berikut yang dapat menyebabkan manusia terinfeksi cacing tersebut adalah…..',
      options: [
        { key: 'A', text: 'Telur cacing → mirasidium → serkaria → metaserkaria' },
        { key: 'B', text: 'Telur cacing → serkaria → mirasidium → metaserkaria' },
        { key: 'C', text: 'Telur cacing → metaserkaria → serkaria → mirasidium' },
        { key: 'D', text: 'Telur cacing → mirasidium → metaserkaria → serkaria' },
        { key: 'E', text: 'Telur cacing → serkaria → metaserkaria → mirasidium' },
      ],
      correctAnswer: 'A',
      skill: 'Informasi Tersurat',
      difficulty: -0.6,
      pembahasan: {
        analisisStimulus:
          'Catatan keaslian PDF: terdapat ketidaksesuaian redaksi pada naskah soal asli (kalimat soal menanyakan “jenis makanan”, sedangkan pilihan A–E menyajikan urutan tahap siklus hidup). Urutan pada paragraf kedua: telur → menetas menjadi mirasidium → berkembang menjadi larva serkaria (di siput air) → membentuk larva metaserkaria (di tanaman/rumput).',
        intiPermasalahan:
          'Menyusun urutan tahap siklus hidup cacing Fasciola secara kronologis berdasarkan paragraf kedua.',
        alasanBenar:
          'Urutan yang persis sesuai teks adalah: Telur cacing → mirasidium → serkaria → metaserkaria (opsi A).',
        alasanPilihanLain: [
          { key: 'B', reason: 'Salah, serkaria terbentuk setelah mirasidium, bukan sebelumnya.' },
          { key: 'C', reason: 'Salah, metaserkaria adalah tahap akhir pada rumput, bukan tahap setelah telur.' },
          { key: 'D', reason: 'Salah, posisi metaserkaria dan serkaria tertukar.' },
          { key: 'E', reason: 'Salah, urutan mirasidium seharusnya berada tepat setelah telur cacing.' },
        ],
        strategiBerpikir:
          'Ketika menjumpai redaksi soal kurang sinkron di try out, segera baca struktur pilihan A–E untuk menangkap maksud utama pembuat soal (dalam hal ini urutan siklus hidup).',
        caraCepat:
          'Ingat urutan huruf/kata di teks: Telur → Mirasidium → Serkaria → Metaserkaria (T–M–S–M) → opsi A.',
        tipsJebakan:
          'Jangan panik melihat kalimat tanya yang keliru ketik di naskah PDF; langsung verifikasi urutan tahap di paragraf 2.',
      },
    },
    {
      number: 11,
      stimulusId: 'teks-3',
      stem: 'Cacing parasit pada manusia yang satu kelompok dengan cacing hati adalah….',
      options: [
        { key: 'A', text: 'Cacing perut' },
        { key: 'B', text: 'Cacing pita' },
        { key: 'C', text: 'Cacing kremi' },
        { key: 'D', text: 'Cacing tambang' },
        { key: 'E', text: 'Cacing filarial' },
      ],
      correctAnswer: 'B',
      skill: 'Makna Kata & Istilah',
      difficulty: 0.15,
      pembahasan: {
        analisisStimulus:
          'Paragraf pertama menyatakan secara eksplisit bahwa cacing Fasciola (cacing hati) termasuk kelompok cacing pipih (*Platyhelminthes*).',
        intiPermasalahan:
          'Mengidentifikasi jenis cacing parasit pada manusia yang sama-sama tergolong filum cacing pipih (*Platyhelminthes*).',
        alasanBenar:
          'Cacing pita (*Taenia*) tergolong kelas Cestoda dalam filum *Platyhelminthes* (cacing pipih), sehingga satu kelompok dengan cacing hati (*Fasciola*, kelas Trematoda).',
        alasanPilihanLain: [
          { key: 'A', reason: 'Cacing perut (*Ascaris lumbricoides*) termasuk cacing gilig (*Nematoda*).' },
          { key: 'C', reason: 'Cacing kremi (*Enterobius vermicularis*) termasuk cacing gilig (*Nematoda*).' },
          { key: 'D', reason: 'Cacing tambang (*Ancylostoma*/*Necator*) termasuk cacing gilig (*Nematoda*).' },
          { key: 'E', reason: 'Cacing filarial (*Wuchereria bancrofti*) termasuk cacing gilig (*Nematoda*).' },
        ],
        strategiBerpikir:
          'Padukan petunjuk teks (“cacing pipih”) dengan pengetahuan biologi dasar tentang filum *Platyhelminthes*.',
        caraCepat:
          'Pipih = Pita → Cacing pita (opsi B). Empat opsi lain semuanya cacing gilig (Nematoda).',
        tipsJebakan:
          'Hafalkan jembatan keledai sederhana: Pipih = hati, pita, Planaria. Selain itu mayoritas parasit usus/darah manusia adalah Nematoda.',
      },
    },
    {
      number: 12,
      stimulusId: 'teks-3',
      stem: 'Salah satu upaya untuk mencegah infeksi cacing Fasciola ke kambing atau sapi sebagai sel inang baru adalah….',
      options: [
        { key: 'A', text: 'Mempercepat perkembangan mirasidium menjadi larva serkaria' },
        { key: 'B', text: 'Menggunakan feses hewan ternak sebagai pupuk tanaman' },
        { key: 'C', text: 'Membersihkan tanaman yang tumbuh di dekat perairan' },
        { key: 'D', text: 'Meningkatkan perkembangan serkaria menjadi metaserkaria' },
        { key: 'E', text: 'Memberikan rumput sebagai pakan sapi dan kambing' },
      ],
      correctAnswer: 'C',
      skill: 'Evaluasi & Argumentasi',
      difficulty: -0.45,
      pembahasan: {
        analisisStimulus:
          'Paragraf kedua menjelaskan bahwa telur keluar lewat feses, mencemari tanah dan air, berkembang di siput air menjadi serkaria, lalu keluar membentuk larva metaserkaria yang menempel pada tanaman atau rumput. Infeksi terjadi ketika ternak memakan rumput tercemar itu.',
        intiPermasalahan:
          'Menentukan langkah yang memutus rantai penularan cacing Fasciola menuju ternak.',
        alasanBenar:
          'Membersihkan tanaman atau rumput yang tumbuh di dekat perairan (habitat siput air) secara langsung menghilangkan media tempel larva metaserkaria sehingga tidak termakan oleh sapi atau kambing.',
        alasanPilihanLain: [
          { key: 'A', reason: 'Justru mempercepat siklus hidup dan memperbanyak penularan.' },
          { key: 'B', reason: 'Feses ternak mengandung telur cacing; menggunakannya langsung sebagai pupuk justru menyebarkan telur ke tanaman.' },
          { key: 'D', reason: 'Justru memperbanyak larva infektif (metaserkaria).' },
          { key: 'E', reason: 'Terlalu umum dan tidak mencegah infeksi bila rumputnya tercemar metaserkaria.' },
        ],
        strategiBerpikir:
          'Cari opsi yang **memutus** salah satu mata rantai siklus hidup, bukan mempercepat atau membiarkannya.',
        caraCepat:
          'Coret kata positif palsu (“mempercepat”, “meningkatkan”) serta penyebaran feses → pilih C (membersihkan tanaman dekat perairan).',
        tipsJebakan:
          'Perhatikan arah pertanyaan: “mencegah infeksi” berarti harus menghambat perkembangan atau kontak larva dengan inang.',
      },
    },
  ],
};
