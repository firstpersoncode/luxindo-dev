import React from 'react';
import { Box, Container, Flex, VStack, Text, Input, Textarea, Button, Image } from '@chakra-ui/react';

interface ContactFormProps {}

const ContactForm: React.FC<ContactFormProps> = () => {
  return (
    <Box py="48px">
      <Container px={{ base: '24px', md: '48px' }} maxW="container.xl">
        <Flex direction={{ base: 'column', md: 'row' }} gap="40px">
          <VStack align="flex-start" spacing="238px" flex={1}>
            <Text fontSize="36px" fontWeight="500" color="#333">
              CONTACT US
            </Text>
            <VStack align="flex-start" spacing="16px">
              <Flex align="center" gap="8px">
                <Image src="https://cdn.builder.io/api/v1/image/assets/TEMP/19e02f4ea61319c62247f1ed8a19f5c9d1ef70cefd167eb6364e1aa05af87726?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185" alt="" w="20px" h="20px" />
                <Text fontSize="12px" textDecoration="underline" color="#333">
                  +62 361 934 7277
                </Text>
              </Flex>
              <Flex align="center" gap="8px">
                <Image src="https://cdn.builder.io/api/v1/image/assets/TEMP/491672c10d5167fcccf290e761f7afa7baea8c51f6c6fccd074f6248b2499113?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185" alt="" w="20px" h="20px" />
                <Text fontSize="12px" textDecoration="underline" color="#333">
                  info@luxindoproperty.com
                </Text>
              </Flex>
            </VStack>
          </VStack>
          <VStack align="stretch" spacing="32px" flex={1}>
            <VStack align="stretch" spacing="16px">
              <Text fontSize="12px" fontWeight="500" letterSpacing="1.2px" textTransform="uppercase" color="#333">
                YOUR NAME
              </Text>
              <Input placeholder="e.g. John Thomas" fontSize="12px" />
            </VStack>
            <Flex gap="48px">
              <VStack align="stretch" spacing="16px" flex={1}>
                <Text fontSize="12px" fontWeight="500" letterSpacing="1.2px" textTransform="uppercase" color="#333">
                  PHONE NUMBER
                </Text>
                <Input placeholder="e.g. +62 888 221223" fontSize="12px" />
              </VStack>
              <VStack align="stretch" spacing="16px" flex={1}>
                <Text fontSize="12px" fontWeight="500" letterSpacing="1.2px" textTransform="uppercase" color="#333">
                  EMAIL
                </Text>
                <Input placeholder="e.g. teito@luxindoproperty.com" fontSize="12px" />
              </VStack>
            </Flex>
            <VStack align="stretch" spacing="16px">
              <Text fontSize="12px" fontWeight="500" letterSpacing="1.2px" textTransform="uppercase" color="#333">
                MESSAGE
              </Text>
              <Textarea placeholder="Type your message..." fontSize="12px" />
            </VStack>
            <Button
              leftIcon={<Image src="https://cdn.builder.io/api/v1/image/assets/TEMP/2c47b988e8bfcb6cb610f9615c77961b998e758fd82abd0dbb7a17944f0f6441?placeholderIfAbsent=true&apiKey=a9b95505e95b4a99931826297eec4185" alt="" w="24px" h="24px" />}
              bg="#C1A283"
              color="#FFF"
              fontSize="24px"
              fontWeight="600"
              px="16px"
              py="8px"
              alignSelf="flex-start"
              borderRadius={0}
            >
              CONTACT
            </Button>
          </VStack>
        </Flex>
      </Container>
    </Box>
  );
};

export default ContactForm;