import { Box, Container, SimpleGrid, Heading, Text, Flex, Icon } from '@chakra-ui/react';
import { FaShieldAlt, FaClipboardCheck, FaCarSide, FaMapMarkedAlt } from 'react-icons/fa';
import { SectionHead } from '@/components/common/primitives';
import { LOKASI } from '@/data/site';

const ALASAN = [
  {
    ikon: FaShieldAlt,
    judul: 'Proses cepat dan mudah',
    isi: 'Tanpa survei dan tanpa deposit. Cukup hubungi admin, konfirmasi ketersediaan, dan unit siap digunakan.',
  },
  {
    ikon: FaClipboardCheck,
    judul: 'Pemesanan tanpa ribet',
    isi: 'Isi formulir singkat di website ini, lalu pesan WhatsApp Anda akan tersusun otomatis. Tidak perlu menjelaskan dari awal.',
  },
  {
    ikon: FaCarSide,
    judul: 'Pilihan armada beragam',
    isi: 'Tersedia beragam tipe kendaraan dari city car hingga SUV, dapat dipilih sesuai kebutuhan perjalanan Anda.',
  },
  {
    ikon: FaMapMarkedAlt,
    judul: 'Titik penjemputan strategis',
    isi: 'Unit tersedia di ' + LOKASI.length + ' titik penjemputan yang tersebar di area Bandung, memudahkan Anda memulai perjalanan.',
  },
];

export default function WhyChooseUs() {
  return (
    <Box id="keunggulan" py={{ base: 20, md: 28 }} bg="canvas">
      <Container maxW="1240px">
        <Box mb={12}>
          <SectionHead
            eyebrow="Mengapa Memilih Kami"
            title="Layanan rental mobil Bandung yang dirancang untuk kemudahan Anda"
            desc="Kami memahami bahwa menyewa mobil di Bandung seharusnya tidak rumit. Setiap proses rental mobil kami sederhanakan agar Anda bisa fokus pada perjalanan."
          />
        </Box>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
          {ALASAN.map((a) => (
            <Flex
              key={a.judul}
              gap={5}
              align="flex-start"
              bg="surface"
              border="1px solid"
              borderColor="line"
              borderRadius="xl"
              p={8}
              transition="all .22s ease"
              _hover={{ borderColor: 'slate', transform: 'translateY(-2px)' }}
            >
              <Box
                flexShrink={0}
                w="48px"
                h="48px"
                borderRadius="md"
                bg="brandPale"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Icon as={a.ikon} color="brand" size="20px" />
              </Box>
              <Box>
                <Heading as="h3" fontSize="lg" fontWeight={700} letterSpacing="-0.02em" color="ink">
                  {a.judul}
                </Heading>
                <Text mt={2.5} color="slate" lineHeight="1.75" fontSize="sm">
                  {a.isi}
                </Text>
              </Box>
            </Flex>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
