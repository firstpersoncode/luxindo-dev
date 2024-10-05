import React from 'react'
import { Box, Text, Image, VStack } from '@chakra-ui/react'

interface PropertyStatProps {
  title: string
  value: number | string
  icon: any
}

const PropertyStat: React.FC<PropertyStatProps> = ({ title, value, icon }) => (
  <Box textAlign="center">
    <Text
      textTransform="uppercase"
      className="cormorant"
      fontSize="36px"
      fontWeight="600"
      color="#C1A283"
    >
      {value}
    </Text>
    <VStack spacing={2} alignItems="center">
      {icon?.url && <Image src={icon.url} alt={icon.alt || ''} boxSize="20px" />}
      <Text fontSize="12px" fontWeight="500">
        {title}
      </Text>
    </VStack>
  </Box>
)

export default PropertyStat
