import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Image from '@/modules/frontend/_components/Image'
import Link from 'next/link'
import Button from '@/modules/frontend/_components/Button'

const SectionCTA: React.FC<any> = ({ title, description, cta, cta_icon, cta_page_slug, image }) => {
  return (
    <Box
      sx={{
        py: '48px',
        backgroundColor: 'white',
      }}
    >
      <Container
        sx={{
          px: { xs: '24px', md: '48px' },
        }}
        maxWidth="lg"
      >
        <Stack flexDirection={{ xs: 'column', lg: 'row' }} gap="32px">
          <Box
            sx={{
              width: { xs: '100%', lg: '50%' },
            }}
          >
            <Typography className="aerotis" textAlign="left" fontSize={{ xs: '36px', md: '50px' }}>
              {title}
            </Typography>
            <Typography my="32px" className="cormorant" fontSize={{ xs: '24px', lg: '36px' }}>
              {description}
            </Typography>
            <Link href={cta_page_slug}>
              <Button
                startIcon={
                  cta_icon?.url ? (
                    <Image src={cta_icon.url} alt={cta_icon.alt || ''} width={20} height={20} />
                  ) : undefined
                }
              >
                {cta}
              </Button>
            </Link>
          </Box>

          {image?.url && (
            <Box
              sx={{
                position: 'relative',
                width: { xs: '100%', lg: '50%' },
                paddingBottom: { xs: '100%', md: '50%', lg: '30%' },
              }}
            >
              <Image src={image.url} alt={image.alt || ''} fill style={{ objectFit: 'cover' }} />
            </Box>
          )}
        </Stack>
      </Container>
    </Box>
  )
}

export default SectionCTA
