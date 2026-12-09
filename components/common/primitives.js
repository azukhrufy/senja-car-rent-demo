import { Box, Heading, Text, Flex, Badge } from '@chakra-ui/react';

/** Penanda status data — jujur soal tingkat kepastian informasi. */
export function StatusPill({ status }) {
  const peta = {
    terverifikasi: { label: 'Terverifikasi', bg: 'brandPale', color: '#7A5A18' },
    riset: { label: 'Perlu konfirmasi', bg: '#FBF0E2', color: '#8A5A1E' },
    placeholder: { label: 'Belum tersedia', bg: '#F0EDEA', color: 'slate' },
    demo: { label: 'Data demo', bg: '#EEF1F5', color: '#3E5068' },
  };
  const t = peta[status] || peta.placeholder;
  return (
    <Badge bg={t.bg} color={t.color} fontSize="3xs" px={2.5} py={1}>
      {t.label}
    </Badge>
  );
}

/** Label kecil di atas judul seksi. */
export function Eyebrow({ children, light = false }) {
  return (
    <Text
      fontSize="2xs"
      fontWeight={700}
      letterSpacing="0.16em"
      textTransform="uppercase"
      color={light ? 'brandSoft' : 'brand'}
      mb={4}
    >
      {children}
    </Text>
  );
}

/** Judul seksi dengan skala yang konsisten. */
export function SectionTitle({ children, light = false, size = 'lg' }) {
  const ukuran = {
    lg: { base: '1.75rem', md: '2.375rem' },
    md: { base: '1.5rem', md: '2rem' },
    sm: { base: '1.25rem', md: '1.625rem' },
  };
  return (
    <Heading
      as="h2"
      fontSize={ukuran[size]}
      fontWeight={700}
      letterSpacing="-0.025em"
      lineHeight="1.14"
      color={light ? 'white' : 'ink'}
    >
      {children}
    </Heading>
  );
}

/** Kepala seksi: eyebrow + judul + deskripsi, dengan spasi seragam. */
export function SectionHead({ eyebrow, title, desc, light = false, align = 'left', maxW = '620px' }) {
  return (
    <Box maxW={maxW} mx={align === 'center' ? 'auto' : undefined} textAlign={align}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <SectionTitle light={light}>{title}</SectionTitle>
      {desc && (
        <Text mt={5} fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.75" color={light ? 'brandSoft' : 'slate'}>
          {desc}
        </Text>
      )}
    </Box>
  );
}

/** Baris label–nilai untuk tabel/detail. */
export function Row({ label, value, light = false }) {
  return (
    <Flex justify="space-between" align="baseline" py={2.5} borderBottom="1px solid" borderColor={light ? 'rgba(255,255,255,.12)' : 'line'}>
      <Text fontSize="sm" color={light ? 'brandSoft' : 'mute'}>{label}</Text>
      <Text fontSize="sm" fontWeight={600} color={light ? 'white' : 'ink'} textAlign="right">{value}</Text>
    </Flex>
  );
}
