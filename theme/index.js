/**
 * DESIGN SYSTEM — Senja Rental Mobil
 * ==================================
 * Palet diambil langsung dari materi promosi asli Senja (poster harga),
 * bukan karangan. Warna yang diekstrak langsung dari piksel poster:
 *
 *   #FCC0CC  pink lembut       -> dasar poster (31,7% area)
 *   #BE1E50  crimson           -> judul "STARGAZER"/"XL7" + logo Senja
 *   #5A14E6  violet elektrik   -> label "WEEKEND"
 *   #6E8CBE  periwinkle        -> label "WEEKDAY"
 *   #F0F0FC  lavender putih   -> panel harga
 *   #0C0C18  hitam             -> banner "TYPE TERTINGGI"
 *
 * Untuk web, nilainya dijinakkan agar tetap terbaca (kontras WCAG) dan
 * terasa premium, bukan kekanak-kanakan — tetapi RANGENYA tetap berada
 * di dalam palet poster.
 *
 * Prinsip desain:
 *  · Tidak ada gradient dekoratif, tidak ada glassmorphism
 *  · Radius konsisten 8 / 12 / 16 / 20
 *  · Spasi bernilai tetap (skala 4px)
 *  · Judul tegas (Plus Jakarta Sans), isi lapang (Inter)
 */
import { extendTheme } from '@chakra-ui/react';

const colors = {
  // --- teks ---
  ink: '#1E1119',        // teks utama (hitam bercampur plum)
  slate: '#6B4F5C',      // teks sekunder
  mute: '#8A6B7C',       // teks tersier

  // --- garis & latar terang ---
  line: '#F0D5DE',       // garis pemisah (pink pucat)
  canvas: '#FDF2F5',     // latar utama (sangat muda, hangat)
  surface: '#FFFFFF',    // kartu
  soft: '#FAE1E8',       // latar lembut

  // --- seksi gelap ---
  deep: '#2A0B1A',       // plum pekat untuk seksi gelap
  deepSoft: '#3B1226',   // variasi lebih terang

  // --- aksen utama: CRIMSON (dari judul & logo) ---
  brand: '#BE1E50',
  brandDark: '#97143F',
  brandSoft: '#F0A4BC',  // teks di atas latar gelap
  brandPale: '#FBE2E9',  // kotak berlatar lembut

  // --- aksen sekunder: VIOLET & PERIWINKLE (label WEEKEND / WEEKDAY) ---
  violet: '#5A14E6',
  violetSoft: '#B9A4F5',
  periwinkle: '#6E8CBE',
  sky: '#7CC6E8',

  // --- latar lembut kedua: LAVENDER (dari poster "FIND US — OUR LOCATION") ---
  // Diekstrak langsung: #D8D8EA mendominasi 57,2% area poster.
  lavender: '#D8D8EA',
  lavenderSoft: '#E6E3F1',
  pink: '#FCC0CC',       // pink lembut dari poster harga (31,7% area)

  // --- status ---
  success: '#1F7A4D',
};

const fonts = {
  heading: "'Plus Jakarta Sans', Inter, system-ui, sans-serif",
  body: "'Inter', system-ui, -apple-system, sans-serif",
};

const fontSizes = {
  '3xs': '0.6875rem',
  '2xs': '0.75rem',
};

const radii = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
};

const styles = {
  global: {
    'html, body': {
      bg: 'canvas',
      color: 'ink',
      fontFamily: 'body',
      scrollBehavior: 'smooth',
      WebkitFontSmoothing: 'antialiased',
    },
    // Navbar fixed tidak boleh menutupi judul seksi saat melompat lewat anchor
    'section[id], [id]:not(body):not(html)': {
      scrollMarginTop: '96px',
    },
    '::selection': { bg: 'brandPale', color: 'ink' },
    // fokus terlihat jelas untuk aksesibilitas
    'a:focus-visible, button:focus-visible': {
      outline: '2px solid',
      outlineColor: 'brand',
      outlineOffset: '2px',
    },
  },
};

const components = {
  Button: {
    baseStyle: {
      fontWeight: 600,
      borderRadius: 'md',
      letterSpacing: '-0.01em',
      transition: 'all .18s ease',
    },
    sizes: {
      lg: { h: '52px', px: '28px', fontSize: 'md' },
      md: { h: '46px', px: '22px', fontSize: 'sm' },
      sm: { h: '38px', px: '18px', fontSize: '2xs' },
    },
    variants: {
      primary: {
        bg: 'deep',
        color: 'white',
        _hover: { bg: 'ink', transform: 'translateY(-1px)' },
        _active: { transform: 'translateY(0)' },
      },
      // Aksen utama brand — crimson dari poster.
      // Nama varian dipertahankan 'brand' agar komponen lama tidak rusak.
      gold: {
        bg: 'brand',
        color: 'white',
        _hover: { bg: 'brandDark', transform: 'translateY(-1px)' },
        _active: { transform: 'translateY(0)' },
      },
      violet: {
        bg: 'violet',
        color: 'white',
        _hover: { bg: '#4309B8', transform: 'translateY(-1px)' },
        _active: { transform: 'translateY(0)' },
      },
      outline: {
        borderColor: 'line',
        color: 'ink',
        bg: 'transparent',
        _hover: { bg: 'soft', borderColor: 'slate' },
      },
      ghost: {
        color: 'ink',
        _hover: { bg: 'soft' },
      },
    },
    defaultProps: { variant: 'primary', size: 'md' },
  },
  Badge: {
    baseStyle: {
      borderRadius: 'sm',
      fontWeight: 600,
      letterSpacing: '0.02em',
    },
  },
};

export default extendTheme({ colors, fonts, fontSizes, radii, styles, components });
