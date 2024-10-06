import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { LOCALES } from '@/modules/locales'
import { useContextProvider as useGlobalContextProvider } from '@/modules/frontend/globals/providers'
import { useRouter } from 'next/router'
import { DEFAULT_CURRENCY, MAX_PRICES, MIN_PRICE } from '@/modules/options'

export interface IContext {
  isReady?: boolean
  isLoading?: boolean
  filter?: any
  title: string
  cta: string
  images: any[]
  search_page_slug: string
  locale: string
  locales: { [x: string]: { [y: string]: string } }
  currency: string
  exchange_rates: any
  handleSearch: () => void
  setFilter: (params: any) => void
  getLocale: (key: string) => string
}

const context: IContext = {
  isReady: false,
  isLoading: true,
  filter: {
    type: [],
    ownership: [],
    area_1: [],
    area_2: [],
    sku: '',
    price_start: MIN_PRICE,
    price_end: MAX_PRICES['usd'],
  },
  title: '',
  cta: '',
  images: [],
  search_page_slug: '/search',
  locale: 'en',
  locales: {},
  currency: DEFAULT_CURRENCY,
  exchange_rates: {},
  handleSearch: () => {},
  setFilter: () => {},
  getLocale: () => '',
}

const Context = createContext(context)

const useController = (_context: IContext) => {
  const [isReady, setIsReady] = useState(_context.isReady)
  const [isLoading, setIsLoading] = useState(_context.isLoading)
  const [filter, _setFilter] = useState(_context.filter)

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    setIsReady(true)
  }, [])

  useEffect(() => {
    _setFilter((v: any) => {
      let price_start = v.price_start
      if (price_start && v.currency && v.currency !== _context.currency) {
        price_start = Math.round(
          price_start *
            _context.exchange_rates[v.currency.toLowerCase()][_context.currency.toLowerCase()],
        )
      }
      let price_end = v.price_end
      if (price_end && v.currency && v.currency !== _context.currency) {
        price_end = Math.round(
          price_end *
            _context.exchange_rates[v.currency.toLowerCase()][_context.currency.toLowerCase()],
        )
      }

      return { ...v, price_start, price_end, currency: _context.currency }
    })
  }, [_context.currency])

  const { push } = useRouter()

  const handleSearch = async () => {
    let _filter = { ...filter, currency: _context.currency, sort: 'price' }
    Object.keys(_filter).forEach((key) => {
      if (
        !_filter[key] ||
        (Array.isArray(_filter[key]) && !_filter[key].length) ||
        _filter[key] === '0' ||
        _filter[key] === 'any' ||
        _filter[key] === 'all'
      )
        delete _filter[key]
      else if (Array.isArray(_filter[key])) _filter[key] = _filter[key].join('|')
    })

    push(
      {
        pathname: _context.search_page_slug,
        query: _filter,
      },
      undefined,
      { locale: _context.locale },
    )
  }

  const setFilter = (newFilter: any) => {
    _setFilter((v: any) => ({ ...v, ...newFilter }))
  }

  const getLocale = useMemo(() => {
    return (key: string) =>
      _context.locales[key]?.[_context.locale as string] || _context.locales[key]?.['en'] || key
  }, [_context.locales, _context.locale])

  return {
    ..._context,
    isReady,
    isLoading,
    filter,
    handleSearch,
    setFilter,
    getLocale,
  }
}

export default function Providers({
  children,
  context: _context,
}: Readonly<{ children: React.ReactNode; context: IContext }>) {
  const { locale, currency, exchange_rates } = useGlobalContextProvider()
  const value = useController({
    ...context,
    ..._context,
    locale,
    locales: LOCALES,
    currency,
    exchange_rates,
  })

  return <Context.Provider value={value}>{children}</Context.Provider>
}

export const useContextProvider = () => useContext(Context)
