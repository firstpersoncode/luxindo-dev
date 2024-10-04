import React from 'react';
import { Box, Flex, Text, Image, VStack, HStack, Divider, Container } from '@chakra-ui/react';
import PropertyFeature from './PropertyFeature';
import PropertyStat from './PropertyStat';

interface InfoProps {
  referenceCode: string;
  landSize: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  yearBuilt: number;
  electricity: number;
  ownershipType: string;
  ownershipValidity: string;
  description: string;
}

const Info: React.FC<InfoProps> = ({
  referenceCode,
  landSize,
  area,
  bedrooms,
  bathrooms,
  yearBuilt,
  electricity,
  ownershipType,
  ownershipValidity,
  description,
}) => {
  const stats = [
    { label: 'LANDSIZE (m2)', value: landSize, icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/ad8478c94da6e210ee3b22488a839df4c1a54c61eba68da53b312a37a6e3019c?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'AREA (m2)', value: area, icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/813c2fadb3a89fda78cd95e3e5518058e228f963da855759d8834bc0fd21f05e?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'BEDROOM', value: bedrooms, icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/41a5534bf29f837379e4c7d7c01c0701ddfe936040abd4bc05c35549a559d52b?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'BATHROOM', value: bathrooms, icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/2a34ba064ad382f14c128c66e890ba864389709985ff184f9cd10d8f741938cb?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'YEAR BUILT', value: yearBuilt, icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/23131da5f28ec7578e88cf776ea5f3ef762b322a0508a7c0410e5c46706ade11?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'ELECTRICITY (W)', value: `${electricity / 1000}K`, icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/9d901ea1ad02c483622de1cf8e7ecda2af51c647c184f73ea32b0752a6202c03?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
  ];

  const features = [
    { label: 'CONTEMPORARY MINIMALIST', icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/8553548c133aff1955fb7a9ab2cb5745d6d8556785a06a757822874d8c7a217e?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'ENCLOSED KITCHEN', icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/4e718436abea085039412b63c88a73f1be970596fe9695edb8b6af101593c781?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'SECURITY', icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/c9db562809c2a669a4023c78089c80434f487cdf736d26e517dc8c280f5723ce?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'DRILLED WELL', icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/bd76ffb8eed3ffeb162904af2b650d20e61f02dee04850359690ed3ba24fb220?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'FULLY FURNISHED', icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/839c6f3dd686d13076ed351fee44978b664dca8635d0119857113116ce108e6a?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'ENCLOSED LIVING AREA', icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/3f252dc4685c0cbb0f0d596275007843f4eb14d655cb20ace583ad0ab5f44d3f?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'SWIMMING POOL', icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/cbda826914edd266920e2eac9afb182b5203ea4071da81f1b85ed933e6698a67?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'INTERNET', icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/767d5a1012c60a91f8255bc95bcff5372cf7a30c28889d68d4947825244032b4?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'RESIDENTIAL ZONING', icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/46fda41ef86baca6383c5bfdcfae0ec64f9be4b790254d3102315615dea4a7e0?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
    { label: 'TV CABLE', icon: 'https://cdn.builder.io/api/v1/image/assets/TEMP/e30fecb3a3775a9abedd61e6e2d33f5a2e0793377313974a4d765738fdea5f6a?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185' },
  ];

  return (
    <Box bg="brand.surface" position="relative">
      <Container maxWidth="container.xl">
     

     <Box mt="-200px">
     <Flex justifyContent="space-between" flexWrap="wrap" mb={6}>
        <Box>
          <Text fontSize="16px" fontWeight="500" color="white">REFERENCE CODE:</Text>
          <Text fontSize="24px" fontWeight="600" color="white">{referenceCode}</Text>
        </Box>
        <Box>
          <Text fontSize="16px" fontWeight="500" color="white">SHARE</Text>
          <HStack spacing={4}>
            <Image src="https://cdn.builder.io/api/v1/image/assets/TEMP/39a56101e1cc6aa51a823f960bb3ceba7cb3d2dff7627528868e0a73e9cf38db?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185" alt="Share icon 1" boxSize="20px" />
            <Image src="https://cdn.builder.io/api/v1/image/assets/TEMP/ae5759406701dd8e13b1521d49e33250aadcf102a8ab4dd889a9156b6e659dd1?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185" alt="Share icon 2" boxSize="20px" />
            <Image src="https://cdn.builder.io/api/v1/image/assets/TEMP/04009688b955f78ea8304b62708c8848e242fa6d03fa28624e65ead9af7cc78b?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185" alt="Share icon 3" boxSize="20px" />
          </HStack>
        </Box>
      </Flex>

      <Box bg="white" p={8}>
        <Flex justifyContent="space-between" flexWrap="wrap">
          {stats.map((stat, index) => (
            <PropertyStat key={index} {...stat} />
          ))}
        </Flex>

        <Box bg="#F6F1ED" mt={14} p={4} position="relative">
          <Flex justifyContent="space-between" alignItems="center">
            <HStack>
              <Image src="https://cdn.builder.io/api/v1/image/assets/TEMP/843bbf75eb57f45b375106150d6c65f5eec5ddc99a43606add30c08859bc0048?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185" alt="Ownership icon" boxSize="20px" />
              <Text fontSize="12px" fontWeight="500" letterSpacing="1.2px">OWNERSHIP</Text>
            </HStack>
            <Box textAlign="right">
              <Text fontSize="24px" fontWeight="700" color="#257BDF">{ownershipType}</Text>
              <Text fontSize="14px" mt={2}>{ownershipValidity}</Text>
            </Box>
          </Flex>
          <Image
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/62e728e92ce973a939ffb91eedf4a1a0ad2e0b3b95a5bc05511a3f130e3236dd?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185"
            alt="Decorative line"
            position="absolute"
            left={0}
            top="50%"
            transform="translateY(-50%)"
            width="100%"
            height="88px"
            objectFit="contain"
          />
        </Box>

        <Text mt={14} fontSize="14px" lineHeight="19px">
          {description}
        </Text>

        <Text mt={8} fontWeight="600" fontSize="14px">
          Original listing currency is in USD.
        </Text>

        <Divider my={14} borderColor="#DCE0E5" />

        <Flex flexWrap="wrap" gap={10}>
          {features.map((feature, index) => (
            <PropertyFeature key={index} {...feature} />
          ))}
        </Flex>
      </Box>
     </Box>
      </Container>
    </Box>
  );
};

export default Info;