import React from 'react';
import { VStack, Text, Flex, Image } from '@chakra-ui/react';

const ShareSection: React.FC = () => {
  return (
    <VStack spacing={5} marginTop="80px" alignItems="center">
      <Text color="#333333" fontSize="16px" fontWeight="500" letterSpacing="0.8px">
        SHARE THIS PROPERTY
      </Text>
      <Flex gap="16px">
        <Image src="https://cdn.builder.io/api/v1/image/assets/TEMP/af798f85f90909f8f9eca82f51527fbf0358608dc33b01139b84c69af4d341ae?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185" alt="Share on Facebook" width="20px" />
        <Image src="https://cdn.builder.io/api/v1/image/assets/TEMP/2dbc1fd7bbdcf71e20d99b9efa91c567041232b436d768e47dee6aa44f51497b?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185" alt="Share on Twitter" width="20px" />
        <Image src="https://cdn.builder.io/api/v1/image/assets/TEMP/fe554af941a3ff0b31be40876193f51b313dddb5519fd1d81aeb4036224f7c14?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185" alt="Share on Instagram" width="20px" />
      </Flex>
    </VStack>
  );
};

export default ShareSection;