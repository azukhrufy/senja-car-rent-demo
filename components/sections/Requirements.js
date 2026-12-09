import {
  Box, Container, Text, Flex, Icon, Stack,
  Accordion, AccordionItem, AccordionButton, AccordionPanel, AccordionIcon,
} from '@chakra-ui/react';
import { FaUser, FaBuilding, FaCreditCard, FaInfoCircle } from 'react-icons/fa';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import { PERSYARATAN } from '@/data/site';

const KELOMPOK = [
  { key: 'perorangan', ikon: FaUser },
  { key: 'perusahaan', ikon: FaBuilding },
  { key: 'pembayaran', ikon: FaCreditCard },
];

export default function Requirements() {
  return (
    <Box id="persyaratan" py={{ base: 20, md: 28 }} bg="surface" borderTop="1px solid" borderColor="line">
      <Container maxW="900px">
        <Box textAlign="center" mb={12}>
          <SectionHead
            align="center"
            eyebrow="Persyaratan Sewa"
            title="Informasi yang perlu Anda siapkan"
            desc="Agar proses pemesanan berjalan lancar, berikut hal-hal yang perlu diketahui sebelum menyewa."
          />
        </Box>

        <Box bg="brandPale" border="1px solid" borderColor="brandSoft" borderRadius="xl" p={7} mb={10}>
          <Flex gap={3.5} align="flex-start">
            <Icon as={FaInfoCircle} color="brand" mt="3px" flexShrink={0} />
            <Box>
              <Text fontSize="sm" fontWeight={700} color="ink" mb={2}>
                Bagian ini belum sepenuhnya dikonfirmasi
              </Text>
              <Text fontSize="sm" color="slate" lineHeight="1.8">
                {PERSYARATAN.catatan}
              </Text>
            </Box>
          </Flex>
        </Box>

        <Accordion allowMultiple defaultIndex={[0]}>
          {KELOMPOK.map((k) => {
            const data = PERSYARATAN[k.key];
            return (
              <AccordionItem
                key={k.key}
                border="1px solid"
                borderColor="line"
                borderRadius="xl"
                mb={4}
                overflow="hidden"
                bg="canvas"
              >
                <AccordionButton py={6} px={7} _hover={{ bg: 'soft' }}>
                  <Flex flex="1" align="center" gap={4} textAlign="left">
                    <Box
                      w="42px"
                      h="42px"
                      borderRadius="md"
                      bg="surface"
                      border="1px solid"
                      borderColor="line"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      flexShrink={0}
                    >
                      <Icon as={k.ikon} color="brand" size="17px" />
                    </Box>
                    <Box flex="1">
                      <Text fontWeight={700} color="ink" fontSize="md">{data.judul}</Text>
                      <Box mt={1.5}><StatusPill status="placeholder" /></Box>
                    </Box>
                  </Flex>
                  <AccordionIcon />
                </AccordionButton>
                <AccordionPanel pb={7} px={7}>
                  <Text
                    fontSize="2xs"
                    fontWeight={700}
                    letterSpacing="0.12em"
                    textTransform="uppercase"
                    color="mute"
                    mb={4}
                  >
                    Perlu dikonfirmasi ke pemilik bisnis
                  </Text>
                  <Stack spacing={0}>
                    {data.butuhKonfirmasi.map((b) => (
                      <Flex key={b} py={3} borderBottom="1px solid" borderColor="line" gap={3} align="flex-start">
                        <Text color="mute" fontSize="sm" fontWeight={600} minWidth="14px">—</Text>
                        <Text fontSize="sm" color="slate" lineHeight="1.65">{b}</Text>
                      </Flex>
                    ))}
                  </Stack>
                </AccordionPanel>
              </AccordionItem>
            );
          })}
        </Accordion>
      </Container>
    </Box>
  );
}
