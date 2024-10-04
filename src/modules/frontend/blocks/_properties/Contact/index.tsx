import React from 'react';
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
} from '@chakra-ui/react';
import Link from 'next/link';
import { useContextProvider } from '@/modules/frontend/globals/providers';
import Image from '@/modules/frontend/_components/Image';

interface ContactAgentProps {
  agentName: string;
  agentTitle: string;
  image: any;
  pageUrl: string;
}

const ContactAgent: React.FC<ContactAgentProps> = ({
  agentName,
  agentTitle,
  image,
  pageUrl,
}) => {
  const { getLocale } = useContextProvider();
  return (
    <Box
      bg='#191919'
      minH='575px'
      w='100%'
      py='128px'
      px={{ base: '20px', md: '128px' }}
    >
      <Container maxW='container.lg'>
        <Flex
          flexWrap='wrap'
          justifyContent='space-between'
          gap={{ base: '40px', md: '100px' }}
        >
          <VStack
            alignItems='flex-start'
            minW='240px'
            maxW='512px'
            spacing='135px'
          >
            <Text
              fontSize='90px'
              fontWeight='400'
              letterSpacing='-1.8px'
              color='#FFFFFF'
            >
              {getLocale('Contact The Agent')}
            </Text>
            <Link href={pageUrl}>
              <Flex alignItems='flex-end' gap='24px' flexWrap='wrap'>
                {image?.url && (
                  <Image
                    src={image.url}
                    alt={image.alt || ''}
                    objectFit='contain'
                    width={160}
                    height={160}
                  />
                )}
                <VStack
                  alignItems='flex-start'
                  minW='240px'
                  w='276px'
                  spacing='8px'
                >
                  <Link href={pageUrl}>
                    <Text fontSize='30px' fontWeight='500' color='#C1A283'>
                      {agentName}
                    </Text>
                  </Link>
                  <Text
                    fontSize='16px'
                    fontWeight='400'
                    letterSpacing='0.8px'
                    color='#FFFFFF'
                  >
                    {agentTitle}
                  </Text>
                </VStack>
              </Flex>
            </Link>
          </VStack>
          <VStack minW='240px' maxW='448px' spacing='48px' alignItems='stretch'>
            <VStack spacing='16px' alignItems='stretch'>
              <Text
                fontSize='12px'
                fontWeight='500'
                letterSpacing='1.2px'
                textTransform='uppercase'
                color='#FFFFFF'
              >
                YOUR NAME
              </Text>
              <Input
                placeholder='e.g. John Thomas'
                size='sm'
                borderColor='#DCE0E5'
                color='#FFFFFF'
                _placeholder={{ color: 'rgba(255, 255, 255, 0.5)' }}
              />
            </VStack>
            <Flex gap='48px'>
              <VStack spacing='16px' alignItems='stretch' flex='1'>
                <Text
                  fontSize='12px'
                  fontWeight='500'
                  letterSpacing='1.2px'
                  textTransform='uppercase'
                  color='#FFFFFF'
                >
                  PHONE NUMBER
                </Text>
                <Input
                  placeholder='e.g. +62 888 221223'
                  size='sm'
                  borderColor='#DCE0E5'
                  color='#FFFFFF'
                  _placeholder={{ color: 'rgba(255, 255, 255, 0.5)' }}
                />
              </VStack>
              <VStack spacing='16px' alignItems='stretch' flex='1'>
                <Text
                  fontSize='12px'
                  fontWeight='500'
                  letterSpacing='1.2px'
                  textTransform='uppercase'
                  color='#FFFFFF'
                >
                  EMAIL
                </Text>
                <Input
                  placeholder='e.g. teito@luxindoproperty.com'
                  size='sm'
                  borderColor='#DCE0E5'
                  color='#FFFFFF'
                  _placeholder={{ color: 'rgba(255, 255, 255, 0.5)' }}
                />
              </VStack>
            </Flex>
            <VStack spacing='16px' alignItems='stretch'>
              <Text
                fontSize='12px'
                fontWeight='500'
                letterSpacing='1.2px'
                textTransform='uppercase'
                color='#FFFFFF'
              >
                MESSAGE
              </Text>
              <Textarea
                placeholder='Type your message...'
                size='sm'
                borderColor='#DCE0E5'
                color='#FFFFFF'
                _placeholder={{ color: 'rgba(255, 255, 255, 0.5)' }}
              />
            </VStack>
            <Button
              alignSelf='flex-start'
              bg='#C1A283'
              color='#FFFFFF'
              fontSize='24px'
              fontWeight='600'
              letterSpacing='-0.48px'
              px='16px'
              py='8px'
              borderRadius='0'
              _hover={{ bg: '#A88A6E' }}
            >
              SUBMIT
              <CKImage
                src='https://cdn.builder.io/api/v1/image/assets/TEMP/367c8830012cae1c5b7abbcce933315b62b3002eb393be87a560e57a54fe0038?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185'
                alt=''
                width={'24px'}
                height={'24px'}
              />
            </Button>
          </VStack>
        </Flex>
      </Container>
    </Box>
  );
};

export default ContactAgent;
