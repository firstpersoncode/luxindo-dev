import React from 'react'
import Link from 'next/link'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Image from '@/modules/frontend/_components/Image'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
// import Stack from '@mui/material/Stack'
import TextInput from '@/modules/frontend/_components/TextInput'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Button from '@/modules/frontend/_components/Button'

interface ContactAgentProps {
  agentName: string
  agentTitle: string
  image: any
  pageUrl: string
}

const ContactAgent: React.FC<ContactAgentProps> = ({ agentName, agentTitle, image, pageUrl }) => {
  const { getLocale } = useContextProvider()
  return (
    <Box sx={{ background: (theme) => theme.palette.background.default }} py="128px">
      <Container
        sx={{
          pt: '100px',
          px: { xs: '24px', md: '48px' },
        }}
        maxWidth="lg"
      >
        <Stack
          flexDirection={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          gap={{ xs: '40px', md: '100px' }}
        >
          <Stack alignItems="flex-start" mb="32px">
            <Typography
              className="aerotis"
              fontSize={{ xs: '32px', md: '48px', lg: '60px' }}
              fontWeight="400"
              color="white"
              mb="64px"
            >
              {getLocale('Contact The Agent')}
            </Typography>
            <Link href={pageUrl}>
              <Stack flexDirection="row" alignItems="flex-end" gap="24px" flexWrap="wrap">
                {image?.url && (
                  <Image
                    src={image.url}
                    alt={image.alt || ''}
                    objectFit="contain"
                    width={160}
                    height={160}
                  />
                )}
                <Stack
                  
                  alignItems="flex-start"
                  spacing="8px"
                >
                  <Link href={pageUrl}>
                    <Typography
                      className="cormorant"
                      sx={{
                        fontSize: '30px',
                        fontWeight: '500',
                        color: (theme) => theme.palette.primary.main,
                        textTransform: 'uppercase',
                      }}
                    >
                      {agentName}
                    </Typography>
                  </Link>
                  <Typography fontSize="16px" fontWeight="400" color="white">
                    {agentTitle}
                  </Typography>
                </Stack>
              </Stack>
            </Link>
          </Stack>
          <Stack gap="48px" flex={1} alignItems="stretch">
            <Stack spacing="16px" alignItems="stretch" color="white">
              <TextInput
                fullWidth
                label={getLocale('YOUR NAME')}
                placeholder="e.g. John Thomas"
                darkBg
              />
            </Stack>
            <Stack flexDirection="row" gap="24px">
              <Stack spacing="16px" alignItems="stretch" flex="1" color="white">
                <TextInput
                  label={getLocale('PHONE NUMBER')}
                  placeholder="e.g. +62 888 221223"
                  darkBg
                />
              </Stack>
              <Stack spacing="16px" alignItems="stretch" flex="1" color="white">
                <TextInput
                  label={getLocale('EMAIL')}
                  placeholder="e.g. teito@luxindoproperty.com"
                  darkBg
                />
              </Stack>
            </Stack>
            <Stack spacing="16px" alignItems="stretch" color="white">
              <TextInput
                multi
                label={getLocale('MESSAGE')}
                placeholder="Type your message..."
                darkBg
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
      </Container>
    </Box>
  )
}

export default ContactAgent
