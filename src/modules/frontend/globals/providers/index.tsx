import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { LOCALES } from '@/modules/locales'
import { DEFAULT_CURRENCY } from '@/modules/options'
import { createTheme, ThemeProvider } from '@mui/material'
import { inter, cormorant, aerotis } from '@/modules/frontend/fonts'
// import createPersistedState from 'use-persisted-state'
// const useCurrencyState = createPersistedState('currency')

export interface IContext {
  isReady?: boolean
  isLoading?: boolean
  isRouteChanging?: boolean
  locales: { [key: string]: { [key: string]: string } }
  locale: string
  exchange_rates: any
  data: any
  currency: string
  setLocale: (locale: string) => void
  setCurrency: (currency: string) => void
  getLocale: (key: string) => string
}

const context: IContext = {
  isReady: false,
  isLoading: true,
  isRouteChanging: false,
  locale: 'en',
  locales: {},
  currency: DEFAULT_CURRENCY,
  exchange_rates: { idr: { usd: 0.000066 }, usd: { idr: 14000 } },
  data: {
    appUrl: '',
    header: {},
    footer: {},
  },
  setLocale: () => {},
  setCurrency: () => {},
  getLocale: () => '',
}

const Context = createContext(context)

const useController = (_context: IContext) => {
  const [isLoading, setIsLoading] = useState(_context.isLoading)
  const [isRouteChanging, setIsRouteChanging] = useState(_context.isRouteChanging)
  const [locale, setLocale] = useState(_context.locale)
  const router = useRouter()
  const [currency, setCurrency] = useState(_context.currency)

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    window.history.scrollRestoration = "manual";
  }, [])

  useEffect(() => {
    const handleRouteChange = () => {
      setIsRouteChanging(true)
    }
    const handleRouteChangeComplete = () => {
      setIsRouteChanging(false)
    }
    router.events.on('routeChangeStart', handleRouteChange)
    router.events.on('routeChangeComplete', handleRouteChangeComplete)
    return () => {
      router.events.off('routeChangeStart', handleRouteChange)
      router.events.off('routeChangeComplete', handleRouteChangeComplete)
      handleRouteChangeComplete()
    }
  }, [router])

  const getLocale = useMemo(() => {
    return (key: string) =>
      _context.locales[key]?.[locale as string] || _context.locales[key]?.['en'] || key
  }, [_context.locales, locale])

  return {
    ..._context,
    isLoading,
    isRouteChanging,
    locale,
    currency: currency as string,
    setLocale,
    setCurrency,
    getLocale,
  }
}

export default function Providers({
  children,
  context: _context,
}: Readonly<{ children: React.ReactNode; context: IContext }>) {
  const value = useController({ ...context, ..._context, locales: LOCALES })
  const theme = extendTheme({
    colors: {
      primary: {
        50: '#f8f7f4',
        100: '#f2d8bd',
        500: '#C1A283',
      },
      brand: {
        primary: '#C1A283',
        secondary: '#333333',
        surface: '#f8f7f4',
        background: '#181818',
      },
    },
    styles: { body: { '--toast-z-index': 'zIndices.toast' } },
  })

  return (
    <ChakraProvider theme={theme} cssVarsRoot="body">
      <ThemeProvider
        theme={createTheme({
          typography: {
            fontSize: 16,
            fontFamily: inter.style.fontFamily,
          },

          components: [
            'MuiModal',
            'MuiMenu',
            'MuiPopover',
            'MuiTooltip',
            'MuiSnackbar',
            'MuiSnackbarContent',
          ].reduce((acc: any, key) => {
            acc[key] = {
              defaultProps: {
                classes: {
                  root: `${inter.variable} ${cormorant.variable} ${aerotis.variable}`,
                },
              },
            }
            return acc
          }, {}),

          palette: {
            primary: {
              main: '#C1A283',
            },
            secondary: {
              main: '#333333',
            },
            background: {
              default: '#181818',
              paper: '#f8f7f4',
            },
          },
        })}
      >
        <Context.Provider value={value}>{children}</Context.Provider>
      </ThemeProvider>
    </ChakraProvider>
  )
}

export const useContextProvider = () => useContext(Context)
