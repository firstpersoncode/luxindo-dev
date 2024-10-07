import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import PropertyList from './List'
import SearchForm from './SearchForm'
import { useContextProvider } from './providers'
import Image from '@/modules/frontend/_components/Image'

const Layout: React.FC<any> = () => {
  const { title, subtitle, image } = useContextProvider()

  return (
    <Box sx={{ background: (theme) => theme.palette.background.paper }}>
      <Box
        position="relative"
        display="flex"
        alignItems="center"
        justifyContent="center"
        height="80vh"
        width="100%"
        sx={{
          background: (theme) => theme.palette.background.default,
        }}
      >
        {image?.url && (
          <Image src={image.url} alt={image.alt || ''} fill style={{ objectFit: 'cover' }} />
        )}

        <Box
          position="absolute"
          top={0}
          left={0}
          width="100%"
          height="100%"
          sx={{
            background: 'rgba(0,0,0,0.75)',
          }}
        />

        <Stack position="relative" zIndex={10}>
          <Typography className="aerotis" color="white" fontSize={{ xs: '36px', lg: '64px' }}>
            {subtitle}
          </Typography>
          <Typography
            className="cormorant"
            textAlign="center"
            textTransform="uppercase"
            fontSize={{ xs: '36px', lg: '48px' }}
            color="white"
          >
            {title}
          </Typography>
        </Stack>
      </Box>

      <Container
        maxWidth="lg"
        sx={{
          py: '32px',
          px: { xs: '24px', md: '48px' },
          mt: { xs: '-65px', lg: '-150px' },
          position: 'relative',

          minHeight: "50vh",
          overflow: "hidden",
        }}
      >
        <SearchForm />
        <PropertyList />
      </Container>
    </Box>
  )
}

export default Layout
