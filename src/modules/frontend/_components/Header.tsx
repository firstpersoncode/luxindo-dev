import { useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Image from './Image'
import MobileDrawer from './MobileDrawer'
import Link from 'next/link'
import DesktopNavigation from './DesktopNavigation'
import useScrollTrigger from '@mui/material/useScrollTrigger'

const Header: React.FC = () => {
  const isScrolledToTop = useScrollTrigger({
    target: typeof window !== 'undefined' ? window : undefined,
    disableHysteresis: true,
  })

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        transition: 'all .3s',
        backgroundColor: !isScrolledToTop ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,0.75)',
        backdropFilter: isScrolledToTop ? 'blur(8px)' : 'none',
        py: '18px',
      }}
    >
      <Container
        sx={{
          px: { xs: '24px', md: '48px' },
        }}
        maxWidth="lg"
      >
        <Stack
          component="header"
          flexDirection="row"
          width="100%"
          alignItems="center"
          justifyContent="space-between"
          flexWrap="wrap"
          color="white"
          fontSize="12px"
          fontWeight={400}
        >
          <HeaderLogo />
          <DesktopNavigation />
          <MobileDrawer />
        </Stack>
      </Container>
    </Box>
  )
}

export default Header

function HeaderLogo() {
  const { data, locale } = useContextProvider()
  const header = useMemo(() => data?.header, [data?.header])

  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    header?.logo?.url && (
      <Link href="/" locale={locale}>
        <Typography
          fontSize="18px"
          position={!imageLoaded ? 'relative' : 'absolute'}
          sx={{ opacity: !imageLoaded ? 1 : 0, transition: 'all .5s' }}
        >
          {header.logo.alt}
        </Typography>

        <Box
          position={imageLoaded ? 'relative' : 'absolute'}
          width={{ xs: '154px', md: '195px' }}
          height={{ xs: '26px', md: '33px' }}
          sx={{
            transition: 'all .5s',
            opacity: imageLoaded ? 1 : 0,
          }}
        >
          <Image
            src={header.logo.url}
            alt={header.logo.alt ?? 'Company Logo'}
            fill
            onLoad={() => setImageLoaded(true)}
          />
        </Box>
      </Link>
    )
  )
}
