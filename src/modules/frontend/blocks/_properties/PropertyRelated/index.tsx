import { Box, Text } from '@chakra-ui/react'
import Link from 'next/link'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import PropertyCard from '@/modules/frontend/_components/Card'
import Container from '@mui/material/Container'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Button from '@/modules/frontend/_components/Button'

const List: React.FC<any> = ({ type, ownership, area_1, area_2, properties }) => {
  const { locale, getLocale } = useContextProvider()

  return (
    <Box py="48px" bg="brand.surface">
      <Container sx={{ px: { xs: '24px', md: '48px' } }} maxWidth="lg">
        <Text
          className="aerotis"
          py={{ base: '32px', lg: '48px' }}
          textAlign="right"
          fontSize={{ base: '36px', md: '48px', lg: '64px' }}
        >
          {getLocale("You Might Like")}
        </Text>
        <Box
          display="grid"
          gridAutoRows={{ base: '0fr', lg: '1fr' }}
          gridTemplateColumns={{ base: '1fr', lg: '1fr 1fr' }}
          gap="18px"
        >
          {properties.map((property: any, index: number) => (
            <Box key={index} sx={{ '& .link': { display: 'grid', height: '100%' } }}>
              <Link className="link" href={`/${property.slug}`} locale={locale}>
                <PropertyCard key={index} {...property} />
              </Link>
            </Box>
          ))}
        </Box>
        <Box textAlign="center" sx={{ mt: '32px' }}>
          <Link
            href={{
              pathname: '/properties',
              query: {
                ...(type ? { type } : {}),
                ...(ownership ? { ownership } : {}),
                ...(area_1 ? { area_1 } : {}),
                ...(area_2 ? { area_2 } : {}),
              },
            }}
          >
            <Button endIcon={<ArrowForwardIcon />}>{getLocale('View More')}</Button>
          </Link>
        </Box>
      </Container>
    </Box>
  )
}

export default List
