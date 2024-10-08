import Container from '@mui/material/Container'
import Box from '@mui/material/Box'

interface MapComponentProps {
  lat: string
  lng: string
}

const MapComponent: React.FC<MapComponentProps> = ({ lat, lng }) => {
  return (
    <Box sx={{ background: (theme) => theme.palette.background.paper }}>
      <Container sx={{ px: { xs: '24px', md: '48px' }, mb: '-100px' }} maxWidth="lg">
        <Box
          position="relative"
          width="100%"
          margin="80px auto 0"
          pb={{ xs: '100%', md: '64%', lg: '56%' }}
        >
          <Box position="absolute" width="100%" height="100%" top={0} left={0}>
            <iframe
              src={`https://maps.google.com/maps?q=${lat}, ${lng}&z=15&output=embed`}
              width="100%"
              height="100%"
              loading="lazy"
            ></iframe>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default MapComponent
