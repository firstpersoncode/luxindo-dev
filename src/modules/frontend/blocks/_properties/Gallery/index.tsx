import React from 'react';
import { VStack } from '@chakra-ui/react';
import GalleryComponent from './GalleryComponent';
import VideoSection from './VideoSection';
import ShareSection from './ShareSection';

interface GalleryProps {
  images: string[];
  video: string;
  socmeds: any[];
}

const Gallery: React.FC<GalleryProps> = ({ images, video, socmeds }) => {
  return (
    <VStack spacing={10} width='100%'>
      <GalleryComponent images={images} />
      {video && <VideoSection video={video} />}
      <ShareSection socmeds={socmeds} />
    </VStack>
  );
};

export default Gallery;
