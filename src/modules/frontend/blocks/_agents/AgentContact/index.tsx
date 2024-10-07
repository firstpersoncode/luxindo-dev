import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Image from '@/modules/frontend/_components/Image'
import Typography from '@mui/material/Typography'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import TextInput from '@/modules/frontend/_components/TextInput'
import Button from '@/modules/frontend/_components/Button'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
interface ContactAgentProps {
  image: any
}

const ContactAgent: React.FC<ContactAgentProps> = ({ image }) => {
  const { getLocale } = useContextProvider()
  return (
    <Box sx={{ background: (theme) => theme.palette.background.paper }}>
      <Container maxWidth="lg" sx={{ px: { xs: '24px', md: '48px' } }}>
        <Box
          sx={{
            background: 'white',
            p: { xs: '18px', lg: '32px' },
            mt: { xs: '-65px', lg: '-150px' },
            position: 'relative',
          }}
        >
          <Stack flexDirection={{ xs: 'column', md: 'row' }} gap="48px">
            <Stack flex={1} alignItems="stretch" gap="24px">
              <Typography
                className="cormorant"
                fontSize="30px"
                fontWeight="500"
                color="#333"
                mb="32px"
              >
                {getLocale('CONTACT AGENT')}
              </Typography>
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
                  {getLocale('SUBMIT')}
                </Button>
              </Stack>
            </Stack>
            {image?.url && (
              <Box position="relative" flex={1} height="auto" pb={{xs: "100%", lg: 0}}>
                <Image src={image.url} alt={image.alt || ''} fill style={{ objectFit: 'cover' }} />
              </Box>
            )}
          </Stack>
          <Typography fontSize="14px" color="#333" mt={12} lineHeight="1.5">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
            laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
            architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas
            sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione
            voluptatem sequi nesciunt.
            <br />
            <br />
            Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci
            velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam
            aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam
            corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel
            eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur,
            vel illum qui dolorem eum fugiat quo voluptas nulla pariatur
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

export default ContactAgent
