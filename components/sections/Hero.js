import {
  Box, Container, Flex, Heading, Text, Button, Image, Stack, SimpleGrid,
} from '@chakra-ui/react';
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import { SITE } from '@/data/site';
import { waLink, rupiah, tanggalPanjang, hitungHari } from '@/lib/format';

export default function Hero() {
  return (
    <Box
      id="beranda"
      bg="lavender"
      pt={{ base: '112px', md: '140px' }}
      pb={{ base: '64px', md: '88px' }}
      position="relative"
      overflow="hidden"
    >
      <Container maxW="1240px">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          align="center"
          gap={{ base: 12, lg: 16 }}
        >
          {/* Kolom teks */}
          <Box flex="1" maxW={{ lg: '560px' }}>
            <Box
              display="inline-flex"
              alignItems="center"
              gap={2.5}
              border="1px solid"
              borderColor="rgba(190,30,80,0.28)"
              bg="rgba(255,255,255,0.55)"
              borderRadius="full"
              px={4}
              py={1.5}
              mb={8}
            >
              <Box w="6px" h="6px" borderRadius="full" bg="brand" />
              <Text fontSize="2xs" fontWeight={700} letterSpacing="0.12em" textTransform="uppercase" color="brand">
                Rental Mobil Bandung · {SITE.jamOperasional.teks}
              </Text>
            </Box>

            <Heading
              as="h1"
              fontSize={{ base: '2.25rem', md: '3.15rem', lg: '3.55rem' }}
              fontWeight={800}
              letterSpacing="-0.035em"
              lineHeight="1.06"
              color="ink"
            >
              Perjalanan Nyaman Dimulai dari Kendaraan yang Tepat.
            </Heading>

            <Text mt={7} fontSize={{ base: 'md', md: 'xl' }} lineHeight="1.7" color="slate" maxW="500px">
              {SITE.nama} menyediakan layanan rental mobil di Bandung untuk kebutuhan
              liburan, perjalanan bisnis, maupun keluarga — dengan proses yang cepat
              dan tanpa persyaratan yang memberatkan.
            </Text>

            <Stack direction={{ base: 'column', sm: 'row' }} spacing={4} mt={9}>
              <Button
                as="a"
                href="#booking"
                variant="gold"
                size="lg"
                rightIcon={<FaArrowRight />}
              >
                Booking Sekarang
              </Button>
              <Button
                as="a"
                href="#armada"
                size="lg"
                variant="outline"
                borderColor="rgba(30,17,25,0.22)"
                color="ink"
                _hover={{ bg: 'rgba(255,255,255,0.6)', borderColor: 'rgba(30,17,25,0.45)' }}
              >
                Lihat Armada
              </Button>
            </Stack>
          </Box>

          {/* Kolom visual */}
          <Box flex="1" w="100%">
            <Box
              borderRadius="xl"
              overflow="hidden"
              border="1px solid"
              borderColor="rgba(190,30,80,0.16)"
            >
              <Image
                src="/images/hero.jpg"
                alt="Suasana perjalanan bersama armada Senja Rental Mobil saat menyewa mobil di Bandung"
                w="100%"
                h={{ base: '280px', md: '400px', lg: '440px' }}
                objectFit="cover"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </Box>

            <SimpleGrid columns={3} spacing={4} mt={6}>
              {[
                { angka: SITE.google.rating, label: `Rating Google` },
                { angka: `${SITE.google.jumlahUlasan}+`, label: 'Ulasan pelanggan' },
                { angka: '4', label: 'Titik penjemputan' },
              ].map((s) => (
                <Box key={s.label} borderLeft="2px solid" borderColor="brand" pl={4}>
                  <Text fontSize="xl" fontWeight={800} color="ink" letterSpacing="-0.02em">
                    {s.angka}
                  </Text>
                  <Text fontSize="2xs" color="slate" mt={0.5}>{s.label}</Text>
                </Box>
              ))}
            </SimpleGrid>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
