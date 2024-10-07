import React from 'react'
import { Box, Flex, Image, Text } from '@chakra-ui/react'
import Container from '@mui/material/Container'

interface VideoSectionProps {
  video: string
}

const VideoSection: React.FC<VideoSectionProps> = ({ video }) => {
  return (
    <Container maxWidth="lg" sx={{ px: { xs: '24px', md: '48px' } }}>
      <Box position="relative" width="100%" pb="56%">
        <Box position="absolute" width="100%" height="100%" top={0} left={0}>
          <iframe
            width="100%"
            height="100%"
            src={video}
            title=""
            allowFullScreen
            style={{ border: 'none' }}
            loading="lazy"
          />
        </Box>
      </Box>
    </Container>
  )
}

export default VideoSection
