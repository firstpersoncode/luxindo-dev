import React from 'react';
import { Box, Flex, Text, Image } from '@chakra-ui/react';

interface GoogleMapProps {
  officeAddress: string;
}

const GoogleMap: React.FC<GoogleMapProps> = ({ officeAddress }) => {
  return (
    <Box bg="#FFFFFF" minH="629px" py="48px" px={{ base: '20px', md: '128px' }}>
      <Flex direction="column" maxW="1184px" mx="auto">
        <Box w="100%" mb="32px">
          <Image
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/6b96c3ebad9b5ee8a417553670af306169e5b718edf94bbf60cc69dd20e6c247?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185"
            alt="Google Map"
            w="100%"
            objectFit="contain"
          />
        </Box>
        <Flex
          justify="space-between"
          align="flex-start"
          wrap="wrap"
          gap={{ base: '20px', md: '100px' }}
        >
          <Text
            fontSize="16px"
            fontWeight="500"
            letterSpacing="0.8px"
            color="#333333"
          >
            OFFICE
          </Text>
          <Text fontSize="12px" fontWeight="400" color="#333333" maxW="230px">
            {officeAddress}
          </Text>
        </Flex>
      </Flex>
    </Box>
  );
};

export default GoogleMap;