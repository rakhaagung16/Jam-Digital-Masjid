/* ============================================================================
   PENGATURAN KONTEN JAM DIGITAL MASJID - VERSI 1 (config_masjid_-_v1.js)
   ============================================================================
   File ini khusus untuk data yang tampil & dibaca jamaah di layar, agar pengurus
   masjid mudah mengeditnya lewat Notepad tanpa menyentuh file HTML utama.

   Petunjuk singkat saat mengedit di Notepad:
   - Jangan hapus tanda kutip ("..."), koma (,), kurung siku ([...]), atau kurung
     kurawal ({...}).
   - Simpan file dengan encoding UTF-8.
   - Setelah menyimpan file ini, cukup refresh (F5) halaman Jam Digital Masjid.
   ============================================================================ */

window.MASJID_KONTEN = {

  /* --------------------------------------------------------------------------
     1. LAPORAN KEUANGAN & QRIS
     -------------------------------------------------------------------------- */
  keuangan: {
    judul: "Laporan Keuangan Mingguan",
    pendapatanInfaqMingguIni: "Rp 4.500.000",
    pengeluaranMingguIni: "Rp 1.250.000",
    totalSaldoKas: "Rp 75.200.000",
    sisaSaldoOperasional: "Rp 68.150.000",
    kodeBank: "BSI",
    nomorRekening: "7123456789",
    atasNamaRekening: "a.n. DKM Masjid Al-Ikhlas",
    gambarQris: "assets/qris.png",
    teksBawahQris: "Scan untuk Infaq"
  },

  /* --------------------------------------------------------------------------
     2. DOKUMENTASI KEGIATAN (GALERI FOTO)
     -------------------------------------------------------------------------- */
  dokumentasiKegiatan: [
    { foto: "assets/kegiatan-1.jpg", keterangan: "Kajian Bulanan - Nov 2026" },
    { foto: "assets/kegiatan-2.jpg", keterangan: "Kajian Subuh Berjamaah - Nov 2026" },
    { foto: "assets/kegiatan-3.jpg", keterangan: "Pengajian Ibu-Ibu Majelis Taklim" },
    { foto: "assets/kegiatan-4.jpg", keterangan: "TPA & Tahfidz Anak - Nov 2026" }
  ],

  /* --------------------------------------------------------------------------
     3. KEGIATAN MENDATANG (AGENDA BULANAN)
     -------------------------------------------------------------------------- */
  kegiatanMendatang: {
    judul: "Agenda Mendatang",
    daftarBulan: [
      {
        periode: "2026-11",
        namaBulan: "November 2026",
        kegiatan: [
          "1. Kajian Subuh: 22/11, 05:00",
          "2. TPA Anak: 24/11, 16:00",
          "3. Gotong Royong: 26/11, 07:00"
        ]
      },
      {
        periode: "2026-12",
        namaBulan: "Desember 2026",
        kegiatan: [
          "1. Kajian Ba'da Magrib: 03/12, 18:15",
          "2. Santunan Yatim: 12/12, 09:00",
          "3. Kerja Bakti Akhir Tahun: 27/12, 07:00"
        ]
      },
      {
        periode: "2027-01",
        namaBulan: "Januari 2027",
        kegiatan: [
          "1. Pengajian Awal Tahun: 03/01, 08:00"
        ]
      }
    ]
  },

  /* --------------------------------------------------------------------------
     4. IMAM DAN KHATIB (RAMADAN / TARAWIH & SALAT IDULFITRI)
     -------------------------------------------------------------------------- */
  imamDanKhatib: {
    aktif: true,
    tanggalMalam1Tarawih: "",         // Format YYYY-MM-DD (kosongkan jika otomatis ikut kalender Hijriah)
    tanggalSalatIdulfitri: "",        // Format YYYY-MM-DD (kosongkan jika otomatis ikut kalender Hijriah)
    teksBelumTerisi: "Menunggu Konfirmasi",

    // Urutan per malam (baris 1 = Malam ke-1, baris 2 = Malam ke-2, dst.)
    jadwalMalam: [
      { imam: "Ust. Ahmad Fauzi", khatib: "Ust. Ridwan Hakim", tema: "Menyambut Ramadan dengan Hati Bersih" },
      { imam: "Ust. Hasan Basri", khatib: "Dr. H. Salim", tema: "Keutamaan Salat Tarawih Berjamaah" },
      { imam: "H. Lukman Hakim", khatib: "Ust. Arif Rahman", tema: "Puasa sebagai Madrasah Takwa" }
    ],

    // Jadwal khusus hari Salat Idulfitri
    salatIdulfitri: {
      imam: "",
      khatib: "",
      tema: ""
    }
  },

  /* --------------------------------------------------------------------------
     5. INFORMASI DI RUNNING TEXT (PENGUMUMAN BERJALAN DI BAWAH)
     -------------------------------------------------------------------------- */
  runningText: [
    "Luruskan dan rapatkan saf sebelum salat dimulai",
    "Mohon nonaktifkan ponsel selama salat berjalan",
    "Kajian rutin ba'da Magrib setiap Kamis malam",
    "Infaq dan sedekah dapat disalurkan melalui kotak amal atau pengurus masjid"
  ]

};
