// import 'slick-carousel/slick/slick.css'
// import 'slick-carousel/slick/slick-theme.css'
// import './styles.css'

import Header from '@/modules/frontend/_components/Header'
import Footer from '@/modules/frontend/_components/Footer'
import Providers, { IContext, useContextProvider } from './providers'
import { Box, Progress } from '@chakra-ui/react'
import ContactButton from '@/modules/frontend/_components/ContactButton'
import LoadingLayout from '@/modules/frontend/_components/LoadingLayout'
import { aerotis, cormorant, inter } from './fonts'

export default function AppLayout({
  children,
  context,
}: Readonly<{
  children: React.ReactNode
  context: IContext
}>) {
  return (
    <Providers context={{ ...context }}>
      <Layout>{children}</Layout>
    </Providers>
  )
}

function Layout({ children }: { children: React.ReactNode }) {
  const { isRouteChanging } = useContextProvider()
  return (
    <>
      {/* {isRouteChanging && <LoadingLayout />} */}

      <Box
        className={`${inter.variable} ${cormorant.variable} ${aerotis.variable}`}
        as="main"
        transition={isRouteChanging ? 'all 5s' : 'all .5s'}
        opacity={isRouteChanging ? 0.7 : 1}
        filter={isRouteChanging ? 'blur(1.5px) saturate(0)' : undefined}
      >
        
        <Header />
        {children}
        <Footer />
        <ContactButton />
        <Box
          opacity={isRouteChanging ? .3 : 0}
          transition={isRouteChanging ? 'all 5s' : 'all .5s'}
          bg="brand.primary"
          position="fixed"
          top={0} left={0} right={0} bottom={0}
          zIndex={100000}
          pointerEvents={isRouteChanging ? "auto" : "none"}
        />
      </Box>

      {isRouteChanging && (
        <Box position="fixed" top={0} left={0} right={0}>
          <Progress size="sm" isIndeterminate colorScheme="primary" />
        </Box>
      )}
    </>
  )
}
