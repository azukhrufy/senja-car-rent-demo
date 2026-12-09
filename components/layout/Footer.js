import { Box, Container, Flex, Text, Image, Link, Stack, Icon, SimpleGrid } from '@chakra-ui/react';
import { FaWhatsapp, FaInstagram, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { SITE, LOKASI } from '@/data/site';
import { waLink, rupiah, tanggalPanjang, hitungHari } from '@/lib/format';

const NAVIGASI = [
  { l: 'Beranda', h: '#beranda' },
  { l: 'Armada', h: '#armada' },
  { l: 'Harga', h: '#harga' },
  { l: 'Persyaratan', h: '#persyaratan' },
  { l: 'Lokasi', h: '#lokasi' },
  { l: 'Booking', h: '#booking' },
  { l: 'FAQ', h: '#faq' },
];

export default function Footer() {
  return (
    <Box as="footer" bg="deep" color="white" pt={{ base: 16, md: 20 }} pb={10} borderTop="1px solid" borderColor="rgba(255,255,255,0.08)">
      <Container maxW="1240px">
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={{ base: 10, lg: 8 }}>
          {/* Brand */}
          <Box>
            <Image
              src="/images/logo.png"
              alt={`Logo ${SITE.nama} — ${SITE.namaLegal}`}
              h="54px"
              w="auto"
              mb={5}
              loading="lazy"
              decoding="async"
            />
            <Text fontWeight={600} fontSize="sm" color="brandSoft">
              {SITE.namaLegal}
            </Text>
            <Text mt={3} fontSize="sm" color="brandSoft" opacity={0.85} lineHeight="1.8">
              {SITE.tagline}. Layanan rental mobil di Bandung untuk kebutuhan liburan,
              bisnis, dan keluarga.
            </Text>
          </Box>

          {/* Kontak */}
          <Box>
            <Text fontSize="2xs" fontWeight={700} letterSpacing="0.16em" textTransform="uppercase" color="brandSoft" mb={5}>
              Kontak
            </Text>
            <Stack spacing={4}>
              <Link
                href={waLink(`Halo ${SITE.nama}, saya ingin menanyakan ketersediaan kendaraan.`)}
                target="_blank"
                rel="noopener"
                display="flex"
                alignItems="center"
                gap={3}
                _hover={{ textDecoration: 'none', opacity: 0.8 }}
              >
                <Icon as={FaWhatsapp} color="brandSoft" />
                <Text fontSize="sm">{SITE.whatsapp.tampil}</Text>
              </Link>
              <Link
                href={SITE.instagram.url}
                target="_blank"
                rel="noopener"
                display="flex"
                alignItems="center"
                gap={3}
                _hover={{ textDecoration: 'none', opacity: 0.8 }}
              >
                <Icon as={FaInstagram} color="brandSoft" />
                <Text fontSize="sm">{SITE.instagram.handle}</Text>
              </Link>
              <Flex align="flex-start" gap={3}>
                <Icon as={FaMapMarkerAlt} color="brandSoft" mt="3px" />
                <Text fontSize="sm" opacity={0.85} lineHeight="1.7">{SITE.alamat.teks}</Text>
              </Flex>
              <Flex align="center" gap={3}>
                <Icon as={FaClock} color="brandSoft" />
                <Text fontSize="sm" opacity={0.85}>{SITE.jamOperasional.teks}</Text>
              </Flex>
            </Stack>
          </Box>

          {/* Navigasi */}
          <Box>
            <Text fontSize="2xs" fontWeight={700} letterSpacing="0.16em" textTransform="uppercase" color="brandSoft" mb={5}>
              Navigasi
            </Text>
            <Stack spacing={3}>
              {NAVIGASI.map((t) => (
                <Link
                  key={t.h}
                  href={t.h}
                  fontSize="sm"
                  opacity={0.8}
                  _hover={{ color: 'brandSoft', opacity: 1, textDecoration: 'none' }}
                >
                  {t.l}
                </Link>
              ))}
            </Stack>
          </Box>

          {/* Lokasi */}
          <Box>
            <Text fontSize="2xs" fontWeight={700} letterSpacing="0.16em" textTransform="uppercase" color="brandSoft" mb={5}>
              Titik Penjemputan
            </Text>
            <Stack spacing={3}>
              {LOKASI.map((l) => (
                <Text key={l.nama} fontSize="sm" opacity={0.8}>
                  {l.nama}
                </Text>
              ))}
            </Stack>
          </Box>
        </SimpleGrid>

        <Box borderTop="1px solid" borderColor="rgba(255,255,255,0.1)" mt={14} pt={8}>
          <Flex
            direction={{ base: 'column', sm: 'row' }}
            justify="space-between"
            align="center"
            gap={4}
            fontSize="xs"
            opacity={0.6}
          >
            <Text>
              © {new Date().getFullYear()} {SITE.namaLegal}. Seluruh hak cipta dilindungi.
            </Text>
            <Text>
              Website demo — informasi bersifat indikatif dan dikonfirmasi oleh admin.
            </Text>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
}
