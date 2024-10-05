import React from 'react'
import { Box, Heading, Text, VStack } from '@chakra-ui/react'
import Image from '../../_components/Image'

interface HeroProps {
  image: any
}

const Hero: React.FC<HeroProps> = ({ image }) => {
  return (
    <Box
      position="relative"
      minHeight="900px"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      textAlign="center"
      padding="363px 0"
    >
      <Box position="absolute" width="100%" height="100%" top={0} left={0}>
        <Image src={image.url} alt={image.alt || ''} fill style={{ objectFit: 'cover' }} />
      </Box>
      <VStack spacing={4} position="relative" zIndex={1}>
        <Heading as="h1" fontSize="90px" fontWeight="400" color="#FFFFFF">
          Contact Us
        </Heading>
        <Text fontSize="48px" fontWeight="500" color="#FFFFFF">
          WE ARE HERE FOR YOU
        </Text>
      </VStack>
    </Box>
  )
}

export default Hero
