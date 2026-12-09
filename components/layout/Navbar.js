import { useEffect, useState } from 'react';
import {
  Box, Flex, Image, Link, Button, IconButton, Stack, Container, Text,
} from '@chakra-ui/react';
import { CloseIcon, HamburgerIcon } from '@chakra-ui/icons';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE } from '@/data/site';
import { waLink, rupiah, tanggalPanjang, hitungHari } from '@/lib/format';

const TAUTAN = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Armada', href: '#armada' },
  { label: 'Harga', href: '#harga' },
  { label: 'Persyaratan', href: '#persyaratan' },
  { label: 'Lokasi', href: '#lokasi' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [buka, setBuka] = useState(false);
  const [padat, setPadat] = useState(false);

  useEffect(() => {
    const onScroll = () => setPadat(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Box
      as="header"
      position="fixed"
      top="0"
      left="0"
      right="0"
      zIndex="sticky"
      bg={padat ? 'rgba(255,255,255,0.97)' : 'transparent'}
      borderBottom="1px solid"
      borderColor={padat ? 'line' : 'transparent'}
      transition="background .22s ease, border-color .22s ease"
    >
      <Container maxW="1240px">
        <Flex h={{ base: '68px', md: '80px' }} align="center" justify="space-between" gap={6}>
          <Link href="#beranda" _hover={{ textDecoration: 'none' }} display="flex" alignItems="center" gap={3}>
            <Image
              src="/images/logo.png"
              alt={`Logo ${SITE.nama} — ${SITE.namaLegal}, rental mobil Bandung`}
              h={{ base: '40px', md: '46px' }}
              w="auto"
              loading="eager"
              decoding="async"
            />
            <Box display={{ base: 'none', sm: 'block' }}>
              <Text fontWeight={700} fontSize="sm" color="ink" lineHeight="1.2" letterSpacing="-0.01em">
                {SITE.nama}
              </Text>
              <Text fontSize="3xs" color="mute" letterSpacing="0.06em">
                {SITE.namaLegal}
              </Text>
            </Box>
          </Link>

          <Flex display={{ base: 'none', lg: 'flex' }} align="center" gap={8}>
            {TAUTAN.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                fontSize="sm"
                fontWeight={500}
                color="slate"
                _hover={{ color: 'ink', textDecoration: 'none' }}
              >
                {t.label}
              </Link>
            ))}
          </Flex>

          <Flex align="center" gap={2}>
            <Button
              as="a"
              href="#booking"
              variant="gold"
              size="sm"
              leftIcon={<FaWhatsapp />}
              display={{ base: 'none', sm: 'inline-flex' }}
            >
              Booking
            </Button>
            <IconButton
              display={{ base: 'inline-flex', lg: 'none' }}
              onClick={() => setBuka((v) => !v)}
              icon={buka ? <CloseIcon /> : <HamburgerIcon />}
              variant="ghost"
              aria-label={buka ? 'Tutup menu' : 'Buka menu'}
              size="sm"
            />
          </Flex>
        </Flex>

        {buka && (
          <Box display={{ base: 'block', lg: 'none' }} pb={5}>
            <Stack as="nav" spacing={0} borderTop="1px solid" borderColor="line">
              {TAUTAN.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  onClick={() => setBuka(false)}
                  py={3.5}
                  fontSize="md"
                  fontWeight={500}
                  color="ink"
                  borderBottom="1px solid"
                  borderColor="line"
                  _hover={{ textDecoration: 'none', color: 'brand' }}
                >
                  {t.label}
                </Link>
              ))}
              <Button
                as="a"
                href="#booking"
                variant="gold"
                size="lg"
                mt={4}
                w="100%"
                leftIcon={<FaWhatsapp />}
                onClick={() => setBuka(false)}
              >
                Booking Sekarang
              </Button>
            </Stack>
          </Box>
        )}
      </Container>
    </Box>
  );
}
