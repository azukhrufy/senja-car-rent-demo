import { Html, Head, Main, NextScript } from 'next/document';
import { SITE } from '@/data/site';

/**
 * SEO & META
 * ----------
 * Judul dan deskripsi memuat kata kunci lokal secara natural:
 * "rental mobil Bandung" dan "sewa mobil Bandung".
 *
 * Structured data (JSON-LD) hanya memuat informasi yang SUDAH TERVERIFIKASI
 * (nama usaha, logo, URL, nomor WhatsApp). Rating dan alamat TIDAK dimasukkan
 * karena belum terverifikasi sepenuhnya.
 */
export default function Document() {
  const judul = 'Senja Rental Mobil — Sewa & Rental Mobil Bandung Lepas Kunci 24 Jam';
  const deskripsi =
    'Senja Rental Mobil (PT Langit Senja Travellindo) melayani rental mobil Bandung '
    + 'dan sewa mobil Bandung untuk liburan, bisnis, dan keluarga. Tanpa survei, tanpa '
    + 'deposit, sistem sewa 24 jam. Paket harian, mingguan, dan bulanan.';

  // Structured data — HANYA data terverifikasi. Tanpa rating, tanpa alamat.
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.nama,
    legalName: SITE.namaLegal,
    url: SITE.url.alamat,
    logo: `${SITE.url.alamat}/images/logo.png`,
    slogan: SITE.tagline,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${SITE.whatsapp.nomor}`,
      contactType: 'customer service',
      availableLanguage: ['Indonesian'],
    },
    sameAs: [SITE.instagram.url],
  };

  return (
    <Html lang="id">
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* SEO utama */}
        <title>{judul}</title>
        <meta name="description" content={deskripsi} />
        <meta
          name="keywords"
          content="rental mobil Bandung, sewa mobil Bandung, sewa mobil lepas kunci Bandung, rental mobil murah Bandung, sewa mobil dengan supir Bandung"
        />
        <meta name="author" content={SITE.namaLegal} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={SITE.url.alamat} />
        <meta name="theme-color" content="#221C18" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="id_ID" />
        <meta property="og:site_name" content={SITE.nama} />
        <meta property="og:title" content={judul} />
        <meta property="og:description" content={deskripsi} />
        <meta property="og:url" content={SITE.url.alamat} />
        <meta property="og:image" content={`${SITE.url.alamat}/images/hero.jpg`} />
        <meta property="og:image:alt" content="Suasana perjalanan bersama armada Senja Rental Mobil di Bandung" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={judul} />
        <meta name="twitter:description" content={deskripsi} />
        <meta name="twitter:image" content={`${SITE.url.alamat}/images/hero.jpg`} />

        {/* Structured data — hanya informasi terverifikasi */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {/* Favicon & font */}
        <link rel="icon" href="/images/logo.png" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />

        {/* Preload gambar hero untuk LCP lebih cepat */}
        <link rel="preload" as="image" href="/images/hero.jpg" />
      </Head>
      <body>
        {/* Tautan lompat untuk aksesibilitas keyboard */}
        <a
          href="#konten-utama"
          style={{
            position: 'absolute', left: '-9999px', zIndex: 999,
            background: '#221C18', color: '#fff', padding: '12px 20px',
          }}
          onFocus={(e) => { e.target.style.left = '12px'; e.target.style.top = '12px'; }}
          onBlur={(e) => { e.target.style.left = '-9999px'; }}
        >
          Lompat ke konten utama
        </a>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
