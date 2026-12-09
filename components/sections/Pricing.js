import {
  Box, Container, SimpleGrid, Heading, Text, Flex, Button, Stack, Icon,
} from '@chakra-ui/react';
import { FaCheck, FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import { PAKET } from '@/data/site';
import { waLink, rupiah, tanggalPanjang, hitungHari } from '@/lib/format';

export default function Pricing() {
  return (
    <Box id="harga" py={{ base: 20, md: 28 }} bg="surface" borderTop="1px solid" borderColor="line">
      <Container maxW="1240px">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', lg: 'flex-end' }}
          gap={8}
          mb={12}
        >
          <SectionHead
            eyebrow="Harga Sewa"
            title="Paket yang fleksibel, harga yang jelas"
            desc="Pilih paket sesuai lamanya perjalanan Anda. Setiap paket dapat dikombinasikan dengan pilihan lepas kunci maupun dengan supir."
          />
          <Box flexShrink={0}><StatusPill status="riset" /></Box>
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          {PAKET.map((p) => (
            <Box
              key={p.id}
              bg={p.unggulan ? 'deep' : 'canvas'}
              border="1px solid"
              borderColor={p.unggulan ? 'deep' : 'line'}
              borderRadius="xl"
              p={8}
              display="flex"
              flexDirection="column"
              position="relative"
            >
              {p.unggulan && (
                <Text
                  position="absolute"
                  top={-3}
                  left={8}
                  bg="brand"
                  color="white"
                  fontSize="3xs"
                  fontWeight={700}
                  letterSpacing="0.1em"
                  textTransform="uppercase"
                  px={3}
                  py={1}
                  borderRadius="sm"
                >
                  Rekomendasi
                </Text>
              )}

              <Text
                fontSize="2xs"
                fontWeight={700}
                letterSpacing="0.14em"
                textTransform="uppercase"
                color={p.unggulan ? 'brandSoft' : 'brand'}
              >
                {p.nama}
              </Text>

              <Heading
                as="h3"
                fontSize="2rem"
                fontWeight={800}
                letterSpacing="-0.03em"
                color={p.unggulan ? 'white' : 'ink'}
                mt={4}
                lineHeight="1.1"
              >
                {p.harga}
              </Heading>
              <Text fontSize="sm" color={p.unggulan ? 'brandSoft' : 'mute'} mt={1.5}>
                {p.satuan}
              </Text>

              <Stack spacing={3} mt={8} mb={8} flex="1">
                {p.detail.map((d) => (
                  <Flex key={d} align="flex-start" gap={2.5}>
                    <Icon as={FaCheck} color={p.unggulan ? 'brandSoft' : 'success'} size="13px" mt="4px" />
                    <Text fontSize="sm" lineHeight="1.6" color={p.unggulan ? 'brandSoft' : 'slate'}>
                      {d}
                    </Text>
                  </Flex>
                ))}
              </Stack>

              <Box bg={p.unggulan ? 'rgba(255,255,255,0.07)' : 'soft'} borderRadius="md" p={4} mb={6}>
                <Text fontSize="2xs" lineHeight="1.7" color={p.unggulan ? 'brandSoft' : 'mute'}>
                  {p.catatan}
                </Text>
              </Box>

              <Button
                as="a"
                href={waLink('Halo Senja Rental Mobil, saya ingin menanyakan paket ' + p.nama.toLowerCase() + '.')}
                target="_blank"
                rel="noopener"
                variant={p.unggulan ? 'gold' : 'primary'}
                w="100%"
                leftIcon={p.unggulan ? <FaWhatsapp /> : <FaArrowRight />}
              >
                {p.id === 'mingguan' ? 'Minta Penawaran' : 'Tanyakan Harga'}
              </Button>
            </Box>
          ))}
        </SimpleGrid>

        <Box mt={10} border="1px solid" borderColor="line" borderRadius="xl" p={7} bg="canvas">
          <Flex gap={3} align="flex-start" direction={{ base: 'column', md: 'row' }}>
            <StatusPill status="riset" />
            <Text fontSize="sm" color="slate" lineHeight="1.8" flex="1">
              Harga pada halaman ini berasal dari data riset dan dapat berbeda dari tarif resmi
              yang berlaku. Harga final menyesuaikan tipe unit, durasi, dan kebijakan terkini.
              Setiap pemesanan akan dikonfirmasi oleh admin sebelum menjadi pasti.
            </Text>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
}
