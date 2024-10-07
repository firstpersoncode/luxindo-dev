import React from 'react'
import { Box, Flex, Text, VStack, HStack, Divider, Grid } from '@chakra-ui/react'
import PropertyFeature from './PropertyFeature'
import PropertyStat from './PropertyStat'
import Link from 'next/link'
import Image from '@/modules/frontend/_components/Image'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Container from '@mui/material/Container'

interface InfoProps {
  amenities: any[]
  info: any[]
  sku: string
  socmeds: any[]
  ownership: string
  valid_until: string
  descriptions: string
  currency: string
}

const Info: React.FC<InfoProps> = ({
  sku,
  amenities,
  info,
  ownership,
  valid_until,
  descriptions,
  currency,
  socmeds,
}) => {
  const { getLocale } = useContextProvider()
  return (
    <Box bg="brand.surface" position="relative">
      <Container sx={{ px: { xs: '24px', md: '48px' } }} maxWidth="lg">
        <Box mt="-200px">
          <Flex
            display={{ base: 'none', lg: 'flex' }}
            justifyContent="space-between"
            flexWrap="wrap"
            mb="32px"
          >
            <Flex alignItems="center" gap="18px">
              <Text fontSize="16px" fontWeight="500" color="white">
                {getLocale('REFERENCE CODE:')}
              </Text>
              <Text className="cormorant" fontSize="24px" fontWeight="600" color="white">
                {sku}
              </Text>
            </Flex>
            <Flex alignItems="flex-start" gap="18px">
              <Text fontSize="16px" fontWeight="500" color="white">
                {getLocale('SHARE')}
              </Text>
              <HStack spacing="18px">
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
            </Flex>
          </Flex>

          <Box bg="white" p={8}>
            <Grid
              templateColumns={{
                base: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
                lg: 'repeat(6, 1fr)',
              }}
              gap="18px"
            >
              {info.map((stat, index) => (
                <PropertyStat key={index} {...stat} />
              ))}
            </Grid>

            <Box bg="brand.surface" mt={14} p={4} position="relative">
              <Flex justifyContent="space-between" alignItems="flex-start" flexWrap="wrap">
                <HStack mb="18px">
                  <Image src="/icons/key_black.png" width={24} height={24} />
                  <Text fontSize="12px" fontWeight="500" letterSpacing="1.2px">
                    {getLocale('OWNERSHIP')}
                  </Text>
                </HStack>
                <Box textAlign={{ base: 'left', lg: 'right' }}>
                  <Text
                    fontSize="24px"
                    textTransform="uppercase"
                    className="cormorant"
                    fontWeight="700"
                    color="#257BDF"
                  >
                    {ownership}
                  </Text>
                  {valid_until && (
                    <Text fontSize="14px" mt={2}>
                      Valid until {valid_until}
                    </Text>
                  )}
                </Box>
              </Flex>
            </Box>

            <Box
              my="32px"
              sx={{
                '& p': {
                  mb: '18px',
                },
                '& ul': {
                  ml: '18px',
                  mb: '18px',
                },
              }}
              dangerouslySetInnerHTML={{ __html: descriptions }}
            />

            <Text mt={8} fontWeight="600" fontSize="14px">
              {getLocale('Original listing currency is in')} {currency}.
            </Text>

            <Divider my={14} borderColor="#DCE0E5" />

            <Grid
              templateColumns={{
                base: 'repeat(1, 1fr)',
                md: 'repeat(2, 1fr)',
                lg: 'repeat(3, 1fr)',
              }}
              gap="18px"
            >
              {amenities.map((feature, index) => (
                <PropertyFeature key={index} {...feature} />
              ))}
            </Grid>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default Info
