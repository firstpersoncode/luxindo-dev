import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
// import createPersistedState from 'use-persisted-state'
import { LOCALES } from '@/modules/locales'
import { DEFAULT_CURRENCY } from '@/modules/options'

// const useCurrencyState = createPersistedState('currency')

export interface IContext {
  isReady?: boolean
  isLoading?: boolean
  isRouteChanging?: boolean
  isScrolledToTop?: boolean
  locales: { [key: string]: { [key: string]: string } }
  locale: string
  // exchangeRateIDR_USD: number
  // exchangeRateUSD_IDR: number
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
  isScrolledToTop: true,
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
  const [isScrolledToTop, setIsScrolledToTop] = useState(_context.isScrolledToTop)
  const [locale, setLocale] = useState(_context.locale)
  const [previousPathname, setPreviousPathname] = useState('')
  const router = useRouter()
  const [currency, setCurrency] = useState(_context.currency)
  // const [previousPathname, setPreviousPathname] = useState('')
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolledToTop(window.scrollY === 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const getLocale = useMemo(() => {
    return (key: string) =>
      _context.locales[key]?.[locale as string] || _context.locales[key]?.['en'] || key
  }, [_context.locales, locale])

  return {
    ..._context,
    isLoading,
    isRouteChanging,
    isScrolledToTop,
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
  const ref = useRef<HTMLDivElement>(null)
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
    <ChakraProvider
      portalZIndex={100}
      toastOptions={{
        portalProps: {
          containerRef: ref,
        },
      }}
      theme={theme}
      cssVarsRoot="body"
    >
      <Context.Provider value={value}>
        {children}
        <div ref={ref} />
      </Context.Provider>
    </ChakraProvider>
  )
}

export const useContextProvider = () => useContext(Context)
