import React from 'react';
import { VStack } from '@chakra-ui/react';
import GalleryComponent from './GalleryComponent';
import VideoSection from './VideoSection';
import ShareSection from './ShareSection';

interface GalleryProps {
  images: string[];
  videoThumbnail: string;
}

const Gallery: React.FC<GalleryProps> = ({ images, videoThumbnail }) => {
  return (
    <VStack spacing={10} width="100%">
      <GalleryComponent images={images} />
      <VideoSection videoThumbnail={videoThumbnail} />
      <ShareSection />
    </VStack>
  );
};

export default Gallery;