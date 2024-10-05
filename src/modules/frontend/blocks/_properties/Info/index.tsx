import React from 'react';
import {
  Box,
  Flex,
  Text,
  VStack,
  HStack,
  Divider,
  Container,
} from '@chakra-ui/react';
import PropertyFeature from './PropertyFeature';
import PropertyStat from './PropertyStat';
import Link from 'next/link';
import Image from '@/modules/frontend/_components/Image';

interface InfoProps {
  amenities: any[];
  spaces: any[];
  plans: any[];
  sku: string;
  socmeds: any[];
  ownership: string;
  valid_until: string;
  descriptions: string;
  currency: string;
}

const Info: React.FC<InfoProps> = ({
  sku,
  amenities,
  spaces,
  plans,
  ownership,
  valid_until,
  descriptions,
  currency,
  socmeds,
}) => {
  return (
    <Box bg='brand.surface' position='relative'>
      <Container maxWidth='container.xl'>
        <Box mt='-200px'>
          <Flex justifyContent='space-between' flexWrap='wrap' mb={6}>
            <Box>
              <Text fontSize='16px' fontWeight='500' color='white'>
                REFERENCE CODE:
              </Text>
              <Text fontSize='24px' fontWeight='600' color='white'>
                {sku}
              </Text>
            </Box>
            <Box>
              <Text fontSize='16px' fontWeight='500' color='white'>
                SHARE
              </Text>
              <HStack spacing={4}>
                {socmeds.map((socmed, index) => (
                  <Link key={index} href={socmed.value}>
                    {socmed.icon?.url && (
                      <Image
                        src={socmed.icon.url}
                        alt={socmed.icon.alt || ''}
                        width={24}
                        height={24}
                      />
                    )}
                  </Link>
                ))}
              </HStack>
            </Box>
          </Flex>

          <Box bg='white' p={8}>
            <Flex justifyContent='space-between' flexWrap='wrap'>
              {[...spaces, ...plans].map((stat, index) => (
                <PropertyStat key={index} {...stat} />
              ))}
            </Flex>

            <Box bg='#F6F1ED' mt={14} p={4} position='relative'>
              <Flex justifyContent='space-between' alignItems='center'>
                <HStack>
                  <Text fontSize='12px' fontWeight='500' letterSpacing='1.2px'>
                    OWNERSHIP
                  </Text>
                </HStack>
                <Box textAlign='right'>
                  <Text fontSize='24px' fontWeight='700' color='#257BDF'>
                    {ownership}
                  </Text>
                  <Text fontSize='14px' mt={2}>
                    {valid_until}
                  </Text>
                </Box>
              </Flex>
            </Box>

            <Box dangerouslySetInnerHTML={{ __html: descriptions }} />

            <Text mt={8} fontWeight='600' fontSize='14px'>
              Original listing currency is in {currency}.
            </Text>

            <Divider my={14} borderColor='#DCE0E5' />

            <Flex flexWrap='wrap' gap={10}>
              {amenities.map((feature, index) => (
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
