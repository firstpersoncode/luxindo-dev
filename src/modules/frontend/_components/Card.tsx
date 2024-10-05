import { useMemo, useState } from 'react';
import { Box, Text, Flex, VStack, Skeleton } from '@chakra-ui/react';
import { useContextProvider } from '@/modules/frontend/globals/providers';
import Image from './Image';

const PropertyCard: React.FC<any> = ({
  images,
  ownership,
  area_1,
  area_2,
  title,
  price,
  currency: _currency,
  plans,
  spaces,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { getLocale, currency, exchangeRateIDR_USD, exchangeRateUSD_IDR } =
    useContextProvider();
  const convertedPrice = useMemo(() => {
    if (_currency === 'IDR' && currency === 'USD')
      return Number(price) * exchangeRateIDR_USD;
    if (_currency === 'USD' && currency === 'IDR')
      return Number(price) * exchangeRateUSD_IDR;

    return Number(price);
  }, [price, currency, _currency, exchangeRateIDR_USD, exchangeRateUSD_IDR]);

  const infos = useMemo(() => {
    if (!plans?.length) return spaces;

    const landSize = spaces?.find((space: any) => space.title === 'Land Size');
    if (landSize) plans = [landSize, ...plans];
    return plans;
  }, [plans, spaces]);

  return (
    <VStack
      bg='white'
      overflow='hidden'
      transition={'all 0.3s'}
      _hover={{
        '& .img .info': {
          opacity: 1,
        },
        boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.09)',
        transform: 'scale(1.01)',
      }}
      gap={0}
    >
      {!imageLoaded && <Skeleton w='100%' pb='56%' />}

      <Box
        className='img'
        position={imageLoaded ? 'relative' : 'absolute'}
        visibility={imageLoaded ? 'visible' : 'hidden'}
        w='100%'
        pb='56%'
      >
        {images?.[0]?.file?.url && (
          <Image
            src={images[0].file.url}
            alt={images[0].file.alt || title || ''}
            fill
            style={{ objectFit: 'cover' }}
            onLoad={() => setImageLoaded(true)}
          />
        )}

        {infos.length > 0 && (
          <Box
            className='info'
            opacity={0}
            position='absolute'
            bottom={0}
            left={0}
            right={0}
            bgGradient='linear(to-t, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0))'
            px='18px'
            pt='48px'
            pb='18px'
            transition={'all 0.3s'}
            display={{ base: 'none', md: 'block' }}
          >
            <Flex gap='48px'>
              {infos.map((info: any, index: number) => (
                <VStack key={index} gap='8px' alignItems='flex-start'>
                  <Text fontSize='12px' color='white'>
                    {info.title}
                  </Text>
                  <Text fontSize='16px' color='white'>
                    {info.value}
                  </Text>
                </VStack>
              ))}
            </Flex>
          </Box>
        )}
      </Box>
      <VStack
        flex={1}
        p={4}
        alignItems='stretch'
        justifyContent='space-between'
      >
        <Text
          className='cormorant'
          fontSize='24px'
          fontWeight='semibold'
          textTransform='uppercase'
        >
          {[area_2, area_1].filter(Boolean).join(', ')}, {title}
        </Text>

        <Flex
          borderTop='1px solid'
          borderColor='gray.200'
          mt={4}
          pt={4}
          justifyContent='space-between'
          justifySelf='flex-end'
        >
          <Text fontSize='16px' color='#257BDF'>
            {ownership}
          </Text>
          {!!convertedPrice ? (
            <Box textAlign='right'>
              <Text fontWeight='semibold' fontSize='18px' color='brand.primary'>
                {currency} {Math.round(convertedPrice).toLocaleString()}
              </Text>
              {_currency !== currency && (
                <Text fontSize='12px' opacity={0.5} color='brand.secondary'>
                  {_currency} {Math.round(price).toLocaleString()}
                </Text>
              )}
            </Box>
          ) : (
            <Text color='brand.primary' fontWeight='semibold'>
              {getLocale('Contact Us for pricing')}
            </Text>
          )}
        </Flex>
      </VStack>
    </VStack>
  );
};

export default PropertyCard;
