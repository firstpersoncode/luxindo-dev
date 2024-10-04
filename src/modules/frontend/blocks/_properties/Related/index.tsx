import React from 'react';
import { Box, Flex, Text, VStack, Button, Image } from '@chakra-ui/react';
import PropertyCard from '@/modules/frontend/_components/Card';

interface Property {
  id: string;
  image: string;
  title: string;
  type: string;
  price: number;
  landSize: number;
  buildingSize: number;
  bedrooms: number;
  bathrooms: number;
}

interface RelatedListProps {
  properties: Property[];
}

const RelatedList: React.FC<RelatedListProps> = ({ properties }) => {
  return (
    <Box bg="#F9F7F5" py="128px">
      <VStack spacing="80px" align="stretch">
        <Text
          fontSize="64px"
          fontWeight="400"
          textAlign="right"
          color="#333333"
        >
          You Might Like
        </Text>
        <Flex flexWrap="wrap" justifyContent="space-between" gap="24px">
          {properties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </Flex>
        <Button
          alignSelf="center"
          bg="#C1A283"
          color="#FFFFFF"
          fontSize="24px"
          fontWeight="600"
          px="16px"
          py="8px"
          borderRadius="0"
          rightIcon={<Image src="https://cdn.builder.io/api/v1/image/assets/TEMP/05e5816b80b9af901e8cb5cbaba966f7a900a74025a8a68a24913990c608a8f0?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185" alt="" boxSize="24px" />}
        >
          VIEW MORE
        </Button>
      </VStack>
    </Box>
  );
};

export default RelatedList;