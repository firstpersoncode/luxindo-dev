import { useEffect } from 'react'
import { Box, CircularProgress, Text, VStack } from '@chakra-ui/react'
import { useContextProvider } from './providers'
import Link from 'next/link'
import PropertyCard from '@/modules/frontend/_components/Card'

const PropertyList: React.FC = () => {
  const { docs, locale, isLoading, handleNextPage, getLocale } = useContextProvider()

  useEffect(() => {
    const nextPage = document.getElementById('NextPage')
    if (!nextPage) return
    // detect if scrolled to element id NextPage
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          handleNextPage()
        }
      },
      { threshold: 1 },
    )

    observer.observe(nextPage)

    return () => {
      observer.disconnect()
    }
  }, [isLoading, handleNextPage])

  return (
    <>
      <Box
        display="grid"
        gridAutoRows={{ base: '0fr', lg: '1fr' }}
        gridTemplateColumns={{ base: '1fr', lg: '1fr 1fr' }}
        gap="18px"
        // opacity={isLoading ? 0.3 : 1}
        // transition="all 0.3s ease-in-out"
        // filter={isLoading ? 'blur(2px)' : 'none'}
        my="32px"
      >
        {docs.map((property: any, index: number) => (
          <Box key={index} sx={{ '& .link': { display: 'grid', height: '100%' } }}>
            <Link className="link" href={`/${property.slug}`} locale={locale}>
              <PropertyCard key={index} {...property} />
            </Link>
          </Box>
        ))}
      </Box>

      <VStack id="NextPage" minH="80px" py="32px" mb="32px">
        {isLoading && <CircularProgress size="25px" isIndeterminate color="brand.secondary" />}
        {isLoading && (
          <Text color="brand.secondary" textTransform="uppercase" fontSize="12px">
            {getLocale('Loading More Results')}
          </Text>
        )}
      </VStack>
    </>
  )
}

export default PropertyList
