import { useMemo, useState } from 'react'
import { Box, Flex, Container, Text } from '@chakra-ui/react'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Image from './Image'
import MobileDrawer from './MobileDrawer'
import Link from 'next/link'
import DesktopNavigation from './DesktopNavigation'

const Header: React.FC = () => {
  const { isScrolledToTop } = useContextProvider()

  return (
    <Box
      position="fixed"
      top="0"
      left="0"
      right="0"
      zIndex={500}
      backgroundColor={isScrolledToTop ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,0.75)'}
      transition="background-color 0.3s"
      backdropFilter={isScrolledToTop ? 'none' : 'blur(8px)'}
      py="18px"
    >
      <Container px={{ base: '24px', md: '48px' }} maxW="container.xl">
        <Flex
          as="header"
          width="100%"
          alignItems="center"
          justifyContent="space-between"
          flexWrap="wrap"
          color="white"
          fontSize="12px"
          fontWeight={400}
        >
          <HeaderLogo />
          <DesktopNavigation />
          <MobileDrawer />
        </Flex>
      </Container>
    </Box>
  )
}

export default Header

function HeaderLogo() {
  const { data, locale } = useContextProvider()
  const header = useMemo(() => data?.header, [data?.header])

  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    header?.logo?.url && (
      <Link href="/" locale={locale}>
        <Text
          transition="all .5s"
          fontSize="18px"
          position={!imageLoaded ? 'relative' : 'absolute'}
          opacity={!imageLoaded ? 1 : 0}
        >
          {header.logo.alt}
        </Text>

        <Box
          transition="all .5s"
          position={imageLoaded ? 'relative' : 'absolute'}
          opacity={imageLoaded ? 1 : 0}
          width={{ base: '154px', md: '195px' }}
          height={{ base: '26px', md: '33px' }}
        >
          <Image
            src={header.logo.url}
            alt={header.logo.alt ?? 'Company Logo'}
            fill
            onLoad={() => setImageLoaded(true)}
          />
        </Box>
      </Link>
    )
  )
}
