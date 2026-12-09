# Senja Rental Mobil — Website Demo

Website demo profesional untuk **Senja Rental Mobil / PT Langit Senja Travellindo**,
bisnis rental mobil di Bandung. Single-page landing, siap dipresentasikan ke calon klien.

**Stack:** Next.js 14 (Pages Router) · JavaScript · React · Chakra UI v2 · React Icons
**Arah desain:** premium, modern, trustworthy, automotive. Tanpa gradient dekoratif,
tanpa glassmorphism, tanpa template generik.

---

## Menjalankan

```bash
yarn install --registry https://registry.npmjs.org
yarn dev                      # http://localhost:3410
yarn build                    # build produksi
NEXT_EXPORT=1 yarn build      # static export ke folder out/
```

---

## Struktur halaman (13 section)

| # | Section | Komponen | Catatan |
|---|---|---|---|
| 1 | Navbar | `Navbar` | Sticky, responsif, menu mobile |
| 2 | Hero | `Hero` | Headline sesuai brief + CTA ganda |
| 3 | Trust | `Trust` | 4 poin terverifikasi dari materi brand |
| 4 | Fleet Catalog | `Fleet` | Filter kategori · modal detail · pilih mobil |
| 5 | Pricing | `Pricing` | Paket harian / mingguan / bulanan |
| 6 | Why Choose Us | `WhyChooseUs` | 4 keunggulan layanan |
| 7 | Rental Requirements | `Requirements` | Accordion, status placeholder |
| 8 | Pickup Locations | `PickupLocations` | 4 titik + alamat kantor |
| 9 | Booking Form | `BookingForm` | Validasi + ringkasan dinamis → WhatsApp |
| 10 | Google Reviews | `GoogleReviews` | Rating + jumlah + CTA Google |
| 11 | FAQ | `FAQ` | Accordion Chakra UI |
| 12 | Final CTA | `FinalCTA` | Ajakan booking via WhatsApp |
| 13 | Footer | `Footer` | Logo, kontak, navigasi, lokasi |

---

## Konfigurasi terpusat

Semua informasi bisnis hidup di **`lib/site.js`** — cukup ubah di sana,
tidak perlu menyentuh komponen.

Setiap entri diberi **status kejujuran data**:

| Status | Arti |
|---|---|
| `terverifikasi` | Diambil langsung dari sumber resmi brand |
| `riset` | Dari data riset marketing — **perlu dikonfirmasi** |
| `placeholder` | **Belum diketahui** — wajib diganti sebelum publikasi |
| `demo` | Data ilustrasi untuk keperluan demo |

Data kendaraan ada di **`lib/vehicles.js`**.

---

## ⚠️ Prinsip kejujuran yang diterapkan

Website ini **tidak mengarang** informasi bisnis. Yang belum dikonfirmasi ditandai
secara terbuka di tampilan, bukan ditutup-tutupi.

### Yang TERVERIFIKASI (dari materi resmi brand)
- Nama usaha dan nama legal
- Nomor WhatsApp `0895-3404-00890` (dari website resmi)
- Instagram `@senja_sewamobilbandung`
- Tagline "Nyaman Berkendara Tanpa Drama"
- **Tanpa survei, tanpa deposit** (bio Instagram)
- **Sistem sewa 24 jam** (bio Instagram)
- 4 titik penjemputan (post Instagram 22 Mei 2026)

### Yang PERLU KONFIRMASI (`riset`)
- Harga paket: "Mulai Rp200.000/12 jam" dan "Mulai Rp3.800.000/bulan"
  → poster tarif resmi brand memakai satuan **"1 Hari"** dengan harga terendah
  **Rp299.000**. Ada selisih yang harus diluruskan.
- Alamat kantor (dari direktori bisnis pihak ketiga)
- Rating Google 5,0 dan jumlah ulasan 306

### Yang BELUM TERSEDIA (`placeholder`) — jangan dikarang
- Detail persyaratan perorangan dan perusahaan
- Ketentuan deposit, pembayaran, pengembalian
- URL ulasan Google yang sebenarnya
- Harga per unit kendaraan

### Tentang data kendaraan
Kendaraan pada katalog (Honda Brio, Toyota Avanza, Mitsubishi Xpander,
Toyota Innova Zenix, Toyota Fortuner) adalah **data ilustrasi** sesuai brief —
**bukan inventaris aktual** yang telah dikonfirmasi milik Senja.

Karena itu:
- Visual kendaraan berupa **SVG ilustratif**, bukan foto unit
- Setiap kartu diberi label **"Foto ilustrasi"**
- Section katalog diberi lencana **"Data demo"**
- Harga per unit **tidak dikarang** — hanya paket durasi yang ditampilkan

Logo yang dipakai adalah **logo asli Senja Rentcar** (identitas visual asli).

---

## Cara kerja form booking

`components/BookingForm.js` **tidak menyimpan data apa pun.** Form hanya menyusun
pesan WhatsApp yang sudah terisi lengkap, lalu membuka `wa.me` di tab baru.

Fitur yang sudah diuji berjalan:
- Validasi input (nama, nomor, kendaraan, tanggal)
- Validasi tanggal (tidak boleh di masa lalu; selesai harus setelah mulai)
- Ringkasan booking dinamis yang terupdate saat data diubah
- Pemilihan kendaraan dari katalog otomatis mengisi form

Booking bersifat **inquiry / permintaan penawaran**, bukan reservasi terkonfirmasi.

---

## Struktur file

```
lib/
  site.js             konfigurasi bisnis terpusat + status kejujuran data
  vehicles.js         data armada (ilustrasi demo) + disclaimer
components/
  primitives.js       SectionHead, StatusPill, Eyebrow, Row
  VehicleArt.js       SVG ilustrasi kendaraan (bukan foto unit)
  Navbar              Hero              Trust
  Fleet               Pricing           WhyChooseUs
  Requirements        PickupLocations   BookingForm
  GoogleReviews       FAQ               FinalCTA   Footer
styles/theme.js       design token: warna, tipografi, radius, spacing
pages/index.js        merangkai semua section + state pemilihan kendaraan
public/images/        logo asli, foto asli Senja
.versi-lama/          arsip komponen iterasi sebelumnya (di luar build)
```

---

## Catatan desain

Token desain di `styles/theme.js`:
- **Warna:** canvas `#F7F5F2`, surface putih, deep `#221C18`, gold `#B0802F`
  — dijinakkan dari identitas asli Senja agar terasa kredibel untuk otomotif
- **Tipografi:** Plus Jakarta Sans (judul, tegas) + Inter (isi, lapang)
- **Radius:** konsisten 8 / 12 / 16 / 20px
- **Aksesibilitas:** fokus keyboard terlihat, kontras teks memadai, `alt` pada gambar

Tidak ada gradient dekoratif, tidak ada glassmorphism, tidak ada hiasan tanpa fungsi.
