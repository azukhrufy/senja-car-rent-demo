import { useState, useCallback } from 'react';
import Head from 'next/head';
import { Box, Button, Icon, Text } from '@chakra-ui/react';
import { FaWhatsapp } from 'react-icons/fa';

import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import Trust from '@/components/sections/Trust';
import Fleet from '@/components/fleet/Fleet';
import Pricing from '@/components/sections/Pricing';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Requirements from '@/components/sections/Requirements';
import PickupLocations from '@/components/sections/PickupLocations';
import BookingForm from '@/components/sections/BookingForm';
import GoogleReviews from '@/components/sections/GoogleReviews';
import FAQ from '@/components/sections/FAQ';
import FinalCTA from '@/components/sections/FinalCTA';
import Footer from '@/components/layout/Footer';

import { SITE } from '@/data/site';
import { waLink } from '@/lib/format';

export default function Home() {
  // Pemilihan kendaraan dibagikan antara katalog dan form booking
  const [kendaraanTerpilih, setKendaraanTerpilih] = useState(null);

  const pilihKendaraan = useCallback((m) => {
    setKendaraanTerpilih(m);
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const hapusPilihan = useCallback(() => {
    setKendaraanTerpilih(null);
  }, []);

  return (
    <>
      <Head>
        <meta name="theme-color" content="#221C18" />
      </Head>

      <Navbar />

      <Box as="main" id="konten-utama">
        <Hero />
        <Trust />
        <Fleet terpilih={kendaraanTerpilih} onPilih={pilihKendaraan} />
        <Pricing />
        <WhyChooseUs />
        <Requirements />
        <PickupLocations />
        <BookingForm kendaraanTerpilih={kendaraanTerpilih} onGantiKendaraan={hapusPilihan} />
        <GoogleReviews />
        <FAQ />
        <FinalCTA />
      </Box>

      <Footer />

      {/* Tombol WhatsApp melayang — sengaja dibuat tidak dominan
          agar tidak berebut perhatian dengan CTA utama "Booking" */}
      <Button
        as="a"
        href={waLink(`Halo ${SITE.nama}, saya ingin menanyakan ketersediaan kendaraan.`)}
        target="_blank"
        rel="noopener"
        position="fixed"
        bottom={{ base: 5, md: 6 }}
        right={{ base: 5, md: 6 }}
        zIndex="tooltip"
        bg="#25D366"
        color="white"
        borderRadius="full"
        w="52px"
        h="52px"
        minW="52px"
        p={0}
        boxShadow="0 8px 22px rgba(37,211,102,0.30)"
        _hover={{ bg: '#1EBE5A', transform: 'translateY(-2px)' }}
        aria-label="Chat WhatsApp"
        title="Chat WhatsApp"
      >
        <Icon as={FaWhatsapp} boxSize={6} />
      </Button>
    </>
  );
}
