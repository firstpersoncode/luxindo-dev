import { useEffect } from 'react';
import {
  Box,
  CircularProgress,
  Collapse,
  Progress,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useContextProvider } from './providers';
import Link from 'next/link';
import PropertyCard from '@/modules/frontend/_components/Card';

const PropertyList: React.FC = () => {
  const { docs, locale, isLoading, isFirstLoad, handleNextPage, getLocale } =
    useContextProvider();

  useEffect(() => {
    const nextPage = document.getElementById('NextPage');
    if (!nextPage) return;
    // detect if scrolled to element id NextPage
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          handleNextPage();
        }
      },
      { threshold: 1 }
    );

    observer.observe(nextPage);

    return () => {
      observer.disconnect();
    };
  }, [isLoading, handleNextPage]);

  return (
    <Box my='32px'>
      {isLoading && (
        <Progress size='xs' isIndeterminate colorScheme='primary' />
      )}
      {isFirstLoad && (
        <VStack minH='80px' py='32px' mb='32px'>
          <CircularProgress
            size='25px'
            isIndeterminate
            color='brand.secondary'
          />
          <Text
            color='brand.secondary'
            textTransform='uppercase'
            fontSize='12px'
          >
            {getLocale('Loading Results')}
          </Text>
        </VStack>
      )}
      <Collapse
        in={!isFirstLoad}
        animateOpacity
        transition={{ exit: { delay: 1 }, enter: { duration: 0.5 } }}
      >
        <Box
          display='grid'
          gridAutoRows={{ base: '0fr', lg: '1fr' }}
          gridTemplateColumns={{ base: '1fr', lg: '1fr 1fr' }}
          gap='18px'
        >
          {docs.map((property: any, index: number) => (
            <Box
              key={index}
              sx={{ '& .link': { display: 'grid', height: '100%' } }}
            >
              <Link className='link' href={`/${property.slug}`} locale={locale}>
                <PropertyCard key={index} {...property} />
              </Link>
            </Box>
          ))}
        </Box>
      </Collapse>

      {!isFirstLoad && (
        <VStack id='NextPage' minH='80px' py='32px' mb='32px'>
          {isLoading && (
            <CircularProgress
              size='25px'
              isIndeterminate
              color='brand.secondary'
            />
          )}
          {isLoading && (
            <Text
              color='brand.secondary'
              textTransform='uppercase'
              fontSize='12px'
            >
              {getLocale('Loading More Results')}
            </Text>
          )}
        </VStack>
      )}
    </Box>
  );
};

export default PropertyList;
