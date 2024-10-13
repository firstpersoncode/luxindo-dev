import Button from '@mui/material/Button'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Typography from '@mui/material/Typography'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import { useMemo } from 'react'
import Link from 'next/link'

const ContactButton: React.FC = () => {
  const { getLocale, data } = useContextProvider()
  const footer = useMemo(() => data?.footer, [data?.footer])
  if (!footer?.whatsapp_number) return null
  return (
    <Button
      LinkComponent={Link}
      href={`https://wa.me/${footer.whatsapp_number}/?text=${encodeURIComponent(
        "Hello, I'm interested in your property",
      )}`}
      target="_blank"
      sx={{
        backgroundColor: (theme) => theme.palette.background.default,
        color: 'white',
        gap: '12px',
        padding: '12px 16px',
        fontSize: '12px',
        fontWeight: 500,
        position: 'fixed',
        right: '18px',
        bottom: '18px',
      }}
    >
      {/* <Image src="/icons/contact.png" alt="Phone icon" width={16} height={16} /> */}
      <WhatsAppIcon
        width={'16px'}
        height={'16px'}
        sx={{ color: (theme) => theme.palette.primary.main }}
      />
      <Typography display={{ xs: 'none', md: 'block' }} textTransform="uppercase">
        {getLocale('Contact Us')}
      </Typography>
    </Button>
  )
}

export default ContactButton
