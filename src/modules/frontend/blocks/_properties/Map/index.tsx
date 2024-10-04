import React from 'react';
import { Box, Flex, Image } from '@chakra-ui/react';

interface MapComponentProps {
  imageUrl: string;
}

const MapComponent: React.FC<MapComponentProps> = ({ imageUrl }) => {
  return (
    <Flex
      width="100%"
      flexDirection="column"
      alignItems="center"
      justifyContent="start"
    >
      <Box
        width="1184px"
        maxWidth="100%"
        display="flex"
        flexDirection="column"
        alignItems="flex-end"
        justifyContent="center"
      >
        <Image
          src={imageUrl}
          alt="Map"
          objectFit="contain"
          objectPosition="center"
          width="100%"
          aspectRatio={1.97}
          loading="lazy"
        />
      </Box>
    </Flex>
  );
};

export default MapComponent;