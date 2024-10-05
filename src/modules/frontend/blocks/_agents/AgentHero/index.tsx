import React from 'react';
import { Box, Container, Heading, Text, VStack } from '@chakra-ui/react';
import Image from '@/modules/frontend/_components/Image';
import { useContextProvider } from '@/modules/frontend/globals/providers';

interface HeroAgentProps {
  image: any;
  title: string;
  name: string;
}

const HeroAgent: React.FC<HeroAgentProps> = ({ image, title, name }) => {
  const { locale, getLocale } = useContextProvider();
  return (
    <Box position='relative' h='65vh' width='100%'>
      {image?.url && (
        <Image
          src={image.url}
          alt={image.alt || ''}
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      )}
      <Container
        maxW='container.xl'
        height='100%'
        position='relative'
        display='flex'
        alignItems='center'
        justifyContent='center'
        px={{ base: '24px', md: '48px' }}
      >
        <VStack spacing={4} align='center'>
          <Heading as='h2' fontSize='90px' fontWeight='400' color='#FFFFFF'>
            {getLocale('Agent')}
          </Heading>
          <Heading as='h1' fontSize='48px' fontWeight='500' color='#FFFFFF'>
            {name}
          </Heading>
          <Text fontSize='16px' fontWeight='400' color='#FFFFFF'>
            {title}
          </Text>
        </VStack>
      </Container>
    </Box>
  );
};

export default HeroAgent;
