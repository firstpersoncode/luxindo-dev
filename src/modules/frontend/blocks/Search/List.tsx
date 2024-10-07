import { useEffect } from 'react'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import { useContextProvider } from './providers'
import Link from 'next/link'
import PropertyCard from '@/modules/frontend/_components/Card'
import Collapse from '@mui/material/Collapse'
import CircularProgress from '@mui/material/CircularProgress'

const PropertyList: React.FC = () => {
  const { docs, locale, isLoading, isFirstLoad, handleNextPage, getLocale } = useContextProvider()

  useEffect(() => {
    const nextPage = document.getElementById('NextPage')
    if (!nextPage) return
    // detect if scrolled to element id NextPage
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          handleNextPage()
        }
      },
      { threshold: 1 },
    )

    observer.observe(nextPage)

    return () => {
      observer.disconnect()
    }
  }, [handleNextPage])

  return (
    <Box my="32px">
      <Collapse
        in={!isFirstLoad}
        {...(!isFirstLoad ? { timeout: 1000 } : {})}
        collapsedSize={0}
        orientation="vertical"
        sx={{ overflow: 'hidden' }}
      >
        <Box
          display="grid"
          gridAutoRows={{ xs: '0fr', lg: '1fr' }}
          gridTemplateColumns={{ xs: '1fr', lg: '1fr 1fr' }}
          gap="18px"
        >
          {docs.map((property: any, index: number) => (
            <Box key={index} sx={{ '& .link': { display: 'grid', height: '100%' } }}>
              <Link className="link" href={`/${property.slug}`} locale={locale}>
                <PropertyCard key={index} {...property} />
              </Link>
            </Box>
          ))}
        </Box>
      </Collapse>

      {!isFirstLoad && (
        <Stack id="NextPage" minHeight="80px" py="32px" mb="32px" gap="18px" alignItems="center">
          {isLoading && (
            <CircularProgress size="25px" sx={{ color: (theme) => theme.palette.secondary.main }} />
          )}
          {isLoading && (
            <Typography
              sx={{ color: (theme) => theme.palette.secondary.main }}
              textTransform="uppercase"
              fontSize="12px"
            >
              {getLocale('Loading More Results')}
            </Typography>
          )}
        </Stack>
      )}
    </Box>
  )
}

export default PropertyList
