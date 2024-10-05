import React from 'react';
import { HStack, Text, Image } from '@chakra-ui/react';

interface PropertyFeatureProps {
  title: string;
  icon: any;
}

const PropertyFeature: React.FC<PropertyFeatureProps> = ({ title, icon }) => (
  <HStack spacing={2}>
    {icon?.url && <Image src={icon.url} alt={icon.alt || ''} boxSize='20px' />}
    <Text fontSize='12px' textTransform="uppercase" fontWeight='500'>
      {title}
    </Text>
  </HStack>
);

export default PropertyFeature;
