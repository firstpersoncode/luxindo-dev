import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Image from '@/modules/frontend/_components/Image'
import { Typography } from '@mui/material'


const Hero: React.FC<any> = ({ image, title, subtitle }) => {
  return (
    <Box
      position="relative"
      display="flex"
      alignItems="center"
      justifyContent="center"
      height="65vh"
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

      <Stack position="relative" alignItems="center" zIndex={10}>
        <Typography className="aerotis" color="white" fontSize={{ xs: '36px', lg: '64px' }}>
          {title}
        </Typography>
        <Typography
          className="cormorant"
          textAlign="center"
          textTransform="uppercase"
          fontSize={{ xs: '36px', lg: '48px' }}
          color="white"
        >
          {subtitle}
        </Typography>
      </Stack>
    </Box>
  )
}

export default Hero
