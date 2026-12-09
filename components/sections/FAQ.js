import {
  Box, Container, Accordion, AccordionItem, AccordionButton,
  AccordionPanel, AccordionIcon, Text, Flex, Icon,
} from '@chakra-ui/react';
import { FaMinus, FaPlus, FaWhatsapp } from 'react-icons/fa';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import { FAQ as DATA_FAQ, SITE } from '@/data/site';
import { waLink, rupiah, tanggalPanjang, hitungHari } from '@/lib/format';

export default function FAQ() {
  return (
    <Box id="faq" py={{ base: 20, md: 28 }} bg="canvas">
      <Container maxW="880px">
        <Box textAlign="center" mb={12}>
          <SectionHead
            align="center"
            eyebrow="Pertanyaan Umum"
            title="Hal yang sering ditanyakan"
            desc="Jika pertanyaan Anda belum terjawab, silakan langsung menghubungi admin kami."
          />
        </Box>

        <Accordion allowMultiple>
          {DATA_FAQ.map((item) => (
            <AccordionItem
              key={item.tanya}
              border="1px solid"
              borderColor="line"
              borderRadius="xl"
              mb={3}
              overflow="hidden"
              bg="surface"
            >
              {({ isExpanded }) => (
                <>
                  <AccordionButton
                    py={6}
                    px={7}
                    _hover={{ bg: 'soft' }}
                    _expanded={{ bg: 'deep', color: 'white' }}
                    transition="all .2s ease"
                  >
                    <Box flex="1" textAlign="left" fontWeight={600} fontSize="md">
                      {item.tanya}
                    </Box>
                    <Icon as={isExpanded ? FaMinus : FaPlus} size="13px" />
                  </AccordionButton>
                  <AccordionPanel pb={7} px={7} bg="surface">
                    <Text fontSize="sm" color="slate" lineHeight="1.85">
                      {item.jawab}
                    </Text>
                    {item.status !== 'terverifikasi' && (
                      <Box mt={4}><StatusPill status={item.status} /></Box>
                    )}
                  </AccordionPanel>
                </>
              )}
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </Box>
  );
}
