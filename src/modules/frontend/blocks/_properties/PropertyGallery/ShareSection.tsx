import React, { useMemo } from 'react'
import { VStack, Flex } from '@chakra-ui/react'
import Link from 'next/link'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import FacebookIcon from '@mui/icons-material/Facebook'
import XIcon from '@mui/icons-material/X'
import { useRouter } from 'next/router'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'

const ShareSection: React.FC<any> = ({ title }) => {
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
    <Stack spacing={5} marginTop="80px" alignItems="center">
      <Typography color="#333333" fontSize="16px" fontWeight="500" letterSpacing="0.8px">
        {getLocale('SHARE THIS PROPERTY')}
      </Typography>
      <Flex gap="16px">
        {shareButtons.map((socmed, index) => (
          <IconButton
            key={index}
            size="small"
            LinkComponent={Link}
            href={socmed.url}
            target="_blank"
            data-action={socmed.dataAction}
          >
            <socmed.icon height="24px" width="24px" />
          </IconButton>
        ))}
      </Flex>
    </Stack>
  )
}

export default ShareSection
