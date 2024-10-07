import Link from 'next/link'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Container from '@mui/material/Container'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import PropertyCard from '@/modules/frontend/_components/Card'
import Button from '@/modules/frontend/_components/Button'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

const List: React.FC<any> = ({ agent_id, properties }) => {
  const { locale, getLocale } = useContextProvider()

  return (
    <Box py="48px" sx={{ background: (theme) => theme.palette.background.paper }}>
      <Container sx={{ px: { xs: '24px', md: '48px' } }} maxWidth="lg">
        <Typography
          className="aerotis"
          py={{ xs: '32px', lg: '48px' }}
          textAlign="left"
          fontSize={{ xs: '36px', md: '48px', lg: '64px' }}
        >
          {getLocale('Listing')}
        </Typography>
        <Box
          display="grid"
          gridAutoRows={{ xs: '0fr', lg: '1fr' }}
          gridTemplateColumns={{ xs: '1fr', lg: '1fr 1fr' }}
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
                ...(agent_id ? { agent_id } : {}),
              },
            }}
          >
            <Button
              rightIcon={<ArrowForwardIcon />}
            >
              {getLocale('View More')}
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  )
}

export default List
