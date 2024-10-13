import { HStack, Divider, Grid } from '@chakra-ui/react'
import PropertyFeature from './PropertyFeature'
import PropertyStat from './PropertyStat'
import Link from 'next/link'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import KeyIcon from '@mui/icons-material/Key'
import IconButton from '@mui/material/IconButton'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import FacebookIcon from '@mui/icons-material/Facebook'
import XIcon from '@mui/icons-material/X'
import { useMemo } from 'react'
import { useRouter } from 'next/router'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'

interface InfoProps {
  amenities: any[]
  info: any[]
  sku: string
  title: string
  ownership: string
  valid_until: string
  descriptions: string
  currency: string
}

const Info: React.FC<InfoProps> = ({
  sku,
  amenities,
  info,
  ownership,
  valid_until,
  descriptions,
  currency,
  title,
}) => {
  const { getLocale } = useContextProvider()
  const { asPath } = useRouter()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const shareButtons = useMemo(() => {
    const whatsappUr = isMobile ? 'whatsapp://send' : 'https://web.whatsapp.com/send'
    const whatsappText =
      typeof window !== 'undefined'
        ? `${title}\n
${window.location.href}
      `
        : `${title}\n
${process.env.NEXT_PUBLIC_APP_URL + asPath}
      `
    const socmeds = [
      {
        url: whatsappUr + `?text=${encodeURIComponent(whatsappText)}`,
        icon: WhatsAppIcon,
        dataAction: 'share/whatsapp/share',
      },
      {
        url:
          typeof window !== 'undefined'
            ? `https://www.facebook.com/sharer/sharer.php?display=popup&redirect_uri=http%3A%2F%2Fwww.facebook.com&u=${encodeURIComponent(
                window.location.href,
              )}`
            : `https://www.facebook.com/sharer/sharer.php?display=popup&redirect_uri=http%3A%2F%2Fwww.facebook.com&u=${encodeURIComponent(
                process.env.NEXT_PUBLIC_APP_URL + asPath,
              )}`,
        icon: FacebookIcon,
      },
      {
        url:
          typeof window !== 'undefined'
            ? `https://x.com/intent/tweet?text=${encodeURIComponent(
                title,
              )}&url=${encodeURIComponent(window.location.href)}`
            : `https://x.com/intent/tweet?text=${encodeURIComponent(
                title,
              )}&url=${encodeURIComponent(process.env.NEXT_PUBLIC_APP_URL + asPath)}`,
        icon: XIcon,
      },
    ]

    return socmeds
  }, [])
  return (
    <Box sx={{ background: (theme) => theme.palette.background.paper, position: 'relative' }}>
      <Container sx={{ px: { xs: '24px', md: '48px' } }} maxWidth="lg">
        <Box sx={{ mt: { xs: '-65px', lg: '-150px' } }}>
          <Stack
            display={{ xs: 'none', lg: 'flex' }}
            flexDirection="row"
            justifyContent="space-between"
            flexWrap="wrap"
            mb="32px"
          >
            <Stack flexDirection="row" alignItems="center" gap="18px">
              <Typography fontSize="16px" fontWeight="500" color="white">
                {getLocale('REFERENCE CODE:')}
              </Typography>
              <Typography className="cormorant" fontSize="24px" fontWeight="600" color="white">
                {sku}
              </Typography>
            </Stack>
            <Stack flexDirection="row" alignItems="center" gap="18px">
              <Typography fontSize="16px" fontWeight="500" color="white">
                {getLocale('SHARE')}
              </Typography>
              <Stack flexDirection="row" alignItems="center" gap="8px">
                {shareButtons.map((socmed, index) => (
                  <IconButton
                    key={index}
                    size="small"
                    LinkComponent={Link}
                    href={socmed.url}
                    target="_blank"
                    data-action={socmed.dataAction}
                  >
                    <socmed.icon sx={{ color: 'white' }} height="24px" width="24px" />
                  </IconButton>
                ))}
              </Stack>
            </Stack>
          </Stack>

          <Box sx={{ background: 'white', p: { xs: '18px', lg: '32px' } }}>
            <Grid
              templateColumns={{
                base: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
                lg: 'repeat(6, 1fr)',
              }}
              gap="18px"
            >
              {info.map((stat, index) => (
                <PropertyStat key={index} {...stat} />
              ))}
            </Grid>

            {ownership && (
              <Box
                sx={{ background: (theme) => theme.palette.background.paper, position: 'relative' }}
                mt={'32px'}
                p={'24px'}
              >
                <Stack
                  flexDirection={{ xs: 'column', md: 'row' }}
                  justifyContent="space-between"
                  alignItems="flex-start"
                  flexWrap="wrap"
                >
                  <Stack alignItems="center" gap="8px" mb="18px" flexDirection="row">
                    <KeyIcon height={'24px'} width={'24px'} />
                    <Typography fontSize="12px" fontWeight="500" letterSpacing="1.2px">
                      {getLocale('OWNERSHIP')}
                    </Typography>
                  </Stack>
                  <Box textAlign={{ xs: 'left', lg: 'right' }}>
                    <Typography
                      fontSize="24px"
                      textTransform="uppercase"
                      className="cormorant"
                      fontWeight="700"
                      color="#257BDF"
                    >
                      {ownership}
                    </Typography>
                    {valid_until && (
                      <Typography fontSize="14px" mt={2}>
                        Valid until {valid_until}
                      </Typography>
                    )}
                  </Box>
                </Stack>
              </Box>
            )}

            <Box
              my="32px"
              sx={{
                '& p': {
                  mb: '18px',
                },
                '& ul': {
                  ml: '18px',
                  mb: '18px',
                },
              }}
              dangerouslySetInnerHTML={{ __html: descriptions }}
            />

            <Typography mt={8} fontWeight="600" fontSize="14px">
              {getLocale('Original listing currency is in')} {currency}.
            </Typography>

            <Divider my={14} borderColor="#DCE0E5" />

            <Grid
              templateColumns={{
                base: 'repeat(1, 1fr)',
                md: 'repeat(2, 1fr)',
                lg: 'repeat(3, 1fr)',
              }}
              gap="18px"
            >
              {amenities.map((feature, index) => (
                <PropertyFeature key={index} {...feature} />
              ))}
            </Grid>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default Info
