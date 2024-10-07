import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import TextInput from '@/modules/frontend/_components/TextInput'
import Button from '@/modules/frontend/_components/Button'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Link from 'next/link'
import MailIcon from '@mui/icons-material/Mail'
import PhoneIcon from '@mui/icons-material/Phone'

const MapComponent: React.FC<any> = ({ name, address, lat, lng }) => {
  return (
    <Box sx={{ background: 'white', pb: '200px' }}>
      <Container sx={{ px: { xs: '24px', md: '48px' }, mt: '-250px' }} maxWidth="lg">
        <Box
          position="relative"
          width="100%"
          margin="80px auto 0"
          pb={{ xs: '100%', md: '64%', lg: '56%' }}
          mb="32px"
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
        <Stack flexDirection="row" justifyContent="space-between">
          <Typography textTransform="uppercase">{name}</Typography>
          <Typography maxWidth="250px" fontSize="12px">
            {address}
          </Typography>
        </Stack>
      </Container>
    </Box>
  )
}

export default MapComponent
