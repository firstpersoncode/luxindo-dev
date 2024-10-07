import Button from '@mui/material/Button'
import Image from './Image'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Typography from '@mui/material/Typography'

const ContactButton: React.FC = () => {
  const { getLocale } = useContextProvider()
  return (
    <Button
      sx={{
        backgroundColor: theme => theme.palette.background.default,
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
      <Image src="/icons/contact.png" alt="Phone icon" width={16} height={16} />
      <Typography display={{ xs: 'none', md: 'block' }} textTransform="uppercase">
        {getLocale('Contact Us')}
      </Typography>
    </Button>
  )
}

export default ContactButton
