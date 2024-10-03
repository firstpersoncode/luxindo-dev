import { Box, Container, Text, VStack } from '@chakra-ui/react'
import PropertyList from './List'
import SearchForm from './SearchForm'
import { useContextProvider } from './providers'
import Image from '@/modules/frontend/_components/Image'

const Layout: React.FC<any> = () => {
  const { title, subtitle, image } = useContextProvider()

  return (
    <Box bg="brand.surface">
      <Box
        position="relative"
        display="flex"
        alignItems="center"
        justifyContent="center"
        h="100vh"
        w="100%"
        bg="brand.background"
      >
        {image?.url && (
          <Image src={image.url} alt={image.alt || ''} fill style={{ objectFit: 'cover' }} />
        )}

        <Box position="absolute" w="100%" h="100%" top={0} left={0} bg="rgba(0,0,0,0.35)" />

        <VStack position="relative" zIndex={10}>
          <Text className="aerotis" color="white" fontSize={{ base: '36px', lg: '64px' }}>
            {subtitle}
          </Text>
          <Text
            className="cormorant"
            textAlign="center"
            textTransform="uppercase"
            fontSize={{ base: '36px', lg: '48px' }}
            color="white"
          >
            {title}
          </Text>
        </VStack>
      </Box>

      <Container
        py="32px"
        position="relative"
        mt={{ base: '-65px', lg: '-150px' }}
        px={{ base: '24px', md: '48px' }}
        maxW="container.xl"
      >
        <SearchForm />
        <PropertyList />
      </Container>
    </Box>
  )
}

export default Layout
