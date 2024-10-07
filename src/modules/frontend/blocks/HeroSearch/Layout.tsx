import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

import SearchForm from './SearchForm'
import { useContextProvider } from './providers'
import BannerSlider from './BannerSlider'

const Layout: React.FC = () => {
  const { title, getLocale } = useContextProvider()
  return (
    <Box
      sx={{
        position: 'relative',
        height: '100vh',
        width: '100%',
        overflow: 'visible',
        background: (theme) => theme.palette.background.default,
      }}
    >
      <BannerSlider />
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'black',
          opacity: 0.75,
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          px: { xs: '24px', md: '48px' },
          zIndex: 1,
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: '200px',
          mx: 'auto',
        }}
      >
        <Typography
          component="h1"
          color="white"
          fontSize={{ xs: '48px', md: '72px' }}
          width={{ xs: '100%', md: '80%' }}
          textTransform="uppercase"
          className="cormorant"
        >
          {title || getLocale('Your Gateway to Prestige Living')}
        </Typography>
        <SearchForm />
      </Container>
    </Box>
  )
}

export default Layout
