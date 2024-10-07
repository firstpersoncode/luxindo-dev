import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import TextInput from '@/modules/frontend/_components/TextInput'
import Button from '@/modules/frontend/_components/Button'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Link from 'next/link'
import MailIcon from '@mui/icons-material/Mail'
import PhoneIcon from '@mui/icons-material/Phone'

const ContactForm: React.FC<any> = ({ email_address, phone_number, title }) => {
  const { getLocale } = useContextProvider()
  return (
    <Box sx={{ background: (theme) => theme.palette.background.paper, pb: '300px' }}>
      <Container maxWidth="lg" sx={{ px: { xs: '24px', md: '48px' } }}>
        <Box
          sx={{
            background: 'white',
            p: { xs: '18px', lg: '32px' },
            mt: { xs: '-65px', lg: '-150px' },
            position: 'relative',
          }}
        >
          <Stack flexDirection={{ xs: 'column', md: 'row' }} alignItems="stretch" gap="48px">
            <Stack flex={1} justifyContent="space-between">
              <Typography
                className="cormorant"
                fontSize="30px"
                fontWeight="500"
                color="#333"
                mb="32px"
                textTransform="uppercase"
              >
                {title}
              </Typography>

              <Stack gap="8px">
                <Link href={`tel:${phone_number}`}>
                  <Stack flexDirection="row" alignItems="center" gap="8px">
                    <PhoneIcon />
                    <Typography fontSize="12px" sx={{ textDecoration: 'underline' }}>
                      {phone_number}
                    </Typography>
                  </Stack>
                </Link>
                <Link href={`mailto:${email_address}`}>
                  <Stack flexDirection="row" alignItems="center" gap="8px">
                    <MailIcon />
                    <Typography fontSize="12px" sx={{ textDecoration: 'underline' }}>
                      {email_address}
                    </Typography>
                  </Stack>
                </Link>
              </Stack>
            </Stack>
            <Stack flex={1} alignItems="stretch" gap="24px">
              <Stack gap="48px" flex={1} alignItems="stretch">
                <Stack spacing="16px" alignItems="stretch">
                  <TextInput
                    fullWidth
                    label={getLocale('YOUR NAME')}
                    placeholder="e.g. John Thomas"
                  />
                </Stack>
                <Stack flexDirection="row" gap="18px">
                  <Stack spacing="16px" alignItems="stretch" flex="1">
                    <TextInput
                      label={getLocale('PHONE NUMBER')}
                      placeholder="e.g. +62 888 221223"
                    />
                  </Stack>
                  <Stack spacing="16px" alignItems="stretch" flex="1">
                    <TextInput
                      label={getLocale('EMAIL')}
                      placeholder="e.g. teito@luxindoproperty.com"
                    />
                  </Stack>
                </Stack>
                <Stack spacing="16px" alignItems="stretch">
                  <TextInput
                    multi
                    label={getLocale('MESSAGE')}
                    placeholder="Type your message..."
                  />
                </Stack>

                <Button
                  sx={{
                    alignSelf: 'flex-start',
                  }}
                  endIcon={<ArrowForwardIcon />}
                >
                  {getLocale('Contact')}
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  )
}

export default ContactForm
