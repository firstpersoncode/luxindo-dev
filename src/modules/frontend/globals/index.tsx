// import 'slick-carousel/slick/slick.css'
// import 'slick-carousel/slick/slick-theme.css'
// import './styles.css'

import Header from '@/modules/frontend/_components/Header'
import Footer from '@/modules/frontend/_components/Footer'
import Providers, { IContext, useContextProvider } from './providers'
import { Box } from '@chakra-ui/react'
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
      {isRouteChanging && <LoadingLayout />}
      <Box className={`${inter.variable} ${cormorant.variable} ${aerotis.variable}`} as="main">
        <Header />
        {children}
        <Footer />
        <ContactButton />
      </Box>
    </>
  )
}
