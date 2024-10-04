import React from 'react';
import { HStack, Text, Image } from '@chakra-ui/react';

interface PropertyFeatureProps {
  label: string;
  icon: string;
}

const PropertyFeature: React.FC<PropertyFeatureProps> = ({ label, icon }) => (
  <HStack spacing={2}>
    <Image src={icon} alt={label} boxSize="20px" />
    <Text fontSize="12px" fontWeight="500" letterSpacing="1.2px">{label}</Text>
  </HStack>
);

export default PropertyFeature;