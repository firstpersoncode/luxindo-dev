import Image from '@/modules/frontend/_components/Image'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'

interface HeroProps {
  image: any
}

const Hero: React.FC<HeroProps> = ({ image }) => {
  return (
    <Box
      position="relative"
      minHeight="900px"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      textAlign="center"
      padding="363px 0"
    >
      <Box position="absolute" width="100%" height="100%" top={0} left={0}>
        <Image src={image.url} alt={image.alt || ''} fill style={{ objectFit: 'cover' }} />
      </Box>
      <Stack spacing={4} position="relative" zIndex={1}>
        <Typography component="h1" fontSize="90px" fontWeight="400" color="white">
          Contact Us
        </Typography>
        <Typography fontSize="48px" fontWeight="500" color="white">
          WE ARE HERE FOR YOU
        </Typography>
      </Stack>
    </Box>
  )
}

export default Hero
