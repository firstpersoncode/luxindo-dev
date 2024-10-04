import React from 'react';
import { Box, Text, Image, VStack } from '@chakra-ui/react';

interface PropertyStatProps {
  label: string;
  value: number | string;
  icon: string;
}

const PropertyStat: React.FC<PropertyStatProps> = ({ label, value, icon }) => (
  <Box textAlign="center" width="162px" p={4}>
    <Text fontSize="36px" fontWeight="600" color="#C1A283">{value}</Text>
    <VStack spacing={2} alignItems="center">
      <Image src={icon} alt={label} boxSize="20px" />
      <Text fontSize="12px" fontWeight="500" letterSpacing="1.2px">{label}</Text>
    </VStack>
  </Box>
);

export default PropertyStat;