/**
 * DESIGN SYSTEM — Senja Rental Mobil
 * ----------------------------------
 * Prinsip: premium, presisi, automotive. Bukan template generik.
 *
 *  · Tidak ada gradient dekoratif (satu pun, di latar hero)
 *  · Tidak ada glassmorphism
 *  · Radius konsisten: 8 / 12 / 16 / 20
 *  · Spasi bernilai tetap (skala 4px)
 *  · Tipografi: judul tegas (Plus Jakarta Sans), isi lapang (Inter)
 *
 * Warna diambil dari identitas asli Senja (CSS website + logo),
 * dijinakkan agar terasa kredibel untuk konteks bisnis otomotif.
 */
import { extendTheme } from '@chakra-ui/react';

const colors = {
  ink: '#1A1614',        // teks utama
  slate: '#5B524B',      // teks sekunder
  mute: '#8C8079',       // teks tersier
  line: '#E4DDD5',       // garis pemisah

  canvas: '#F7F5F2',     // latar utama (hangat, tidak putih)
  surface: '#FFFFFF',    // kartu
  soft: '#EFEAE3',       // latar lembut

  deep: '#221C18',       // seksi gelap
  deepSoft: '#2E2723',   // seksi gelap variasi

  gold: '#B0802F',       // aksen utama (dari identitas Senja, dijinakkan)
  goldSoft: '#D9B879',   // aksen muda
  goldPale: '#F2E7D2',   // aksen sangat muda

  brand: '#A8342A',      // merah dari logo Senja (dipakai hemat)
  success: '#2F7D4F',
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
    '::selection': { bg: 'goldPale', color: 'ink' },
    // fokus terlihat jelas untuk aksesibilitas
    'a:focus-visible, button:focus-visible': {
      outline: '2px solid',
      outlineColor: 'gold',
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
      gold: {
        bg: 'gold',
        color: 'white',
        _hover: { bg: '#8F6622', transform: 'translateY(-1px)' },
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
