import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Image from 'next/image'

interface GoogleMapProps {
  officeAddress: string
}

const GoogleMap: React.FC<GoogleMapProps> = ({ officeAddress }) => {
  return (
    <Box
      sx={{
        py: '48px',
        backgroundColor: 'white',
        px: { xs: '20px', md: '128px' },
      }}
    >
      <Stack flexDirection="column" maxWidth="1184px" mx="auto">
        <Box
          sx={{
            width: '100%',
            mb: '32px',
          }}
        >
          {/* <Image
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/6b96c3ebad9b5ee8a417553670af306169e5b718edf94bbf60cc69dd20e6c247?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185"
            alt="Google Map"
            fill
            style={{ objectFit: 'contain' }}
          /> */}
        </Box>
        <Stack
          flexDirection="row"
          justifyContent="space-between"
          alignItems="flex-start"
          flexWrap="wrap"
          gap={{ xs: '20px', md: '100px' }}
        >
          <Typography fontSize="16px" fontWeight="500" letterSpacing="0.8px" color="#333333">
            OFFICE
          </Typography>
          <Typography fontSize="12px" fontWeight="400" color="#333333" maxWidth="230px">
            {officeAddress}
          </Typography>
        </Stack>
      </Stack>
    </Box>
  )
}

export default GoogleMap
