// Data Portal Pendamping Presentasi — Kelompok 2 (SI-08-03)
// Seluruh angka, pasal, nomor perkara, dan sitasi diselaraskan dengan deck Canva BBK2BAB2.

export const PORTAL_META = {
  courseCode: "BBK2BAB2",
  courseName: "Etika Profesi, Regulasi TI & HKI",
  classGroup: "Tugas Besar • SI-08-03 • Kelompok 2",
  title: "Regulasi Hak Cipta & Tata Kelola Royalti Musik Digital",
  subtitle:
    "Portal Data & Referensi Primer: Tinjauan UU No. 28/2014, PP No. 56/2021, Studi Kasus Sengketa Lagu “Bilang Saja”, dan Implikasinya bagi Profesi Sistem Informasi",
  institution: "S1 Sistem Informasi • Fakultas Rekayasa Industri • Telkom University 2026",
  members: [
    {
      no: "01",
      role: "Penyaji Bab I",
      name: "Zaki Irsyada Putra",
      nim: "108052500069",
      color: "blue",
      slidesOwned: "Slide 1, 2 & 3",
      scope: "Latar Belakang, Kesenjangan Data Royalti, Rumusan Masalah & Tujuan",
      talkingPoints: [
        "Buka dengan kontras data LMKN 2025: >Rp200 M berhasil dihimpun, Rp151,83 M tersalurkan ke 16.332 pemilik hak, tapi Rp70,44 M masih mengendap (unclaimed).",
        "Tekankan bahwa 77,2% dana unclaimed (Rp54,39 M) berasal dari kanal digital—artinya masalah utamanya ada pada tata kelola data & identifikasi pemilik hak.",
        "Jembatani ke Bab II: selain masalah data, muncul konflik norma direct licensing vs kolektif (kasus Ari Bias vs Agnez Mo) serta belum adanya formula tarif streaming Spotify."
      ],
      relatedQaIds: ["qa-1", "qa-6"]
    },
    {
      no: "02",
      role: "Regulasi",
      name: "Deva Mahendra Putra",
      nim: "108052500025",
      color: "green",
      slidesOwned: "Slide 4 & 5",
      scope: "Konsep Dasar UU No. 28/2014, PP No. 56/2021 & Implikasi SI",
      talkingPoints: [
        "Jelaskan sifat deklaratif Hak Cipta (Ps. 1:1): hak lahir otomatis saat karya berwujud nyata, sedangkan pencatatan DJKI (Ps. 64–72) bersifat sukarela sebagai prima facie evidence.",
        "Bedakan Hak Moral (abadi, Ps. 4–5 → wajib jaga integritas metadata) dan Hak Ekonomi (Ps. 8–9 → dasar kontrol akses/DRM).",
        "Soroti Pasal 23(5) UUHC & PP 56/2021: pertunjukan komersial boleh tanpa izin awal asal bayar royalti satu pintu via LMKN, didukung PDLM (DJKI) dan SILM (LMKN)."
      ],
      relatedQaIds: ["qa-2", "qa-5"]
    },
    {
      no: "03",
      role: "Studi Kasus",
      name: "Muhammad Nabil Al Hakim",
      nim: "108052500050",
      color: "pink",
      slidesOwned: "Slide 6 & 7",
      scope: "Kronologi Sengketa 'Bilang Saja' (2023–2026), Putusan & Celah Sistem",
      talkingPoints: [
        "Rangkum kronologi cepat: 3 konser Mei 2023 → Somasi/Pidana 2024 → PN Niaga 92/2024 menghukum Agnez Mo Rp1,5 M → MA 825 K/2025 menganulir karena error in persona.",
        "Tegaskan Putusan MK 37/PUU-XXIII/2025: frasa 'Setiap Orang' Ps. 23(5) mencakup penyelenggara pertunjukan komersial, dan Ps. 113 bersifat ultimum remedium.",
        "Jelaskan kenapa gugatan Rp4,9 M ke HW Group (Jun 2026) dinyatakan NO (kurang pihak/plurium litis consortium), lalu hubungkan ke 3 celah SI: PDLM–SILM, setlist manual, dan fragmentasi data."
      ],
      relatedQaIds: ["qa-3", "qa-4"]
    },
    {
      no: "04",
      role: "Profesi SI",
      name: "Noufal Praydanasyach Pattipeiluhu",
      nim: "108052500140",
      color: "yellow",
      slidesOwned: "Slide 8, 9 & 10",
      scope: "Implikasi Profesi SI, Etika Deteksi/Forensik & Arsitektur PDLM–SILM",
      talkingPoints: [
        "Pecah 4 peran SI: (1) DBA/Analyst menyambungkan PDLM–SILM via ISWC/ISRC; (2) AI/Software Dev menjaga akurasi audio fingerprinting agar minim false positive; (3) InfoSec/Forensics mengamankan playback logs.",
        "Sampaikan saran konkret: selesaikan Open API PDLM V2–SILM, wajibkan e-setlist & pencatatan badan hukum EO sebelum konser, serta terapkan security by design.",
        "Tutup dengan kesimpulan utama dan arahkan dosen/audiens ke QR Portal Data untuk rincian pasal, putusan, dan referensi."
      ],
      relatedQaIds: ["qa-5", "qa-7", "qa-8"]
    }
  ]
};

export const ROYALTY_KPIS = [
  {
    id: "kpi-collected",
    color: "blue",
    value: "> Rp200 M",
    numericHint: 200,
    label: "Total Royalti Dihimpun (2025)",
    desc: "Dikelola satu pintu oleh LMKN dari layanan publik komersial & platform digital.",
    source: "LMKN (2026b)",
    detailNote:
      "Sesuai mandat PP No. 56/2021 Pasal 3, penghimpunan royalti layanan publik komersial dilakukan satu pintu melalui LMKN (pencipta & hak terkait)."
  },
  {
    id: "kpi-distributed",
    color: "green",
    value: "Rp151,83 M",
    numericHint: 151.83,
    label: "Royalti Tersalurkan ke Pemilik Hak",
    desc: "Diterima oleh 16.332 pencipta/pemilik hak cipta & hak terkait (dalam dan luar negeri) melalui LMK terkait.",
    source: "LMKN (2026b)",
    detailNote:
      "Penyaluran dilakukan oleh LMKN melalui LMK tempat pencipta atau pemilik hak terdaftar sebagai anggota."
  },
  {
    id: "kpi-unclaimed",
    color: "pink",
    value: "Rp70,44 M",
    numericHint: 70.44,
    label: "Dana Belum Diklaim (Unclaimed)",
    desc: "Terdiri dari Rp54,39 M royalti digital + Rp16,05 M royalti analog yang belum teridentifikasi pemiliknya.",
    source: "LMKN (2026b)",
    detailNote:
      "77,2% dari dana unclaimed berasal dari kanal digital (Rp54,39 M), sedangkan 22,8% dari kanal analog (Rp16,05 M). Penyebab utama: fragmentasi basis data DJKI–LMKN–LMK–agregator dan metadata pemilik hak yang belum terdaftar/terpadankan."
  }
];

export const RESEARCH_MAPPING = [
  {
    no: "01",
    question:
      "Bagaimana pengaturan perlindungan hak cipta karya musik dan tata kelola royalti di Indonesia berdasarkan UU No. 28/2014 dan PP No. 56/2021?",
    goal: "Menganalisis konsep dasar hak cipta, ketentuan hukum perlindungan karya musik, dan mekanisme pengelolaan royalti melalui LMK, LMKN, dan SILM.",
    tabTarget: "regulasi",
    tabLabel: "Buka Tab Regulasi"
  },
  {
    no: "02",
    question:
      "Bagaimana kronologi, penerapan regulasi, penyelesaian sengketa royalti musik nyata di Indonesia, serta kendala tata kelola sistem informasi?",
    goal: "Mengevaluasi penerapan regulasi hak cipta dan penyelesaian hukum melalui studi kasus nyata sengketa royalti musik lagu “Bilang Saja”.",
    tabTarget: "kasus",
    tabLabel: "Buka Tab Studi Kasus"
  },
  {
    no: "03",
    question:
      "Apa implikasi regulasi hak cipta dan pengelolaan royalti digital terhadap profesi Sistem Informasi, serta langkah perbaikan apa yang dapat diterapkan?",
    goal: "Mengidentifikasi implikasi regulasi terhadap profesi SI serta merumuskan saran perbaikan tata kelola & arsitektur sistem informasi royalti (PDLM–SILM).",
    tabTarget: "arsitektur",
    tabLabel: "Buka Tab Arsitektur & SI"
  }
];

export const REGULATIONS = [
  {
    id: "uu-ps-1",
    law: "UU 28/2014",
    pasal: "Pasal 1 angka 1, 6 & 21",
    title: "Sifat Deklaratif, Pelaku Pertunjukan & Definisi Royalti",
    category: ["uu", "dasar"],
    summary:
      "Pasal 1 angka 1 menegaskan Hak Cipta timbul otomatis berdasarkan prinsip deklaratif setelah ciptaan diwujudkan dalam bentuk nyata. Pasal 1 angka 6 mendefinisikan Pelaku Pertunjukan (dasar pemisahan penyanyi vs penyelenggara acara pada Kasasi MA 825 K/2025). Pasal 1 angka 21 mendefinisikan Royalti sebagai imbalan atas pemanfaatan hak ekonomi.",
    verbatimLabel: "Kutipan Pasal 1 angka 6 UU No. 28/2014",
    verbatim:
      "“Pelaku Pertunjukan adalah seorang atau beberapa orang yang secara sendiri-sendiri atau bersama-sama menampilkan dan mempertunjukkan suatu Ciptaan.” (Bersifat deklaratif pada angka 1, bukan konstitutif seperti paten/merek).",
    siImplication:
      "Sistem pencatatan (e-Hak Cipta/PDLM) menjadi instrumen verifikasi, sedangkan entitas penyelenggara pertunjukan (EO/venue) wajib dipisahkan dari akun artis/pelaku pertunjukan di SILM.",
    slideRef: "Slide 4 & 7"
  },
  {
    id: "uu-ps-4-5",
    law: "UU 28/2014",
    pasal: "Pasal 4 & Pasal 5",
    title: "Hak Moral Pencipta (Melekat Abadi)",
    category: ["uu", "si"],
    summary:
      "Hak moral melekat secara abadi pada diri Pencipta untuk mencantumkan atau meniadakan namanya, menggunakan nama alias/samaran, mengubah ciptaan sesuai kepatutan, mengubah judul/anak judul, serta mempertahankan hak apabila terjadi distorsi, mutilasi, atau modifikasi yang merugikan kehormatan diri atau reputasinya.",
    verbatimLabel: "Implikasi Arsitektur Metadata",
    verbatim:
      "Hak moral tetap melekat pada Pencipta meskipun hak ekonomi telah dialihkan kepada pihak lain (publisher atau label rekaman).",
    siImplication:
      "Basis data katalog musik (PDLM/SILM/agregator) wajib menjaga integritas metadata & atribusi kredit pencipta agar tidak hilang atau terputus saat distribusi lintas platform.",
    slideRef: "Slide 4 & 5"
  },
  {
    id: "uu-ps-8-9",
    law: "UU 28/2014",
    pasal: "Pasal 8 & Pasal 9 (ayat 1–3)",
    title: "Hak Ekonomi & Kewajiban Izin Komersial",
    category: ["uu", "si", "konflik"],
    summary:
      "Hak ekonomi merupakan hak eksklusif Pencipta atau Pemegang Hak Cipta untuk mendapatkan manfaat ekonomi atas ciptaan (penggandaan, pertunjukan, pengumuman, distribusi, komunikasi ciptaan). Pasal 9 ayat (2)–(3) mewajibkan setiap orang yang melaksanakan hak ekonomi secara komersial untuk mendapatkan izin Pencipta/Pemegang Hak Cipta.",
    verbatimLabel: "Titik Benturan Norma (Direct Licensing)",
    verbatim:
      "Pasal 9 ayat (2) & (3) sering dijadikan dasar argumen izin langsung (direct license) sebelum penggunaan komersial—yang dalam praktik pertunjukan berbenturan tafsir dengan mekanisme kolektif pada Pasal 23 ayat (5).",
    siImplication:
      "Menjadi landasan perancangan kontrol akses digital, Digital Rights Management (DRM), serta pencatatan riwayat lisensi elektronik.",
    slideRef: "Slide 2, 4, 5, 7"
  },
  {
    id: "uu-ps-23-5",
    law: "UU 28/2014",
    pasal: "Pasal 23 ayat (5)",
    title: "Penggunaan Komersial dalam Pertunjukan via LMK",
    category: ["uu", "si", "konflik"],
    summary:
      "Mengatur pengecualian prosedural dalam pertunjukan komersial: penggunaan ciptaan dalam pertunjukan dibolehkan tanpa meminta izin terlebih dahulu sepanjang membayar imbalan (royalti) melalui LMK/LMKN.",
    verbatimLabel: "Kutipan Resmi Pasal 23 ayat (5) UU No. 28/2014",
    verbatim:
      "“Setiap Orang dapat melakukan Penggunaan Secara Komersial ciptaan dalam suatu pertunjukan tanpa meminta izin terlebih dahulu kepada Pencipta dengan membayar imbalan kepada Pencipta melalui Lembaga Manajemen Kolektif.”",
    siImplication:
      "Menuntut integrasi data keanggotaan LMK, pelaporan setlist pertunjukan secara tertib, dan transparansi audit pembayaran royalti. Frasa 'Setiap Orang' kemudian dipertegas oleh Putusan MK No. 37/PUU-XXIII/2025 mencakup penyelenggara pertunjukan komersial.",
    slideRef: "Slide 5 & 7"
  },
  {
    id: "uu-ps-40",
    law: "UU 28/2014",
    pasal: "Pasal 40 ayat (1) huruf d",
    title: "Objek Perlindungan: Lagu dan/atau Musik",
    category: ["uu", "dasar"],
    summary:
      "Menetapkan secara eksplisit bahwa lagu dan/atau musik dengan atau tanpa teks termasuk ciptaan yang dilindungi oleh Undang-Undang Hak Cipta (umumnya berlaku selama hidup pencipta + 70 tahun setelah meninggal dunia).",
    verbatimLabel: "Lingkup Perlindungan",
    verbatim:
      "Melindungi komposisi lagu maupun aransemen musik (dengan atau tanpa lirik) sebagai karya cipta intelektual yang bernilai ekonomi.",
    siImplication:
      "Katalog digital harus membedakan identitas karya komposisi (ISWC) dan rekaman suara/hak terkait (ISRC) dalam skema basis data.",
    slideRef: "Slide 2"
  },
  {
    id: "uu-ps-64-72",
    law: "UU 28/2014",
    pasal: "Pasal 64–72",
    title: "Pencatatan Ciptaan di DJKI (Sukarela & Bukti Awal)",
    category: ["uu", "dasar"],
    summary:
      "Pencatatan ciptaan oleh Menteri (melalui Direktorat Jenderal Kekayaan Intelektual/DJKI) bersifat sukarela dan bukan syarat lahirnya hak cipta, namun surat pencatatan ciptaan berfungsi sebagai alat bukti awal (prima facie evidence) di pengadilan dan basis verifikasi klaim.",
    verbatimLabel: "Fungsi Pembuktian",
    verbatim:
      "Apabila terjadi sengketa kepemilikan karya, pihak yang tercatat dalam daftar umum ciptaan memiliki posisi pembuktian awal sebelum dibuktikan sebaliknya di pengadilan.",
    siImplication:
      "Data pencatatan di DJKI (e-Hak Cipta) wajib mengalir masuk ke PDLM sesuai amanat PP No. 56/2021 agar klaim royalti dapat diverifikasi otomatis.",
    slideRef: "Slide 4"
  },
  {
    id: "uu-ps-87-93",
    law: "UU 28/2014",
    pasal: "Pasal 87–93",
    title: "Kelembagaan LMK, LMKN, Audit Publik & Batas 20%",
    category: ["uu", "si"],
    summary:
      "Mengatur pendirian dan tata kelola Lembaga Manajemen Kolektif (LMK) yang bersifat nirlaba serta pembentukan dua Lembaga Manajemen Kolektif Nasional (LMKN Pencipta dan LMKN Hak Terkait). Mewajibkan audit keuangan & kinerja kepada publik serta membatasi dana operasional LMK/LMKN maksimal 20% dari total royalti yang dihimpun.",
    verbatimLabel: "Tata Kelola & Akuntabilitas (Ps. 87–93)",
    verbatim:
      "LMK wajib berbadan hukum nirlaba, mendapat izin operasional Menteri, melakukan audit oleh akuntan publik secara berkala yang diumumkan kepada masyarakat, serta menjaga efisiensi biaya operasional agar porsi pencipta tetap optimal (maksimal 20%).",
    siImplication:
      "Menuntut sistem pelaporan keuangan, dasbor transparansi penghimpunan-distribusi, dan rekonsiliasi data antar-LMK yang dapat diaudit.",
    slideRef: "Slide 5"
  },
  {
    id: "uu-ps-113",
    law: "UU 28/2014",
    pasal: "Pasal 113",
    title: "Sanksi Pidana Pelanggaran Hak Ekonomi",
    category: ["uu", "si", "konflik"],
    summary:
      "Mengatur sanksi pidana berjenjang bagi pelanggaran hak ekonomi secara tanpa hak dan/atau tanpa izin untuk penggunaan komersial, mulai dari pidana penjara paling lama 1–10 tahun dan/atau denda paling banyak Rp100 juta hingga Rp4 miliar (termasuk pembajakan). Pelanggaran merupakan delik aduan (Pasal 120).",
    verbatimLabel: "Penegasan MK (37/PUU-XXIII/2025): Ultimum Remedium",
    verbatim:
      "Putusan MK menegaskan sanksi pidana Pasal 113 dalam sengketa royalti/pertunjukan harus ditempatkan sebagai ultimum remedium (upaya terakhir) dengan mengedepankan penyelesaian perdata/administratif dan keadilan restoratif.",
    siImplication:
      "Jika perkara berlanjut ke ranah hukum, sistem informasi wajib menyediakan bukti elektronik yang sah: audio fingerprinting, playback logs, dan audit trail anti-manipulasi (digital forensics).",
    slideRef: "Slide 5, 6, 7, 8"
  },
  {
    id: "pp-ps-3",
    law: "PP 56/2021",
    pasal: "Pasal 3 ayat (1) & (2)",
    title: "Kewajiban Bayar Royalti Layanan Publik via LMKN",
    category: ["pp", "si"],
    summary:
      "Setiap orang dapat melakukan penggunaan secara komersial lagu dan/atau musik dalam bentuk layanan publik yang bersifat komersial dengan membayar royalti kepada pencipta, pemegang hak cipta, dan/atau pemilik hak terkait melalui LMKN.",
    verbatimLabel: "14 Bentuk Layanan Publik Komersial (Pasal 3 ayat 2)",
    verbatim:
      "Meliputi: (1) seminar & konferensi komersial; (2) restoran, kafe, pub, bar, bistro, kelab malam, diskotek; (3) konser musik; (4) pesawat udara, bus, kereta api, kapal laut; (5) pameran & bazar; (6) bioskop; (7) nada tunggu telepon; (8) bank & kantor; (9) pertokoan; (10) pusat rekreasi; (11) lembaga penyiaran TV & radio; (12) hotel, kamar & fasilitas hotel; (13–14) usaha karaoke & layanan publik terkait lainnya.",
    siImplication:
      "Kelab malam/diskotek dan konser musik (seperti kasus HW Group) secara eksplisit masuk kategori wajib bayar royalti satu pintu melalui LMKN.",
    slideRef: "Slide 5"
  },
  {
    id: "pp-ps-4-15",
    law: "PP 56/2021",
    pasal: "Pasal 4–8 & Pasal 15",
    title: "PDLM (DJKI) dan SILM (LMKN)",
    category: ["pp", "si"],
    summary:
      "Menugaskan Menteri/DJKI mengelola Pusat Data Lagu dan/atau Musik (PDLM) yang menghimpun seluruh lagu/musik tercacat dalam daftar umum ciptaan (Pasal 5), serta menugaskan LMKN membangun dan mengoperasikan Sistem Informasi Lagu dan/atau Musik (SILM) sebagai basis pendataan, pelaporan penggunaan, dan distribusi royalti.",
    verbatimLabel: "Kutipan Pasal 5 PP No. 56/2021",
    verbatim:
      "“Semua lagu dan/atau musik yang telah dicatatkan dalam daftar umum Ciptaan ... dimasukkan ke dalam pusat data lagu dan/atau musik (PDLM).”",
    siImplication:
      "Inti arsitektur TI nasional: PDLM menjadi single source of truth katalog hak cipta (ISWC/ISRC), sementara SILM menjadi mesin pencatat pemutaran/setlist dan kalkulator distribusi royalti.",
    slideRef: "Slide 2, 5, 7, 8"
  },
  {
    id: "pp-ps-22",
    law: "PP 56/2021",
    pasal: "Pasal 22",
    title: "Tenggat Pembangunan PDLM & SILM (Maks. 2 Tahun)",
    category: ["pp", "si"],
    summary:
      "Mengamanatkan batas waktu implementasi infrastruktur digital agar transparansi tata kelola royalti segera berjalan efektif sejak PP diundangkan pada 31 Maret 2021.",
    verbatimLabel: "Kutipan Resmi Pasal 22 PP No. 56/2021",
    verbatim:
      "“Menteri membangun pusat data lagu dan/atau musik [PDLM] serta LMKN membangun Sistem Informasi Lagu dan/atau Musik (SILM) paling lama 2 (dua) tahun sejak Peraturan Pemerintah ini diundangkan.”",
    siImplication:
      "Secara normatif tenggat 2 tahun jatuh pada 2023, namun hingga awal 2026 PDLM V2 masih dalam tahap percepatan integrasi dan SILM masih terkendala teknis serta anggaran—menjadi celah tata kelola utama.",
    slideRef: "Slide 2 & 7"
  }
];

export const CASE_PARTIES = [
  {
    role: "Penggugat (Pencipta)",
    name: "Ari Bias (Arie Sapta Hernawan)",
    color: "blue",
    detail:
      "Pencipta lagu “Bilang Saja” yang menuntut mekanisme izin langsung (direct license) dan ganti rugi atas pembawaan lagunya secara komersial di 3 konser kelab HW Group."
  },
  {
    role: "Tergugat Awal (Penyanyi)",
    name: "Agnez Mo (Agnes Monica Muljoto)",
    color: "pink",
    detail:
      "Penyanyi yang membawakan lagu “Bilang Saja” secara komersial pada Mei 2023 di Surabaya, Jakarta, dan Bandung. Sempat dihukum Rp1,5 M di tingkat PN Niaga, lalu dibebaskan oleh Kasasi MA."
  },
  {
    role: "Pengelola Venue (Gugatan Lanjutan)",
    name: "HW Group (PT Aneka Bintang Gading)",
    color: "yellow",
    detail:
      "Pengelola W Super Club Surabaya/Bandung & The H Club Jakarta. Digugat Rp4,9 M pada perkara lanjutan setelah kasasi MA & putusan MK menegaskan tanggung jawab penyelenggara, namun gugatan dinyatakan NO."
  }
];

export const CASE_TIMELINE = [
  {
    id: "tl-1",
    date: "25–27 Mei 2023",
    title: "3 Konser Komersial di Kelab HW Group",
    badge: "Peristiwa Awal",
    dotColor: "blue",
    caseNo: "Fakta Peristiwa",
    summary:
      "Lagu “Bilang Saja” dibawakan Agnez Mo dalam 3 pertunjukan komersial di kelab malam jaringan HW Group (W Super Club Surabaya, The H Club Jakarta, dan W Super Club Bandung) tanpa izin langsung dari pencipta.",
    ratioDecidendi:
      "Menjadi pangkal sengketa karena tidak adanya laporan setlist real-time dan kejelasan pihak mana (penyanyi vs penyelenggara/venue) yang bertanggung jawab mengurus lisensi pertunjukan.",
    siGap: "Pelaporan setlist konser belum terotomasi ke SILM sehingga pencipta kesulitan menelusuri pemakaian dan pembayaran royaltinya."
  },
  {
    id: "tl-2",
    date: "Mei–Juni 2024",
    title: "Somasi Terbuka Rp1,5 M & Laporan Pidana Bareskrim",
    badge: "Pra-Litigasi",
    dotColor: "yellow",
    caseNo: "Somasi (2 Mei) • Bareskrim Polri (19 Jun)",
    summary:
      "Setelah menelusuri kejelasan royalti ke LMKN sekitar 1 tahun tanpa hasil memuaskan, Ari Bias melayangkan somasi terbuka menuntut Rp1,5 miliar (2 Mei 2024) dan melaporkan dugaan pelanggaran Pasal 113 ayat (2) UU Hak Cipta ke Bareskrim Polri (19 Juni 2024).",
    ratioDecidendi:
      "Ketidakpastian pencatatan dan lambatnya respons pelaporan penggunaan lagu di SILM/LMKN mendorong pencipta menempuh jalur konfrontatif (direct license & laporan pidana).",
    siGap: "Ketiadaan dasbor transparansi setlist & pelacakan royalti real-time bagi pencipta."
  },
  {
    id: "tl-3",
    date: "11 September 2024",
    title: "Pendaftaran Gugatan Perdata di PN Niaga Jakarta Pusat",
    badge: "Tingkat Pertama",
    dotColor: "blue",
    caseNo: "No. 92/Pdt.Sus-HKI/Cipta/2024/PN Niaga Jkt.Pst",
    summary:
      "Ari Bias resmi mendaftarkan gugatan pelanggaran hak cipta terhadap Agnez Mo di Pengadilan Niaga pada Pengadilan Negeri Jakarta Pusat.",
    ratioDecidendi:
      "Pokok perkara mempertanyakan apakah penyanyi wajib memperoleh izin langsung (Ps. 9 ayat 2–3) sebelum menyanyikan lagu secara komersial, atau cukup melalui mekanisme kolektif LMK/LMKN (Ps. 23 ayat 5).",
    siGap: "Tidak ada rekam jejak digital terpadu untuk memverifikasi status pembayaran royalti antara promotor dan LMKN."
  },
  {
    id: "tl-4",
    date: "30 Januari 2025",
    title: "Putusan Tingkat I: Gugatan Dikabulkan (Denda Rp1,5 M)",
    badge: "Kabul",
    dotColor: "red",
    caseNo: "No. 92/Pdt.Sus-HKI/Cipta/2024/PN Niaga Jkt.Pst",
    summary:
      "Majelis Hakim PN Niaga Jakarta Pusat mengabulkan gugatan dan menghukum Agnez Mo membayar ganti rugi sebesar Rp1,5 miliar (dihitung Rp500 juta per konser × 3 konser).",
    ratioDecidendi:
      "Majelis tingkat pertama menilai penyanyi lalai melakukan due diligence (kehati-hatian) untuk memastikan izin langsung pencipta berdasarkan Pasal 9 ayat (2)–(3) UU No. 28/2014 sebelum tampil secara komersial.",
    siGap: "Memicu polemik nasional di kalangan musisi dan EO karena ketiadaan sistem verifikasi izin yang praktis sebelum tampil."
  },
  {
    id: "tl-5",
    date: "11 Agustus 2025",
    title: "Kasasi Mahkamah Agung: Vonis Rp1,5 M Dibatalkan",
    badge: "Kasasi Kabul",
    dotColor: "green",
    caseNo: "Putusan MA No. 825 K/PDT.SUS-HKI/2025",
    summary:
      "Mahkamah Agung mengabulkan permohonan kasasi Agnez Mo dan membatalkan putusan PN Niaga Jakarta Pusat beserta hukuman ganti rugi Rp1,5 miliar.",
    ratioDecidendi:
      "Terjadi error in persona (salah sasaran subjek tergugat). Berdasarkan Pasal 1 angka 6 dan mekanisme kolektif LMK/LMKN, kewajiban perizinan dan pembayaran royalti pertunjukan komersial dibebankan kepada penyelenggara acara (EO/promotor/pengelola venue), bukan kepada penyanyi secara pribadi.",
    siGap: "Sistem perizinan harus mengikat entitas badan hukum penyelenggara (EO/venue) dalam SILM, bukan hanya individu penampil."
  },
  {
    id: "tl-6",
    date: "17 Desember 2025",
    title: "Putusan Mahkamah Konstitusi: Penegasan Subjek & Ultimum Remedium",
    badge: "Judicial Review",
    dotColor: "blue",
    caseNo: "Putusan MK No. 37/PUU-XXIII/2025",
    summary:
      "MK mengabulkan sebagian uji materi terhadap UU Hak Cipta untuk mengakhiri ketidakpastian hukum antara izin langsung, mekanisme kolektif, dan ancaman pidana bagi musisi.",
    ratioDecidendi:
      "1) Frasa “Setiap Orang” dalam Pasal 23 ayat (5) dimaknai konstitusional bersyarat sepanjang mencakup penyelenggara pertunjukan secara komersial. 2) Sanksi pidana Pasal 113 wajib ditempatkan sebagai ultimum remedium (upaya terakhir) dengan mengedepankan pendekatan administratif/perdata dan restorative justice.",
    siGap: "Memperkuat kebutuhan sistem log & pembuktian elektronik yang objektif agar sengketa diselesaikan berbasis data sebelum menyentuh pidana."
  },
  {
    id: "tl-7",
    date: "18 Juni 2026",
    title: "Gugatan Lanjutan terhadap HW Group Dinyatakan NO",
    badge: "Niet Ontvankelijk Verklaard",
    dotColor: "pink",
    caseNo: "Perkara No. 136/Pdt.Sus-HKI/Cipta/2025/PN Niaga Jkt.Pst",
    summary:
      "Gugatan ganti rugi senilai Rp4,9 miliar terhadap pengelola venue HW Group (PT Aneka Bintang Gading) dinyatakan tidak dapat diterima (Niet Ontvankelijk Verklaard / NO) oleh majelis hakim.",
    ratioDecidendi:
      "Gugatan cacat formil karena kurang pihak (plurium litis consortium)—penyelenggara atau pihak terkait lain dalam rangkaian pertunjukan tidak ditarik secara lengkap dalam gugatan.",
    siGap: "Menegaskan pentingnya pencatatan legal entity penyelenggara utama, promotor, dan pengelola venue secara transparan di sistem SILM sebelum konser berlangsung."
  }
];

export const SYSTEM_GAPS = [
  {
    no: "01",
    title: "Integrasi PDLM dan SILM Belum Penuh",
    desc: "PP No. 56/2021 Pasal 22 mewajibkan PDLM–SILM terhubung dalam 2 tahun, namun hingga awal 2026 PDLM V2 (berbasis ISWC/ISRC) baru dipercepat dan SILM masih terkendala teknis serta anggaran.",
    source: "LMKN (2026a)",
    impact: "Verifikasi kepemilikan karya antara database pencatatan DJKI dan mesin distribusi LMKN belum sinkron otomatis."
  },
  {
    no: "02",
    title: "Pelaporan Setlist Konser Belum Tertib & Real-Time",
    desc: "Daftar lagu yang dibawakan dalam konser/kelab belum terlapor secara elektronik dan terbuka secara real-time. Penelusuran 1 tahun ke LMKN tanpa kejelasan mendorong pencipta menempuh jalur gugatan.",
    source: "CNN Indonesia (2025); Prasetyo (2025)",
    impact: "Timbul sengketa hukum akibat ketiadaan jejak audit (audit trail) atas lagu apa saja yang diputar dan siapa penyelenggaranya."
  },
  {
    no: "03",
    title: "Fragmentasi Data & Rp70,44 M Unclaimed Royalty",
    desc: "Basis data DJKI, LMKN, berbagai LMK, dan agregator digital masih terpisah sehingga Rp70,44 M dana royalti (Rp54,39 M digital + Rp16,05 M analog) mengendap tanpa pemilik teridentifikasi.",
    source: "LMKN (2026b)",
    impact: "Menurunkan kepercayaan pencipta terhadap sistem lisensi kolektif dan memicu tren penarikan kuasa / tuntutan direct licensing."
  }
];

export const ARCH_NODES = [
  {
    id: "arch-creator",
    step: "01 • INPUT",
    title: "Pencipta, Publisher & Label",
    sub: "Pendaftaran Karya & Metadata",
    asIs: "Banyak pencipta belum mencatatkan karyanya di DJKI atau datanya tercecer di LMK/agregator dengan penulisan judul/nama yang tidak standar.",
    toBe: "Registrasi tunggal dengan validasi wajib kode standar internasional ISWC (komposisi lagu) & ISRC (rekaman suara) serta split sheet kepemilikan sejak awal.",
    regulations: "UU 28/2014 Ps. 4–5 (Hak Moral/Atribusi) & Ps. 64–72 (Pencatatan DJKI)"
  },
  {
    id: "arch-pdlm",
    step: "02 • REGISTRY",
    title: "PDLM V2 (DJKI)",
    sub: "Pusat Data Lagu & Musik Nasional",
    asIs: "Data daftar umum ciptaan di DJKI belum sepenuhnya tersinkronisasi dua arah secara real-time ke sistem distribusi royalti LMKN.",
    toBe: "Berperan sebagai Single Source of Truth katalog musik nasional berbasis ISWC/ISRC yang terbuka melalui Open API terautentikasi.",
    regulations: "PP No. 56/2021 Ps. 4–5 & Ps. 22"
  },
  {
    id: "arch-silm",
    step: "03 • CORE ENGINE",
    title: "SILM (LMKN)",
    sub: "Sistem Informasi Lagu & Royalti",
    asIs: "SILM masih terkendala teknis & anggaran; pencocokan antara uang masuk (collection) dan pemakaian lagu belum sepenuhnya otomatis.",
    toBe: "Menerima ingestion data dari PDLM V2 via Open API, mencocokkan playback logs & setlist digital, lalu menghitung distribusi dengan formula tarif streaming & live yang transparan.",
    regulations: "PP No. 56/2021 Ps. 6–8, 15, 22 & UU 28/2014 Ps. 87–93"
  },
  {
    id: "arch-user",
    step: "04 • EVENT & DSP",
    title: "EO, Venue & Platform Digital",
    sub: "Pelaporan Setlist & Audio Detection",
    asIs: "Pelaporan setlist konser masih manual/terlambat, badan hukum penyelenggara sering kabur, dan pemutaran di kafe/kelab sulit dipantau.",
    toBe: "Wajib input e-setlist dan badan hukum penyelenggara utama pra-acara di SILM, dilengkapi perangkat audio fingerprinting untuk tempat usaha komersial.",
    regulations: "PP No. 56/2021 Ps. 3, Putusan MA 825 K/2025 & MK 37/PUU-XXIII/2025"
  },
  {
    id: "arch-audit",
    step: "05 • AUDIT & FORENSICS",
    title: "Audit Trail & Distribusi LMK",
    sub: "Forensik Log & Akuntabilitas",
    asIs: "Rp70,44 M mengendap sebagai unclaimed royalty dan bukti pemakaian di pengadilan sulit diverifikasi secara cepat.",
    toBe: "Penyimpanan immutable playback logs & transaksi lisensi (tamper-evident) sebagai alat bukti elektronik yang sah serta dasbor klaim real-time bagi 16.332+ pemilik hak.",
    regulations: "UU 28/2014 Ps. 87–93 (Audit Publik) & Ps. 113 (Pembuktian)"
  }
];

export const SI_ROLES = [
  {
    badge: "System Analyst • DBA • Data Governance",
    title: "1. Tata Kelola Data & Integrasi SILM",
    color: "blue",
    points: [
      "Menghubungkan PDLM (DJKI) dengan SILM (LMKN) sesuai Pasal 5–8 PP No. 56/2021.",
      "Memetakan kode ISWC (karya) dan ISRC (rekaman) ke keanggotaan LMK serta entitas penyelenggara acara.",
      "Menyatukan alur data platform streaming digital dengan pelaporan setlist konser langsung."
    ]
  },
  {
    badge: "Software Developer • AI Engineer",
    title: "2. Etika Pengembangan Teknologi Deteksi",
    color: "green",
    points: [
      "Menjaga akurasi algoritma audio fingerprinting agar meminimalkan false positive yang merugikan musisi independen.",
      "Merancang Digital Rights Management (DRM) yang melindungi hak ekonomi tanpa melanggar privasi pengguna maupun fair use."
    ]
  },
  {
    badge: "InfoSec Analyst • Digital Forensics",
    title: "3. Keamanan Log & Bukti Digital Forensics",
    color: "pink",
    points: [
      "Mengamankan playback logs, transaksi lisensi, dan data kepemilikan di SILM/agregator dari manipulasi (tampering).",
      "Menyediakan audit trail ber-timestamp yang sah dan dapat dipertanggungjawabkan sebagai bukti elektronik di pengadilan."
    ]
  },
  {
    badge: "Arsitektur Ekosistem Kreatif Digital",
    title: "4. Kelangsungan Ekonomi Industri Musik",
    color: "yellow",
    points: [
      "Penelusuran pemakaian karya yang akurat dan formula kalkulasi tarif streaming yang jelas.",
      "Mempercepat penyaluran royalti guna memulihkan kepercayaan antara pencipta, penyelenggara acara, dan platform digital."
    ]
  }
];

export const RECOMMENDATIONS = [
  {
    target: "1. Bagi Regulator (DJKI) & LMKN",
    color: "blue",
    items: [
      "Menyelesaikan integrasi penuh PDLM V2–SILM melalui Open API ke LMK, agregator digital, dan Event Organizer (EO).",
      "Menetapkan formula distribusi royalti streaming yang transparan (mengatasi temuan Handradjasa et al., 2023).",
      "Melakukan pemutakhiran data pemilik hak untuk menekan angka Rp70,44 M unclaimed royalty."
    ]
  },
  {
    target: "2. Bagi Platform & Penyelenggara Acara",
    color: "green",
    items: [
      "Tertib melaporkan setlist konser secara elektronik melalui SILM sebelum/sesudah acara.",
      "Mencatat secara tegas badan hukum penyelenggara utama (mencegah kaburnya subjek hukum seperti kasus HW Group).",
      "Melunasi kewajiban lisensi kolektif melalui LMKN sebelum konser berlangsung."
    ]
  },
  {
    target: "3. Bagi Praktisi & Akademisi Sistem Informasi",
    color: "yellow",
    items: [
      "Menerapkan prinsip security by design, audit trail, dan kepatuhan regulasi HKI sejak tahap perancangan sistem.",
      "Mengkaji penerapan teknologi deteksi audio otomatis (audio fingerprinting) yang etis dan akurat bagi tempat usaha komersial."
    ]
  }
];

export const GLOSSARY = [
  {
    term: "ISWC vs ISRC",
    category: "Standar Data Musik",
    desc: "ISWC (International Standard Musical Work Code) adalah kode unik untuk komposisi lagu/lirik (hak cipta pencipta). ISRC (International Standard Recording Code) adalah kode unik untuk rekaman audio tertentu (hak terkait produser/penyanyi). Satu lagu (1 ISWC) bisa punya banyak versi rekaman (banyak ISRC)."
  },
  {
    term: "PDLM vs SILM",
    category: "Sistem Nasional",
    desc: "PDLM (Pusat Data Lagu dan/atau Musik) dikelola DJKI sebagai repositori master data ciptaan lagu. SILM (Sistem Informasi Lagu dan/atau Musik) dikelola LMKN sebagai sistem operasional pelaporan penggunaan, penarikan, dan distribusi royalti."
  },
  {
    term: "Audio Fingerprinting & False Positive",
    category: "Teknologi Deteksi",
    desc: "Teknik mengekstrak tanda tangan akustik unik dari sinyal audio untuk mencocokkan lagu yang diputar di kafe/konser/platform. False positive terjadi ketika sistem salah mengidentifikasi lagu independen/cover/royalty-free sebagai lagu berhak cipta milik pihak lain sehingga berpotensi salah klaim."
  },
  {
    term: "Digital Forensics & Playback Logs",
    category: "Keamanan & Hukum",
    desc: "Log pemutaran (playback logs) yang dilengkapi hash kriptografis, tanda tangan digital, dan timestamp aman sehingga tidak bisa diubah sepihak (immutable audit trail) dan valid dijadikan alat bukti elektronik di Pengadilan Niaga."
  },
  {
    term: "Error in Persona",
    category: "Istilah Hukum",
    desc: "Cacat gugatan karena salah menarik pihak sebagai tergugat. Dalam Kasasi MA No. 825 K/PDT.SUS-HKI/2025, menggugat penyanyi secara pribadi dinilai error in persona karena kewajiban royalti pertunjukan melekat pada penyelenggara acara."
  },
  {
    term: "Niet Ontvankelijk Verklaard (NO) & Plurium Litis Consortium",
    category: "Istilah Hukum",
    desc: "NO berarti gugatan tidak dapat diterima karena cacat formil (belum menyentuh pokok perkara). Pada gugatan HW Group (Jun 2026), majelis menyatakan NO karena plurium litis consortium—gugatan kurang lengkap menarik seluruh pihak penyelenggara terkait."
  },
  {
    term: "Ultimum Remedium & Restorative Justice",
    category: "Istilah Hukum",
    desc: "Ultimum remedium berarti sanksi pidana harus dijadikan pilihan terakhir setelah upaya perdata/administratif ditempuh. Putusan MK 37/PUU-XXIII/2025 menegaskan prinsip ini untuk Pasal 113 UUHC agar musisi tidak mudah dikriminalisasi."
  },
  {
    term: "Deklaratif vs Konstitutif & Prima Facie Evidence",
    category: "Konsep HKI",
    desc: "Hak cipta bersifat deklaratif (otomatis lahir saat karya diwujudkan nyata), berbeda dengan paten/merek yang konstitutif (baru lahir setelah didaftarkan). Pencatatan DJKI bersifat sukarela namun menjadi prima facie evidence (bukti awal yang kuat) di pengadilan."
  }
];

export const QA_DEFENSE = [
  {
    id: "qa-1",
    question: "“Kenapa di Slide 2 total royalti dihimpun > Rp200 M, lalu tersalurkan Rp151,83 M dan belum diklaim Rp70,44 M? Kalau dijumlah 151,83 + 70,44 hasilnya Rp222,27 M—jelaskan!”",
    tags: ["Slide 2", "Data LMKN"],
    answer:
      "Pertama, angka pada slide menyebut penghimpunan “> Rp200 M” (lebih dari 200 miliar, bukan tepat 200 miliar), sehingga total distribusi ditambah unclaimed memang bisa melampaui Rp200 M. Kedua, dalam tata kelola LMKN, dana unclaimed (Rp70,44 M) merupakan akumulasi royalti yang belum teridentifikasi pemiliknya (termasuk carry-over lintas periode atau pencatatan digital/analog yang belum diklaim), sementara UU No. 28/2014 Ps. 91 juga membatasi biaya operasional LMK/LMKN maksimal 20% dari penghimpunan.",
    ref: "Slide 2 • LMKN (2026b) • UU No. 28/2014 Ps. 91",
    relatedRegIds: ["uu-ps-87-93"]
  },
  {
    id: "qa-2",
    question: "“Di Slide 4 kalian bilang Pasal 9 ayat (3) mewajibkan izin pencipta, tapi di Slide 5 Pasal 23 ayat (5) boleh tanpa izin awal. Bukannya bertentangan? Jelaskan posisi hukumnya!”",
    tags: ["Pasal 9 vs 23(5)", "Konflik Norma"],
    answer:
      "Betul, inilah inti benturan norma yang memicu polemik direct licensing vs blanket/collective licensing. Pasal 9 ayat (2)–(3) mengatur prinsip umum hak ekonomi bahwa penggunaan komersial wajib izin Pencipta/Pemegang Hak Cipta. Namun untuk pertunjukan (performing rights), Pasal 23 ayat (5) memberi mekanisme khusus (lex specialis): penggunaan komersial dalam pertunjukan dibolehkan tanpa izin terlebih dahulu sepanjang membayar imbalan/royalti melalui LMK/LMKN. Putusan MA No. 825 K/2025 dan Putusan MK No. 37/PUU-XXIII/2025 kemudian memperjelas bahwa kewajiban kolektif ini berada pada penyelenggara pertunjukan komersial.",
    ref: "Slide 4, 5, 7 • UU 28/2014 Ps. 9(3) & Ps. 23(5) • MK 37/PUU-XXIII/2025",
    relatedRegIds: ["uu-ps-8-9", "uu-ps-23-5"]
  },
  {
    id: "qa-3",
    question: "“Mengapa Putusan PN Niaga Jakarta Pusat menghukum Agnez Mo Rp1,5 M, tapi Mahkamah Agung membatalkannya?”",
    tags: ["Studi Kasus", "MA 825 K/2025"],
    answer:
      "PN Niaga Jakpus (No. 92/2024) berfokus pada Pasal 9 ayat (2)–(3) dan menilai penyanyi lalai melakukan due diligence memastikan adanya izin langsung atas 3 konser (Rp500 juta × 3 = Rp1,5 M). Sebaliknya, di tingkat kasasi, MA (No. 825 K/PDT.SUS-HKI/2025) membatalkan vonis tersebut karena error in persona: merujuk Pasal 1 angka 6 dan skema kolektif LMK/LMKN, pihak yang bertanggung jawab mengurus izin dan membayar royalti konser komersial adalah penyelenggara acara (EO/promotor/venue), bukan penyanyi yang tampil.",
    ref: "Slide 6 & 7 • PN Niaga 92/2024 • MA 825 K/PDT.SUS-HKI/2025",
    relatedRegIds: ["uu-ps-1", "uu-ps-8-9"]
  },
  {
    id: "qa-4",
    question: "“Kalau penyelenggara yang wajib bayar, kenapa gugatan lanjutan Rp4,9 M ke HW Group pada Juni 2026 malah ditolak (NO)?”",
    tags: ["HW Group", "NO"],
    answer:
      "Putusan NO (Niet Ontvankelijk Verklaard) pada 18 Juni 2026 bukan berarti HW Group dinyatakan bebas dari pokok perkara, melainkan gugatan dinyatakan cacat formil karena plurium litis consortium (kurang pihak)—yakni tidak seluruh badan hukum/pihak penyelenggara yang terlibat dalam pertunjukan ditarik sebagai tergugat. Dari sisi Sistem Informasi, ini membuktikan pentingnya pencatatan identitas badan hukum penyelenggara utama secara eksplisit di SILM sebelum konser berjalan.",
    ref: "Slide 6, 7, 9 • Perkara 136/Pdt.Sus-HKI/Cipta/2025"
  },
  {
    id: "qa-5",
    question: "“Apa bedanya PDLM dan SILM? Kenapa kalian bilang keduanya belum terintegrasi penuh?”",
    tags: ["PDLM–SILM", "PP 56/2021"],
    answer:
      "PDLM (Pusat Data Lagu dan/atau Musik) dikelola oleh DJKI (Kementerian) berisi master data lagu yang dicatatkan (Pasal 5 PP 56/2021). SILM (Sistem Informasi Lagu dan/atau Musik) dibangun oleh LMKN sebagai sistem transaksi pelaporan pemakaian, penarikan, dan distribusi royalti. Pasal 22 PP 56/2021 memberi batas waktu pembangunan maksimal 2 tahun (sampai 2023), tetapi hingga awal 2026 PDLM V2 berbasis ISWC/ISRC masih tahap percepatan dan SILM terkendala teknis serta anggaran (LMKN, 2026a).",
    ref: "Slide 5, 7, 8 • PP 56/2021 Ps. 4–8, 22 • LMKN (2026a)",
    relatedRegIds: ["pp-ps-4-15", "pp-ps-22"]
  },
  {
    id: "qa-6",
    question: "“Apa hubungannya kode ISWC dan ISRC dengan masalah Rp70,44 M unclaimed royalty?”",
    tags: ["ISWC/ISRC", "Unclaimed"],
    answer:
      "Dana unclaimed muncul karena uang royalti masuk ke LMKN/agregator, tetapi sistem tidak tahu lagu itu milik pencipta yang mana. Tanpa pemetaan standar ISWC (identitas komposisi lagu untuk hak pencipta) dan ISRC (identitas rekaman audio untuk hak terkait) yang terhubung ke database LMK anggota, pencocokan (matching) antara laporan pemutaran dan rekening pemilik hak gagal dilakukan secara otomatis.",
    ref: "Slide 7 & 8 • PDLM V2"
  },
  {
    id: "qa-7",
    question: "“Kenapa Audio Fingerprinting punya sisi etis yang harus diperhatikan Software/AI Engineer?”",
    tags: ["Etika AI", "Slide 8"],
    answer:
      "Jika threshold kemiripan audio fingerprinting terlalu longgar atau database tidak tervalidasi, sistem bisa menghasilkan false positive—misalnya menganggap musik karya musisi independen, ambient background, atau musik bebas royalti sebagai lagu berhak cipta tertentu. Akibatnya musisi indie bisa terkena klaim/takedown tidak adil atau tempat usaha ditagih royalti secara keliru.",
    ref: "Slide 8 • Subbab 2.3.1"
  },
  {
    id: "qa-8",
    question: "“Apa maksud playback logs sebagai bukti Digital Forensics di Slide 8?”",
    tags: ["Digital Forensics", "Audit Trail"],
    answer:
      "Dalam sengketa pertunjukan atau streaming, sering terjadi perdebatan apakah sebuah lagu benar-benar diputar, berapa kali, di venue mana, dan siapa penyelenggaranya. InfoSec & Digital Forensics berperan memastikan log pemutaran dan transaksi lisensi dicatat dalam audit trail yang aman dari manipulasi (integrity, timestamping, access control), sehingga memenuhi syarat keautentikan bukti elektronik di pengadilan.",
    ref: "Slide 5 & 8 • UU 28/2014 Ps. 113",
    relatedRegIds: ["uu-ps-113"]
  }
];

export const REFERENCES = [
  {
    citation:
      "Republik Indonesia. (2014). Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta (Lembaran Negara RI Tahun 2014 Nomor 266).",
    type: "Regulasi Primer",
    url: "https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014",
    urlLabel: "Naskah Resmi JDIH BPK: UU No. 28 Tahun 2014"
  },
  {
    citation:
      "Republik Indonesia. (2021). Peraturan Pemerintah Nomor 56 Tahun 2021 tentang Pengelolaan Royalti Hak Cipta Lagu dan/atau Musik (Lembaran Negara RI Tahun 2021 Nomor 86).",
    type: "Regulasi Primer",
    url: "https://peraturan.bpk.go.id/",
    urlLabel: "Portal JDIH BPK (Cari: PP No. 56 Tahun 2021)"
  },
  {
    citation:
      "Mahkamah Konstitusi RI. (2025). Putusan Mahkamah Konstitusi Nomor 37/PUU-XXIII/2025 tentang Pengujian UU Nomor 28 Tahun 2014 tentang Hak Cipta (Diputus 17 Desember 2025).",
    type: "Putusan MK",
    url: "https://www.mkri.id/",
    urlLabel: "Situs Resmi MKRI (37/PUU-XXIII/2025)"
  },
  {
    citation:
      "Mahkamah Agung RI. (2025). Putusan Kasasi Nomor 825 K/PDT.SUS-HKI/2025 (Agnez Mo vs Ari Bias, 11 Agustus 2025) & PN Niaga Jakpus No. 92/Pdt.Sus-HKI/Cipta/2024/PN Niaga Jkt.Pst.",
    type: "Putusan Peradilan",
    url: "https://putusan3.mahkamahagung.go.id/",
    urlLabel: "Direktori Putusan Mahkamah Agung RI"
  },
  {
    citation:
      "LMKN. (2026a, 2026b). Laporan Penghimpunan, Penyaluran Royalti (Rp151,83 M kepada 16.332 pemilik hak; >Rp200 M terhimpun; Rp70,44 M unclaimed), dan Percepatan Integrasi PDLM V2–SILM.",
    type: "Laporan Resmi",
    url: "https://www.lmkn.id/",
    urlLabel: "Situs Resmi LMKN"
  },
  {
    citation:
      "Handradjasa, J. L., Ismail, & Iryani, D. (2023). Kajian yuridis peran LMKN dalam distribusi royalti pemutaran musik di platform streaming digital Spotify. Action Research Literate.",
    type: "Jurnal Ilmiah",
    url: "https://sinta.kemdikbud.go.id/",
    urlLabel: "Rujukan Akademik (SINTA / Kemdiktisaintek)"
  },
  {
    citation:
      "Maharani (2025); CNN Indonesia (2025); Prasetyo (2025). Liputan sengketa direct licensing vs kolektif pada kasus Ari Bias vs Agnez Mo & kendala pelaporan setlist konser LMKN.",
    type: "Sumber Media & Kasus",
    url: "https://www.dgip.go.id/",
    urlLabel: "Portal Resmi DJKI Kemenkumham"
  }
];
