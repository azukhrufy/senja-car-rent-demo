import { Container, SimpleGrid, Box, Flex, Text, Icon } from '@chakra-ui/react';
import { FaCheckCircle } from 'react-icons/fa';
import { KEYAKINAN, SITE } from '@/data/site';

export default function Trust() {
  return (
    <Box bg="surface" borderBottom="1px solid" borderColor="line">
      <Container maxW="1240px" py={{ base: 10, md: 12 }}>
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 6, md: 10 }}>
          {KEYAKINAN.map((k) => (
            <Flex key={k.judul} gap={3.5} align="flex-start">
              <Icon as={FaCheckCircle} color="brand" mt="3px" flexShrink={0} />
              <Box>
                <Text fontWeight={700} fontSize="sm" color="ink" letterSpacing="-0.01em">
                  {k.judul}
                </Text>
                <Text fontSize="sm" color="mute" mt={1} lineHeight="1.6">
                  {k.detail}
                </Text>
              </Box>
            </Flex>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
