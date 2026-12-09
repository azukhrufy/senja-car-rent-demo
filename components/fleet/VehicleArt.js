/**
 * Ilustrasi kendaraan — SVG siluet, BUKAN foto unit asli.
 * Dipakai untuk data demo supaya tidak menyesatkan calon pelanggan.
 */
const ART = {
  citycar: `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img">
  <path d="M32 118h256c6 0 10-4 10-9 0-22-18-33-38-36l-24-27c-4-5-10-8-16-8h-62c-6 0-12 3-16 8l-24 27c-30 3-46 18-50 36-1 5 3 9 9 9z" fill="currentColor" opacity=".14"/>
  <path d="M32 118h256c6 0 10-4 10-9 0-22-18-33-38-36l-24-27c-4-5-10-8-16-8h-62c-6 0-12 3-16 8l-24 27c-30 3-46 18-50 36-1 5 3 9 9 9z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
  <path d="M108 48h44l16 18h-76z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M166 66h42l16 18h-58z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="88" cy="118" r="21" fill="none" stroke="currentColor" stroke-width="3"/>
  <circle cx="88" cy="118" r="8" fill="currentColor" opacity=".3"/>
  <circle cx="236" cy="118" r="21" fill="none" stroke="currentColor" stroke-width="3"/>
  <circle cx="236" cy="118" r="8" fill="currentColor" opacity=".3"/>
  <rect x="26" y="86" width="16" height="9" rx="3" fill="currentColor" opacity=".45"/>
  <rect x="278" y="86" width="16" height="9" rx="3" fill="currentColor" opacity=".45"/>
</svg>`,
  mpv: `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img">
  <path d="M24 122h272c5 0 9-4 9-9 0-26-20-38-42-42l-18-32c-3-6-9-10-16-10h-84c-7 0-13 4-16 10l-18 32c-38 4-58 20-62 42-1 5 2 9 7 9z" fill="currentColor" opacity=".14"/>
  <path d="M24 122h272c5 0 9-4 9-9 0-26-20-38-42-42l-18-32c-3-6-9-10-16-10h-84c-7 0-13 4-16 10l-18 32c-38 4-58 20-62 42-1 5 2 9 7 9z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
  <path d="M96 34h38v34H74z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M146 34h34l14 34h-48z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M196 34h24l14 34h-38z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="84" cy="122" r="22" fill="none" stroke="currentColor" stroke-width="3"/>
  <circle cx="84" cy="122" r="8" fill="currentColor" opacity=".3"/>
  <circle cx="240" cy="122" r="22" fill="none" stroke="currentColor" stroke-width="3"/>
  <circle cx="240" cy="122" r="8" fill="currentColor" opacity=".3"/>
  <rect x="18" y="88" width="16" height="9" rx="3" fill="currentColor" opacity=".45"/>
  <rect x="286" y="88" width="16" height="9" rx="3" fill="currentColor" opacity=".45"/>
</svg>`,
  family: `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img">
  <path d="M22 124h276c5 0 9-4 9-9 0-28-22-40-46-44l-16-34c-3-6-9-10-16-10h-88c-7 0-13 4-16 10l-16 34c-40 4-60 20-64 44-1 5 2 9 7 9z" fill="currentColor" opacity=".14"/>
  <path d="M22 124h276c5 0 9-4 9-9 0-28-22-40-46-44l-16-34c-3-6-9-10-16-10h-88c-7 0-13 4-16 10l-16 34c-40 4-60 20-64 44-1 5 2 9 7 9z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
  <path d="M92 32h42v32H70z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M144 32h32v32h-32z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M186 32h30l14 32h-44z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M228 32h18l12 32h-30z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="80" cy="124" r="23" fill="none" stroke="currentColor" stroke-width="3"/>
  <circle cx="80" cy="124" r="8" fill="currentColor" opacity=".3"/>
  <circle cx="244" cy="124" r="23" fill="none" stroke="currentColor" stroke-width="3"/>
  <circle cx="244" cy="124" r="8" fill="currentColor" opacity=".3"/>
  <rect x="16" y="90" width="16" height="9" rx="3" fill="currentColor" opacity=".45"/>
  <rect x="288" y="90" width="16" height="9" rx="3" fill="currentColor" opacity=".45"/>
</svg>`,
  suv: `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img">
  <path d="M20 126h280c5 0 9-4 9-10 0-30-22-42-48-46l-14-38c-3-8-10-13-18-13h-90c-8 0-15 5-18 13l-14 38c-42 4-62 20-66 46-1 6 3 10 8 10z" fill="currentColor" opacity=".14"/>
  <path d="M20 126h280c5 0 9-4 9-10 0-30-22-42-48-46l-14-38c-3-8-10-13-18-13h-90c-8 0-15 5-18 13l-14 38c-42 4-62 20-66 46-1 6 3 10 8 10z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M88 26h44v32H66z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M142 26h36v32h-36z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M188 26h30l14 32h-44z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M228 26h14l12 32h-26z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="78" cy="126" r="25" fill="none" stroke="currentColor" stroke-width="3.2"/>
  <circle cx="78" cy="126" r="10" fill="currentColor" opacity=".3"/>
  <circle cx="246" cy="126" r="25" fill="none" stroke="currentColor" stroke-width="3.2"/>
  <circle cx="246" cy="126" r="10" fill="currentColor" opacity=".3"/>
  <rect x="14" y="92" width="18" height="10" rx="3" fill="currentColor" opacity=".45"/>
  <rect x="288" y="92" width="18" height="10" rx="3" fill="currentColor" opacity=".45"/>
  <path d="M22 108h276" stroke="currentColor" stroke-width="2" opacity=".35"/>
</svg>`,
};

export default function VehicleArt({ jenis = 'citycar', warna = '#8A6A4F', ...props }) {
  const svg = ART[jenis] || ART.citycar;
  return (
    <div
      aria-hidden="true"
      style={{ width: '100%', color: warna, lineHeight: 0 }}
      dangerouslySetInnerHTML={{ __html: svg }}
      {...props}
    />
  );
}
