import { Box, Container, SimpleGrid, Heading, Text, Flex, Icon, Button } from '@chakra-ui/react';
import { FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import { LOKASI, SITE } from '@/data/site';

export default function PickupLocations() {
  return (
    <Box id="lokasi" py={{ base: 20, md: 28 }} bg="canvas">
      <Container maxW="1240px">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', lg: 'flex-end' }}
          gap={8}
          mb={12}
        >
          <SectionHead
            eyebrow="Titik Penjemputan"
            title="Kami hadir di empat lokasi strategis"
            desc="Titik penjemputan rental mobil kami tersebar di area Bandung. Ambil unit di lokasi yang paling dekat dengan Anda, atau minta diantar langsung ke alamat tujuan."
          />
          <Box flexShrink={0}><StatusPill status="terverifikasi" /></Box>
        </Flex>

        <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={5}>
          {LOKASI.map((l, i) => (
            <Box
              key={l.nama}
              bg="surface"
              border="1px solid"
              borderColor="line"
              borderRadius="xl"
              p={7}
              transition="all .22s ease"
              _hover={{ borderColor: 'slate', transform: 'translateY(-3px)' }}
            >
              <Flex align="center" justify="space-between" mb={5}>
                <Box
                  w="44px"
                  h="44px"
                  borderRadius="md"
                  bg="brandPale"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Icon as={FaMapMarkerAlt} color="brand" size="18px" />
                </Box>
                <Text fontSize="2xs" fontWeight={700} color="mute" letterSpacing="0.12em">
                  {String(i + 1).padStart(2, '0')}
                </Text>
              </Flex>
              <Heading as="h3" fontSize="md" fontWeight={700} letterSpacing="-0.015em" color="ink">
                {l.nama}
              </Heading>
              <Text fontSize="sm" color="brand" fontWeight={600} mt={1.5}>
                {l.kota}
              </Text>
              <Text fontSize="xs" color="mute" mt={0.5}>{l.keterangan}</Text>
            </Box>
          ))}
        </SimpleGrid>

        <Box mt={10} border="1px solid" borderColor="line" borderRadius="xl" bg="surface" p={8}>
          <Flex
            direction={{ base: 'column', md: 'row' }}
            justify="space-between"
            align={{ base: 'flex-start', md: 'center' }}
            gap={6}
          >
            <Box>
              <Heading as="h3" fontSize="lg" fontWeight={700} letterSpacing="-0.02em" color="ink">
                Alamat Kantor
              </Heading>
              <Text fontSize="sm" color="slate" mt={2} lineHeight="1.7" maxW="560px">
                {SITE.alamat.teks}
              </Text>
              <Box mt={3}><StatusPill status={SITE.alamat.status} /></Box>
            </Box>
            <Button
              as="a"
              href={SITE.google.url}
              target="_blank"
              rel="noopener"
              variant="outline"
              rightIcon={<FaExternalLinkAlt />}
            >
              Buka di Google Maps
            </Button>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
}
