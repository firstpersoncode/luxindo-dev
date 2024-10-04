import React from 'react';
import { Box, Image, VStack, Text, Divider, Flex } from '@chakra-ui/react';

interface PropertyCardProps {
  image: string;
  title: string;
  type: string;
  price: number;
  landSize: number;
  buildingSize: number;
  bedrooms: number;
  bathrooms: number;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  image,
  title,
  type,
  price,
  landSize,
  buildingSize,
  bedrooms,
  bathrooms,
}) => {
  return (
    <Box width="464px" minWidth="240px" flexGrow={1}>
      <Box position="relative">
        <Image src={image} alt={title} width="100%" objectFit="cover" />
        <Flex
          position="absolute"
          bottom="0"
          left="0"
          right="0"
          bg="linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0))"
          color="#FFFFFF"
          p="24px"
          justifyContent="space-between"
        >
          <VStack align="flex-start" spacing="16px">
            <Text fontSize="12px" letterSpacing="0.6px">
              Land Size
            </Text>
            <Text fontSize="16px">{landSize} M²</Text>
          </VStack>
          <VStack align="flex-start" spacing="16px">
            <Text fontSize="12px" letterSpacing="0.6px">
              Building Size
            </Text>
            <Text fontSize="16px">{buildingSize} M²</Text>
          </VStack>
          <VStack align="flex-start" spacing="16px">
            <Text fontSize="12px" letterSpacing="0.6px">
              Bedroom
            </Text>
            <Text fontSize="16px">{bedrooms}</Text>
          </VStack>
          <VStack align="flex-start" spacing="16px">
            <Text fontSize="12px" letterSpacing="0.6px">
              Bathroom
            </Text>
            <Text fontSize="16px">{bathrooms}</Text>
          </VStack>
        </Flex>
      </Box>
      <Box bg="#FFFFFF" p="24px">
        <VStack align="stretch" spacing="24px">
          <Text
            fontSize="24px"
            fontWeight="600"
            color="#333333"
            letterSpacing="-0.48px"
          >
            {title}
          </Text>
          <Divider borderColor="#DCE0E5" />
          <Flex justifyContent="space-between" alignItems="center">
            <Text
              color="#257BDF"
              fontSize="16px"
              fontWeight="500"
              letterSpacing="0.8px"
            >
              {type}
            </Text>
            <Text color="#C1A283" fontSize="16px" fontWeight="500">
              IDR {price.toLocaleString()}
            </Text>
          </Flex>
        </VStack>
      </Box>
    </Box>
  );
};

export default PropertyCard;