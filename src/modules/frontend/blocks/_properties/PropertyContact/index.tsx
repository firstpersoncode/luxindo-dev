import React from 'react'
import {
  Box,
  Flex,
  Text,
  VStack,
  Input,
  Textarea,
  Button,
  Container,
  Image as CKImage,
} from '@chakra-ui/react'
import Link from 'next/link'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Image from '@/modules/frontend/_components/Image'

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
      <Container pt="100px" maxW="container.xl" px={{ base: '24px', md: '48px' }}>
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
            <VStack spacing="16px" alignItems="stretch">
              <Text
                fontSize="12px"
                fontWeight="500"
                letterSpacing="1.2px"
                textTransform="uppercase"
                color="white"
              >
                {getLocale('YOUR NAME')}
              </Text>
              <Input
                variant="flushed"
                placeholder="e.g. John Thomas"
                borderColor="rgba(255,255,255,0.3)"
                color="white"
                _placeholder={{ color: 'rgba(255, 255, 255, 0.5)' }}
              />
            </VStack>
            <Flex gap="48px">
              <VStack spacing="16px" alignItems="stretch" flex="1">
                <Text
                  fontSize="12px"
                  fontWeight="500"
                  letterSpacing="1.2px"
                  textTransform="uppercase"
                  color="white"
                >
                  {getLocale('PHONE NUMBER')}
                </Text>
                <Input
                  variant="flushed"
                  placeholder="e.g. +62 888 221223"
                  borderColor="rgba(255,255,255,0.3)"
                  color="white"
                  _placeholder={{ color: 'rgba(255, 255, 255, 0.5)' }}
                />
              </VStack>
              <VStack spacing="16px" alignItems="stretch" flex="1">
                <Text
                  fontSize="12px"
                  fontWeight="500"
                  letterSpacing="1.2px"
                  textTransform="uppercase"
                  color="white"
                >
                  {getLocale('EMAIL')}
                </Text>
                <Input
                  variant="flushed"
                  placeholder="e.g. teito@luxindoproperty.com"
                  borderColor="rgba(255,255,255,0.3)"
                  color="white"
                  _placeholder={{ color: 'rgba(255, 255, 255, 0.5)' }}
                />
              </VStack>
            </Flex>
            <VStack spacing="16px" alignItems="stretch">
              <Text
                fontSize="12px"
                fontWeight="500"
                letterSpacing="1.2px"
                textTransform="uppercase"
                color="white"
              >
                {getLocale('MESSAGE')}
              </Text>
              <Textarea
                variant="flushed"
                placeholder="Type your message..."
                borderColor="rgba(255,255,255,0.3)"
                color="white"
                _placeholder={{ color: 'rgba(255, 255, 255, 0.5)' }}
              />
            </VStack>
            <Button
              alignSelf="flex-start"
              bg="#C1A283"
              color="white"
              fontSize="24px"
              fontWeight="600"
              letterSpacing="-0.48px"
              px="16px"
              py="8px"
              borderRadius="0"
              _hover={{ bg: '#A88A6E' }}
            >
              {getLocale('SUBMIT')}
              <Image src="/icons/arrow_forward.png" width={24} height={24} />
            </Button>
          </VStack>
        </Flex>
      </Container>
    </Box>
  )
}

export default ContactAgent
