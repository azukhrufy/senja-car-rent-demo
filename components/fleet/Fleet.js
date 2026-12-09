import { useState } from 'react';
import {
  Box, Container, SimpleGrid, Heading, Text, Flex, Button, Badge,
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter,
  ModalCloseButton, useDisclosure, Icon, Stack,
} from '@chakra-ui/react';
import { FaUsers, FaCog, FaSuitcase, FaCheck, FaArrowRight } from 'react-icons/fa';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import VehicleArt from '@/components/fleet/VehicleArt';
import { ARMADA, KATEGORI, DISCLAIMER_ARMADA } from '@/data/vehicles';

export default function Fleet({ terpilih, onPilih }) {
  const [kategori, setKategori] = useState('Semua');
  const [detail, setDetail] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const tersaring = ARMADA.filter((m) => kategori === 'Semua' || m.kategori === kategori);

  const bukaDetail = (m) => {
    setDetail(m);
    onOpen();
  };

  return (
    <Box id="armada" py={{ base: 20, md: 28 }} bg="canvas">
      <Container maxW="1240px">
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', lg: 'flex-end' }}
          gap={8}
          mb={12}
        >
          <SectionHead
            eyebrow="Armada"
            title="Pilih kendaraan sesuai kebutuhan perjalanan Anda"
            desc="Dari city car yang lincah untuk dalam kota hingga SUV yang tangguh untuk perjalanan jauh. Semua tampil dengan informasi yang jelas agar Anda bisa membandingkan dengan mudah."
          />
          <Box flexShrink={0}>
            <StatusPill status="demo" />
            <Text fontSize="2xs" color="mute" mt={2} maxW="220px" lineHeight="1.6">
              Data kendaraan bersifat ilustrasi untuk demo.
            </Text>
          </Box>
        </Flex>

        {/* Filter kategori */}
        <Flex gap={2} flexWrap="wrap" mb={10}>
          {KATEGORI.map((k) => {
            const aktif = kategori === k;
            return (
              <Button
                key={k}
                size="sm"
                variant={aktif ? 'primary' : 'outline'}
                borderRadius="full"
                px={5}
                onClick={() => setKategori(k)}
                aria-pressed={aktif}
              >
                {k}
              </Button>
            );
          })}
        </Flex>

        {/* Kartu kendaraan */}
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
          {tersaring.map((m) => {
            const dipilih = terpilih?.id === m.id;
            return (
              <Box
                key={m.id}
                bg="surface"
                borderRadius="xl"
                border="1px solid"
                borderColor={dipilih ? 'brand' : 'line'}
                overflow="hidden"
                transition="all .22s ease"
                position="relative"
                _hover={{ borderColor: 'slate', transform: 'translateY(-3px)', boxShadow: '0 18px 40px rgba(26,22,20,0.09)' }}
              >
                {m.unggulan && (
                  <Badge
                    position="absolute"
                    top={4}
                    right={4}
                    bg="deep"
                    color="brandSoft"
                    fontSize="3xs"
                    px={2.5}
                    py={1}
                    zIndex={2}
                  >
                    Paling Diminati
                  </Badge>
                )}

                {/* Visual ilustratif */}
                <Box bg="soft" px={8} py={7} position="relative">
                  <VehicleArt jenis={m.art} />
                  <Text
                    position="absolute"
                    bottom={2}
                    right={3}
                    fontSize="3xs"
                    color="mute"
                    letterSpacing="0.04em"
                  >
                    Foto ilustrasi
                  </Text>
                </Box>

                <Box p={7}>
                  <Text fontSize="2xs" fontWeight={700} letterSpacing="0.12em" textTransform="uppercase" color="brand">
                    {m.kategori}
                  </Text>
                  <Heading as="h3" fontSize="xl" fontWeight={700} letterSpacing="-0.02em" color="ink" mt={2}>
                    {m.nama}
                  </Heading>

                  <Stack direction="row" spacing={5} mt={4} flexWrap="wrap">
                    <Flex align="center" gap={2} color="slate">
                      <Icon as={FaUsers} color="mute" size="13px" />
                      <Text fontSize="sm">{m.kapasitas}</Text>
                    </Flex>
                    <Flex align="center" gap={2} color="slate">
                      <Icon as={FaCog} color="mute" size="13px" />
                      <Text fontSize="sm">{m.transmisi}</Text>
                    </Flex>
                    <Flex align="center" gap={2} color="slate">
                      <Icon as={FaSuitcase} color="mute" size="13px" />
                      <Text fontSize="sm">Bagasi luas</Text>
                    </Flex>
                  </Stack>

                  <Box mt={6} pt={5} borderTop="1px solid" borderColor="line">
                    <Text fontSize="2xs" color="mute" textTransform="uppercase" letterSpacing="0.1em">
                      Durasi sewa
                    </Text>
                    <Text fontSize="sm" color="ink" mt={1.5} fontWeight={500}>
                      12 jam · 24 jam · mingguan · bulanan
                    </Text>
                    <Text fontSize="2xs" color="mute" mt={2} lineHeight="1.6">
                      Harga spesifik per unit dikonfirmasi admin.
                    </Text>
                  </Box>

                  <Flex gap={3} mt={6}>
                    <Button
                      flex="1"
                      variant={dipilih ? 'gold' : 'primary'}
                      leftIcon={dipilih ? <FaCheck /> : undefined}
                      onClick={() => onPilih(m)}
                    >
                      {dipilih ? 'Terpilih' : 'Pilih Mobil'}
                    </Button>
                    <Button variant="outline" onClick={() => bukaDetail(m)}>
                      Detail
                    </Button>
                  </Flex>
                </Box>
              </Box>
            );
          })}
        </SimpleGrid>

        {/* Disclaimer */}
        <Box mt={12} border="1px solid" borderColor="line" borderRadius="xl" bg="surface" p={7}>
          <Flex gap={3} align="flex-start">
            <StatusPill status="demo" />
            <Text fontSize="sm" color="slate" lineHeight="1.75">
              {DISCLAIMER_ARMADA}
            </Text>
          </Flex>
        </Box>
      </Container>

      {/* Modal detail kendaraan */}
      <Modal isOpen={isOpen} onClose={onClose} size={{ base: 'full', md: 'lg' }} isCentered>
        <ModalOverlay bg="rgba(26,22,20,0.6)" />
        <ModalContent borderRadius="xl" overflow="hidden">
          <ModalHeader bg="soft" pb={0}>
            <Box py={4}>
              <VehicleArt jenis={detail?.art} />
            </Box>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={8}>
            <Text fontSize="2xs" fontWeight={700} letterSpacing="0.12em" textTransform="uppercase" color="brand">
              {detail?.kategori}
            </Text>
            <Heading as="h3" fontSize="2xl" fontWeight={700} letterSpacing="-0.02em" mt={2}>
              {detail?.nama}
            </Heading>

            <SimpleGrid columns={2} spacing={5} mt={7}>
              <Box>
                <Text fontSize="2xs" color="mute" textTransform="uppercase" letterSpacing="0.1em">Kapasitas</Text>
                <Text fontSize="sm" fontWeight={600} mt={1}>{detail?.kapasitas}</Text>
              </Box>
              <Box>
                <Text fontSize="2xs" color="mute" textTransform="uppercase" letterSpacing="0.1em">Transmisi</Text>
                <Text fontSize="sm" fontWeight={600} mt={1}>{detail?.transmisi}</Text>
              </Box>
              <Box>
                <Text fontSize="2xs" color="mute" textTransform="uppercase" letterSpacing="0.1em">Bagasi</Text>
                <Text fontSize="sm" fontWeight={600} mt={1}>{detail?.bagasi}</Text>
              </Box>
              <Box>
                <Text fontSize="2xs" color="mute" textTransform="uppercase" letterSpacing="0.1em">Durasi</Text>
                <Text fontSize="sm" fontWeight={600} mt={1}>12 jam – 1 bulan</Text>
              </Box>
            </SimpleGrid>

            <Box mt={8}>
              <Text fontSize="sm" fontWeight={700} color="ink" mb={3}>Keunggulan</Text>
              <Stack spacing={2.5}>
                {detail?.sorotan?.map((s) => (
                  <Flex key={s} align="center" gap={2.5}>
                    <Icon as={FaCheck} color="success" size="12px" />
                    <Text fontSize="sm" color="slate">{s}</Text>
                  </Flex>
                ))}
              </Stack>
            </Box>

            <Box mt={7} bg="canvas" borderRadius="md" p={5}>
              <Text fontSize="2xs" color="mute" textTransform="uppercase" letterSpacing="0.1em">
                Informasi harga
              </Text>
              <Text fontSize="sm" color="slate" mt={2} lineHeight="1.7">
                Paket harian mulai Rp200.000 / 12 jam. Untuk harga unit ini secara spesifik,
                admin akan mengonfirmasi sesuai tanggal dan durasi sewa Anda.
              </Text>
            </Box>
          </ModalBody>

          <ModalFooter borderTop="1px solid" borderColor="line" gap={3}>
            <Button variant="outline" onClick={onClose}>Tutup</Button>
            <Button
              variant="gold"
              rightIcon={<FaArrowRight />}
              onClick={() => {
                onPilih(detail);
                onClose();
                const el = document.getElementById('booking');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Pilih Mobil Ini
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
