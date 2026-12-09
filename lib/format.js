/**
 * Utilitas format — murni, tanpa dependensi ke data bisnis.
 * Dipisah supaya mudah diuji dan tidak ikut berubah saat data berubah.
 */
import { SITE } from '@/data/site';

/** Bangun tautan WhatsApp dengan pesan yang sudah terisi. */
export const waLink = (pesan) =>
  `https://wa.me/${SITE.whatsapp.nomor}?text=${encodeURIComponent(pesan)}`;

/** 150000 -> "Rp150.000" */
export const rupiah = (n) => 'Rp' + new Intl.NumberFormat('id-ID').format(n);

/** "2026-12-20" -> "20 Desember 2026" */
export const tanggalPanjang = (iso) => {
  if (!iso) return null;
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

/** Hitung jumlah hari inklusif antara dua tanggal ISO. */
export const hitungHari = (a, b) => {
  if (!a || !b) return null;
  const d1 = new Date(a + 'T00:00:00');
  const d2 = new Date(b + 'T00:00:00');
  return Math.round((d2 - d1) / 86400000) + 1;
};
