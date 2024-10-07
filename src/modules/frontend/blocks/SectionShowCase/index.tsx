import Divider from '@mui/material/Divider'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Image from '@/modules/frontend/_components/Image'

const SectionShowCase: React.FC<any> = ({ title, items }) => {
  return (
    <Box
      sx={{
        py: '48px',
        backgroundColor: (theme) => theme.palette.background.paper,
      }}
    >
      <Container
        sx={{
          px: { xs: '24px', md: '48px' },
        }}
        maxWidth="lg"
      >
        <Divider sx={{ mb: '32px' }} />
        <Typography
          className="cormorant"
          py={{ xs: '32px', lg: '48px' }}
          textAlign="center"
          fontSize="24px"
          textTransform="uppercase"
          fontWeight="700"
        >
          {title}
        </Typography>

        {items?.length > 0 && (
          <Stack
            justifyContent="space-between"
            alignItems="center"
            gap="32px"
            flexDirection={{ xs: 'column', lg: 'row' }}
          >
            {items.map((item: any, index: number) => (
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  paddingBottom: '10%',
                  opacity: 0.3,
                  flex: 1,
                }}
                key={index}
              >
                {item.image?.url && (
                  <Image
                    src={item.image.url}
                    alt={item.image.alt || ''}
                    fill
                    style={{ objectFit: 'contain' }}
                  />
                )}
              </Box>
            ))}
          </Stack>
        )}
      </Container>
    </Box>
  )
}

export default SectionShowCase
