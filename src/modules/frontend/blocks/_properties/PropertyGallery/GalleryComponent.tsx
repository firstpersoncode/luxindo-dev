import React from 'react';
import { Box, Button, Flex, Text, VStack } from '@chakra-ui/react';
import Image from '@/modules/frontend/_components/Image';

interface GalleryComponentProps {
  images: any[];
}

const GalleryComponent: React.FC<GalleryComponentProps> = ({ images }) => {
  return (
    <Box width='100%' maxWidth='1184px' margin='0 auto'>
      <Flex flexWrap='wrap' justifyContent='space-between'>
        {images.slice(0, 2).map((image, index) => (
          <Image
            key={index}
            src={image.file?.url}
            alt={`Gallery image ${index + 1}`}
            width={500}
            height={500}
          />
        ))}
      </Flex>
      {images[2]?.file?.url && (
        <Image
          src={images[2]?.file?.url}
          alt='Full width gallery image'
          height={500}
          width={500}
        />
      )}
      <Flex justifyContent='space-between'>
        {images.slice(3, 5).map((image, index) => (
          <Image
            key={index}
            src={image.file?.url}
            alt={`Gallery image ${index + 4}`}
            width={500}
            height={500}
          />
        ))}
      </Flex>
      <Button
        backgroundColor='#C1A283'
        color='#FFF'
        fontSize='24px'
        fontWeight='600'
        marginTop='48px'
        padding='8px 16px'
        display='flex'
        alignItems='center'
        justifyContent='center'
        width='100%'
      >
        LOAD MORE
      </Button>
    </Box>
  );
};

export default GalleryComponent;
