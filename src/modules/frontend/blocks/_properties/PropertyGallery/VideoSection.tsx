import React from 'react';
import { Box, Flex, Image, Text } from '@chakra-ui/react';

interface VideoSectionProps {
  video: string;
}

const VideoSection: React.FC<VideoSectionProps> = ({ video }) => {
  return (
    <Box
      position='relative'
      width='100%'
      maxWidth='791px'
      margin='80px auto 0'
      height='458px'
    >
      <iframe
        width='100%'
        height='100%'
        src={video}
        title=''
        allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
        allowFullScreen
      />
    </Box>
  );
};

export default VideoSection;
