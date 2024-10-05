import React from 'react';
import {
  Box,
  Container,
  Flex,
  VStack,
  Text,
  Input,
  Textarea,
  Button,
} from '@chakra-ui/react';
import Image from '@/modules/frontend/_components/Image';

interface ContactAgentProps {
  image: any;
}

const ContactAgent: React.FC<ContactAgentProps> = ({ image }) => {
  return (
    <Container maxW='container.xl' py={16}>
      <Flex direction={{ base: 'column', md: 'row' }} gap={12}>
        <VStack flex={1} align='stretch' spacing={8}>
          <Text fontSize='30px' fontWeight='500' color='#333'>
            CONTACT AGENT
          </Text>
          <VStack as='form' alignItems="flex-start" spacing={8}>
            <InputField label='YOUR NAME' placeholder='e.g. John Thomas' />
            <Flex gap={6}>
              <InputField
                label='PHONE NUMBER'
                placeholder='e.g. +62 888 221223'
              />
              <InputField
                label='EMAIL'
                placeholder='e.g. teito@luxindoproperty.com'
              />
            </Flex>
            <InputField
              label='MESSAGE'
              placeholder='Type your message...'
              isTextarea
            />
            <Button
              alignSelf='flex-start'
              bg='#C1A283'
              color='#FFF'
              fontSize='24px'
              fontWeight='600'
              px={4}
              py={2}
              _hover={{ bg: '#A88A6E' }}
            >
              CONTACT
            </Button>
          </VStack>
        </VStack>
        {image?.url && (
          <Box flex={1}>
            <Image
              src={image.url}
              alt={image.alt || ''}

              width={240}
              height={240}
            />
          </Box>
        )}
      </Flex>
      <Text fontSize='14px' color='#333' mt={12} lineHeight='1.5'>
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem
        accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab
        illo inventore veritatis et quasi architecto beatae vitae dicta sunt
        explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut
        odit aut fugit, sed quia consequuntur magni dolores eos qui ratione
        voluptatem sequi nesciunt.
        <br />
        <br />
        Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet,
        consectetur, adipisci velit, sed quia non numquam eius modi tempora
        incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim
        ad minima veniam, quis nostrum exercitationem ullam corporis suscipit
        laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel
        eum iure reprehenderit qui in ea voluptate velit esse quam nihil
        molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas
        nulla pariatur
      </Text>
    </Container>
  );
};

interface InputFieldProps {
  label: string;
  placeholder: string;
  isTextarea?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  isTextarea = false,
}) => {
  const InputComponent = isTextarea ? Textarea : Input;
  return (
    <VStack align='stretch' spacing={4}>
      <Text
        fontSize='12px'
        fontWeight='500'
        letterSpacing='1.2px'
        textTransform='uppercase'
      >
        {label}
      </Text>
      <InputComponent
        placeholder={placeholder}
        fontSize='12px'
        borderColor='rgba(220, 224, 229, 1)'
        _placeholder={{ opacity: 0.5 }}
      />
    </VStack>
  );
};

export default ContactAgent;
