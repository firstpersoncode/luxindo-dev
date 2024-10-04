import React from 'react';
import { Box, Flex, Image } from '@chakra-ui/react';

interface MapComponentProps {
  lat: string;
  lng: string;
}

const MapComponent: React.FC<MapComponentProps> = ({ lat, lng }) => {
  // const iframeUrl = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d246.5064742521046!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sid!4v1728074526285!5m2!1sen!2sid`;
  return (
    <Flex
      width='100%'
      flexDirection='column'
      alignItems='center'
      justifyContent='start'
    >
      {/* <iframe
        src={iframeUrl}
        width='600'
        height='450'
        allowfullscreen=''
        loading='lazy'
        referrerpolicy='no-referrer-when-downgrade'
      ></iframe> */}
       <iframe
        src={`https://maps.google.com/maps?q=${lat}, ${lng}&z=15&output=embed`}
        width="600"
        height="450"
        loading="lazy"
      ></iframe>
    </Flex>
  );
};

export default MapComponent;
