/**
 * KONFIGURASI BISNIS TERPUSAT
 * ============================
 * Semua informasi bisnis hidup di file ini. Untuk mengganti data,
 * cukup ubah di sini — tidak perlu menyentuh komponen.
 *
 * STATUS menandai tingkat kepastian data:
 *   'terverifikasi' = diambil langsung dari sumber resmi brand
 *                     (website canva / instagram @senja_sewamobilbandung)
 *   'riset'         = dari data riset marketing, PERLU dikonfirmasi
 *   'placeholder'   = belum diketahui, WAJIB diganti sebelum publikasi
 *
 * Prinsip: TIDAK mengarang nomor, alamat, testimoni, deposit,
 * maupun ketentuan sewa yang belum dikonfirmasi.
 */

export const SITE = {
  nama: 'Senja Rental Mobil',
  namaPendek: 'Senja',
  namaLegal: 'PT Langit Senja Travellindo',
  tagline: 'Nyaman Berkendara Tanpa Drama',

  whatsapp: {
    nomor: '62895340400890',        // STATUS: terverifikasi (website resmi)
    tampil: '0895-3404-00890',
  },

  instagram: {
    handle: '@senja_sewamobilbandung',
    url: 'https://www.instagram.com/senja_sewamobilbandung/',  // terverifikasi
  },

  google: {
    rating: '5,0',
    jumlahUlasan: 306,              // STATUS: riset — konfirmasi angka terkini
    // URL ulasan Google belum diperoleh. Ganti dengan URL Maps yang sebenarnya.
    url: 'https://www.google.com/maps/search/?api=1&query=Senja+Rental+Mobil+Bandung',
    urlStatus: 'placeholder',
  },

  alamat: {
    teks: 'Apartemen Greko, Jl. Malabar, Kec. Lengkong, Kota Bandung, Jawa Barat',
    status: 'riset',                // dari direktori bisnis pihak ketiga
    mapsQuery: 'Apartemen Greko, Malabar, Lengkong, Kota Bandung',
  },

  /**
   * URL publik website.
   * ⚠️ PLACEHOLDER — ganti dengan domain asli sebelum deploy.
   * Dipakai untuk canonical URL, Open Graph, dan structured data.
   */
  url: {
    alamat: 'https://contoh-senja-rental.vercel.app',
    status: 'placeholder',
  },

  /**
   * Kata kunci lokal yang dituju.
   * Dipakai secara natural di konten, judul, dan meta — bukan keyword stuffing.
   */
  kataKunciLokal: ['rental mobil Bandung', 'sewa mobil Bandung'],

  berdiri: 2023,                    // STATUS: riset (profil Glints)

  jamOperasional: {
    teks: 'Layanan pemesanan 24 jam',
    status: 'terverifikasi',        // "Sistem Sewa 24 Jam" — bio Instagram
  },
};

/** Poin kepercayaan yang TERVERIFIKASI dari materi brand sendiri. */
export const KEYAKINAN = [
  { judul: 'Tanpa Survei', detail: 'Proses cepat tanpa survei ke rumah.', status: 'terverifikasi' },
  { judul: 'Tanpa Deposit', detail: 'Tidak ada jaminan yang memberatkan.', status: 'terverifikasi' },
  { judul: 'Sistem Sewa 24 Jam', detail: 'Fleksibel menyesuaikan jadwal Anda.', status: 'terverifikasi' },
  { judul: 'Berpengalaman', detail: 'Ribuan tamu telah terlayani.', status: 'terverifikasi' },
];

/** Titik penjemputan — dari posting Instagram 22 Mei 2026. */
/**
 * Titik penjemputan.
 * Sumber: poster resmi "FIND US — OUR LOCATION" + post Instagram 22 Mei 2026.
 *
 * CATATAN: Alam Asri Residence berada di KOTA CIMAHI, bukan Bandung.
 * Ini pernah keliru tertulis tanpa kota — dikoreksi dari poster resmi.
 */
export const LOKASI = [
  { nama: 'Gateway Pasteur', kota: 'Kota Bandung', keterangan: 'Kawasan Pasteur', status: 'terverifikasi' },
  { nama: 'Alam Asri Residence', kota: 'Kota Cimahi', keterangan: 'No 32A', status: 'terverifikasi' },
  { nama: 'Apartemen Greko', kota: 'Kota Bandung', keterangan: 'Malabar, Lengkong', status: 'terverifikasi' },
  { nama: 'Piset Square', kota: 'Kota Bandung', keterangan: 'Bandung', status: 'terverifikasi' },
];

/**
 * PAKET HARGA — dari data riset marketing.
 * ⚠️ PERLU KONFIRMASI: poster tarif resmi brand memakai satuan "1 Hari"
 * dengan harga terendah Rp299.000. Angka di bawah mengikuti brief.
 */
export const PAKET = [
  {
    id: 'harian',
    nama: 'Harian',
    harga: 'Mulai Rp200.000',
    satuan: '/ 12 jam',
    status: 'riset',
    detail: [
      'Durasi 12 jam atau 24 jam',
      'Lepas kunci atau dengan supir',
      'Pilihan titik penjemputan',
    ],
    catatan: 'Harga spesifik menyesuaikan tipe unit dan dikonfirmasi admin.',
  },
  {
    id: 'mingguan',
    nama: 'Mingguan',
    harga: 'Hubungi Kami',
    satuan: 'untuk penawaran',
    status: 'riset',
    detail: [
      'Tarif lebih hemat dari harian',
      'Cocok untuk perjalanan dinas',
      'Fleksibel menyesuaikan durasi',
    ],
    catatan: 'Penawaran disesuaikan kebutuhan dan tipe unit.',
    unggulan: true,
  },
  {
    id: 'bulanan',
    nama: 'Bulanan',
    harga: 'Mulai Rp3.800.000',
    satuan: '/ bulan',
    status: 'riset',
    detail: [
      'Untuk kebutuhan jangka panjang',
      'Biaya lebih efisien per bulan',
      'Kontrak fleksibel',
    ],
    catatan: 'Harga spesifik menyesuaikan tipe unit dan masa sewa.',
  },
];

/**
 * PERSYARATAN — SEBAGIAN BESAR PLACEHOLDER.
 * Kebutuhan dokumen perorangan vs perusahaan BELUM dikonfirmasi.
 * Jangan mengarang ketentuan deposit/pengembalian.
 */
export const PERSYARATAN = {
  catatan:
    'Bagian ini adalah struktur informasi yang siap diisi. Rincian persyaratan '
    + 'belum dikonfirmasi ke pemilik bisnis dan akan diperbarui setelah mendapat data resmi.',

  perorangan: {
    judul: 'Perorangan',
    status: 'placeholder',
    butuhKonfirmasi: [
      'Jenis identitas yang diterima (KTP / SIM / Paspor)',
      'Minimal masa berlaku dokumen',
      'Apakah perlu NPWP atau bukti alamat',
      'Simpanan / deposit (materi brand menyebut "tanpa deposit")',
      'Batas usia penyewa',
    ],
  },

  perusahaan: {
    judul: 'Perusahaan',
    status: 'placeholder',
    butuhKonfirmasi: [
      'Dokumen legalitas perusahaan',
      'Surat kuasa / penunjukan pengguna',
      'Skema pembayaran (termin / penuh)',
      'Kontrak sewa dan masa berlaku',
    ],
  },

  pembayaran: {
    judul: 'Pembayaran & Pengembalian',
    status: 'placeholder',
    butuhKonfirmasi: [
      'Metode pembayaran yang diterima',
      'Kebijakan uang muka',
      'Ketentuan pengembalian unit',
      'Denda keterlambatan',
      'Biaya tambahan (tol, parkir, BBM)',
    ],
  },
};

/** FAQ — hanya berisi hal yang bisa dijawab dari sumber terverifikasi. */
export const FAQ = [
  {
    tanya: 'Apakah perlu deposit atau survei?',
    jawab:
      'Tidak. Berdasarkan informasi resmi kami, proses sewa berjalan tanpa survei dan tanpa '
      + 'deposit, sehingga lebih cepat dan tidak memberatkan.',
    status: 'terverifikasi',
  },
  {
    tanya: 'Kapan layanan pemesanan tersedia?',
    jawab:
      'Sistem sewa kami berjalan 24 jam. Anda dapat menghubungi admin kapan pun untuk '
      + 'menanyakan ketersediaan unit.',
    status: 'terverifikasi',
  },
  {
    tanya: 'Di mana saja titik penjemputan unit?',
    jawab:
      'Saat ini kami hadir di empat titik: Gateway Pasteur, Alam Asri, Apartemen Greko, '
      + 'dan Piset Square. Untuk alamat lain, silakan konfirmasi ke admin.',
    status: 'terverifikasi',
  },
  {
    tanya: 'Apakah tersedia paket dengan supir?',
    jawab:
      'Ya. Selain lepas kunci, kami juga menyediakan pilihan sewa dengan supir. Detail '
      + 'biaya dan ketentuannya akan diinformasikan oleh admin.',
    status: 'terverifikasi',
  },
  {
    tanya: 'Apakah pemesanan di website ini langsung terkonfirmasi?',
    jawab:
      'Belum. Form di website ini adalah inquiry atau permintaan penawaran. Pemesanan '
      + 'akan dikonfirmasi oleh admin melalui WhatsApp setelah ketersediaan unit diperiksa.',
    status: 'terverifikasi',
  },
  {
    tanya: 'Berapa harga sewa untuk masing-masing unit?',
    jawab:
      'Harga mengikuti paket durasi yang tersedia, dengan tarif mulai Rp200.000 per 12 jam. '
      + 'Harga per unit akan dikonfirmasi admin sesuai tipe kendaraan dan lama sewa.',
    status: 'riset',
  },
];

