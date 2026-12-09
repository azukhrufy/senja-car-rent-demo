/**
 * DATA ARMADA — ILLUSTRASI DEMO
 * =============================
 * ⚠️ PENTING: kendaraan di bawah adalah DATA ILUSTRASI untuk keperluan demo
 * website. BUKAN inventaris aktual yang telah dikonfirmasi milik Senja.
 *
 * Harga TIDAK dikarang per unit. Yang ditampilkan adalah paket durasi resmi
 * (harian / mingguan / bulanan) — harga spesifik per unit dikonfirmasi admin.
 *
 * Sumber kendaraan: daftar pada brief (Honda Brio, Toyota Avanza,
 * Mitsubishi Xpander, Toyota Innova Zenix, Toyota Fortuner).
 */

export const KATEGORI = ['Semua', 'City Car', 'MPV', 'Family Car', 'SUV', 'Premium Car'];

export const ARMADA = [
  {
    id: 'brio',
    nama: 'Honda Brio',
    kategori: 'City Car',
    kapasitas: '4-5 Penumpang',
    transmisi: 'Automatic',
    bagasi: '2 kursi belakang dapat dilipat',
    art: 'citycar',
    unggulan: false,
    sorotan: ['Lincah untuk dalam kota', 'Irit bahan bakar', 'Mudah parkir'],
  },
  {
    id: 'avanza',
    nama: 'Toyota Avanza',
    kategori: 'MPV',
    kapasitas: '7 Penumpang',
    transmisi: 'Automatic / Manual',
    bagasi: 'Cukup untuk koper keluarga',
    art: 'mpv',
    unggulan: true,
    sorotan: ['Paling banyak dipilih', 'Cocok untuk keluarga', 'Nyaman untuk perjalanan jauh'],
  },
  {
    id: 'xpander',
    nama: 'Mitsubishi Xpander',
    kategori: 'Family Car',
    kapasitas: '7 Penumpang',
    transmisi: 'Automatic',
    bagasi: 'Ruang bagasi lega',
    art: 'family',
    unggulan: false,
    sorotan: ['Kenyamanan kelas atas', 'Kabin senyap', 'Suspensi empuk'],
  },
  {
    id: 'innova-zenix',
    nama: 'Toyota Innova Zenix',
    kategori: 'MPV',
    kapasitas: '7 Penumpang',
    transmisi: 'Automatic',
    bagasi: 'Bagasi luas untuk perjalanan panjang',
    art: 'mpv',
    unggulan: true,
    sorotan: ['Kelas bisnis', 'Cocok untuk tamu perusahaan', 'Kabin premium'],
  },
  {
    id: 'fortuner',
    nama: 'Toyota Fortuner',
    kategori: 'SUV',
    kapasitas: '7 Penumpang',
    transmisi: 'Automatic',
    bagasi: 'Kuat untuk medan berat',
    art: 'suv',
    unggulan: false,
    sorotan: ['Tangguh untuk segala medan', 'Tampilan gagah', 'Performa kuat'],
  },
];

/** Durasi sewa yang tersedia (dari paket resmi). */
export const DURASI = ['12 jam', '24 jam', '3 hari', '1 minggu', '1 bulan'];

/** Disclaimer wajib yang tampil di katalog. */
export const DISCLAIMER_ARMADA =
  'Kendaraan pada katalog ini adalah data ilustrasi untuk keperluan demo website, '
  + 'bukan inventaris aktual yang telah dikonfirmasi. Foto yang ditampilkan bersifat '
  + 'ilustratif dan bukan foto unit Senja. Ketersediaan dan harga sebenarnya akan '
  + 'dikonfirmasi oleh admin.';
