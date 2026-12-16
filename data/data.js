// Data rekap SDM UNJ untuk dashboard asesor. Dibangun otomatis; tidak memuat nama atau NIP.
window.SDM_DATA = {
 "meta": {
  "judul": "Profil Sumber Daya Manusia Universitas Negeri Jakarta",
  "diperbarui": "16 Desember 2026",
  "sumber": [
   "DUK Dosen Desember 2026 (Direktorat SDM UNJ), dosen berstatus aktif dan tugas belajar",
   "DUK Tendik Desember 2026 (Direktorat SDM UNJ), tendik berstatus aktif dan tugas belajar",
   "Rekap BKD enam semester dari SISTER, Ganjil 2023/2024 sampai Genap 2025/2026",
   "Renstra UNJ 2025–2029 (IKK 8.6.1–8.6.8, subbab 3.4.5.3, Gambar 1.22)",
   "PDDikti Oktober 2026",
   "Instrumen IAPT 4.1 (PerBAN-PT 35/2025)",
   "Laporan dan peraturan yang dirujuk Renstra UNJ 2025–2029 (SAKIP, opini WTP, sistem informasi)"
  ]
 },
 "kpi": {
  "dosen": 1231,
  "tendik": 759,
  "doktor": 472,
  "doktor_pct": 38.3,
  "gb": 141,
  "lk": 230,
  "gblk_pct": 30.1,
  "ja_pct": 99.4,
  "tanpa_jabatan": 7,
  "cpns25": 1,
  "bkd_pct": 98.6,
  "bkd_sem": "Genap 2025/2026",
  "bkd_awal_pct": 93.1,
  "bkd_awal_sem": "Ganjil 2023/2024",
  "tendik_s1_pct": 48.6,
  "tendik_s2_pct": 7.2,
  "tendik_jft": 117,
  "pppk": 81,
  "ja_sebelum_pct": 85.4,
  "ja_sebelum_periode": "September 2026"
 },
 "indikator": [
  {
   "id": "I01",
   "indikator": "Proporsi dosen tidak tetap",
   "rumus": "Dosen tidak tetap ÷ seluruh dosen",
   "ambang_terakreditasi": "Paling tinggi 40%",
   "ambang_unggul": "Paling tinggi 40%",
   "capaian": "3,1% (39 dari 1.270 dosen)",
   "status_terakreditasi": "Memenuhi",
   "status_unggul": "Memenuhi",
   "sumber_capaian": "DUK Dosen Desember 2026",
   "tabel_lkpt": "Tabel 6"
  },
  {
   "id": "I02",
   "indikator": "Guru Besar pada program doktor",
   "rumus": "Guru Besar homebase per program doktor",
   "ambang_terakreditasi": "Minimal 2 orang per program doktor",
   "ambang_unggul": "Seluruh program doktor punya minimal 50% dosen Guru Besar",
   "capaian": "11 program doktor; semua punya minimal 2 Guru Besar; 10 dari 11 mencapai 50% (S3 Ilmu Akuntansi 40%)",
   "status_terakreditasi": "Memenuhi",
   "status_unggul": "Belum memenuhi",
   "sumber_capaian": "DUK Dosen Desember 2026",
   "tabel_lkpt": "Tabel 7"
  },
  {
   "id": "I03",
   "indikator": "Dosen tetap bergelar doktor",
   "rumus": "Dosen tetap S3 ÷ seluruh dosen tetap",
   "ambang_terakreditasi": "Tidak ada ambang angka",
   "ambang_unggul": "Minimal 50% (PTNBH)",
   "capaian": "38,3% (472 dari 1.231)",
   "status_terakreditasi": "Tidak ada ambang",
   "status_unggul": "Belum memenuhi",
   "sumber_capaian": "DUK Dosen Desember 2026",
   "tabel_lkpt": "Tabel 5"
  },
  {
   "id": "I04",
   "indikator": "Dosen tetap dengan jabatan akademik",
   "rumus": "(GB + LK + L + AA) ÷ dosen tetap; untuk unggul (GB + LK) ÷ dosen tetap",
   "ambang_terakreditasi": "Minimal 90%",
   "ambang_unggul": "(GB + LK) minimal 30% (PTNBH)",
   "capaian": "99,4% memiliki jabatan akademik (1.224 dari 1.231). GB + LK 30,1% (371 orang)",
   "status_terakreditasi": "Memenuhi",
   "status_unggul": "Memenuhi",
   "sumber_capaian": "DUK Dosen Desember 2026",
   "tabel_lkpt": "Tabel 8"
  }
 ],
 "renstra": [
  {
   "kunci": "s3",
   "indikator": "Dosen tetap bergelar S3",
   "rujukan": "IKK 8.6.1",
   "capaian": 38.3,
   "jumlah": 472,
   "target": {
    "2026": 40,
    "2027": 41,
    "2028": 42,
    "2029": 43
   }
  },
  {
   "kunci": "gb",
   "indikator": "Guru Besar",
   "rujukan": "IKK 8.6.2",
   "capaian": 11.5,
   "jumlah": 141,
   "target": {
    "2026": 13,
    "2027": 14,
    "2028": 15,
    "2029": 16
   }
  },
  {
   "kunci": "lk",
   "indikator": "Lektor Kepala",
   "rujukan": "IKK 8.6.3",
   "capaian": 18.7,
   "jumlah": 230,
   "target": {
    "2026": 19,
    "2027": 20,
    "2028": 21,
    "2029": 22
   }
  },
  {
   "kunci": "tendik_s1",
   "indikator": "Tendik berkualifikasi S1",
   "rujukan": "Subbab 3.4.5.3",
   "capaian": 48.6,
   "jumlah": 369,
   "target": {
    "2026": 49,
    "2027": 50,
    "2028": 51,
    "2029": 52
   }
  },
  {
   "kunci": "tendik_s2",
   "indikator": "Tendik berkualifikasi S2 ke atas",
   "rujukan": "Subbab 3.4.5.3",
   "capaian": 7.2,
   "jumlah": 55,
   "target": {
    "2026": 8,
    "2027": 9,
    "2028": 10,
    "2029": 11
   }
  }
 ],
 "kebutuhan": [
  {
   "tahun": 2026,
   "t_s3": 493,
   "t_gb": 161,
   "t_lk": 234,
   "s3": 24,
   "gb": 20,
   "lk": 27
  },
  {
   "tahun": 2027,
   "t_s3": 505,
   "t_gb": 173,
   "t_lk": 247,
   "s3": 46,
   "gb": 38,
   "lk": 66
  },
  {
   "tahun": 2028,
   "t_s3": 518,
   "t_gb": 185,
   "t_lk": 259,
   "s3": 81,
   "gb": 61,
   "lk": 114
  },
  {
   "tahun": 2029,
   "t_s3": 530,
   "t_gb": 197,
   "t_lk": 271,
   "s3": 114,
   "gb": 83,
   "lk": 160
  }
 ],
 "pensiun": [
  {
   "tahun": 2026,
   "label": "2026 (Des)",
   "dosen": 4,
   "dosen_s3": 3,
   "guru_besar": 0,
   "lektor_kepala": 3,
   "tendik_tetap": 1
  },
  {
   "tahun": 2027,
   "label": "2027",
   "dosen": 18,
   "dosen_s3": 10,
   "guru_besar": 6,
   "lektor_kepala": 8,
   "tendik_tetap": 22
  },
  {
   "tahun": 2028,
   "label": "2028",
   "dosen": 27,
   "dosen_s3": 22,
   "guru_besar": 11,
   "lektor_kepala": 13,
   "tendik_tetap": 15
  },
  {
   "tahun": 2029,
   "label": "2029",
   "dosen": 31,
   "dosen_s3": 21,
   "guru_besar": 10,
   "lektor_kepala": 12,
   "tendik_tetap": 14
  }
 ],
 "fakultas": [
  {
   "kode": "FT",
   "nama": "Fakultas Teknik",
   "dosen": 209,
   "doktor": 58,
   "gb": 12,
   "lk": 39,
   "l": 77,
   "aa": 80,
   "tanpa": 1,
   "tb": 4,
   "pppk": 11,
   "np": {
    "gb": 12,
    "lk": 39,
    "l": 76,
    "aa": 70,
    "tanpa": 1
   },
   "pensiun": 18,
   "lk_s3": 21,
   "l_s3": 24
  },
  {
   "kode": "FBS",
   "nama": "Fakultas Bahasa dan Seni",
   "dosen": 192,
   "doktor": 53,
   "gb": 8,
   "lk": 22,
   "l": 81,
   "aa": 79,
   "tanpa": 2,
   "tb": 9,
   "pppk": 8,
   "np": {
    "gb": 8,
    "lk": 22,
    "l": 81,
    "aa": 71,
    "tanpa": 2
   },
   "pensiun": 16,
   "lk_s3": 17,
   "l_s3": 25
  },
  {
   "kode": "FIP",
   "nama": "Fakultas Ilmu Pendidikan",
   "dosen": 188,
   "doktor": 85,
   "gb": 26,
   "lk": 34,
   "l": 48,
   "aa": 80,
   "tanpa": 0,
   "tb": 2,
   "pppk": 15,
   "np": {
    "gb": 26,
    "lk": 34,
    "l": 48,
    "aa": 65,
    "tanpa": 0
   },
   "pensiun": 12,
   "lk_s3": 29,
   "l_s3": 26
  },
  {
   "kode": "FISH",
   "nama": "Fakultas Ilmu Sosial dan Hukum",
   "dosen": 151,
   "doktor": 55,
   "gb": 15,
   "lk": 23,
   "l": 54,
   "aa": 59,
   "tanpa": 0,
   "tb": 6,
   "pppk": 13,
   "np": {
    "gb": 15,
    "lk": 23,
    "l": 54,
    "aa": 46,
    "tanpa": 0
   },
   "pensiun": 4,
   "lk_s3": 19,
   "l_s3": 19
  },
  {
   "kode": "FMIPA",
   "nama": "Fakultas Matematika dan Ilmu Pengetahuan Alam",
   "dosen": 149,
   "doktor": 60,
   "gb": 19,
   "lk": 31,
   "l": 48,
   "aa": 49,
   "tanpa": 2,
   "tb": 7,
   "pppk": 9,
   "np": {
    "gb": 19,
    "lk": 31,
    "l": 48,
    "aa": 40,
    "tanpa": 2
   },
   "pensiun": 7,
   "lk_s3": 22,
   "l_s3": 17
  },
  {
   "kode": "FEB",
   "nama": "Fakultas Ekonomi dan Bisnis",
   "dosen": 145,
   "doktor": 53,
   "gb": 19,
   "lk": 24,
   "l": 42,
   "aa": 59,
   "tanpa": 1,
   "tb": 6,
   "pppk": 11,
   "np": {
    "gb": 19,
    "lk": 24,
    "l": 42,
    "aa": 48,
    "tanpa": 1
   },
   "pensiun": 4,
   "lk_s3": 17,
   "l_s3": 15
  },
  {
   "kode": "FIKK",
   "nama": "Fakultas Ilmu Keolahragaan dan Kesehatan",
   "dosen": 112,
   "doktor": 58,
   "gb": 16,
   "lk": 35,
   "l": 27,
   "aa": 33,
   "tanpa": 1,
   "tb": 1,
   "pppk": 12,
   "np": {
    "gb": 16,
    "lk": 35,
    "l": 27,
    "aa": 21,
    "tanpa": 1
   },
   "pensiun": 10,
   "lk_s3": 24,
   "l_s3": 14
  },
  {
   "kode": "FPsi",
   "nama": "Fakultas Psikologi",
   "dosen": 46,
   "doktor": 11,
   "gb": 1,
   "lk": 10,
   "l": 7,
   "aa": 28,
   "tanpa": 0,
   "tb": 2,
   "pppk": 2,
   "np": {
    "gb": 1,
    "lk": 10,
    "l": 7,
    "aa": 26,
    "tanpa": 0
   },
   "pensiun": 0,
   "lk_s3": 9,
   "l_s3": 0
  },
  {
   "kode": "SPs",
   "nama": "Sekolah Pascasarjana",
   "dosen": 39,
   "doktor": 39,
   "gb": 25,
   "lk": 12,
   "l": 2,
   "aa": 0,
   "tanpa": 0,
   "tb": 0,
   "pppk": 0,
   "np": {
    "gb": 25,
    "lk": 12,
    "l": 2,
    "aa": 0,
    "tanpa": 0
   },
   "pensiun": 9,
   "lk_s3": 12,
   "l_s3": 2
  }
 ],
 "jabatan": {
  "semua": {
   "gb": 141,
   "lk": 230,
   "l": 386,
   "aa": 467,
   "tanpa": 7
  },
  "tanpa_pppk": {
   "gb": 141,
   "lk": 230,
   "l": 385,
   "aa": 387,
   "tanpa": 7
  }
 },
 "doktor": [
  {
   "prodi": "Ilmu Akuntansi",
   "dosen_tetap": 5,
   "guru_besar": 2
  },
  {
   "prodi": "Ilmu Manajemen",
   "dosen_tetap": 5,
   "guru_besar": 4
  },
  {
   "prodi": "Linguistik Terapan",
   "dosen_tetap": 5,
   "guru_besar": 4
  },
  {
   "prodi": "Manajemen Bisnis",
   "dosen_tetap": 5,
   "guru_besar": 3
  },
  {
   "prodi": "Manajemen Pendidikan",
   "dosen_tetap": 5,
   "guru_besar": 4
  },
  {
   "prodi": "Pendidikan Anak Usia Dini",
   "dosen_tetap": 4,
   "guru_besar": 2
  },
  {
   "prodi": "Pendidikan Dasar",
   "dosen_tetap": 5,
   "guru_besar": 5
  },
  {
   "prodi": "Pendidikan Jasmani",
   "dosen_tetap": 6,
   "guru_besar": 5
  },
  {
   "prodi": "Pendidikan Kependudukan dan Lingkungan Hidup",
   "dosen_tetap": 5,
   "guru_besar": 5
  },
  {
   "prodi": "Penelitian Dan Evaluasi Pendidikan",
   "dosen_tetap": 5,
   "guru_besar": 4
  },
  {
   "prodi": "Teknologi Pendidikan",
   "dosen_tetap": 5,
   "guru_besar": 4
  }
 ],
 "bkd": {
  "ringkas": [
   {
    "semester": "Ganjil 2023/2024",
    "urut": 1,
    "lembar": "23-24 Ganjil",
    "format": "Rekap dua asesor",
    "dosen": 915,
    "memenuhi": 852,
    "tidak_memenuhi": 10,
    "asesor_berbeda": 11,
    "belum_dinilai": 42,
    "dinilai_aktif": 828,
    "kk_memenuhi": 736,
    "kk_dinilai": 742,
    "profesor": 112,
    "profesor_kk": 105,
    "tanpa_jabfung": 95,
    "lebih_median": 25.0,
    "lebih_ada": 796,
    "lebih_100": 15,
    "pp_kurang_9": 31,
    "kinerja_kurang_12": 17,
    "tugas_belajar": 45,
    "tugas_tambahan": 305,
    "tak_terpetakan": 28
   },
   {
    "semester": "Genap 2023/2024",
    "urut": 2,
    "lembar": "23-24 Genap",
    "format": "Rekap dua asesor",
    "dosen": 928,
    "memenuhi": 882,
    "tidak_memenuhi": 12,
    "asesor_berbeda": 7,
    "belum_dinilai": 27,
    "dinilai_aktif": 862,
    "kk_memenuhi": 766,
    "kk_dinilai": 772,
    "profesor": 115,
    "profesor_kk": 114,
    "tanpa_jabfung": 90,
    "lebih_median": 18.49,
    "lebih_ada": 817,
    "lebih_100": 16,
    "pp_kurang_9": 24,
    "kinerja_kurang_12": 11,
    "tugas_belajar": 43,
    "tugas_tambahan": 248,
    "tak_terpetakan": 18
   },
   {
    "semester": "Ganjil 2024/2025",
    "urut": 3,
    "lembar": "24-25 Ganjil",
    "format": "Rekap dua asesor",
    "dosen": 1099,
    "memenuhi": 1021,
    "tidak_memenuhi": 44,
    "asesor_berbeda": 16,
    "belum_dinilai": 18,
    "dinilai_aktif": 1047,
    "kk_memenuhi": 857,
    "kk_dinilai": 860,
    "profesor": 117,
    "profesor_kk": 117,
    "tanpa_jabfung": 189,
    "lebih_median": 24.73,
    "lebih_ada": 924,
    "lebih_100": 15,
    "pp_kurang_9": 62,
    "kinerja_kurang_12": 50,
    "tugas_belajar": 36,
    "tugas_tambahan": 243,
    "tak_terpetakan": 20
   },
   {
    "semester": "Genap 2024/2025",
    "urut": 4,
    "lembar": "24-25 Genap",
    "format": "Rekap dua asesor",
    "dosen": 1113,
    "memenuhi": 1076,
    "tidak_memenuhi": 6,
    "asesor_berbeda": 4,
    "belum_dinilai": 27,
    "dinilai_aktif": 1059,
    "kk_memenuhi": 884,
    "kk_dinilai": 889,
    "profesor": 129,
    "profesor_kk": 128,
    "tanpa_jabfung": 172,
    "lebih_median": 19.62,
    "lebih_ada": 1012,
    "lebih_100": 21,
    "pp_kurang_9": 25,
    "kinerja_kurang_12": 15,
    "tugas_belajar": 31,
    "tugas_tambahan": 248,
    "tak_terpetakan": 20
   },
   {
    "semester": "Ganjil 2025/2026",
    "urut": 5,
    "lembar": "2025-2026 Ganjil",
    "format": "SISTER",
    "dosen": 1262,
    "memenuhi": 1239,
    "tidak_memenuhi": 23,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai_aktif": 1232,
    "kk_memenuhi": 1017,
    "kk_dinilai": 1030,
    "profesor": 135,
    "profesor_kk": 133,
    "tanpa_jabfung": 202,
    "lebih_median": 26.95,
    "lebih_ada": 1190,
    "lebih_100": 32,
    "pp_kurang_9": 30,
    "kinerja_kurang_12": 26,
    "tugas_belajar": 30,
    "tugas_tambahan": 213,
    "tak_terpetakan": 21
   },
   {
    "semester": "Genap 2025/2026",
    "urut": 6,
    "lembar": "2025-2026 Genap",
    "format": "SISTER",
    "dosen": 1247,
    "memenuhi": 1230,
    "tidak_memenuhi": 17,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai_aktif": 1221,
    "kk_memenuhi": 1024,
    "kk_dinilai": 1035,
    "profesor": 136,
    "profesor_kk": 136,
    "tanpa_jabfung": 186,
    "lebih_median": 19.5,
    "lebih_ada": 1172,
    "lebih_100": 11,
    "pp_kurang_9": 25,
    "kinerja_kurang_12": 24,
    "tugas_belajar": 26,
    "tugas_tambahan": 207,
    "tak_terpetakan": 21
   }
  ],
  "fakultas": [
   {
    "semester": "Ganjil 2023/2024",
    "fakultas": "FT",
    "dosen": 151,
    "memenuhi": 142,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 4,
    "belum_dinilai": 5,
    "dinilai": 138,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.45,
    "median_pengabdian": 2.0,
    "median_penunjang": 0.94,
    "median_lebih": 27.33,
    "lebih_di_atas_64": 13
   },
   {
    "semester": "Ganjil 2023/2024",
    "fakultas": "FBS",
    "dosen": 152,
    "memenuhi": 138,
    "tidak_memenuhi": 3,
    "asesor_berbeda": 3,
    "belum_dinilai": 8,
    "dinilai": 137,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.87,
    "median_pengabdian": 0.88,
    "median_penunjang": 0.75,
    "median_lebih": 22.0,
    "lebih_di_atas_64": 7
   },
   {
    "semester": "Ganjil 2023/2024",
    "fakultas": "FIP",
    "dosen": 133,
    "memenuhi": 125,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 2,
    "belum_dinilai": 5,
    "dinilai": 124,
    "median_pendidikan": 9.78,
    "median_penelitian": 1.65,
    "median_pengabdian": 2.0,
    "median_penunjang": 0.75,
    "median_lebih": 30.3,
    "lebih_di_atas_64": 7
   },
   {
    "semester": "Ganjil 2023/2024",
    "fakultas": "FISH",
    "dosen": 113,
    "memenuhi": 106,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 0,
    "belum_dinilai": 5,
    "dinilai": 103,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.47,
    "median_pengabdian": 1.0,
    "median_penunjang": 0.62,
    "median_lebih": 30.0,
    "lebih_di_atas_64": 15
   },
   {
    "semester": "Ganjil 2023/2024",
    "fakultas": "FMIPA",
    "dosen": 117,
    "memenuhi": 111,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 6,
    "dinilai": 104,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.7,
    "median_pengabdian": 1.12,
    "median_penunjang": 0.62,
    "median_lebih": 16.0,
    "lebih_di_atas_64": 3
   },
   {
    "semester": "Ganjil 2023/2024",
    "fakultas": "FEB",
    "dosen": 96,
    "memenuhi": 92,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 4,
    "dinilai": 83,
    "median_pendidikan": 10.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 1.12,
    "median_penunjang": 1.0,
    "median_lebih": 30.5,
    "lebih_di_atas_64": 8
   },
   {
    "semester": "Ganjil 2023/2024",
    "fakultas": "FIKK",
    "dosen": 93,
    "memenuhi": 82,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 1,
    "belum_dinilai": 8,
    "dinilai": 82,
    "median_pendidikan": 11.0,
    "median_penelitian": 1.6,
    "median_pengabdian": 0.5,
    "median_penunjang": 0.62,
    "median_lebih": 24.63,
    "lebih_di_atas_64": 9
   },
   {
    "semester": "Ganjil 2023/2024",
    "fakultas": "FPsi",
    "dosen": 32,
    "memenuhi": 30,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 32,
    "median_pendidikan": 10.5,
    "median_penelitian": 1.2,
    "median_pengabdian": 2.0,
    "median_penunjang": 0.62,
    "median_lebih": 11.88,
    "lebih_di_atas_64": 0
   },
   {
    "semester": "Ganjil 2023/2024",
    "fakultas": "Tidak terpetakan",
    "dosen": 28,
    "memenuhi": 26,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 1,
    "belum_dinilai": 1,
    "dinilai": 25,
    "median_pendidikan": 9.0,
    "median_penelitian": 1.47,
    "median_pengabdian": 2.0,
    "median_penunjang": 1.25,
    "median_lebih": 25.64,
    "lebih_di_atas_64": 0
   },
   {
    "semester": "Genap 2023/2024",
    "fakultas": "FT",
    "dosen": 152,
    "memenuhi": 147,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 2,
    "belum_dinilai": 1,
    "dinilai": 146,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.58,
    "median_pengabdian": 1.06,
    "median_penunjang": 1.0,
    "median_lebih": 18.15,
    "lebih_di_atas_64": 9
   },
   {
    "semester": "Genap 2023/2024",
    "fakultas": "FBS",
    "dosen": 151,
    "memenuhi": 143,
    "tidak_memenuhi": 3,
    "asesor_berbeda": 0,
    "belum_dinilai": 5,
    "dinilai": 138,
    "median_pendidikan": 9.25,
    "median_penelitian": 1.7,
    "median_pengabdian": 1.19,
    "median_penunjang": 0.62,
    "median_lebih": 18.21,
    "lebih_di_atas_64": 10
   },
   {
    "semester": "Genap 2023/2024",
    "fakultas": "FIP",
    "dosen": 143,
    "memenuhi": 136,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 0,
    "belum_dinilai": 6,
    "dinilai": 131,
    "median_pendidikan": 10.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 1.88,
    "median_penunjang": 0.5,
    "median_lebih": 20.0,
    "lebih_di_atas_64": 10
   },
   {
    "semester": "Genap 2023/2024",
    "fakultas": "FISH",
    "dosen": 114,
    "memenuhi": 110,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 0,
    "belum_dinilai": 3,
    "dinilai": 104,
    "median_pendidikan": 10.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 1.27,
    "median_penunjang": 0.75,
    "median_lebih": 22.99,
    "lebih_di_atas_64": 12
   },
   {
    "semester": "Genap 2023/2024",
    "fakultas": "FMIPA",
    "dosen": 122,
    "memenuhi": 118,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 0,
    "belum_dinilai": 3,
    "dinilai": 114,
    "median_pendidikan": 9.5,
    "median_penelitian": 2.15,
    "median_pengabdian": 2.0,
    "median_penunjang": 0.62,
    "median_lebih": 17.71,
    "lebih_di_atas_64": 4
   },
   {
    "semester": "Genap 2023/2024",
    "fakultas": "FEB",
    "dosen": 105,
    "memenuhi": 100,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 1,
    "belum_dinilai": 4,
    "dinilai": 97,
    "median_pendidikan": 9.0,
    "median_penelitian": 1.7,
    "median_pengabdian": 0.88,
    "median_penunjang": 0.5,
    "median_lebih": 29.0,
    "lebih_di_atas_64": 11
   },
   {
    "semester": "Genap 2023/2024",
    "fakultas": "FIKK",
    "dosen": 91,
    "memenuhi": 80,
    "tidak_memenuhi": 4,
    "asesor_berbeda": 3,
    "belum_dinilai": 4,
    "dinilai": 85,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.72,
    "median_pengabdian": 1.12,
    "median_penunjang": 0.5,
    "median_lebih": 16.38,
    "lebih_di_atas_64": 1
   },
   {
    "semester": "Genap 2023/2024",
    "fakultas": "FPsi",
    "dosen": 32,
    "memenuhi": 30,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 1,
    "belum_dinilai": 1,
    "dinilai": 29,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.47,
    "median_pengabdian": 1.17,
    "median_penunjang": 1.0,
    "median_lebih": 9.94,
    "lebih_di_atas_64": 0
   },
   {
    "semester": "Genap 2023/2024",
    "fakultas": "Tidak terpetakan",
    "dosen": 18,
    "memenuhi": 18,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 18,
    "median_pendidikan": 9.0,
    "median_penelitian": 2.28,
    "median_pengabdian": 0.94,
    "median_penunjang": 1.38,
    "median_lebih": 14.06,
    "lebih_di_atas_64": 0
   },
   {
    "semester": "Ganjil 2024/2025",
    "fakultas": "FT",
    "dosen": 167,
    "memenuhi": 162,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 5,
    "belum_dinilai": 0,
    "dinilai": 162,
    "median_pendidikan": 10.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 0.8,
    "median_penunjang": 1.0,
    "median_lebih": 26.77,
    "lebih_di_atas_64": 12
   },
   {
    "semester": "Ganjil 2024/2025",
    "fakultas": "FBS",
    "dosen": 185,
    "memenuhi": 164,
    "tidak_memenuhi": 17,
    "asesor_berbeda": 2,
    "belum_dinilai": 2,
    "dinilai": 177,
    "median_pendidikan": 9.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 1.0,
    "median_penunjang": 0.75,
    "median_lebih": 21.0,
    "lebih_di_atas_64": 14
   },
   {
    "semester": "Ganjil 2024/2025",
    "fakultas": "FIP",
    "dosen": 172,
    "memenuhi": 161,
    "tidak_memenuhi": 6,
    "asesor_berbeda": 2,
    "belum_dinilai": 3,
    "dinilai": 164,
    "median_pendidikan": 10.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 1.0,
    "median_penunjang": 0.75,
    "median_lebih": 26.62,
    "lebih_di_atas_64": 13
   },
   {
    "semester": "Ganjil 2024/2025",
    "fakultas": "FISH",
    "dosen": 128,
    "memenuhi": 119,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 1,
    "belum_dinilai": 6,
    "dinilai": 117,
    "median_pendidikan": 9.95,
    "median_penelitian": 2.0,
    "median_pengabdian": 1.25,
    "median_penunjang": 0.88,
    "median_lebih": 29.93,
    "lebih_di_atas_64": 13
   },
   {
    "semester": "Ganjil 2024/2025",
    "fakultas": "FMIPA",
    "dosen": 137,
    "memenuhi": 136,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 1,
    "dinilai": 133,
    "median_pendidikan": 9.0,
    "median_penelitian": 2.27,
    "median_pengabdian": 1.5,
    "median_penunjang": 0.75,
    "median_lebih": 24.07,
    "lebih_di_atas_64": 8
   },
   {
    "semester": "Ganjil 2024/2025",
    "fakultas": "FEB",
    "dosen": 144,
    "memenuhi": 137,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 2,
    "belum_dinilai": 4,
    "dinilai": 137,
    "median_pendidikan": 10.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 0.5,
    "median_penunjang": 0.75,
    "median_lebih": 27.33,
    "lebih_di_atas_64": 15
   },
   {
    "semester": "Ganjil 2024/2025",
    "fakultas": "FIKK",
    "dosen": 100,
    "memenuhi": 94,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 3,
    "belum_dinilai": 1,
    "dinilai": 95,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.96,
    "median_pengabdian": 0.5,
    "median_penunjang": 0.75,
    "median_lebih": 19.0,
    "lebih_di_atas_64": 5
   },
   {
    "semester": "Ganjil 2024/2025",
    "fakultas": "FPsi",
    "dosen": 46,
    "memenuhi": 31,
    "tidak_memenuhi": 14,
    "asesor_berbeda": 1,
    "belum_dinilai": 0,
    "dinilai": 43,
    "median_pendidikan": 8.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 0.5,
    "median_penunjang": 0.62,
    "median_lebih": 12.5,
    "lebih_di_atas_64": 1
   },
   {
    "semester": "Ganjil 2024/2025",
    "fakultas": "Tidak terpetakan",
    "dosen": 20,
    "memenuhi": 17,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 0,
    "belum_dinilai": 1,
    "dinilai": 19,
    "median_pendidikan": 9.0,
    "median_penelitian": 2.3,
    "median_pengabdian": 1.25,
    "median_penunjang": 1.0,
    "median_lebih": 28.52,
    "lebih_di_atas_64": 2
   },
   {
    "semester": "Genap 2024/2025",
    "fakultas": "FT",
    "dosen": 169,
    "memenuhi": 163,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 3,
    "belum_dinilai": 1,
    "dinilai": 164,
    "median_pendidikan": 10.5,
    "median_penelitian": 1.6,
    "median_pengabdian": 0.75,
    "median_penunjang": 0.62,
    "median_lebih": 18.0,
    "lebih_di_atas_64": 8
   },
   {
    "semester": "Genap 2024/2025",
    "fakultas": "FBS",
    "dosen": 184,
    "memenuhi": 180,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 4,
    "dinilai": 177,
    "median_pendidikan": 9.8,
    "median_penelitian": 1.93,
    "median_pengabdian": 2.0,
    "median_penunjang": 0.62,
    "median_lebih": 17.0,
    "lebih_di_atas_64": 7
   },
   {
    "semester": "Genap 2024/2025",
    "fakultas": "FIP",
    "dosen": 180,
    "memenuhi": 173,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 0,
    "belum_dinilai": 5,
    "dinilai": 174,
    "median_pendidikan": 10.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 1.31,
    "median_penunjang": 0.62,
    "median_lebih": 21.5,
    "lebih_di_atas_64": 13
   },
   {
    "semester": "Genap 2024/2025",
    "fakultas": "FISH",
    "dosen": 129,
    "memenuhi": 121,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 8,
    "dinilai": 118,
    "median_pendidikan": 9.28,
    "median_penelitian": 2.0,
    "median_pengabdian": 2.0,
    "median_penunjang": 0.56,
    "median_lebih": 24.88,
    "lebih_di_atas_64": 13
   },
   {
    "semester": "Genap 2024/2025",
    "fakultas": "FMIPA",
    "dosen": 137,
    "memenuhi": 135,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 2,
    "dinilai": 130,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.87,
    "median_pengabdian": 2.0,
    "median_penunjang": 0.75,
    "median_lebih": 11.88,
    "lebih_di_atas_64": 1
   },
   {
    "semester": "Genap 2024/2025",
    "fakultas": "FEB",
    "dosen": 145,
    "memenuhi": 143,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 2,
    "dinilai": 138,
    "median_pendidikan": 9.57,
    "median_penelitian": 2.13,
    "median_pengabdian": 1.12,
    "median_penunjang": 0.62,
    "median_lebih": 28.15,
    "lebih_di_atas_64": 14
   },
   {
    "semester": "Genap 2024/2025",
    "fakultas": "FIKK",
    "dosen": 103,
    "memenuhi": 98,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 0,
    "belum_dinilai": 4,
    "dinilai": 96,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.53,
    "median_pengabdian": 1.12,
    "median_penunjang": 0.66,
    "median_lebih": 21.35,
    "lebih_di_atas_64": 5
   },
   {
    "semester": "Genap 2024/2025",
    "fakultas": "FPsi",
    "dosen": 46,
    "memenuhi": 44,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 1,
    "belum_dinilai": 0,
    "dinilai": 43,
    "median_pendidikan": 9.03,
    "median_penelitian": 1.25,
    "median_pengabdian": 1.12,
    "median_penunjang": 1.12,
    "median_lebih": 10.25,
    "lebih_di_atas_64": 0
   },
   {
    "semester": "Genap 2024/2025",
    "fakultas": "Tidak terpetakan",
    "dosen": 20,
    "memenuhi": 19,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 1,
    "dinilai": 19,
    "median_pendidikan": 9.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 2.0,
    "median_penunjang": 1.0,
    "median_lebih": 24.2,
    "lebih_di_atas_64": 4
   },
   {
    "semester": "Ganjil 2025/2026",
    "fakultas": "FT",
    "dosen": 216,
    "memenuhi": 214,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 214,
    "median_pendidikan": 10.0,
    "median_penelitian": 2.24,
    "median_pengabdian": 1.38,
    "median_penunjang": 0.75,
    "median_lebih": 28.21,
    "lebih_di_atas_64": 16
   },
   {
    "semester": "Ganjil 2025/2026",
    "fakultas": "FBS",
    "dosen": 197,
    "memenuhi": 194,
    "tidak_memenuhi": 3,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 196,
    "median_pendidikan": 10.0,
    "median_penelitian": 2.22,
    "median_pengabdian": 1.0,
    "median_penunjang": 0.69,
    "median_lebih": 23.94,
    "lebih_di_atas_64": 18
   },
   {
    "semester": "Ganjil 2025/2026",
    "fakultas": "FIP",
    "dosen": 210,
    "memenuhi": 207,
    "tidak_memenuhi": 3,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 209,
    "median_pendidikan": 10.0,
    "median_penelitian": 2.45,
    "median_pengabdian": 1.0,
    "median_penunjang": 0.75,
    "median_lebih": 27.2,
    "lebih_di_atas_64": 15
   },
   {
    "semester": "Ganjil 2025/2026",
    "fakultas": "FISH",
    "dosen": 155,
    "memenuhi": 147,
    "tidak_memenuhi": 8,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 150,
    "median_pendidikan": 9.12,
    "median_penelitian": 2.2,
    "median_pengabdian": 1.5,
    "median_penunjang": 0.75,
    "median_lebih": 30.61,
    "lebih_di_atas_64": 19
   },
   {
    "semester": "Ganjil 2025/2026",
    "fakultas": "FMIPA",
    "dosen": 156,
    "memenuhi": 154,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 147,
    "median_pendidikan": 9.75,
    "median_penelitian": 2.42,
    "median_pengabdian": 1.35,
    "median_penunjang": 0.75,
    "median_lebih": 21.51,
    "lebih_di_atas_64": 10
   },
   {
    "semester": "Ganjil 2025/2026",
    "fakultas": "FEB",
    "dosen": 151,
    "memenuhi": 150,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 145,
    "median_pendidikan": 9.5,
    "median_penelitian": 2.42,
    "median_pengabdian": 1.0,
    "median_penunjang": 0.62,
    "median_lebih": 40.0,
    "lebih_di_atas_64": 28
   },
   {
    "semester": "Ganjil 2025/2026",
    "fakultas": "FIKK",
    "dosen": 110,
    "memenuhi": 107,
    "tidak_memenuhi": 3,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 107,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.6,
    "median_pengabdian": 1.0,
    "median_penunjang": 0.75,
    "median_lebih": 21.0,
    "lebih_di_atas_64": 1
   },
   {
    "semester": "Ganjil 2025/2026",
    "fakultas": "FPsi",
    "dosen": 46,
    "memenuhi": 46,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 43,
    "median_pendidikan": 9.5,
    "median_penelitian": 2.79,
    "median_pengabdian": 0.83,
    "median_penunjang": 0.75,
    "median_lebih": 13.0,
    "lebih_di_atas_64": 0
   },
   {
    "semester": "Ganjil 2025/2026",
    "fakultas": "Tidak terpetakan",
    "dosen": 21,
    "memenuhi": 20,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 21,
    "median_pendidikan": 9.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 1.25,
    "median_penunjang": 2.0,
    "median_lebih": 34.75,
    "lebih_di_atas_64": 2
   },
   {
    "semester": "Genap 2025/2026",
    "fakultas": "FT",
    "dosen": 215,
    "memenuhi": 215,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 213,
    "median_pendidikan": 10.25,
    "median_penelitian": 1.67,
    "median_pengabdian": 1.38,
    "median_penunjang": 0.62,
    "median_lebih": 16.52,
    "lebih_di_atas_64": 6
   },
   {
    "semester": "Genap 2025/2026",
    "fakultas": "FBS",
    "dosen": 197,
    "memenuhi": 193,
    "tidak_memenuhi": 4,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 196,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.76,
    "median_pengabdian": 1.81,
    "median_penunjang": 0.75,
    "median_lebih": 16.0,
    "lebih_di_atas_64": 6
   },
   {
    "semester": "Genap 2025/2026",
    "fakultas": "FIP",
    "dosen": 204,
    "memenuhi": 200,
    "tidak_memenuhi": 4,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 203,
    "median_pendidikan": 9.5,
    "median_penelitian": 2.51,
    "median_pengabdian": 1.5,
    "median_penunjang": 0.5,
    "median_lebih": 20.61,
    "lebih_di_atas_64": 10
   },
   {
    "semester": "Genap 2025/2026",
    "fakultas": "FISH",
    "dosen": 153,
    "memenuhi": 152,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 148,
    "median_pendidikan": 9.54,
    "median_penelitian": 2.0,
    "median_pengabdian": 2.0,
    "median_penunjang": 0.75,
    "median_lebih": 27.32,
    "lebih_di_atas_64": 18
   },
   {
    "semester": "Genap 2025/2026",
    "fakultas": "FMIPA",
    "dosen": 155,
    "memenuhi": 153,
    "tidak_memenuhi": 2,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 148,
    "median_pendidikan": 9.5,
    "median_penelitian": 1.89,
    "median_pengabdian": 1.92,
    "median_penunjang": 0.62,
    "median_lebih": 15.74,
    "lebih_di_atas_64": 7
   },
   {
    "semester": "Genap 2025/2026",
    "fakultas": "FEB",
    "dosen": 146,
    "memenuhi": 145,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 141,
    "median_pendidikan": 9.88,
    "median_penelitian": 2.03,
    "median_pengabdian": 2.0,
    "median_penunjang": 0.5,
    "median_lebih": 24.12,
    "lebih_di_atas_64": 10
   },
   {
    "semester": "Genap 2025/2026",
    "fakultas": "FIKK",
    "dosen": 110,
    "memenuhi": 106,
    "tidak_memenuhi": 4,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 108,
    "median_pendidikan": 10.0,
    "median_penelitian": 1.48,
    "median_pengabdian": 1.75,
    "median_penunjang": 0.62,
    "median_lebih": 23.88,
    "lebih_di_atas_64": 5
   },
   {
    "semester": "Genap 2025/2026",
    "fakultas": "FPsi",
    "dosen": 46,
    "memenuhi": 46,
    "tidak_memenuhi": 0,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 43,
    "median_pendidikan": 10.5,
    "median_penelitian": 1.75,
    "median_pengabdian": 1.05,
    "median_penunjang": 0.62,
    "median_lebih": 12.06,
    "lebih_di_atas_64": 0
   },
   {
    "semester": "Genap 2025/2026",
    "fakultas": "Tidak terpetakan",
    "dosen": 21,
    "memenuhi": 20,
    "tidak_memenuhi": 1,
    "asesor_berbeda": 0,
    "belum_dinilai": 0,
    "dinilai": 21,
    "median_pendidikan": 9.0,
    "median_penelitian": 2.0,
    "median_pengabdian": 0.75,
    "median_penunjang": 1.5,
    "median_lebih": 23.52,
    "lebih_di_atas_64": 1
   }
  ],
  "sebab": [
   {
    "semester": "Ganjil 2023/2024",
    "urut": 1,
    "sebab": "Total kinerja kurang dari 12 SKS dan pendidikan + penelitian kurang dari 9 SKS",
    "jumlah": 7
   },
   {
    "semester": "Ganjil 2023/2024",
    "urut": 2,
    "sebab": "Sebab lain (SKS memenuhi batas minimal)",
    "jumlah": 2
   },
   {
    "semester": "Ganjil 2023/2024",
    "urut": 3,
    "sebab": "Total kinerja kurang dari 12 SKS",
    "jumlah": 1
   },
   {
    "semester": "Genap 2023/2024",
    "urut": 1,
    "sebab": "Sebab lain (SKS memenuhi batas minimal)",
    "jumlah": 7
   },
   {
    "semester": "Genap 2023/2024",
    "urut": 2,
    "sebab": "Total kinerja kurang dari 12 SKS dan pendidikan + penelitian kurang dari 9 SKS",
    "jumlah": 3
   },
   {
    "semester": "Genap 2023/2024",
    "urut": 3,
    "sebab": "Total kinerja kurang dari 12 SKS",
    "jumlah": 1
   },
   {
    "semester": "Genap 2023/2024",
    "urut": 4,
    "sebab": "Pendidikan + penelitian kurang dari 9 SKS",
    "jumlah": 1
   },
   {
    "semester": "Ganjil 2024/2025",
    "urut": 1,
    "sebab": "Total kinerja kurang dari 12 SKS dan pendidikan + penelitian kurang dari 9 SKS",
    "jumlah": 39
   },
   {
    "semester": "Ganjil 2024/2025",
    "urut": 2,
    "sebab": "Sebab lain (SKS memenuhi batas minimal)",
    "jumlah": 4
   },
   {
    "semester": "Ganjil 2024/2025",
    "urut": 3,
    "sebab": "Total kinerja kurang dari 12 SKS",
    "jumlah": 1
   },
   {
    "semester": "Genap 2024/2025",
    "urut": 1,
    "sebab": "Total kinerja kurang dari 12 SKS dan pendidikan + penelitian kurang dari 9 SKS",
    "jumlah": 2
   },
   {
    "semester": "Genap 2024/2025",
    "urut": 2,
    "sebab": "Sebab lain (SKS memenuhi batas minimal)",
    "jumlah": 2
   },
   {
    "semester": "Genap 2024/2025",
    "urut": 3,
    "sebab": "Pendidikan + penelitian kurang dari 9 SKS",
    "jumlah": 1
   },
   {
    "semester": "Genap 2024/2025",
    "urut": 4,
    "sebab": "Total kinerja kurang dari 12 SKS",
    "jumlah": 1
   },
   {
    "semester": "Ganjil 2025/2026",
    "urut": 1,
    "sebab": "Total kinerja kurang dari 12 SKS dan pendidikan + penelitian kurang dari 9 SKS",
    "jumlah": 19
   },
   {
    "semester": "Ganjil 2025/2026",
    "urut": 2,
    "sebab": "Sebab lain (SKS memenuhi batas minimal)",
    "jumlah": 2
   },
   {
    "semester": "Ganjil 2025/2026",
    "urut": 3,
    "sebab": "Total kinerja kurang dari 12 SKS",
    "jumlah": 1
   },
   {
    "semester": "Ganjil 2025/2026",
    "urut": 4,
    "sebab": "BKD semester memenuhi, tetapi kewajiban dosen tidak memenuhi",
    "jumlah": 1
   },
   {
    "semester": "Genap 2025/2026",
    "urut": 1,
    "sebab": "Total kinerja kurang dari 12 SKS dan pendidikan + penelitian kurang dari 9 SKS",
    "jumlah": 14
   },
   {
    "semester": "Genap 2025/2026",
    "urut": 2,
    "sebab": "BKD semester memenuhi, tetapi kewajiban dosen tidak memenuhi",
    "jumlah": 2
   },
   {
    "semester": "Genap 2025/2026",
    "urut": 3,
    "sebab": "Pendidikan + penelitian kurang dari 9 SKS",
    "jumlah": 1
   }
  ],
  "komposisi": [
   {
    "semester": "Ganjil 2023/2024",
    "kelompok": "Seluruh dosen yang dinilai",
    "dosen": 828,
    "pendidikan": 10.0,
    "penelitian": 1.6,
    "pengabdian": 1.12,
    "penunjang": 0.75,
    "kinerja": 15.38,
    "lebih": 25.0
   },
   {
    "semester": "Ganjil 2023/2024",
    "kelompok": "Dosen tanpa tugas tambahan (DS)",
    "dosen": 476,
    "pendidikan": 10.0,
    "penelitian": 1.6,
    "pengabdian": 1.12,
    "penunjang": 0.75,
    "kinerja": 15.33,
    "lebih": 21.62
   },
   {
    "semester": "Ganjil 2023/2024",
    "kelompok": "Dosen dengan tugas tambahan (DT)",
    "dosen": 247,
    "pendidikan": 10.5,
    "penelitian": 1.6,
    "pengabdian": 1.0,
    "penunjang": 0.88,
    "kinerja": 15.4,
    "lebih": 31.62
   },
   {
    "semester": "Ganjil 2023/2024",
    "kelompok": "Profesor (PR dan PT)",
    "dosen": 105,
    "pendidikan": 10.0,
    "penelitian": 1.7,
    "pengabdian": 1.5,
    "penunjang": 0.75,
    "kinerja": 15.5,
    "lebih": 27.0
   },
   {
    "semester": "Genap 2023/2024",
    "kelompok": "Seluruh dosen yang dinilai",
    "dosen": 862,
    "pendidikan": 10.0,
    "penelitian": 1.77,
    "pengabdian": 1.25,
    "penunjang": 0.75,
    "kinerja": 15.38,
    "lebih": 18.49
   },
   {
    "semester": "Genap 2023/2024",
    "kelompok": "Dosen tanpa tugas tambahan (DS)",
    "dosen": 541,
    "pendidikan": 10.0,
    "penelitian": 1.7,
    "pengabdian": 1.29,
    "penunjang": 0.62,
    "kinerja": 15.31,
    "lebih": 16.0
   },
   {
    "semester": "Genap 2023/2024",
    "kelompok": "Dosen dengan tugas tambahan (DT)",
    "dosen": 206,
    "pendidikan": 9.15,
    "penelitian": 1.81,
    "pengabdian": 1.25,
    "penunjang": 0.88,
    "kinerja": 15.5,
    "lebih": 26.23
   },
   {
    "semester": "Genap 2023/2024",
    "kelompok": "Profesor (PR dan PT)",
    "dosen": 114,
    "pendidikan": 10.0,
    "penelitian": 2.0,
    "pengabdian": 1.0,
    "penunjang": 0.62,
    "kinerja": 15.39,
    "lebih": 22.19
   },
   {
    "semester": "Ganjil 2024/2025",
    "kelompok": "Seluruh dosen yang dinilai",
    "dosen": 1047,
    "pendidikan": 10.0,
    "penelitian": 2.0,
    "pengabdian": 0.96,
    "penunjang": 0.75,
    "kinerja": 15.38,
    "lebih": 24.73
   },
   {
    "semester": "Ganjil 2024/2025",
    "kelompok": "Dosen tanpa tugas tambahan (DS)",
    "dosen": 728,
    "pendidikan": 9.65,
    "penelitian": 2.0,
    "pengabdian": 1.0,
    "penunjang": 0.75,
    "kinerja": 15.32,
    "lebih": 20.0
   },
   {
    "semester": "Ganjil 2024/2025",
    "kelompok": "Dosen dengan tugas tambahan (DT)",
    "dosen": 202,
    "pendidikan": 10.0,
    "penelitian": 2.0,
    "pengabdian": 0.75,
    "penunjang": 0.95,
    "kinerja": 15.43,
    "lebih": 34.21
   },
   {
    "semester": "Ganjil 2024/2025",
    "kelompok": "Profesor (PR dan PT)",
    "dosen": 117,
    "pendidikan": 9.5,
    "penelitian": 2.27,
    "pengabdian": 1.0,
    "penunjang": 0.62,
    "kinerja": 15.53,
    "lebih": 33.8
   },
   {
    "semester": "Genap 2024/2025",
    "kelompok": "Seluruh dosen yang dinilai",
    "dosen": 1059,
    "pendidikan": 10.0,
    "penelitian": 1.87,
    "pengabdian": 1.5,
    "penunjang": 0.62,
    "kinerja": 15.44,
    "lebih": 19.62
   },
   {
    "semester": "Genap 2024/2025",
    "kelompok": "Dosen tanpa tugas tambahan (DS)",
    "dosen": 727,
    "pendidikan": 10.0,
    "penelitian": 1.87,
    "pengabdian": 2.0,
    "penunjang": 0.62,
    "kinerja": 15.45,
    "lebih": 17.0
   },
   {
    "semester": "Genap 2024/2025",
    "kelompok": "Dosen dengan tugas tambahan (DT)",
    "dosen": 204,
    "pendidikan": 10.0,
    "penelitian": 1.6,
    "pengabdian": 1.12,
    "penunjang": 0.75,
    "kinerja": 15.39,
    "lebih": 26.9
   },
   {
    "semester": "Genap 2024/2025",
    "kelompok": "Profesor (PR dan PT)",
    "dosen": 128,
    "pendidikan": 9.66,
    "penelitian": 2.19,
    "pengabdian": 0.88,
    "penunjang": 0.5,
    "kinerja": 15.3,
    "lebih": 24.0
   },
   {
    "semester": "Ganjil 2025/2026",
    "kelompok": "Seluruh dosen yang dinilai",
    "dosen": 1232,
    "pendidikan": 10.0,
    "penelitian": 2.25,
    "pengabdian": 1.11,
    "penunjang": 0.75,
    "kinerja": 15.29,
    "lebih": 26.95
   },
   {
    "semester": "Ganjil 2025/2026",
    "kelompok": "Dosen tanpa tugas tambahan (DS)",
    "dosen": 917,
    "pendidikan": 9.91,
    "penelitian": 2.2,
    "pengabdian": 1.12,
    "penunjang": 0.75,
    "kinerja": 15.27,
    "lebih": 24.11
   },
   {
    "semester": "Ganjil 2025/2026",
    "kelompok": "Dosen dengan tugas tambahan (DT)",
    "dosen": 180,
    "pendidikan": 10.0,
    "penelitian": 2.11,
    "pengabdian": 1.19,
    "penunjang": 0.75,
    "kinerja": 15.29,
    "lebih": 40.54
   },
   {
    "semester": "Ganjil 2025/2026",
    "kelompok": "Profesor (PR dan PT)",
    "dosen": 135,
    "pendidikan": 10.0,
    "penelitian": 2.5,
    "pengabdian": 1.0,
    "penunjang": 0.75,
    "kinerja": 15.38,
    "lebih": 33.38
   },
   {
    "semester": "Genap 2025/2026",
    "kelompok": "Seluruh dosen yang dinilai",
    "dosen": 1221,
    "pendidikan": 10.0,
    "penelitian": 1.9,
    "pengabdian": 1.62,
    "penunjang": 0.62,
    "kinerja": 15.22,
    "lebih": 19.5
   },
   {
    "semester": "Genap 2025/2026",
    "kelompok": "Dosen tanpa tugas tambahan (DS)",
    "dosen": 912,
    "pendidikan": 10.0,
    "penelitian": 1.84,
    "pengabdian": 1.75,
    "penunjang": 0.62,
    "kinerja": 15.23,
    "lebih": 16.57
   },
   {
    "semester": "Genap 2025/2026",
    "kelompok": "Dosen dengan tugas tambahan (DT)",
    "dosen": 173,
    "pendidikan": 9.75,
    "penelitian": 1.87,
    "pengabdian": 1.25,
    "penunjang": 0.62,
    "kinerja": 15.19,
    "lebih": 26.32
   },
   {
    "semester": "Genap 2025/2026",
    "kelompok": "Profesor (PR dan PT)",
    "dosen": 136,
    "pendidikan": 9.5,
    "penelitian": 2.44,
    "pengabdian": 1.39,
    "penunjang": 0.62,
    "kinerja": 15.32,
    "lebih": 30.77
   }
  ],
  "kk": [
   {
    "semester": "Ganjil 2023/2024",
    "urut": 1,
    "status": "Memenuhi",
    "jumlah": 736
   },
   {
    "semester": "Ganjil 2023/2024",
    "urut": 3,
    "status": "Tidak memenuhi",
    "jumlah": 4
   },
   {
    "semester": "Ganjil 2023/2024",
    "urut": 4,
    "status": "Simpulan asesor berbeda",
    "jumlah": 2
   },
   {
    "semester": "Ganjil 2023/2024",
    "urut": 5,
    "status": "Tidak ada jabatan fungsional",
    "jumlah": 95
   },
   {
    "semester": "Ganjil 2023/2024",
    "urut": 6,
    "status": "Tugas belajar",
    "jumlah": 43
   },
   {
    "semester": "Ganjil 2023/2024",
    "urut": 7,
    "status": "Belum dinilai",
    "jumlah": 35
   },
   {
    "semester": "Genap 2023/2024",
    "urut": 1,
    "status": "Memenuhi",
    "jumlah": 766
   },
   {
    "semester": "Genap 2023/2024",
    "urut": 3,
    "status": "Tidak memenuhi",
    "jumlah": 5
   },
   {
    "semester": "Genap 2023/2024",
    "urut": 4,
    "status": "Simpulan asesor berbeda",
    "jumlah": 1
   },
   {
    "semester": "Genap 2023/2024",
    "urut": 5,
    "status": "Tidak ada jabatan fungsional",
    "jumlah": 90
   },
   {
    "semester": "Genap 2023/2024",
    "urut": 6,
    "status": "Tugas belajar",
    "jumlah": 40
   },
   {
    "semester": "Genap 2023/2024",
    "urut": 7,
    "status": "Belum dinilai",
    "jumlah": 26
   },
   {
    "semester": "Ganjil 2024/2025",
    "urut": 1,
    "status": "Memenuhi",
    "jumlah": 857
   },
   {
    "semester": "Ganjil 2024/2025",
    "urut": 3,
    "status": "Tidak memenuhi",
    "jumlah": 2
   },
   {
    "semester": "Ganjil 2024/2025",
    "urut": 4,
    "status": "Simpulan asesor berbeda",
    "jumlah": 1
   },
   {
    "semester": "Ganjil 2024/2025",
    "urut": 5,
    "status": "Tidak ada jabatan fungsional",
    "jumlah": 189
   },
   {
    "semester": "Ganjil 2024/2025",
    "urut": 6,
    "status": "Tugas belajar",
    "jumlah": 34
   },
   {
    "semester": "Ganjil 2024/2025",
    "urut": 7,
    "status": "Belum dinilai",
    "jumlah": 16
   },
   {
    "semester": "Genap 2024/2025",
    "urut": 1,
    "status": "Memenuhi",
    "jumlah": 884
   },
   {
    "semester": "Genap 2024/2025",
    "urut": 3,
    "status": "Tidak memenuhi",
    "jumlah": 4
   },
   {
    "semester": "Genap 2024/2025",
    "urut": 4,
    "status": "Simpulan asesor berbeda",
    "jumlah": 1
   },
   {
    "semester": "Genap 2024/2025",
    "urut": 5,
    "status": "Tidak ada jabatan fungsional",
    "jumlah": 172
   },
   {
    "semester": "Genap 2024/2025",
    "urut": 6,
    "status": "Tugas belajar",
    "jumlah": 28
   },
   {
    "semester": "Genap 2024/2025",
    "urut": 7,
    "status": "Belum dinilai",
    "jumlah": 24
   },
   {
    "semester": "Ganjil 2025/2026",
    "urut": 1,
    "status": "Memenuhi",
    "jumlah": 1017
   },
   {
    "semester": "Ganjil 2025/2026",
    "urut": 2,
    "status": "Belum memenuhi",
    "jumlah": 2
   },
   {
    "semester": "Ganjil 2025/2026",
    "urut": 3,
    "status": "Tidak memenuhi",
    "jumlah": 11
   },
   {
    "semester": "Ganjil 2025/2026",
    "urut": 5,
    "status": "Tidak ada jabatan fungsional",
    "jumlah": 202
   },
   {
    "semester": "Ganjil 2025/2026",
    "urut": 6,
    "status": "Tugas belajar",
    "jumlah": 30
   },
   {
    "semester": "Genap 2025/2026",
    "urut": 1,
    "status": "Memenuhi",
    "jumlah": 1024
   },
   {
    "semester": "Genap 2025/2026",
    "urut": 2,
    "status": "Belum memenuhi",
    "jumlah": 1
   },
   {
    "semester": "Genap 2025/2026",
    "urut": 3,
    "status": "Tidak memenuhi",
    "jumlah": 10
   },
   {
    "semester": "Genap 2025/2026",
    "urut": 5,
    "status": "Tidak ada jabatan fungsional",
    "jumlah": 186
   },
   {
    "semester": "Genap 2025/2026",
    "urut": 6,
    "status": "Tugas belajar",
    "jumlah": 26
   }
  ]
 },
 "tendik": [
  {
   "kelompok": "Status",
   "kategori": "PPPK Tendik",
   "jumlah": 336,
   "urut": 1
  },
  {
   "kelompok": "Status",
   "kategori": "Pegawai PNS",
   "jumlah": 236,
   "urut": 2
  },
  {
   "kelompok": "Status",
   "kategori": "Tendik Tidak Tetap",
   "jumlah": 129,
   "urut": 3
  },
  {
   "kelompok": "Status",
   "kategori": "Tendik Tetap",
   "jumlah": 40,
   "urut": 4
  },
  {
   "kelompok": "Status",
   "kategori": "PKWT",
   "jumlah": 13,
   "urut": 5
  },
  {
   "kelompok": "Status",
   "kategori": "PPPK Paruh Waktu",
   "jumlah": 5,
   "urut": 6
  },
  {
   "kelompok": "Pendidikan",
   "kategori": "S3",
   "jumlah": 3,
   "urut": 7
  },
  {
   "kelompok": "Pendidikan",
   "kategori": "S2",
   "jumlah": 52,
   "urut": 8
  },
  {
   "kelompok": "Pendidikan",
   "kategori": "S1",
   "jumlah": 369,
   "urut": 9
  },
  {
   "kelompok": "Pendidikan",
   "kategori": "D3",
   "jumlah": 56,
   "urut": 10
  },
  {
   "kelompok": "Pendidikan",
   "kategori": "D1 dan D2",
   "jumlah": 4,
   "urut": 11
  },
  {
   "kelompok": "Pendidikan",
   "kategori": "SLTA",
   "jumlah": 256,
   "urut": 12
  },
  {
   "kelompok": "Pendidikan",
   "kategori": "SLTP",
   "jumlah": 12,
   "urut": 13
  },
  {
   "kelompok": "Pendidikan",
   "kategori": "SD",
   "jumlah": 6,
   "urut": 14
  },
  {
   "kelompok": "Pendidikan",
   "kategori": "Tidak tercatat",
   "jumlah": 1,
   "urut": 15
  },
  {
   "kelompok": "Jabatan",
   "kategori": "Jabatan fungsional tertentu",
   "jumlah": 117,
   "urut": 16
  },
  {
   "kelompok": "Jabatan",
   "kategori": "Jabatan pelaksana atau lainnya",
   "jumlah": 642,
   "urut": 17
  }
 ],
 "tren": {
  "jabatan": [
   {
    "urut": 1,
    "periode": "2020",
    "sumber": "Renstra UNJ 2025–2029",
    "guru_besar": 62,
    "lektor_kepala": 219,
    "lektor": 377,
    "asisten_ahli": 239,
    "belum_berjabatan": 68
   },
   {
    "urut": 2,
    "periode": "2021",
    "sumber": "Renstra UNJ 2025–2029",
    "guru_besar": 68,
    "lektor_kepala": 199,
    "lektor": 380,
    "asisten_ahli": 219,
    "belum_berjabatan": 78
   },
   {
    "urut": 3,
    "periode": "2022",
    "sumber": "Renstra UNJ 2025–2029",
    "guru_besar": 74,
    "lektor_kepala": 198,
    "lektor": 371,
    "asisten_ahli": 249,
    "belum_berjabatan": 89
   },
   {
    "urut": 4,
    "periode": "2023",
    "sumber": "Renstra UNJ 2025–2029",
    "guru_besar": 117,
    "lektor_kepala": 186,
    "lektor": 377,
    "asisten_ahli": 239,
    "belum_berjabatan": 68
   },
   {
    "urut": 5,
    "periode": "2024",
    "sumber": "Renstra UNJ 2025–2029",
    "guru_besar": 116,
    "lektor_kepala": 177,
    "lektor": 402,
    "asisten_ahli": 408,
    "belum_berjabatan": 49
   },
   {
    "urut": 6,
    "periode": "Sep 2026",
    "sumber": "DUK Dosen September 2026",
    "guru_besar": 139,
    "lektor_kepala": 230,
    "lektor": 365,
    "asisten_ahli": 323,
    "belum_berjabatan": 181
   },
   {
    "urut": 7,
    "periode": "Okt 2026",
    "sumber": "PDDikti Oktober 2026",
    "guru_besar": 139,
    "lektor_kepala": 216,
    "lektor": 400,
    "asisten_ahli": 313,
    "belum_berjabatan": 188
   },
   {
    "urut": 8,
    "periode": "Des 2026",
    "sumber": "DUK Dosen Desember 2026",
    "guru_besar": 141,
    "lektor_kepala": 230,
    "lektor": 386,
    "asisten_ahli": 467,
    "belum_berjabatan": 7
   }
  ],
  "doktor": [
   {
    "urut": 1,
    "periode": "Mei 2026",
    "sumber": "Data dosen per JFT Mei 2026",
    "dosen": 1258,
    "doktor": 461,
    "tanpa_data": 0
   },
   {
    "urut": 2,
    "periode": "Sep 2026",
    "sumber": "DUK Dosen September 2026",
    "dosen": 1238,
    "doktor": 462,
    "tanpa_data": 0
   },
   {
    "urut": 3,
    "periode": "Des 2026",
    "sumber": "DUK Dosen Desember 2026",
    "dosen": 1231,
    "doktor": 472,
    "tanpa_data": 0
   }
  ],
  "tendik": [
   {
    "kelompok": "Pendidikan",
    "kategori": "S2 ke atas",
    "urut": 1,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 45
   },
   {
    "kelompok": "Pendidikan",
    "kategori": "S2 ke atas",
    "urut": 1,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 55
   },
   {
    "kelompok": "Pendidikan",
    "kategori": "S1",
    "urut": 2,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 347
   },
   {
    "kelompok": "Pendidikan",
    "kategori": "S1",
    "urut": 2,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 369
   },
   {
    "kelompok": "Pendidikan",
    "kategori": "Diploma",
    "urut": 3,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 52
   },
   {
    "kelompok": "Pendidikan",
    "kategori": "Diploma",
    "urut": 3,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 60
   },
   {
    "kelompok": "Pendidikan",
    "kategori": "SLTA",
    "urut": 4,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 282
   },
   {
    "kelompok": "Pendidikan",
    "kategori": "SLTA",
    "urut": 4,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 256
   },
   {
    "kelompok": "Pendidikan",
    "kategori": "SLTP ke bawah",
    "urut": 5,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 22
   },
   {
    "kelompok": "Pendidikan",
    "kategori": "SLTP ke bawah",
    "urut": 5,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 18
   },
   {
    "kelompok": "Pendidikan",
    "kategori": "Tidak tercatat",
    "urut": 6,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 0
   },
   {
    "kelompok": "Pendidikan",
    "kategori": "Tidak tercatat",
    "urut": 6,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 1
   },
   {
    "kelompok": "Status",
    "kategori": "PNS",
    "urut": 1,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 234
   },
   {
    "kelompok": "Status",
    "kategori": "PNS",
    "urut": 1,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 236
   },
   {
    "kelompok": "Status",
    "kategori": "PPPK",
    "urut": 2,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 7
   },
   {
    "kelompok": "Status",
    "kategori": "PPPK",
    "urut": 2,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 341
   },
   {
    "kelompok": "Status",
    "kategori": "Tetap non-ASN",
    "urut": 3,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 2
   },
   {
    "kelompok": "Status",
    "kategori": "Tetap non-ASN",
    "urut": 3,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 40
   },
   {
    "kelompok": "Status",
    "kategori": "PKWT",
    "urut": 4,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 77
   },
   {
    "kelompok": "Status",
    "kategori": "PKWT",
    "urut": 4,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 13
   },
   {
    "kelompok": "Status",
    "kategori": "Tidak tetap atau honorer",
    "urut": 5,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 428
   },
   {
    "kelompok": "Status",
    "kategori": "Tidak tetap atau honorer",
    "urut": 5,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 129
   },
   {
    "kelompok": "Jabatan",
    "kategori": "Jabatan fungsional tertentu",
    "urut": 1,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 74
   },
   {
    "kelompok": "Jabatan",
    "kategori": "Jabatan fungsional tertentu",
    "urut": 1,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 117
   },
   {
    "kelompok": "Jabatan",
    "kategori": "Jabatan pelaksana atau lainnya",
    "urut": 2,
    "periode": "Jan 2025",
    "sumber": "Data olah tendik Januari 2025",
    "jumlah": 674
   },
   {
    "kelompok": "Jabatan",
    "kategori": "Jabatan pelaksana atau lainnya",
    "urut": 2,
    "periode": "Des 2026",
    "sumber": "DUK Tendik Desember 2026",
    "jumlah": 642
   }
  ]
 },
 "prodi": [
  {
   "prodi": "Administrasi Perkantoran Digital",
   "jenjang": "D4",
   "fakultas": "FEB",
   "dosen": 7,
   "gb": 0,
   "lk": 1,
   "ja": 6
  },
  {
   "prodi": "Akuntansi Sektor Publik",
   "jenjang": "D4",
   "fakultas": "FEB",
   "dosen": 8,
   "gb": 0,
   "lk": 0,
   "ja": 8
  },
  {
   "prodi": "Desain Mode",
   "jenjang": "D4",
   "fakultas": "FT",
   "dosen": 8,
   "gb": 1,
   "lk": 1,
   "ja": 7
  },
  {
   "prodi": "Hubungan Masyarakat Dan Komunikasi Digital",
   "jenjang": "D4",
   "fakultas": "FISH",
   "dosen": 8,
   "gb": 0,
   "lk": 0,
   "ja": 6
  },
  {
   "prodi": "Kosmetik dan Perawatan Kecantikan",
   "jenjang": "D4",
   "fakultas": "FT",
   "dosen": 8,
   "gb": 1,
   "lk": 2,
   "ja": 6
  },
  {
   "prodi": "Manajemen Pelabuhan dan Logistik Maritim",
   "jenjang": "D4",
   "fakultas": "FT",
   "dosen": 11,
   "gb": 0,
   "lk": 0,
   "ja": 7
  },
  {
   "prodi": "Pemasaran Digital",
   "jenjang": "D4",
   "fakultas": "FEB",
   "dosen": 8,
   "gb": 0,
   "lk": 3,
   "ja": 8
  },
  {
   "prodi": "Seni Kuliner dan Pengelolaan Jasa Makanan",
   "jenjang": "D4",
   "fakultas": "FT",
   "dosen": 4,
   "gb": 0,
   "lk": 1,
   "ja": 3
  },
  {
   "prodi": "Teknologi Rekayasa Konstruksi Bangunan Gedung",
   "jenjang": "D4",
   "fakultas": "FT",
   "dosen": 7,
   "gb": 0,
   "lk": 0,
   "ja": 7
  },
  {
   "prodi": "Teknologi Rekayasa Manufaktur",
   "jenjang": "D4",
   "fakultas": "FT",
   "dosen": 10,
   "gb": 0,
   "lk": 4,
   "ja": 9
  },
  {
   "prodi": "Teknologi Rekayasa Otomasi",
   "jenjang": "D4",
   "fakultas": "FT",
   "dosen": 8,
   "gb": 0,
   "lk": 2,
   "ja": 8
  },
  {
   "prodi": "Usaha Perjalanan Wisata",
   "jenjang": "D4",
   "fakultas": "FISH",
   "dosen": 12,
   "gb": 0,
   "lk": 0,
   "ja": 11
  },
  {
   "prodi": "Pendidikan Profesi Guru",
   "jenjang": "Profesi",
   "fakultas": "SPs",
   "dosen": 5,
   "gb": 1,
   "lk": 2,
   "ja": 5
  },
  {
   "prodi": "Akuntansi",
   "jenjang": "S1",
   "fakultas": "FEB",
   "dosen": 12,
   "gb": 0,
   "lk": 2,
   "ja": 11
  },
  {
   "prodi": "Bimbingan Dan Konseling",
   "jenjang": "S1",
   "fakultas": "FIP",
   "dosen": 13,
   "gb": 0,
   "lk": 0,
   "ja": 9
  },
  {
   "prodi": "Biologi",
   "jenjang": "S1",
   "fakultas": "FMIPA",
   "dosen": 14,
   "gb": 3,
   "lk": 3,
   "ja": 14
  },
  {
   "prodi": "Bisnis Digital",
   "jenjang": "S1",
   "fakultas": "FEB",
   "dosen": 14,
   "gb": 0,
   "lk": 2,
   "ja": 13
  },
  {
   "prodi": "Ekonomi dan Keuangan Islam",
   "jenjang": "S1",
   "fakultas": "FEB",
   "dosen": 5,
   "gb": 0,
   "lk": 0,
   "ja": 3
  },
  {
   "prodi": "Fisika",
   "jenjang": "S1",
   "fakultas": "FMIPA",
   "dosen": 12,
   "gb": 3,
   "lk": 2,
   "ja": 10
  },
  {
   "prodi": "Geografi",
   "jenjang": "S1",
   "fakultas": "FISH",
   "dosen": 8,
   "gb": 1,
   "lk": 0,
   "ja": 8
  },
  {
   "prodi": "Ilmu Ekonomi",
   "jenjang": "S1",
   "fakultas": "FEB",
   "dosen": 5,
   "gb": 1,
   "lk": 0,
   "ja": 5
  },
  {
   "prodi": "Ilmu Hukum",
   "jenjang": "S1",
   "fakultas": "FISH",
   "dosen": 7,
   "gb": 1,
   "lk": 2,
   "ja": 6
  },
  {
   "prodi": "Ilmu Keolahragaan",
   "jenjang": "S1",
   "fakultas": "FIKK",
   "dosen": 16,
   "gb": 1,
   "lk": 3,
   "ja": 15
  },
  {
   "prodi": "Ilmu Komputer",
   "jenjang": "S1",
   "fakultas": "FMIPA",
   "dosen": 9,
   "gb": 0,
   "lk": 0,
   "ja": 8
  },
  {
   "prodi": "Ilmu Komunikasi",
   "jenjang": "S1",
   "fakultas": "FISH",
   "dosen": 16,
   "gb": 1,
   "lk": 4,
   "ja": 15
  },
  {
   "prodi": "Kepelatihan Kecabangan Olahraga",
   "jenjang": "S1",
   "fakultas": "FIKK",
   "dosen": 15,
   "gb": 0,
   "lk": 5,
   "ja": 15
  },
  {
   "prodi": "Kimia",
   "jenjang": "S1",
   "fakultas": "FMIPA",
   "dosen": 14,
   "gb": 2,
   "lk": 2,
   "ja": 8
  },
  {
   "prodi": "Manajemen",
   "jenjang": "S1",
   "fakultas": "FEB",
   "dosen": 19,
   "gb": 1,
   "lk": 0,
   "ja": 17
  },
  {
   "prodi": "Manajemen Pendidikan",
   "jenjang": "S1",
   "fakultas": "FIP",
   "dosen": 15,
   "gb": 2,
   "lk": 1,
   "ja": 9
  },
  {
   "prodi": "Matematika",
   "jenjang": "S1",
   "fakultas": "FMIPA",
   "dosen": 13,
   "gb": 0,
   "lk": 0,
   "ja": 8
  },
  {
   "prodi": "Olahraga Rekreasi",
   "jenjang": "S1",
   "fakultas": "FIKK",
   "dosen": 15,
   "gb": 3,
   "lk": 6,
   "ja": 13
  },
  {
   "prodi": "Pendidikan Administrasi Perkantoran",
   "jenjang": "S1",
   "fakultas": "FEB",
   "dosen": 11,
   "gb": 1,
   "lk": 2,
   "ja": 11
  },
  {
   "prodi": "Pendidikan Agama Islam",
   "jenjang": "S1",
   "fakultas": "FISH",
   "dosen": 17,
   "gb": 0,
   "lk": 3,
   "ja": 14
  },
  {
   "prodi": "Pendidikan Akuntansi",
   "jenjang": "S1",
   "fakultas": "FEB",
   "dosen": 8,
   "gb": 1,
   "lk": 0,
   "ja": 8
  },
  {
   "prodi": "Pendidikan Bahasa Arab",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 16,
   "gb": 0,
   "lk": 2,
   "ja": 11
  },
  {
   "prodi": "Pendidikan Bahasa Dan Sastra Indonesia",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 11,
   "gb": 0,
   "lk": 0,
   "ja": 10
  },
  {
   "prodi": "Pendidikan Bahasa Inggris",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 19,
   "gb": 1,
   "lk": 2,
   "ja": 15
  },
  {
   "prodi": "Pendidikan Bahasa Jepang",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 16,
   "gb": 0,
   "lk": 1,
   "ja": 15
  },
  {
   "prodi": "Pendidikan Bahasa Jerman",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 13,
   "gb": 0,
   "lk": 2,
   "ja": 13
  },
  {
   "prodi": "Pendidikan Bahasa Mandarin",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 10,
   "gb": 0,
   "lk": 0,
   "ja": 9
  },
  {
   "prodi": "Pendidikan Bahasa Perancis",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 10,
   "gb": 1,
   "lk": 0,
   "ja": 9
  },
  {
   "prodi": "Pendidikan Biologi",
   "jenjang": "S1",
   "fakultas": "FMIPA",
   "dosen": 13,
   "gb": 0,
   "lk": 2,
   "ja": 12
  },
  {
   "prodi": "Pendidikan Bisnis",
   "jenjang": "S1",
   "fakultas": "FEB",
   "dosen": 12,
   "gb": 1,
   "lk": 0,
   "ja": 12
  },
  {
   "prodi": "Pendidikan Ekonomi",
   "jenjang": "S1",
   "fakultas": "FEB",
   "dosen": 7,
   "gb": 0,
   "lk": 0,
   "ja": 7
  },
  {
   "prodi": "Pendidikan Fisika",
   "jenjang": "S1",
   "fakultas": "FMIPA",
   "dosen": 12,
   "gb": 1,
   "lk": 4,
   "ja": 11
  },
  {
   "prodi": "Pendidikan Geografi",
   "jenjang": "S1",
   "fakultas": "FISH",
   "dosen": 10,
   "gb": 1,
   "lk": 1,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Guru Pendidikan Anak Usia Dini",
   "jenjang": "S1",
   "fakultas": "FIP",
   "dosen": 14,
   "gb": 0,
   "lk": 1,
   "ja": 13
  },
  {
   "prodi": "Pendidikan Guru Sekolah Dasar",
   "jenjang": "S1",
   "fakultas": "FIP",
   "dosen": 35,
   "gb": 2,
   "lk": 1,
   "ja": 25
  },
  {
   "prodi": "Pendidikan IPS",
   "jenjang": "S1",
   "fakultas": "FISH",
   "dosen": 13,
   "gb": 2,
   "lk": 1,
   "ja": 11
  },
  {
   "prodi": "Pendidikan Jasmani, Kesehatan & Rekreasi",
   "jenjang": "S1",
   "fakultas": "FIKK",
   "dosen": 29,
   "gb": 1,
   "lk": 7,
   "ja": 27
  },
  {
   "prodi": "Pendidikan Kepelatihan Olahraga",
   "jenjang": "S1",
   "fakultas": "FIKK",
   "dosen": 18,
   "gb": 2,
   "lk": 4,
   "ja": 17
  },
  {
   "prodi": "Pendidikan Kesejahteraan Keluarga",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 13,
   "gb": 0,
   "lk": 1,
   "ja": 10
  },
  {
   "prodi": "Pendidikan Khusus",
   "jenjang": "S1",
   "fakultas": "FIP",
   "dosen": 16,
   "gb": 0,
   "lk": 5,
   "ja": 14
  },
  {
   "prodi": "Pendidikan Kimia",
   "jenjang": "S1",
   "fakultas": "FMIPA",
   "dosen": 18,
   "gb": 2,
   "lk": 1,
   "ja": 15
  },
  {
   "prodi": "Pendidikan Masyarakat",
   "jenjang": "S1",
   "fakultas": "FIP",
   "dosen": 11,
   "gb": 0,
   "lk": 1,
   "ja": 10
  },
  {
   "prodi": "Pendidikan Matematika",
   "jenjang": "S1",
   "fakultas": "FMIPA",
   "dosen": 17,
   "gb": 0,
   "lk": 3,
   "ja": 13
  },
  {
   "prodi": "Pendidikan Musik",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 18,
   "gb": 0,
   "lk": 2,
   "ja": 16
  },
  {
   "prodi": "Pendidikan Pancasila Dan Kewarganegaraan",
   "jenjang": "S1",
   "fakultas": "FISH",
   "dosen": 9,
   "gb": 2,
   "lk": 0,
   "ja": 7
  },
  {
   "prodi": "Pendidikan Sejarah",
   "jenjang": "S1",
   "fakultas": "FISH",
   "dosen": 11,
   "gb": 0,
   "lk": 0,
   "ja": 7
  },
  {
   "prodi": "Pendidikan Seni Rupa",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 16,
   "gb": 0,
   "lk": 0,
   "ja": 10
  },
  {
   "prodi": "Pendidikan Sosiologi",
   "jenjang": "S1",
   "fakultas": "FISH",
   "dosen": 14,
   "gb": 1,
   "lk": 1,
   "ja": 12
  },
  {
   "prodi": "Pendidikan Tari",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 13,
   "gb": 0,
   "lk": 0,
   "ja": 10
  },
  {
   "prodi": "Pendidikan Tata Boga",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 14,
   "gb": 0,
   "lk": 6,
   "ja": 10
  },
  {
   "prodi": "Pendidikan Tata Busana",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 9,
   "gb": 0,
   "lk": 3,
   "ja": 7
  },
  {
   "prodi": "Pendidikan Tata Rias",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 8,
   "gb": 0,
   "lk": 1,
   "ja": 6
  },
  {
   "prodi": "Pendidikan Teknik Bangunan",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 14,
   "gb": 1,
   "lk": 2,
   "ja": 12
  },
  {
   "prodi": "Pendidikan Teknik Elektro",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 13,
   "gb": 1,
   "lk": 1,
   "ja": 10
  },
  {
   "prodi": "Pendidikan Teknik Elektronika",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 18,
   "gb": 2,
   "lk": 3,
   "ja": 12
  },
  {
   "prodi": "Pendidikan Teknik Informatika dan Komputer",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 15,
   "gb": 0,
   "lk": 0,
   "ja": 10
  },
  {
   "prodi": "Pendidikan Teknik Mesin",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 20,
   "gb": 1,
   "lk": 5,
   "ja": 16
  },
  {
   "prodi": "Perpustakaan dan Sains Informasi",
   "jenjang": "S1",
   "fakultas": "FIP",
   "dosen": 9,
   "gb": 0,
   "lk": 0,
   "ja": 6
  },
  {
   "prodi": "Psikologi",
   "jenjang": "S1",
   "fakultas": "FPsi",
   "dosen": 39,
   "gb": 1,
   "lk": 1,
   "ja": 25
  },
  {
   "prodi": "Rekayasa Keselamatan Kebakaran",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 8,
   "gb": 0,
   "lk": 2,
   "ja": 6
  },
  {
   "prodi": "Sastra Indonesia",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 14,
   "gb": 0,
   "lk": 1,
   "ja": 13
  },
  {
   "prodi": "Sastra Inggris",
   "jenjang": "S1",
   "fakultas": "FBS",
   "dosen": 17,
   "gb": 0,
   "lk": 0,
   "ja": 14
  },
  {
   "prodi": "Sistem dan Teknologi Informasi",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 10,
   "gb": 0,
   "lk": 1,
   "ja": 7
  },
  {
   "prodi": "Sosiologi",
   "jenjang": "S1",
   "fakultas": "FISH",
   "dosen": 13,
   "gb": 1,
   "lk": 2,
   "ja": 10
  },
  {
   "prodi": "Statistika",
   "jenjang": "S1",
   "fakultas": "FMIPA",
   "dosen": 9,
   "gb": 1,
   "lk": 1,
   "ja": 5
  },
  {
   "prodi": "Teknik Mesin",
   "jenjang": "S1",
   "fakultas": "FT",
   "dosen": 7,
   "gb": 1,
   "lk": 3,
   "ja": 7
  },
  {
   "prodi": "Teknologi Pendidikan",
   "jenjang": "S1",
   "fakultas": "FIP",
   "dosen": 13,
   "gb": 0,
   "lk": 0,
   "ja": 9
  },
  {
   "prodi": "Akuntansi",
   "jenjang": "S2",
   "fakultas": "FEB",
   "dosen": 5,
   "gb": 1,
   "lk": 1,
   "ja": 5
  },
  {
   "prodi": "Bimbingan Konseling",
   "jenjang": "S2",
   "fakultas": "FIP",
   "dosen": 5,
   "gb": 1,
   "lk": 2,
   "ja": 5
  },
  {
   "prodi": "Ilmu Keolahragaan",
   "jenjang": "S2",
   "fakultas": "FIKK",
   "dosen": 5,
   "gb": 2,
   "lk": 3,
   "ja": 5
  },
  {
   "prodi": "Linguistik Terapan",
   "jenjang": "S2",
   "fakultas": "SPs",
   "dosen": 5,
   "gb": 2,
   "lk": 3,
   "ja": 5
  },
  {
   "prodi": "Manajemen",
   "jenjang": "S2",
   "fakultas": "FEB",
   "dosen": 5,
   "gb": 0,
   "lk": 1,
   "ja": 4
  },
  {
   "prodi": "Manajemen Lingkungan",
   "jenjang": "S2",
   "fakultas": "SPs",
   "dosen": 5,
   "gb": 2,
   "lk": 2,
   "ja": 5
  },
  {
   "prodi": "Manajemen Pendidikan",
   "jenjang": "S2",
   "fakultas": "FIP",
   "dosen": 8,
   "gb": 0,
   "lk": 3,
   "ja": 7
  },
  {
   "prodi": "Manajemen Pendidikan Tinggi",
   "jenjang": "S2",
   "fakultas": "SPs",
   "dosen": 5,
   "gb": 4,
   "lk": 0,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Anak Usia Dini",
   "jenjang": "S2",
   "fakultas": "FIP",
   "dosen": 7,
   "gb": 1,
   "lk": 1,
   "ja": 7
  },
  {
   "prodi": "Pendidikan Bahasa Arab",
   "jenjang": "S2",
   "fakultas": "FBS",
   "dosen": 6,
   "gb": 1,
   "lk": 3,
   "ja": 6
  },
  {
   "prodi": "Pendidikan Bahasa Indonesia",
   "jenjang": "S2",
   "fakultas": "FBS",
   "dosen": 6,
   "gb": 1,
   "lk": 2,
   "ja": 6
  },
  {
   "prodi": "Pendidikan Bahasa Inggris",
   "jenjang": "S2",
   "fakultas": "FBS",
   "dosen": 5,
   "gb": 2,
   "lk": 1,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Biologi",
   "jenjang": "S2",
   "fakultas": "FMIPA",
   "dosen": 5,
   "gb": 1,
   "lk": 4,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Dasar",
   "jenjang": "S2",
   "fakultas": "FIP",
   "dosen": 8,
   "gb": 2,
   "lk": 2,
   "ja": 7
  },
  {
   "prodi": "Pendidikan Ekonomi",
   "jenjang": "S2",
   "fakultas": "FEB",
   "dosen": 5,
   "gb": 4,
   "lk": 1,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Fisika",
   "jenjang": "S2",
   "fakultas": "FMIPA",
   "dosen": 5,
   "gb": 2,
   "lk": 3,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Geografi",
   "jenjang": "S2",
   "fakultas": "FISH",
   "dosen": 6,
   "gb": 2,
   "lk": 3,
   "ja": 6
  },
  {
   "prodi": "Pendidikan Jasmani",
   "jenjang": "S2",
   "fakultas": "FIKK",
   "dosen": 5,
   "gb": 1,
   "lk": 4,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Khusus",
   "jenjang": "S2",
   "fakultas": "FIP",
   "dosen": 5,
   "gb": 0,
   "lk": 3,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Kimia",
   "jenjang": "S2",
   "fakultas": "FMIPA",
   "dosen": 6,
   "gb": 3,
   "lk": 3,
   "ja": 6
  },
  {
   "prodi": "Pendidikan Lingkungan",
   "jenjang": "S2",
   "fakultas": "SPs",
   "dosen": 5,
   "gb": 2,
   "lk": 2,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Masyarakat",
   "jenjang": "S2",
   "fakultas": "FIP",
   "dosen": 6,
   "gb": 1,
   "lk": 5,
   "ja": 6
  },
  {
   "prodi": "Pendidikan Matematika",
   "jenjang": "S2",
   "fakultas": "FMIPA",
   "dosen": 7,
   "gb": 1,
   "lk": 3,
   "ja": 7
  },
  {
   "prodi": "Pendidikan Pancasila dan Kewarganegaraan",
   "jenjang": "S2",
   "fakultas": "FISH",
   "dosen": 5,
   "gb": 2,
   "lk": 2,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Sejarah",
   "jenjang": "S2",
   "fakultas": "FISH",
   "dosen": 5,
   "gb": 0,
   "lk": 5,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Seni",
   "jenjang": "S2",
   "fakultas": "FBS",
   "dosen": 6,
   "gb": 2,
   "lk": 2,
   "ja": 6
  },
  {
   "prodi": "Pendidikan Teknologi dan Kejuruan",
   "jenjang": "S2",
   "fakultas": "FT",
   "dosen": 7,
   "gb": 3,
   "lk": 1,
   "ja": 7
  },
  {
   "prodi": "Penelitian Dan Evaluasi Pendidikan",
   "jenjang": "S2",
   "fakultas": "SPs",
   "dosen": 5,
   "gb": 2,
   "lk": 2,
   "ja": 5
  },
  {
   "prodi": "Psikologi",
   "jenjang": "S2",
   "fakultas": "FPsi",
   "dosen": 7,
   "gb": 0,
   "lk": 6,
   "ja": 7
  },
  {
   "prodi": "Teknologi Pendidikan",
   "jenjang": "S2",
   "fakultas": "FIP",
   "dosen": 5,
   "gb": 1,
   "lk": 2,
   "ja": 5
  },
  {
   "prodi": "Ilmu Akuntansi",
   "jenjang": "S3",
   "fakultas": "FEB",
   "dosen": 5,
   "gb": 2,
   "lk": 3,
   "ja": 5
  },
  {
   "prodi": "Ilmu Manajemen",
   "jenjang": "S3",
   "fakultas": "FEB",
   "dosen": 5,
   "gb": 4,
   "lk": 1,
   "ja": 5
  },
  {
   "prodi": "Linguistik Terapan",
   "jenjang": "S3",
   "fakultas": "SPs",
   "dosen": 5,
   "gb": 4,
   "lk": 1,
   "ja": 5
  },
  {
   "prodi": "Manajemen Bisnis",
   "jenjang": "S3",
   "fakultas": "FEB",
   "dosen": 5,
   "gb": 3,
   "lk": 2,
   "ja": 5
  },
  {
   "prodi": "Manajemen Pendidikan",
   "jenjang": "S3",
   "fakultas": "FIP",
   "dosen": 6,
   "gb": 4,
   "lk": 1,
   "ja": 6
  },
  {
   "prodi": "Pendidikan Kependudukan dan Lingkungan Hidup",
   "jenjang": "S3",
   "fakultas": "SPs",
   "dosen": 6,
   "gb": 5,
   "lk": 0,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Anak Usia Dini",
   "jenjang": "S3",
   "fakultas": "FIP",
   "dosen": 5,
   "gb": 3,
   "lk": 2,
   "ja": 5
  },
  {
   "prodi": "Pendidikan Dasar",
   "jenjang": "S3",
   "fakultas": "FIP",
   "dosen": 6,
   "gb": 6,
   "lk": 0,
   "ja": 6
  },
  {
   "prodi": "Pendidikan Jasmani",
   "jenjang": "S3",
   "fakultas": "FIKK",
   "dosen": 7,
   "gb": 6,
   "lk": 0,
   "ja": 7
  },
  {
   "prodi": "Penelitian Dan Evaluasi Pendidikan",
   "jenjang": "S3",
   "fakultas": "SPs",
   "dosen": 5,
   "gb": 4,
   "lk": 1,
   "ja": 5
  },
  {
   "prodi": "Teknologi Pendidikan",
   "jenjang": "S3",
   "fakultas": "FIP",
   "dosen": 5,
   "gb": 2,
   "lk": 3,
   "ja": 5
  }
 ],
 "regenerasi": {
  "usia": [
   {
    "kelompok": "di bawah 35",
    "jumlah": 346
   },
   {
    "kelompok": "35–44",
    "jumlah": 324
   },
   {
    "kelompok": "45–54",
    "jumlah": 293
   },
   {
    "kelompok": "55–64",
    "jumlah": 223
   },
   {
    "kelompok": "65 ke atas",
    "jumlah": 45
   }
  ],
  "t_usia": [
   {
    "kelompok": "di bawah 30",
    "jumlah": 99
   },
   {
    "kelompok": "30–39",
    "jumlah": 252
   },
   {
    "kelompok": "40–49",
    "jumlah": 258
   },
   {
    "kelompok": "50–57",
    "jumlah": 146
   },
   {
    "kelompok": "58 ke atas",
    "jumlah": 4
   }
  ],
  "status": [
   {
    "status": "Dosen PNS",
    "jumlah": 1138
   },
   {
    "status": "Dosen PPPK",
    "jumlah": 81
   },
   {
    "status": "Dosen tetap PTNBH",
    "jumlah": 12
   }
  ],
  "pipeline": {
   "tp": 7,
   "cpns25": 1,
   "aa": 467,
   "l": 386,
   "l_s3": 142,
   "lk": 230,
   "lk_s3": 170,
   "gb": 141,
   "tb": 37,
   "s2_muda": 621
  },
  "t_jft_jenis": [
   {
    "jenis": "Arsiparis",
    "jumlah": 19
   },
   {
    "jenis": "Pranata Laboratorium Pendidikan",
    "jumlah": 18
   },
   {
    "jenis": "Pustakawan",
    "jumlah": 17
   },
   {
    "jenis": "Guru",
    "jumlah": 14
   },
   {
    "jenis": "Analis Pengelolaan Keuangan APBN",
    "jumlah": 10
   },
   {
    "jenis": "Pranata Komputer",
    "jumlah": 10
   },
   {
    "jenis": "Asisten Perpustakaan",
    "jumlah": 7
   },
   {
    "jenis": "Analis Sumber Daya Manusia Aparatur",
    "jumlah": 6
   }
  ]
 },
 "rencana": {
  "dosen": [
   {
    "kode": "D1",
    "program": "Penetapan jabatan akademik pertama",
    "sasaran": "7 dosen yang belum memiliki jabatan memperoleh jabatan akademik pertama; proporsi dosen yang memiliki jabatan akademik tetap di atas 95%",
    "kegiatan": "Inventarisasi berkas per fakultas, klinik pengusulan, penetapan sesuai kewenangan PTNBH, pemutakhiran SISTER dan PDDikti",
    "langkah": [
     "Inventarisasi berkas per fakultas",
     "Klinik pengusulan",
     "Penetapan sesuai kewenangan PTNBH",
     "Pemutakhiran SISTER dan PDDikti"
    ]
   },
   {
    "kode": "D2",
    "program": "Studi lanjut doktoral",
    "sasaran": "Sekitar 38 doktor baru per tahun selama 2027–2029",
    "kegiatan": "Pemetaan dosen S2, skema pendanaan SFD, BPPTNBH, dan donor lain, pemantauan studi setiap semester",
    "langkah": [
     "Pemetaan dosen S2",
     "Skema pendanaan SFD, BPPTNBH, dan donor lain",
     "Pemantauan studi setiap semester"
    ]
   },
   {
    "kode": "D3",
    "program": "Percepatan Guru Besar",
    "sasaran": "Sekitar 28 Guru Besar baru per tahun selama 2027–2029 dari 170 Lektor Kepala bergelar doktor",
    "kegiatan": "Tim pendamping per fakultas, mentoring Guru Besar–Lektor Kepala, klinik publikasi bereputasi",
    "langkah": [
     "Tim pendamping per fakultas",
     "Mentoring Guru Besar–Lektor Kepala",
     "Klinik publikasi bereputasi"
    ]
   },
   {
    "kode": "D4",
    "program": "Percepatan Lektor Kepala",
    "sasaran": "Sekitar 54 Lektor Kepala baru per tahun selama 2027–2029",
    "kegiatan": "Prioritas studi S3 bagi Lektor, pendampingan usulan bagi 142 Lektor bergelar doktor, hibah penelitian internal",
    "langkah": [
     "Prioritas studi S3 bagi Lektor",
     "Pendampingan usulan bagi 142 Lektor bergelar doktor",
     "Hibah penelitian internal"
    ]
   },
   {
    "kode": "D5",
    "program": "Kompetensi dan sertifikasi",
    "sasaran": "Sertifikasi kompetensi atau profesi dosen 24% (2026) sampai 30% (2029)",
    "kegiatan": "Pelatihan pedagogi, penelitian, dan kompetensi digital; pemetaan kebutuhan sertifikasi",
    "langkah": [
     "Pemetaan kebutuhan sertifikasi",
     "Pelatihan pedagogi, penelitian, dan kompetensi digital"
    ]
   },
   {
    "kode": "D6",
    "program": "Mobilitas, praktisi, dan rekognisi",
    "sasaran": "Tridarma di PT lain 30% (2026) sampai 45% (2029); dosen praktisi industri 12% sampai 20%",
    "kegiatan": "Penugasan dosen ke industri dan PT mitra, optimalisasi kerja sama, program visiting scholar",
    "langkah": [
     "Penugasan dosen ke industri dan PT mitra",
     "Optimalisasi kerja sama",
     "Program visiting scholar"
    ]
   },
   {
    "kode": "D7",
    "program": "Manajemen kinerja dan kesejahteraan",
    "sasaran": "Penilaian kinerja berbasis BKD dan remunerasi berbasis kinerja",
    "kegiatan": "BKD sebagai dasar penilaian kinerja, verifikasi beban lebih, sinkronisasi jabatan di SISTER",
    "langkah": [
     "BKD sebagai dasar penilaian kinerja",
     "Verifikasi beban lebih",
     "Sinkronisasi jabatan di SISTER"
    ]
   }
  ],
  "tendik": [
   {
    "kode": "T1",
    "program": "Peningkatan kualifikasi",
    "sasaran": "S1 52% dan S2 11% pada 2029; tambahan sekitar 29 tendik S2",
    "kegiatan": "Tugas belajar dan izin belajar, kerja sama program magister terapan",
    "langkah": [
     "Tugas belajar dan izin belajar",
     "Kerja sama program magister terapan"
    ]
   },
   {
    "kode": "T2",
    "program": "Sertifikasi kompetensi",
    "sasaran": "Tendik bersertifikat 61% (2026) sampai 64% (2029)",
    "kegiatan": "Skema sertifikasi teknologi informasi, keuangan, administrasi, kearsipan, dan laboratorium bersama LSP",
    "langkah": [
     "Skema sertifikasi teknologi informasi, keuangan, administrasi, kearsipan, dan laboratorium",
     "Pelaksanaan bersama LSP"
    ]
   },
   {
    "kode": "T3",
    "program": "Jabatan fungsional tertentu",
    "sasaran": "Menambah tendik pada jabatan fungsional tertentu dari 117 orang",
    "kegiatan": "Pemetaan jabatan pelaksana yang dapat dialihkan, uji kompetensi jabatan fungsional",
    "langkah": [
     "Pemetaan jabatan pelaksana yang dapat dialihkan",
     "Uji kompetensi jabatan fungsional"
    ]
   },
   {
    "kode": "T4",
    "program": "Regenerasi dan suksesi",
    "sasaran": "Pengganti tersedia bagi 52 tendik tetap yang pensiun sampai 2029",
    "kegiatan": "Daftar posisi kunci dan calon pengganti, rotasi dan magang jabatan, transfer pengetahuan",
    "langkah": [
     "Daftar posisi kunci dan calon pengganti",
     "Rotasi dan magang jabatan",
     "Transfer pengetahuan"
    ]
   },
   {
    "kode": "T5",
    "program": "Penataan beban kerja",
    "sasaran": "Penempatan tendik sesuai analisis beban kerja",
    "kegiatan": "Analisis jabatan dan beban kerja, peta jabatan, penilaian kinerja berbasis SKP",
    "langkah": [
     "Analisis jabatan dan beban kerja",
     "Peta jabatan",
     "Penilaian kinerja berbasis SKP"
    ]
   }
  ],
  "target": [
   {
    "kunci": "s3",
    "indikator": "Dosen tetap bergelar S3",
    "target": {
     "2026": 40,
     "2027": 41,
     "2028": 42,
     "2029": 43
    }
   },
   {
    "kunci": "gb",
    "indikator": "Guru Besar",
    "target": {
     "2026": 13,
     "2027": 14,
     "2028": 15,
     "2029": 16
    }
   },
   {
    "kunci": "lk",
    "indikator": "Lektor Kepala",
    "target": {
     "2026": 19,
     "2027": 20,
     "2028": 21,
     "2029": 22
    }
   },
   {
    "kunci": "sertifikasi",
    "indikator": "Dosen bersertifikat kompetensi/profesi",
    "target": {
     "2026": 24,
     "2027": 26,
     "2028": 28,
     "2029": 30
    }
   },
   {
    "kunci": "tridarma_pt_lain",
    "indikator": "Dosen bertridarma di PT lain",
    "target": {
     "2026": 30,
     "2027": 35,
     "2028": 40,
     "2029": 45
    }
   },
   {
    "kunci": "praktisi_industri",
    "indikator": "Dosen praktisi industri",
    "target": {
     "2026": 12,
     "2027": 14,
     "2028": 18,
     "2029": 20
    }
   },
   {
    "kunci": "praktisi_profesional",
    "indikator": "Dosen praktisi profesional",
    "target": {
     "2026": 9,
     "2027": 11,
     "2028": 13,
     "2029": 15
    }
   },
   {
    "kunci": "tendik_s1",
    "indikator": "Tendik berkualifikasi S1",
    "target": {
     "2026": 49,
     "2027": 50,
     "2028": 51,
     "2029": 52
    }
   },
   {
    "kunci": "tendik_s2",
    "indikator": "Tendik berkualifikasi S2",
    "target": {
     "2026": 8,
     "2027": 9,
     "2028": 10,
     "2029": 11
    }
   },
   {
    "kunci": "tendik_sertifikasi",
    "indikator": "Tendik bersertifikat kompetensi",
    "target": {
     "2026": 61,
     "2027": 62,
     "2028": 63,
     "2029": 64
    }
   }
  ],
  "rasio": {
   "2026": 28,
   "2027": 27,
   "2028": 26,
   "2029": 25
  }
 },
 "tatakelola": {
  "ppepp": [
   {
    "tahap": "Penetapan",
    "isi": "Renstra UNJ 2025–2029, Peraturan Rektor 11/2024 tentang Manajemen Kepegawaian, dan peraturan organisasi dan tata kerja."
   },
   {
    "tahap": "Pelaksanaan",
    "isi": "Rekrutmen, tugas belajar, pelatihan PEKERTI dan Applied Approach, pengusulan jabatan akademik, dan penempatan tendik."
   },
   {
    "tahap": "Evaluasi",
    "isi": "Pemantauan kualifikasi dan jabatan dari DUK, SISTER, dan PDDikti; analisis BKD setiap semester."
   },
   {
    "tahap": "Pengendalian",
    "isi": "Tinjauan capaian oleh pimpinan dan tindak lanjut program yang belum mencapai target."
   },
   {
    "tahap": "Peningkatan",
    "isi": "Pembaruan rencana dan kebijakan kepegawaian berdasarkan hasil evaluasi."
   }
  ],
  "fungsi": [
   {
    "fungsi": "Perencanaan",
    "isi": "Renstra dijabarkan ke RKAT, perjanjian kinerja, dan indikator kinerja unit. Kebutuhan pegawai direncanakan lima tahunan berdasarkan analisis jabatan dan usulan unit kerja.",
    "dasar": "Peraturan Rektor 11/2024 Pasal 8"
   },
   {
    "fungsi": "Pengorganisasian",
    "isi": "Tugas, fungsi, wewenang, hubungan koordinasi, dan garis komando setiap unit ditetapkan dalam peraturan organisasi dan tata kerja.",
    "dasar": "Peraturan Rektor 12/2025"
   },
   {
    "fungsi": "Penempatan personel",
    "isi": "Dosen ditempatkan melalui SK homebase dan tendik melalui SK penempatan; rotasi tendik dan mobilitas talenta berbasis sistem merit.",
    "dasar": "Peraturan Rektor 11/2024 Pasal 46 dan 60"
   },
   {
    "fungsi": "Pengarahan",
    "isi": "Pengelolaan kinerja didelegasikan berjenjang kepada pimpinan unit melalui dialog kinerja dan SOP layanan.",
    "dasar": "Peraturan Rektor 11/2024 Pasal 55–58"
   },
   {
    "fungsi": "Pengawasan",
    "isi": "BKD setiap semester, penilaian kinerja pegawai, Satuan Pengawas Internal, penjaminan mutu internal, dan Laporan Tahunan Rektor kepada MWA.",
    "dasar": "Peraturan Rektor 11/2024 Pasal 59; Statuta"
   }
  ],
  "dokumen": [
   {
    "nama": "Renstra UNJ 2025–2029",
    "jenis": "Perencanaan",
    "ket": "Disahkan Majelis Wali Amanat"
   },
   {
    "nama": "PP 31/2024 tentang PTNBH Universitas Negeri Jakarta",
    "jenis": "Statuta",
    "ket": "Landasan tata kelola PTNBH"
   },
   {
    "nama": "Peraturan Rektor 11/2024 tentang Manajemen Kepegawaian",
    "jenis": "Kepegawaian",
    "ket": "Perencanaan sampai pemberhentian pegawai"
   },
   {
    "nama": "Peraturan Rektor 12/2025 tentang Organisasi dan Tata Kerja",
    "jenis": "Organisasi",
    "ket": "Tugas, fungsi, dan wewenang unit"
   },
   {
    "nama": "Permendiktisaintek 52/2025",
    "jenis": "Karier dosen",
    "ket": "Profesi, karier, dan penghasilan dosen"
   },
   {
    "nama": "Kepmendiktisaintek 39/M/KEP/2026",
    "jenis": "Karier dosen",
    "ket": "Petunjuk teknis pengembangan profesi dan karier dosen"
   },
   {
    "nama": "Pedoman Pengangkatan Guru Besar",
    "jenis": "Karier dosen",
    "ket": "Persyaratan dan tata cara pengusulan"
   },
   {
    "nama": "SOP layanan SDM",
    "jenis": "Layanan",
    "ket": "sdm.unj.ac.id"
   }
  ],
  "sistem": [
   "SIPEG",
   "SIPERAN",
   "DASI",
   "e-SPPD",
   "SIRENA",
   "SAKU",
   "SIREMUNERASI",
   "Dashboard IKU",
   "PANTAU Apps",
   "SIMRISK",
   "SISTER",
   "PDDikti"
  ],
  "akuntabilitas": [
   {
    "label": "Predikat SAKIP",
    "nilai": "AA"
   },
   {
    "label": "Opini laporan keuangan",
    "nilai": "WTP"
   },
   {
    "label": "Fakultas berzona integritas",
    "nilai": "100%"
   }
  ]
 },
 "analisis": {
  "usia": [
   {
    "kelompok": "di bawah 35",
    "dosen": 346,
    "doktor": 11,
    "gb": 0,
    "lk": 4,
    "l": 36,
    "aa": 304,
    "tanpa": 2
   },
   {
    "kelompok": "35–44",
    "dosen": 324,
    "doktor": 98,
    "gb": 3,
    "lk": 28,
    "l": 157,
    "aa": 133,
    "tanpa": 3
   },
   {
    "kelompok": "45–54",
    "dosen": 293,
    "doktor": 173,
    "gb": 31,
    "lk": 110,
    "l": 125,
    "aa": 25,
    "tanpa": 2
   },
   {
    "kelompok": "55–64",
    "dosen": 223,
    "doktor": 145,
    "gb": 62,
    "lk": 88,
    "l": 68,
    "aa": 5,
    "tanpa": 0
   },
   {
    "kelompok": "65 ke atas",
    "dosen": 45,
    "doktor": 45,
    "gb": 45,
    "lk": 0,
    "l": 0,
    "aa": 0,
    "tanpa": 0
   }
  ],
  "s3_jabatan": {
   "gb": 141,
   "lk": 170,
   "l": 142,
   "aa": 17,
   "tanpa": 2
  },
  "jk": [
   {
    "jab": "gb",
    "p": 63,
    "l": 78
   },
   {
    "jab": "lk",
    "p": 106,
    "l": 124
   },
   {
    "jab": "l",
    "p": 223,
    "l": 163
   },
   {
    "jab": "aa",
    "p": 277,
    "l": 190
   },
   {
    "jab": "tanpa",
    "p": 4,
    "l": 3
   }
  ],
  "lama": [
   {
    "kelompok": "di bawah 2",
    "l_s3": 42,
    "lk_s3": 76
   },
   {
    "kelompok": "2–3",
    "l_s3": 39,
    "lk_s3": 36
   },
   {
    "kelompok": "4–5",
    "l_s3": 14,
    "lk_s3": 21
   },
   {
    "kelompok": "6–9",
    "l_s3": 21,
    "lk_s3": 9
   },
   {
    "kelompok": "10 ke atas",
    "l_s3": 25,
    "lk_s3": 28
   }
  ],
  "tmt": [
   {
    "tahun": 2018,
    "gb": 2,
    "lk": 4
   },
   {
    "tahun": 2019,
    "gb": 6,
    "lk": 5
   },
   {
    "tahun": 2020,
    "gb": 12,
    "lk": 2
   },
   {
    "tahun": 2021,
    "gb": 14,
    "lk": 6
   },
   {
    "tahun": 2022,
    "gb": 15,
    "lk": 17
   },
   {
    "tahun": 2023,
    "gb": 39,
    "lk": 37
   },
   {
    "tahun": 2024,
    "gb": 14,
    "lk": 44
   },
   {
    "tahun": 2025,
    "gb": 8,
    "lk": 36
   },
   {
    "tahun": 2026,
    "gb": 10,
    "lk": 30
   }
  ],
  "arus": {
   "cocok": 1208,
   "keluar": 18,
   "masuk": 11,
   "pindah": [
    {
     "dari": "tanpa",
     "ke": "aa",
     "n": 149
    },
    {
     "dari": "tanpa",
     "ke": "l",
     "n": 27
    },
    {
     "dari": "aa",
     "ke": "l",
     "n": 11
    },
    {
     "dari": "l",
     "ke": "lk",
     "n": 8
    },
    {
     "dari": "l",
     "ke": "aa",
     "n": 8
    },
    {
     "dari": "lk",
     "ke": "l",
     "n": 3
    },
    {
     "dari": "lk",
     "ke": "gb",
     "n": 2
    },
    {
     "dari": "lk",
     "ke": "aa",
     "n": 1
    },
    {
     "dari": "aa",
     "ke": "tanpa",
     "n": 1
    },
    {
     "dari": "lk",
     "ke": "tanpa",
     "n": 1
    }
   ],
   "s3_baru": 13,
   "s3_keluar": 7,
   "s3_masuk": 5,
   "s3_awal": 462,
   "s3_akhir": 472
  },
  "pensiun10": [
   {
    "tahun": 2026,
    "gb": 0,
    "lk": 3,
    "lain": 1,
    "tendik": 1
   },
   {
    "tahun": 2027,
    "gb": 6,
    "lk": 8,
    "lain": 4,
    "tendik": 22
   },
   {
    "tahun": 2028,
    "gb": 11,
    "lk": 13,
    "lain": 3,
    "tendik": 15
   },
   {
    "tahun": 2029,
    "gb": 10,
    "lk": 12,
    "lain": 9,
    "tendik": 14
   },
   {
    "tahun": 2030,
    "gb": 9,
    "lk": 13,
    "lain": 9,
    "tendik": 17
   },
   {
    "tahun": 2031,
    "gb": 9,
    "lk": 6,
    "lain": 11,
    "tendik": 18
   },
   {
    "tahun": 2032,
    "gb": 8,
    "lk": 9,
    "lain": 4,
    "tendik": 13
   },
   {
    "tahun": 2033,
    "gb": 8,
    "lk": 8,
    "lain": 7,
    "tendik": 21
   },
   {
    "tahun": 2034,
    "gb": 10,
    "lk": 3,
    "lain": 3,
    "tendik": 26
   },
   {
    "tahun": 2035,
    "gb": 3,
    "lk": 7,
    "lain": 6,
    "tendik": 20
   },
   {
    "tahun": 2036,
    "gb": 10,
    "lk": 7,
    "lain": 18,
    "tendik": 23
   }
  ],
  "fakultas": [
   {
    "kode": "FT",
    "dosen": 209,
    "doktor": 58,
    "gblk": 51,
    "gap_s3": -47,
    "gap_gblk": -12,
    "s3_29": 50,
    "gblk_29": 36,
    "muda": 34.0,
    "calon_s3": 112,
    "tb": 4,
    "calon_gb": 18,
    "siap_gb": 8,
    "calon_lk": 23,
    "siap_lk": 19,
    "a_s3": 21,
    "a_gb": 10,
    "a_lk": 27
   },
   {
    "kode": "FBS",
    "dosen": 192,
    "doktor": 53,
    "gblk": 30,
    "gap_s3": -43,
    "gap_gblk": -28,
    "s3_29": 45,
    "gblk_29": 22,
    "muda": 29.2,
    "calon_s3": 107,
    "tb": 9,
    "calon_gb": 13,
    "siap_gb": 8,
    "calon_lk": 25,
    "siap_lk": 20,
    "a_s3": 20,
    "a_gb": 7,
    "a_lk": 29
   },
   {
    "kode": "FIP",
    "dosen": 188,
    "doktor": 85,
    "gblk": 60,
    "gap_s3": -9,
    "gap_gblk": 3,
    "s3_29": 73,
    "gblk_29": 49,
    "muda": 30.9,
    "calon_s3": 90,
    "tb": 2,
    "calon_gb": 23,
    "siap_gb": 13,
    "calon_lk": 25,
    "siap_lk": 12,
    "a_s3": 16,
    "a_gb": 13,
    "a_lk": 29
   },
   {
    "kode": "FISH",
    "dosen": 151,
    "doktor": 55,
    "gblk": 38,
    "gap_s3": -21,
    "gap_gblk": -8,
    "s3_29": 51,
    "gblk_29": 35,
    "muda": 23.8,
    "calon_s3": 80,
    "tb": 6,
    "calon_gb": 19,
    "siap_gb": 10,
    "calon_lk": 19,
    "siap_lk": 11,
    "a_s3": 15,
    "a_gb": 11,
    "a_lk": 22
   },
   {
    "kode": "FMIPA",
    "dosen": 149,
    "doktor": 60,
    "gblk": 50,
    "gap_s3": -15,
    "gap_gblk": 5,
    "s3_29": 56,
    "gblk_29": 44,
    "muda": 27.5,
    "calon_s3": 76,
    "tb": 7,
    "calon_gb": 19,
    "siap_gb": 6,
    "calon_lk": 17,
    "siap_lk": 11,
    "a_s3": 14,
    "a_gb": 11,
    "a_lk": 20
   },
   {
    "kode": "FEB",
    "dosen": 145,
    "doktor": 53,
    "gblk": 43,
    "gap_s3": -20,
    "gap_gblk": -1,
    "s3_29": 50,
    "gblk_29": 39,
    "muda": 32.4,
    "calon_s3": 84,
    "tb": 6,
    "calon_gb": 17,
    "siap_gb": 11,
    "calon_lk": 15,
    "siap_lk": 13,
    "a_s3": 15,
    "a_gb": 10,
    "a_lk": 18
   },
   {
    "kode": "FIKK",
    "dosen": 112,
    "doktor": 58,
    "gblk": 51,
    "gap_s3": 2,
    "gap_gblk": 17,
    "s3_29": 50,
    "gblk_29": 44,
    "muda": 17.9,
    "calon_s3": 40,
    "tb": 0,
    "calon_gb": 22,
    "siap_gb": 9,
    "calon_lk": 11,
    "siap_lk": 6,
    "a_s3": 7,
    "a_gb": 12,
    "a_lk": 13
   },
   {
    "kode": "FPsi",
    "dosen": 46,
    "doktor": 11,
    "gblk": 11,
    "gap_s3": -12,
    "gap_gblk": -3,
    "s3_29": 11,
    "gblk_29": 11,
    "muda": 37.0,
    "calon_s3": 34,
    "tb": 2,
    "calon_gb": 9,
    "siap_gb": 4,
    "calon_lk": 0,
    "siap_lk": 0,
    "a_s3": 6,
    "a_gb": 5,
    "a_lk": 0
   },
   {
    "kode": "SPs",
    "dosen": 39,
    "doktor": 39,
    "gblk": 37,
    "gap_s3": 19,
    "gap_gblk": 25,
    "s3_29": 30,
    "gblk_29": 28,
    "muda": 0.0,
    "calon_s3": 0,
    "tb": 0,
    "calon_gb": 8,
    "siap_gb": 6,
    "calon_lk": 2,
    "siap_lk": 2,
    "a_s3": 0,
    "a_gb": 4,
    "a_lk": 2
   }
  ],
  "calon": [
   {
    "l": "Doktor baru",
    "butuh": 114,
    "siap": 36,
    "calon": 623
   },
   {
    "l": "Guru Besar baru",
    "butuh": 83,
    "siap": 75,
    "calon": 148
   },
   {
    "l": "Lektor Kepala baru",
    "butuh": 160,
    "siap": 94,
    "calon": 137
   }
  ],
  "laju": {
   "lk": 37,
   "gb": 11,
   "s3": 12
  },
  "tb_non": 36,
  "prodi29": [
   {
    "jenjang": "S3",
    "prodi": "Teknologi Pendidikan",
    "kini": 5,
    "nanti": 1,
    "gb": 4,
    "gb29": 0
   },
   {
    "jenjang": "S2",
    "prodi": "Manajemen Lingkungan",
    "kini": 5,
    "nanti": 2,
    "gb": 2,
    "gb29": 0
   },
   {
    "jenjang": "S2",
    "prodi": "Penelitian Dan Evaluasi Pendidikan",
    "kini": 3,
    "nanti": 3,
    "gb": 2,
    "gb29": 2
   },
   {
    "jenjang": "S3",
    "prodi": "Pendidikan Anak Usia Dini",
    "kini": 4,
    "nanti": 3,
    "gb": 2,
    "gb29": 2
   },
   {
    "jenjang": "S2",
    "prodi": "Pendidikan Lingkungan",
    "kini": 4,
    "nanti": 3,
    "gb": 2,
    "gb29": 2
   },
   {
    "jenjang": "S3",
    "prodi": "Linguistik Terapan",
    "kini": 5,
    "nanti": 3,
    "gb": 4,
    "gb29": 2
   },
   {
    "jenjang": "S2",
    "prodi": "Linguistik Terapan",
    "kini": 4,
    "nanti": 4,
    "gb": 2,
    "gb29": 2
   },
   {
    "jenjang": "S2",
    "prodi": "Pendidikan Sejarah",
    "kini": 4,
    "nanti": 4,
    "gb": 0,
    "gb29": 0
   },
   {
    "jenjang": "S2",
    "prodi": "Bimbingan Konseling",
    "kini": 5,
    "nanti": 4,
    "gb": 1,
    "gb29": 1
   },
   {
    "jenjang": "S3",
    "prodi": "Ilmu Manajemen",
    "kini": 5,
    "nanti": 4,
    "gb": 4,
    "gb29": 3
   },
   {
    "jenjang": "S3",
    "prodi": "Manajemen Pendidikan",
    "kini": 5,
    "nanti": 4,
    "gb": 4,
    "gb29": 4
   },
   {
    "jenjang": "S2",
    "prodi": "Pendidikan Bahasa Inggris",
    "kini": 5,
    "nanti": 4,
    "gb": 2,
    "gb29": 1
   },
   {
    "jenjang": "S3",
    "prodi": "Pendidikan Dasar",
    "kini": 5,
    "nanti": 4,
    "gb": 5,
    "gb29": 4
   },
   {
    "jenjang": "S2",
    "prodi": "Pendidikan Fisika",
    "kini": 5,
    "nanti": 4,
    "gb": 2,
    "gb29": 1
   },
   {
    "jenjang": "S3",
    "prodi": "Pendidikan Kependudukan dan Lingkungan Hidup",
    "kini": 5,
    "nanti": 4,
    "gb": 5,
    "gb29": 4
   },
   {
    "jenjang": "S2",
    "prodi": "Pendidikan Seni",
    "kini": 5,
    "nanti": 4,
    "gb": 2,
    "gb29": 2
   },
   {
    "jenjang": "S3",
    "prodi": "Penelitian Dan Evaluasi Pendidikan",
    "kini": 5,
    "nanti": 4,
    "gb": 4,
    "gb29": 4
   },
   {
    "jenjang": "S1",
    "prodi": "Ilmu Hukum",
    "kini": 6,
    "nanti": 4,
    "gb": 1,
    "gb29": 0
   },
   {
    "jenjang": "D4",
    "prodi": "Seni Kuliner dan Pengelolaan Jasa Makanan",
    "kini": 7,
    "nanti": 4,
    "gb": 0,
    "gb29": 0
   }
  ],
  "doktor29": [
   {
    "jenjang": "S3",
    "prodi": "Teknologi Pendidikan",
    "kini": 5,
    "nanti": 1,
    "gb": 4,
    "gb29": 0
   },
   {
    "jenjang": "S3",
    "prodi": "Pendidikan Anak Usia Dini",
    "kini": 4,
    "nanti": 3,
    "gb": 2,
    "gb29": 2
   },
   {
    "jenjang": "S3",
    "prodi": "Linguistik Terapan",
    "kini": 5,
    "nanti": 3,
    "gb": 4,
    "gb29": 2
   },
   {
    "jenjang": "S3",
    "prodi": "Ilmu Manajemen",
    "kini": 5,
    "nanti": 4,
    "gb": 4,
    "gb29": 3
   },
   {
    "jenjang": "S3",
    "prodi": "Manajemen Pendidikan",
    "kini": 5,
    "nanti": 4,
    "gb": 4,
    "gb29": 4
   },
   {
    "jenjang": "S3",
    "prodi": "Pendidikan Dasar",
    "kini": 5,
    "nanti": 4,
    "gb": 5,
    "gb29": 4
   },
   {
    "jenjang": "S3",
    "prodi": "Pendidikan Kependudukan dan Lingkungan Hidup",
    "kini": 5,
    "nanti": 4,
    "gb": 5,
    "gb29": 4
   },
   {
    "jenjang": "S3",
    "prodi": "Penelitian Dan Evaluasi Pendidikan",
    "kini": 5,
    "nanti": 4,
    "gb": 4,
    "gb29": 4
   },
   {
    "jenjang": "S3",
    "prodi": "Ilmu Akuntansi",
    "kini": 5,
    "nanti": 5,
    "gb": 2,
    "gb29": 2
   },
   {
    "jenjang": "S3",
    "prodi": "Manajemen Bisnis",
    "kini": 5,
    "nanti": 5,
    "gb": 3,
    "gb29": 3
   },
   {
    "jenjang": "S3",
    "prodi": "Pendidikan Jasmani",
    "kini": 6,
    "nanti": 5,
    "gb": 5,
    "gb29": 4
   }
  ],
  "n_prodi_duk": 120,
  "tendik29": {
   "n": 759,
   "pensiun": 52,
   "s1": 369,
   "s2": 55,
   "pens_s1": 15,
   "pens_s2": 6,
   "pens_jft": 15,
   "jft": 117
  }
 }
};
