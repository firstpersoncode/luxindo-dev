import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

const Section: React.FC<any> = ({ title, description, items }) => {
  return (
    <Box
      sx={{
        py: '48px',
        backgroundColor: (theme) => theme.palette.background.default,
      }}
    >
      <Container
        sx={{
          px: { xs: '24px', md: '48px' },
        }}
        maxWidth="lg"
      >
        <Stack flexDirection={{ xs: 'column', lg: 'row' }} gap="12px" alignItems="flex-start">
          <Typography
            className="aerotis"
            py={{ xs: '0', lg: '48px' }}
            textAlign="left"
            fontSize={{ xs: '50px', md: '60px', lg: '90px' }}
            color="white"
          >
            {title}
          </Typography>

          <Box flex={1}>
            <Typography
              mt={{ xs: '18px', lg: '100px' }}
              color="white"
              textTransform="uppercase"
              className="cormorant"
              fontSize={{ xs: '24px', md: '36px' }}
            >
              {description}
            </Typography>

            {items?.length > 0 && (
              <Stack
                alignItems={{ xs: 'flex-start', md: 'center' }}
                flexDirection={{ xs: 'column', md: 'row' }}
                justifyContent="space-between"
              >
                {items.map((item: any, index: number) => (
                  <Box textAlign={{ xs: 'left', md: 'center' }} key={index}>
                    <Typography
                      className="cormorant"
                      fontSize="72px"
                      sx={{ color: (theme) => theme.palette.primary.main }}
                    >
                      {item.label}
                    </Typography>
                    <Typography color="white" fontSize="12px">
                      {item.text}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            )}
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}

export default Section
