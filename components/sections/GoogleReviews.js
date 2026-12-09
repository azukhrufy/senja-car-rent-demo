import { Box, Container, Flex, Heading, Text, Button, Icon, SimpleGrid } from '@chakra-ui/react';
import { FaStar, FaExternalLinkAlt, FaGoogle } from 'react-icons/fa';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import { SITE } from '@/data/site';

export default function GoogleReviews() {
  return (
    <Box id="ulasan" py={{ base: 20, md: 28 }} bg="surface" borderTop="1px solid" borderColor="line">
      <Container maxW="1240px">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', lg: 'flex-end' }}
          gap={8}
          mb={12}
        >
          <SectionHead
            eyebrow="Ulasan Google"
            title="Dipercaya oleh pelanggan kami"
            desc="Reputasi sebagai penyedia rental mobil Bandung kami bangun dari pengalaman nyata pelanggan. Baca langsung ulasan mereka di Google untuk gambaran yang utuh."
          />
          <Box flexShrink={0}><StatusPill status="riset" /></Box>
        </Flex>

        <Box
          bg="canvas"
          border="1px solid"
          borderColor="line"
          borderRadius="xl"
          p={{ base: 8, md: 12 }}
        >
          <Flex
            direction={{ base: 'column', md: 'row' }}
            align="center"
            gap={{ base: 8, md: 12 }}
          >
            {/* Ringkasan rating */}
            <Box textAlign="center" minW={{ md: '220px' }}>
              <Text fontSize="4rem" fontWeight={800} letterSpacing="-0.05em" color="ink" lineHeight="1">
                {SITE.google.rating}
              </Text>
              <Flex justify="center" gap={1} mt={2}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon key={i} as={FaStar} color="brand" size="18px" />
                ))}
              </Flex>
              <Text fontSize="sm" color="mute" mt={2.5}>
                Berdasarkan {SITE.google.jumlahUlasan} ulasan
              </Text>
            </Box>

            <Box flex="1">
              <SimpleGrid columns={{ base: 1, sm: 3 }} spacing={6}>
                {[
                  { label: 'Rating', nilai: `${SITE.google.rating} / 5,0` },
                  { label: 'Jumlah ulasan', nilai: `${SITE.google.jumlahUlasan}` },
                  { label: 'Platform', nilai: 'Google Maps' },
                ].map((s) => (
                  <Box key={s.label}>
                    <Text fontSize="2xs" color="mute" textTransform="uppercase" letterSpacing="0.12em">
                      {s.label}
                    </Text>
                    <Text fontSize="xl" fontWeight={700} color="ink" mt={1.5} letterSpacing="-0.02em">
                      {s.nilai}
                    </Text>
                  </Box>
                ))}
              </SimpleGrid>

              <Text fontSize="sm" color="slate" mt={7} lineHeight="1.8" maxW="620px">
                Kami sengaja tidak menampilkan kutipan ulasan di halaman ini agar Anda bisa
                membaca seluruhnya secara utuh dan apa adanya langsung di Google.
              </Text>

              <Button
                as="a"
                href={SITE.google.url}
                target="_blank"
                rel="noopener"
                variant="primary"
                mt={7}
                leftIcon={<FaGoogle />}
                rightIcon={<FaExternalLinkAlt />}
              >
                Baca Ulasan di Google
              </Button>
            </Box>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
}
