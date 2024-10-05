import React from 'react';
import { Box, Text, Image, VStack } from '@chakra-ui/react';

interface PropertyStatProps {
  label: string;
  value: number | string;
  icon: any;
}

const PropertyStat: React.FC<PropertyStatProps> = ({ title, value, icon }) => (
  <Box textAlign="center" width="162px" p={4}>
    <Text fontSize="36px" fontWeight="600" color="#C1A283">{value}</Text>
    <VStack spacing={2} alignItems="center">
      {icon?.url && <Image src={icon.url} alt={icon.alt || ""} boxSize="20px" />}
      <Text fontSize="12px" fontWeight="500" letterSpacing="1.2px">{title}</Text>
    </VStack>
  </Box>
);

export default PropertyStat;