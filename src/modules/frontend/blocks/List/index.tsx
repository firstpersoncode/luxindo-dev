import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Link from 'next/link'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import PropertyCard from '@/modules/frontend/_components/Card'
import Button from '@/modules/frontend/_components/Button'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

const List: React.FC<any> = ({ title, cta, cta_page_slug, properties }) => {
  const { locale } = useContextProvider()

  return (
    <Box
      sx={{
        py: '48px',
        backgroundColor: (theme) => theme.palette.background.paper,
      }}
    >
      <Container
        sx={{
          px: { xs: '24px', md: '48px' },
        }}
        maxWidth="lg"
      >
        <Typography
          className="aerotis"
          py={{ xs: '32px', lg: '48px' }}
          textAlign="right"
          fontSize={{ xs: '36px', md: '48px', lg: '64px' }}
        >
          {title}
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
        <Box textAlign="center">
          <Link href={cta_page_slug}>
            <Button
              sx={{
                my: '32px',
              }}
              endIcon={<ArrowForwardIcon />}
            >
              {cta}
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  )
}

export default List
