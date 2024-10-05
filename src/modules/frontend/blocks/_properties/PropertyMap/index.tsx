import React from 'react'
import { Box, Container, Flex, Image } from '@chakra-ui/react'

interface MapComponentProps {
  lat: string
  lng: string
}

const MapComponent: React.FC<MapComponentProps> = ({ lat, lng }) => {
  return (
    <Box bg="brand.surface">
      <Container  px={{ base: '24px', md: '48px' }} maxW="container.xl" mb="-100px">
        <Box position="relative" width="100%" margin="80px auto 0" pb="56%">
          <Box position="absolute" width="100%" height="100%" top={0} left={0}>
            <iframe
              src={`https://maps.google.com/maps?q=${lat}, ${lng}&z=15&output=embed`}
              width="100%"
              height="100%"
              loading="lazy"
            ></iframe>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default MapComponent
