import React from 'react';
import { VStack } from '@chakra-ui/react';
import GalleryComponent from './GalleryComponent';
import VideoSection from './VideoSection';
import ShareSection from './ShareSection';

interface GalleryProps {
  images: string[];
  video: string;
  title: string;
}

const Gallery: React.FC<GalleryProps> = ({ images, video, title }) => {
  return (
    <VStack bg="brand.surface" spacing={10} width='100%' pb="64px">
      <GalleryComponent images={images} />
      {video && <VideoSection video={video} />}
      <ShareSection title={title} />
    </VStack>
  );
};

export default Gallery;
