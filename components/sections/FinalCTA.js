import { Box, Container, Flex, Heading, Text, Button, Icon } from '@chakra-ui/react';
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import { Eyebrow } from '@/components/common/primitives';
import { SITE } from '@/data/site';
import { waLink, rupiah, tanggalPanjang, hitungHari } from '@/lib/format';

export default function FinalCTA() {
  return (
    <Box py={{ base: 20, md: 28 }} bg="lavender" position="relative" overflow="hidden">
      <Container maxW="1240px">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          align="center"
          justify="space-between"
          gap={10}
        >
          <Box maxW="620px">
            <Eyebrow>Siap Berangkat?</Eyebrow>
            <Heading
              as="h2"
              fontSize={{ base: '2rem', md: '2.75rem' }}
              fontWeight={800}
              letterSpacing="-0.035em"
              lineHeight="1.1"
              color="ink"
            >
              Amankan kendaraan Anda untuk perjalanan berikutnya.
            </Heading>
            <Text mt={6} fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.8" color="slate">
              Tim rental mobil Bandung kami siap membantu. Hubungi admin melalui WhatsApp untuk
              mengetahui ketersediaan unit dan mendapatkan penawaran sewa mobil terbaik.
            </Text>
          </Box>

          <Flex direction="column" gap={4} flexShrink={0} w={{ base: '100%', lg: 'auto' }}>
            <Button
              as="a"
              href={waLink(`Halo ${SITE.nama}, saya ingin menanyakan ketersediaan kendaraan.`)}
              target="_blank"
              rel="noopener"
              variant="gold"
              size="lg"
              px={10}
              leftIcon={<FaWhatsapp />}
              rightIcon={<FaArrowRight />}
            >
              Chat via WhatsApp
            </Button>
            <Button
              as="a"
              href="#booking"
              size="lg"
              variant="outline"
              borderColor="rgba(30,17,25,0.22)"
              color="ink"
              px={10}
              _hover={{ bg: 'rgba(255,255,255,0.6)', borderColor: 'rgba(30,17,25,0.45)' }}
            >
              Isi Form Permintaan
            </Button>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}
