import { Box, Text, VStack } from '@chakra-ui/react';
import Head from 'next/head';
import { useContextProvider } from '@/modules/frontend/globals/providers';

export default function NotFoundPage() {
  const { getLocale } = useContextProvider();
  return (
    <>
      <Head>
        <title>Page Not Found</title>
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
        />
        <meta name='description' content='Page Not Found' />
        <link rel='icon' href='/favicon.ico' />
        <meta name='robots' content='noindex, nofollow' />
        <meta name='googlebot' content='noindex, nofollow' />
        <meta name='google' content='notranslate' />
        <meta name='referrer' content='no-referrer-when-downgrade' />
      </Head>

      <VStack
        h='100vh'
        textAlign='center'
        alignItems='center'
        justifyContent='center'
        gap='18px'
      >
        <Box
          position='absolute'
          left={0}
          top={0}
          w='100%'
          bg='brand.background'
          height={{ base: '62px', lg: '69px' }}
        />
        <Text textTransform='uppercase' fontSize='12px'>
          {getLocale('Error 404')}
        </Text>
        <Text
          textTransform='uppercase'
          className='cormorant'
          fontSize={{ base: '36px', lg: '48px' }}
        >
          {getLocale("Page Not Found")}
        </Text>
        <Text fontSize='12px'>{getLocale("Please check your URL and try again")}</Text>
      </VStack>
    </>
  );
}
