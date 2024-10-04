import React from 'react';
import { Box, Flex, Image, Text } from '@chakra-ui/react';

interface VideoSectionProps {
  videoThumbnail: string;
}

const VideoSection: React.FC<VideoSectionProps> = ({ videoThumbnail }) => {
  return (
    <Box
      position="relative"
      width="100%"
      maxWidth="791px"
      margin="80px auto 0"
      height="458px"
    >
      <Image
        src={videoThumbnail}
        alt="Video thumbnail"
        objectFit="cover"
        width="100%"
        height="100%"
      />
      <Flex
        position="absolute"
        top="50%"
        left="50%"
        transform="translate(-50%, -50%)"
        alignItems="center"
        color="#C1A283"
        fontSize="30px"
        fontWeight="600"
      >
        <Image
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/d0ab7a7bcd6596be046e6240a5021cb9ea03b6c25a6fa371c96438fc0f890f49?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185"
          alt=""
          width="50px"
          marginRight="8px"
        />
        <Text>WATCH VIDEO</Text>
      </Flex>
    </Box>
  );
};

export default VideoSection;