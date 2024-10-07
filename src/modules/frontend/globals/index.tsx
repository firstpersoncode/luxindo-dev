import Header from '@/modules/frontend/_components/Header'
import Footer from '@/modules/frontend/_components/Footer'
import Providers, { IContext, useContextProvider } from './providers'
import ContactButton from '@/modules/frontend/_components/ContactButton'
import { aerotis, cormorant, inter } from '@/modules/frontend/fonts'
import Box from '@mui/material/Box'
import LinearProgress from '@mui/material/LinearProgress'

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
      <Box
        className={`${inter.variable} ${cormorant.variable} ${aerotis.variable}`}
        component="main"
        sx={{
          transition: isRouteChanging ? 'all 15s' : 'all .5s',
          opacity: isRouteChanging ? 0.7 : 1,
          filter: isRouteChanging ? 'blur(1.5px) saturate(0)' : undefined,
        }}
      >
        <Header />
        {children}
        <Footer />
        <ContactButton />
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: (theme) => theme.palette.primary.main,
            opacity: isRouteChanging ? 0.3 : 0,
            transition: isRouteChanging ? 'all 15s' : 'all .5s',
            zIndex: 100000,
            pointerEvents: isRouteChanging ? 'auto' : 'none',
          }}
        />
      </Box>

      {isRouteChanging && (
        <Box position="fixed" top={0} left={0} right={0}>
          <LinearProgress />
        </Box>
      )}
    </>
  )
}
