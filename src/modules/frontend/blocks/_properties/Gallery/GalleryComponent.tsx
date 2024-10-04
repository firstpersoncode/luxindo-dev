import React from 'react';
import {
  Box,
  Button,
  Flex,
  Image,
  Text,
  VStack,
} from '@chakra-ui/react';

interface GalleryComponentProps {
  images: string[];
}

const GalleryComponent: React.FC<GalleryComponentProps> = ({ images }) => {
  return (
    <Box width="100%" maxWidth="1184px" margin="0 auto">
      <Flex flexWrap="wrap" justifyContent="space-between">
        {images.slice(0, 2).map((image, index) => (
          <Image
            key={index}
            src={image}
            alt={`Gallery image ${index + 1}`}
            width="576px"
            objectFit="contain"
            marginBottom="32px"
          />
        ))}
      </Flex>
      <Image
        src={images[2]}
        alt="Full width gallery image"
        width="100%"
        objectFit="contain"
        marginBottom="32px"
      />
      <Flex justifyContent="space-between">
        {images.slice(3, 5).map((image, index) => (
          <Image
            key={index}
            src={image}
            alt={`Gallery image ${index + 4}`}
            width="48%"
            objectFit="contain"
          />
        ))}
      </Flex>
      <Button
        backgroundColor="#C1A283"
        color="#FFF"
        fontSize="24px"
        fontWeight="600"
        marginTop="48px"
        padding="8px 16px"
        display="flex"
        alignItems="center"
        justifyContent="center"
        width="100%"
      >
        LOAD MORE
        <Image
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/9d7c142dc4fe137f1104876cc9b0c0a8efbd2d85b22ef8402b756178be9bc2e9?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185"
          alt=""
          width="24px"
          marginLeft="8px"
        />
      </Button>
    </Box>
  );
};

export default GalleryComponent;