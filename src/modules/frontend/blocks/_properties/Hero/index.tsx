import React, { useMemo } from 'react';
import {
  Box,
  Flex,
  Text,
  VStack,
  Divider,
  Button,
  Tooltip,
} from '@chakra-ui/react';
import BannerSlider from './BannerSlider';
import Image from '@/modules/frontend/_components/Image';
import { useContextProvider } from '@/modules/frontend/globals/providers';

interface HeroProps {
  title: string;
  type: string;
  price: number;
  currency: string;
  images: any[];
  exchangeRateIDR_USD: number;
  exchangeRateUSD_IDR: number;
}

const Hero: React.FC<HeroProps> = ({
  title,
  type,
  price,
  currency: _currency,
  images,
  exchangeRateIDR_USD,
  exchangeRateUSD_IDR,
}) => {
  const { currency, getLocale } = useContextProvider();

  const convertedPrice = useMemo(() => {
    if (_currency === 'IDR' && currency === 'USD')
      return Number(price) * exchangeRateIDR_USD;
    if (_currency === 'USD' && currency === 'IDR')
      return Number(price) * exchangeRateUSD_IDR;

    return Number(price);
  }, [price, currency, _currency, exchangeRateIDR_USD, exchangeRateUSD_IDR]);
  return (
    <Flex
      width='100%'
      flexDirection='column'
      color='#FFF'
      position='relative'
      minHeight='100vh'
      justifyContent='center'
      padding='300px 0'
    >
      <BannerSlider images={images} />

      <Box
        position='absolute'
        top={0}
        left={0}
        width='100%'
        height='100%'
        bg='black'
        opacity={0.75}
      />

      <VStack spacing={4} position='relative' alignItems='center'>
        <Text fontSize='60px' className='aerotis' textAlign='center'>
          {type}
        </Text>
        <VStack spacing={4} maxWidth='837px' alignItems='center'>
          <Text
            fontSize='48px'
            fontWeight='semibold'
            className='cormorant'
            textAlign='center'
          >
            {title}
          </Text>
          <Tooltip
            minW='400px'
            bg='brand.background'
            isDisabled={!price || currency === _currency}
            label={
              <Box padding='12px 16px'>
                <Text fontSize='14px' fontWeight='500'>
                  Original listing currency is in {_currency}
                </Text>
                {!!price && (
                  <Text fontSize='14px' marginTop='16px'>
                    Listed at {_currency}{' '}
                    <strong>{price.toLocaleString()}</strong>
                    <br />
                    Converted using {currency} conversion rate at{' '}
                    <strong>
                      {(currency === 'IDR'
                        ? exchangeRateIDR_USD
                        : exchangeRateUSD_IDR
                      ).toLocaleString()}
                    </strong>
                  </Text>
                )}
              </Box>
            }
          >
            <Button
              backgroundColor='#C1A283'
              padding='8px 12px'
              borderRadius={0}
              color='white'
              gap='8px'
              fontSize='30px'
            >
              {!!convertedPrice ? (
                <Text className='cormorant' fontWeight='semibold'>
                  {currency} {Math.round(convertedPrice).toLocaleString()}
                </Text>
              ) : (
                <Text className='cormorant' fontWeight='semibold'>
                  {getLocale('Contact Us for pricing')}
                </Text>
              )}
              <Divider
                orientation='vertical'
                height='24px'
                borderColor='#DCE0E5'
              />
              <Image src='/icons/info.png' alt='' width={20} height={20} />
            </Button>
          </Tooltip>
        </VStack>
      </VStack>
    </Flex>
  );
};

export default Hero;
