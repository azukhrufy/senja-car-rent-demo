import { useMemo, useState, useEffect } from 'react';
import {
  Box, Container, SimpleGrid, Text, Flex, Button, Icon,
  FormControl, FormLabel, FormErrorMessage, Input, Select, Textarea,
  Badge, Alert, AlertIcon,
} from '@chakra-ui/react';
import { FaWhatsapp, FaInfoCircle, FaCarSide, FaCalendarAlt } from 'react-icons/fa';
import { SectionHead } from '@/components/common/primitives';
import { SITE, LOKASI } from '@/data/site';
import { waLink, rupiah, tanggalPanjang, hitungHari } from '@/lib/format';
import { ARMADA } from '@/data/vehicles';

const PAKET_SEWA = ['Harian (12 jam)', 'Harian (24 jam)', 'Mingguan', 'Bulanan'];

const AWAL = {
  nama: '', wa: '', kendaraan: '', mulai: '', selesai: '',
  paket: PAKET_SEWA[0], lokasi: LOKASI[0].nama, catatan: '',
};

export default function BookingForm({ kendaraanTerpilih, onGantiKendaraan }) {
  const [form, setForm] = useState(AWAL);
  const [sentuh, setSentuh] = useState({});
  const [terkirim, setTerkirim] = useState(false);

  // Kendaraan terpilih dari katalog otomatis mengisi form
  useEffect(() => {
    if (kendaraanTerpilih) {
      setForm((f) => ({ ...f, kendaraan: kendaraanTerpilih.nama }));
    }
  }, [kendaraanTerpilih]);

  const ubah = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setTerkirim(false);
  };

  const blur = (e) => setSentuh((s) => ({ ...s, [e.target.name]: true }));

  const hariIni = new Date().toISOString().split('T')[0];

  const error = useMemo(() => {
    const e = {};
    if (!form.nama.trim()) e.nama = 'Nama lengkap wajib diisi.';
    else if (form.nama.trim().length < 3) e.nama = 'Nama terlalu pendek.';

    if (!form.wa.trim()) e.wa = 'Nomor WhatsApp wajib diisi.';
    else if (!/^[0-9+\-\s()]{8,20}$/.test(form.wa.trim())) e.wa = 'Format nomor tidak valid.';

    if (!form.kendaraan) e.kendaraan = 'Pilih kendaraan terlebih dahulu.';
    if (!form.mulai) e.mulai = 'Tanggal mulai wajib diisi.';
    else if (form.mulai < hariIni) e.mulai = 'Tanggal mulai tidak boleh di masa lalu.';

    if (!form.selesai) e.selesai = 'Tanggal selesai wajib diisi.';
    else if (form.mulai && form.selesai < form.mulai) e.selesai = 'Tanggal selesai harus setelah tanggal mulai.';
    else if (form.selesai < hariIni) e.selesai = 'Tanggal selesai tidak boleh di masa lalu.';

    return e;
  }, [form, hariIni]);

  const valid = Object.keys(error).length === 0;

  const jumlahHari = hitungHari(form.mulai, form.selesai);

  const ringkasan = useMemo(
    () => [
      { label: 'Kendaraan', nilai: form.kendaraan || '—' },
      { label: 'Tanggal mulai', nilai: tanggalPanjang(form.mulai) || '—' },
      { label: 'Tanggal selesai', nilai: tanggalPanjang(form.selesai) || '—' },
      { label: 'Durasi', nilai: jumlahHari ? `${jumlahHari} hari` : '—' },
      { label: 'Paket', nilai: form.paket },
      { label: 'Penjemputan', nilai: form.lokasi },
    ],
    [form, jumlahHari]
  );

  const kirim = (e) => {
    e.preventDefault();
    setSentuh({ nama: true, wa: true, kendaraan: true, mulai: true, selesai: true });
    if (!valid) return;

    const pesan =
      `Halo *${SITE.nama}* \u{1F44B}\n` +
      `Saya ingin mengajukan permintaan sewa mobil:\n\n` +
      `Nama        : ${form.nama}\n` +
      `WhatsApp    : ${form.wa}\n` +
      `Kendaraan   : ${form.kendaraan}\n` +
      `Mulai       : ${tanggalPanjang(form.mulai)}\n` +
      `Selesai     : ${tanggalPanjang(form.selesai)}\n` +
      `Durasi      : ${jumlahHari} hari\n` +
      `Paket       : ${form.paket}\n` +
      `Penjemputan : ${form.lokasi}\n` +
      (form.catatan ? `Catatan     : ${form.catatan}\n` : '') +
      `\nMohon informasi ketersediaan dan harga terbaiknya. Terima kasih.`;

    window.open(waLink(pesan), '_blank', 'noopener');
    setTerkirim(true);
  };

  const lihatError = (n) => sentuh[n] && error[n];

  return (
    <Box id="booking" py={{ base: 20, md: 28 }} bg="soft">
      <Container maxW="1240px">
        <Box mb={12}>
          <SectionHead
            eyebrow="Form Permintaan Sewa"
            title="Ajukan permintaan sewa Anda"
            desc="Isi data di bawah, lalu sistem akan menyusun pesan WhatsApp untuk Anda. Setelah itu admin kami akan mengonfirmasi ketersediaan dan harga finalnya."
          />
        </Box>

        <Flex direction={{ base: 'column', lg: 'row' }} gap={8} align="flex-start">
          <Box
            as="form"
            onSubmit={kirim}
            flex="1.55"
            bg="surface"
            borderRadius="xl"
            p={{ base: 7, md: 10 }}
            w="100%"
          >
            {terkirim && (
              <Alert status="info" borderRadius="md" mb={7} bg="brandPale" color="ink">
                <AlertIcon color="brand" />
                <Text fontSize="sm">
                  Permintaan Anda sudah disiapkan di WhatsApp. Jika jendela tidak terbuka
                  otomatis, periksa tab baru pada peramban Anda.
                </Text>
              </Alert>
            )}

            {kendaraanTerpilih && (
              <Flex
                align="center"
                gap={3}
                bg="brandPale"
                border="1px solid"
                borderColor="brandSoft"
                borderRadius="md"
                p={4}
                mb={7}
              >
                <Icon as={FaCarSide} color="brand" />
                <Box flex="1">
                  <Text fontSize="2xs" color="slate" textTransform="uppercase" letterSpacing="0.1em">
                    Kendaraan terpilih dari katalog
                  </Text>
                  <Text fontSize="sm" fontWeight={700} color="ink">{kendaraanTerpilih.nama}</Text>
                </Box>
                <Button size="sm" variant="ghost" onClick={onGantiKendaraan}>Ubah</Button>
              </Flex>
            )}

            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
              <FormControl isRequired isInvalid={!!lihatError('nama')}>
                <FormLabel fontSize="sm" fontWeight={600} color="ink">Nama lengkap</FormLabel>
                <Input
                  name="nama" value={form.nama} onChange={ubah} onBlur={blur}
                  placeholder="Nama Anda" size="lg" bg="canvas" borderColor="line"
                  _hover={{ borderColor: 'slate' }}
                  _focus={{ borderColor: 'brand', boxShadow: '0 0 0 3px rgba(190,30,80,0.16)' }}
                />
                <FormErrorMessage>{error.nama}</FormErrorMessage>
              </FormControl>

              <FormControl isRequired isInvalid={!!lihatError('wa')}>
                <FormLabel fontSize="sm" fontWeight={600} color="ink">Nomor WhatsApp</FormLabel>
                <Input
                  name="wa" value={form.wa} onChange={ubah} onBlur={blur}
                  placeholder="08xxxxxxxxxx" type="tel" size="lg" bg="canvas" borderColor="line"
                  _hover={{ borderColor: 'slate' }}
                  _focus={{ borderColor: 'brand', boxShadow: '0 0 0 3px rgba(190,30,80,0.16)' }}
                />
                <FormErrorMessage>{error.wa}</FormErrorMessage>
              </FormControl>

              <FormControl isRequired isInvalid={!!lihatError('kendaraan')}>
                <FormLabel fontSize="sm" fontWeight={600} color="ink">Kendaraan</FormLabel>
                <Select
                  name="kendaraan" value={form.kendaraan} onChange={ubah} onBlur={blur}
                  placeholder="Pilih kendaraan" size="lg" bg="canvas" borderColor="line"
                  _focus={{ borderColor: 'brand', boxShadow: '0 0 0 3px rgba(190,30,80,0.16)' }}
                >
                  {ARMADA.map((m) => <option key={m.id} value={m.nama}>{m.nama}</option>)}
                </Select>
                <FormErrorMessage>{error.kendaraan}</FormErrorMessage>
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="sm" fontWeight={600} color="ink">Paket sewa</FormLabel>
                <Select
                  name="paket" value={form.paket} onChange={ubah}
                  size="lg" bg="canvas" borderColor="line"
                  _focus={{ borderColor: 'brand', boxShadow: '0 0 0 3px rgba(190,30,80,0.16)' }}
                >
                  {PAKET_SEWA.map((p) => <option key={p} value={p}>{p}</option>)}
                </Select>
              </FormControl>

              <FormControl isRequired isInvalid={!!lihatError('mulai')}>
                <FormLabel fontSize="sm" fontWeight={600} color="ink">Tanggal mulai</FormLabel>
                <Input
                  name="mulai" type="date" value={form.mulai} onChange={ubah} onBlur={blur}
                  min={hariIni} size="lg" bg="canvas" borderColor="line"
                  _focus={{ borderColor: 'brand', boxShadow: '0 0 0 3px rgba(190,30,80,0.16)' }}
                />
                <FormErrorMessage>{error.mulai}</FormErrorMessage>
              </FormControl>

              <FormControl isRequired isInvalid={!!lihatError('selesai')}>
                <FormLabel fontSize="sm" fontWeight={600} color="ink">Tanggal selesai</FormLabel>
                <Input
                  name="selesai" type="date" value={form.selesai} onChange={ubah} onBlur={blur}
                  min={form.mulai || hariIni} size="lg" bg="canvas" borderColor="line"
                  _focus={{ borderColor: 'brand', boxShadow: '0 0 0 3px rgba(190,30,80,0.16)' }}
                />
                <FormErrorMessage>{error.selesai}</FormErrorMessage>
              </FormControl>
            </SimpleGrid>

            {/* Lokasi penjemputan & catatan sengaja dibuat baris tersendiri
                agar tidak berdesakan dengan field lain dan lebih mudah diisi. */}
            <SimpleGrid columns={1} spacing={6} mt={6}>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight={600} color="ink">Lokasi penjemputan</FormLabel>
                <Select
                  name="lokasi" value={form.lokasi} onChange={ubah}
                  size="lg" bg="canvas" borderColor="line"
                  _focus={{ borderColor: 'brand', boxShadow: '0 0 0 3px rgba(190,30,80,0.16)' }}
                >
                  {LOKASI.map((l) => <option key={l.nama} value={l.nama}>{l.nama} — {l.kota}</option>)}
                  <option value="Lokasi lain (konfirmasi ke admin)">Lokasi lain (konfirmasi ke admin)</option>
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel fontSize="sm" fontWeight={600} color="ink">Catatan tambahan</FormLabel>
                <Textarea
                  name="catatan" value={form.catatan} onChange={ubah}
                  placeholder="Contoh: perjalanan ke Lembang, berangkat pagi"
                  rows={3} size="lg" bg="canvas" borderColor="line"
                  resize="vertical"
                  _focus={{ borderColor: 'brand', boxShadow: '0 0 0 3px rgba(190,30,80,0.16)' }}
                />
              </FormControl>
            </SimpleGrid>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              w="100%"
              mt={9}
              leftIcon={<FaWhatsapp />}
              isDisabled={!valid}
              _disabled={{ opacity: 0.45, cursor: 'not-allowed' }}
            >
              Kirim Permintaan via WhatsApp
            </Button>

            <Flex align="flex-start" gap={2.5} mt={5}>
              <Icon as={FaInfoCircle} color="mute" size="14px" mt="3px" />
              <Text fontSize="2xs" color="mute" lineHeight="1.7">
                Form ini adalah <strong>permintaan penawaran (inquiry)</strong>, bukan reservasi
                terkonfirmasi. Data Anda hanya dipakai untuk menyusun pesan WhatsApp dan tidak
                disimpan di website ini.
              </Text>
            </Flex>
          </Box>

          <Box
            flex="1"
            bg="surface"
            border="1px solid"
            borderColor="line"
            borderRadius="xl"
            p={8}
            position="sticky"
            top="100px"
            w="100%"
          >
            <Flex align="center" gap={2.5} mb={6}>
              <Icon as={FaCalendarAlt} color="brand" />
              <Text fontSize="sm" fontWeight={700} color="ink" letterSpacing="-0.01em">
                Ringkasan Permintaan
              </Text>
            </Flex>

            <Box>
              {ringkasan.map((r) => (
                <Flex
                  key={r.label}
                  justify="space-between"
                  align="baseline"
                  py={3}
                  borderBottom="1px solid"
                  borderColor="line"
                  gap={4}
                >
                  <Text fontSize="sm" color="mute" flexShrink={0}>{r.label}</Text>
                  <Text fontSize="sm" fontWeight={600} color="ink" textAlign="right" noOfLines={2}>
                    {r.nilai}
                  </Text>
                </Flex>
              ))}
            </Box>

            <Box mt={7} bg="canvas" borderRadius="md" p={5}>
              <Text fontSize="2xs" color="brandDark" textTransform="uppercase" letterSpacing="0.1em">
                Estimasi
              </Text>
              <Text fontSize="sm" color="slate" mt={2} lineHeight="1.7">
                {jumlahHari
                  ? `Durasi sewa ${jumlahHari} hari. Harga final dikonfirmasi admin sesuai kendaraan dan tanggal yang dipilih.`
                  : 'Lengkapi tanggal untuk melihat estimasi durasi sewa.'}
              </Text>
            </Box>

            <Flex mt={5} gap={2} align="flex-start">
              <Badge bg="brandPale" color="brandDark" fontSize="3xs" flexShrink={0}>
                Inquiry
              </Badge>
              <Text fontSize="2xs" color="slate" lineHeight="1.7">
                Belum ada pembayaran atau penguncian unit pada tahap ini.
              </Text>
            </Flex>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
