import React from 'react'
import { Box, Flex, Text, VStack } from '@chakra-ui/react'
import Link from 'next/link'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Image from '@/modules/frontend/_components/Image'
import Container from '@mui/material/Container'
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
    <Box bg="brand.background" py="128px">
      <Container
        sx={{
          pt: '100px',
          px: { xs: '24px', md: '48px' },
        }}
        maxWidth="lg"
      >
        <Flex flexWrap="wrap" justifyContent="space-between" gap={{ base: '40px', md: '100px' }}>
          <VStack alignItems="flex-start" mb="32px">
            <Text
              className="aerotis"
              fontSize={{ base: '32px', md: '48px', lg: '60px' }}
              fontWeight="400"
              color="white"
              mb="64px"
            >
              {getLocale('Contact The Agent')}
            </Text>
            <Link href={pageUrl}>
              <Flex alignItems="flex-end" gap="24px" flexWrap="wrap">
                {image?.url && (
                  <Image
                    src={image.url}
                    alt={image.alt || ''}
                    objectFit="contain"
                    width={160}
                    height={160}
                  />
                )}
                <VStack alignItems="flex-start" minW="240px" w="276px" spacing="8px">
                  <Link href={pageUrl}>
                    <Text
                      className="cormorant"
                      fontSize="30px"
                      fontWeight="500"
                      color="brand.primary"
                      textTransform="uppercase"
                    >
                      {agentName}
                    </Text>
                  </Link>
                  <Text fontSize="16px" fontWeight="400" letterSpacing="0.8px" color="white">
                    {agentTitle}
                  </Text>
                </VStack>
              </Flex>
            </Link>
          </VStack>
          <VStack spacing="48px" alignItems="stretch">
            <VStack spacing="16px" alignItems="stretch" color="white">
              <TextInput
                fullWidth
                label={getLocale('YOUR NAME')}
                placeholder="e.g. John Thomas"
                darkBg
              />
            </VStack>
            <Flex gap="48px">
              <VStack spacing="16px" alignItems="stretch" flex="1" color="white">
                <TextInput
                  label={getLocale('PHONE NUMBER')}
                  placeholder="e.g. +62 888 221223"
                  darkBg
                />
              </VStack>
              <VStack spacing="16px" alignItems="stretch" flex="1" color="white">
                <TextInput
                  label={getLocale('EMAIL')}
                  placeholder="e.g. teito@luxindoproperty.com"
                  darkBg
                />
              </VStack>
            </Flex>
            <VStack spacing="16px" alignItems="stretch" color="white">
              <TextInput
                multi
                label={getLocale('MESSAGE')}
                placeholder="Type your message..."
                darkBg
              />
            </VStack>

            <Button
              sx={{
                alignSelf: 'flex-start',
              }}
              endIcon={<ArrowForwardIcon />}
            >
              {getLocale('SUBMIT')}
            </Button>
          </VStack>
        </Flex>
      </Container>
    </Box>
  )
}

export default ContactAgent
