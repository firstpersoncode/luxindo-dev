import { useMemo, useState } from 'react'
import FooterSection from './FooterSection'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Image from './Image'
import Link from 'next/link'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'

const Footer: React.FC = () => {
  const { data } = useContextProvider()
  const footer = useMemo(() => data?.footer, [data?.footer])

  return (
    <Box component="footer" sx={{ backgroundColor: 'rgba(25, 25, 25, 1)' }} py={{ xs: 8, md: 20 }}>
      <Container
        sx={{
          px: { xs: '24px', md: '48px' },
        }}
        maxWidth="lg"
      >
        <Stack
          flexDirection={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems="flex-start"
          gap={'32px'}
        >
          <FooterLogo />
          <Stack flexDirection="row" flexWrap="wrap" gap={{ xs: '32px', md: '64px' }}>
            {footer?.navigation_groups?.map((group: any, index: number) => (
              <FooterSection key={index} title={group.label} items={group.navigations} />
            ))}
          </Stack>
        </Stack>
        <Divider
          sx={{
            borderColor: 'rgba(255,255,255,0.25)',
            mt: { xs: '32px', md: 32 },
            mb: '32px',
          }}
        />
        <Typography color="white" fontSize="14px">
          {footer?.footer_note}
        </Typography>
      </Container>
    </Box>
  )
}

export default Footer

function FooterLogo() {
  const { data, locale } = useContextProvider()
  const footer = useMemo(() => data?.footer, [data?.footer])

  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    footer?.logo?.url && (
      <Link style={{ flex: 1 }} href="/" locale={locale}>
        <Button
          fullWidth
          sx={{
            position: 'relative',
            justifyContent: 'flex-start',
            width: '320px',
            height: '48px',
          }}
        >
          <Typography
            sx={{
              transition: 'all .5s',
              fontSize: '18px',
              position: !imageLoaded ? 'relative' : 'absolute',
              opacity: !imageLoaded ? 1 : 0,
            }}
          >
            {footer.logo.alt}
          </Typography>

          <Box
            sx={{
              transition: 'all .5s',
              position: 'absolute',
              opacity: imageLoaded ? 1 : 0,
              width: '80%',
              height: '100%',
            }}
          >
            <Image
              src={footer.logo.url}
              alt={footer.logo.alt ?? 'Company Logo'}
              fill
              style={{ objectFit: 'contain' }}
              onLoad={() => setImageLoaded(true)}
            />
          </Box>
        </Button>
      </Link>
    )
  )
}
