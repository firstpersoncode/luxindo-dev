import React, { useMemo } from 'react'
import { Box, Flex, Text, VStack, Divider, Button, Tooltip, Container } from '@chakra-ui/react'
import BannerSlider from './BannerSlider'
import Image from '@/modules/frontend/_components/Image'
import { useContextProvider } from '@/modules/frontend/globals/providers'

interface HeroProps {
  title: string
  type: string
  price: number
  currency: string
  images: any[]
  // exchangeRateIDR_USD: number
  // exchangeRateUSD_IDR: number
  exchange_rates: any
}

const Hero: React.FC<HeroProps> = ({
  title,
  type,
  price,
  currency: _currency,
  images,
  // exchangeRateIDR_USD,
  // exchangeRateUSD_IDR,
  exchange_rates,
}) => {
  const { currency, getLocale } = useContextProvider()

  const convertedPrice = useMemo(() => {
    // if (_currency === 'IDR' && currency === 'USD') return Number(price) * exchangeRateIDR_USD
    // if (_currency === 'USD' && currency === 'IDR') return Number(price) * exchangeRateUSD_IDR

    if (_currency && _currency !== currency)
      return Number(price) * exchange_rates[_currency.toLowerCase()][currency.toLowerCase()]

    return Number(price)
  }, [price, currency, _currency, exchange_rates])

  return (
    <Flex
      width="100%"
      flexDirection="column"
      color="#FFF"
      position="relative"
      h="100vh"
      justifyContent="center"
      bg="brand.background"
    >
      <BannerSlider images={images} />

      <Box
        position="absolute"
        top={0}
        left={0}
        width="100%"
        height="100%"
        bg="black"
        opacity={0.75}
      />

      <Container px={{ base: '24px', md: '48px' }} maxW="container.xl">
        <VStack spacing={4} position="relative" alignItems="center">
          <Text fontSize={{ base: '48px', lg: '60px' }} className="aerotis" textAlign="center">
            {type}
          </Text>
          <VStack spacing={4} alignItems="center">
            <Text
              fontSize={{ base: '24px', md: '36px', lg: '48px' }}
              fontWeight="semibold"
              className="cormorant"
              textAlign="center"
            >
              {title}
            </Text>
            <Tooltip
              minW="400px"
              bg="brand.background"
              isDisabled={!price || !_currency || currency === _currency}
              label={
                <Box padding="12px 16px">
                  {!!_currency && (
                    <Text fontSize="14px" fontWeight="500">
                      Original listing currency is in {_currency}
                    </Text>
                  )}
                  {!!price && !!_currency && (
                    <Text fontSize="14px" marginTop="16px">
                      Listed at {_currency} <strong>{price.toLocaleString()}</strong>
                      <br />
                      Converted using {currency} conversion rate at{' '}
                      <strong>
                        {exchange_rates[_currency.toLowerCase()][currency.toLowerCase()]}
                      </strong>
                    </Text>
                  )}
                </Box>
              }
            >
              <Button
                backgroundColor="brand.primary"
                padding="8px 12px"
                borderRadius={0}
                color="white"
                gap="8px"
                fontSize={{ base: '24px', md: '30px' }}
              >
                {!!convertedPrice ? (
                  <Text className="cormorant" fontWeight="semibold">
                    {currency} {Math.round(convertedPrice).toLocaleString()}
                  </Text>
                ) : (
                  <Text className="cormorant" fontWeight="semibold">
                    {getLocale('Contact Us for pricing')}
                  </Text>
                )}
                <Divider orientation="vertical" height="24px" borderColor="white" />
                <Image src="/icons/info.png" alt="" width={20} height={20} />
              </Button>
            </Tooltip>
          </VStack>
        </VStack>
      </Container>
    </Flex>
  )
}

export default Hero
