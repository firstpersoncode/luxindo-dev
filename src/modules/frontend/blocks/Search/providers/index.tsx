import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { LOCALES } from '@/modules/locales'
import { useContextProvider as useGlobalContextProvider } from '@/modules/frontend/globals/providers'
import { useRouter } from 'next/router'
import { DEFAULT_CURRENCY, MAX_PRICES, MIN_PRICE } from '@/modules/options'
import { search } from './search.service'
import debounce from 'lodash.debounce'

export interface IContext {
  isReady?: boolean
  isLoading?: boolean
  isFirstLoad?: boolean
  title: string
  subtitle?: string
  totalDocs: number
  docs: any[]
  image?: any
  filter?: any
  locale: string
  locales: { [x: string]: { [y: string]: string } }
  cta?: string
  currency: string
  // exchangeRateIDR_USD: number
  // exchangeRateUSD_IDR: number
  exchange_rates: any
  handleSearch: () => void
  handleNextPage: () => void
  setFilter: (params: any) => void
  getLocale: (key: string) => string
  setIsAutoSearch: (value: boolean) => void
}

const context: IContext = {
  isReady: false,
  isLoading: true,
  isFirstLoad: true,
  totalDocs: 0,
  docs: [],
  image: null,
  title: '',
  subtitle: '',
  filter: {
    type: [],
    ownership: [],
    area_1: [],
    area_2: [],
    sku: '',
    price_start: MIN_PRICE,
    price_end: MAX_PRICES['usd'],
    sort: 'price',
    agent_id: null,
  },
  locale: 'en',
  locales: {},
  cta: '',
  currency: DEFAULT_CURRENCY,
  exchange_rates: {},
  handleSearch: () => {},
  handleNextPage: () => {},
  setFilter: () => {},
  getLocale: () => '',
  setIsAutoSearch: () => {},
}

const Context = createContext(context)

const useController = (_context: IContext) => {
  const { replace, asPath } = useRouter()
  const [isReady, setIsReady] = useState(_context.isReady)
  const [isLoading, setIsLoading] = useState(_context.isLoading)
  const [isFirstLoad, setIsFirstLoad] = useState(_context.isFirstLoad)
  const [docs, setDocs] = useState(_context.docs)
  const [totalDocs, setTotalDocs] = useState(_context.totalDocs)
  const [filter, _setFilter] = useState(_context.filter)
  const [lastFilter, setLastFilter] = useState(_context.filter)
  const [isAutoSearch, setIsAutoSearch] = useState(true)

  const [page, setPage] = useState(1)
  const [isLastPage, setIsLastPage] = useState(false)

  const searchParams = useMemo(() => new URLSearchParams(asPath.split('?')[1]), [asPath])

  const qsFilter = useMemo(() => {
    if (!searchParams) return {}

    let _filter: any = {
      type: searchParams.get('type'),
      ownership: searchParams.get('ownership'),
      area_1: searchParams.get('area_1'),
      area_2: searchParams.get('area_2'),
      sku: searchParams.get('sku'),
      price_start: searchParams.get('price_start'),
      price_end: searchParams.get('price_end'),
      sort: searchParams.get('sort'),
      agent_id: searchParams.get('agent_id'),
    }

    Object.keys(_filter).forEach((key) => {
      if (!_filter[key] || _filter[key] === '0' || _filter[key] === 'any' || _filter[key] === 'all')
        _filter[key] = _context.filter[key]
      else if (key !== 'sku' && key !== 'sort' && isNaN(_filter[key]))
        _filter[key] = _filter[key].includes('|') ? _filter[key].split('|') : [_filter[key]]
    })

    return _filter
  }, [_context.filter, searchParams])

  const createFetchList = useCallback(
    (p: number) =>
      debounce(async () => {
        const isDirty = JSON.stringify(filter) !== JSON.stringify(lastFilter)

        if (!isDirty) {
          setTimeout(() => {
            setIsLoading(false)
            if (p === 1) setIsFirstLoad(false)
          }, 1000)
          return
        }

        // if (isLoading) return
        setIsLoading(true)
        const res = await search({
          ...filter,
          page: p,
          currency: _context.currency,
          idr_usd: _context.exchange_rates.idr.usd,
          usd_idr: _context.exchange_rates.usd.idr,
        })
        if (res?.docs) {
          setDocs((arr) => {
            const currDocs = p > 1 ? [...arr, ...res.docs] : res.docs
            if (currDocs.length === res.totalDocs) setIsLastPage(true)
            return currDocs
          })
          setTotalDocs(res.totalDocs)
        }
        setTimeout(() => {
          setIsLoading(false)
          setIsFirstLoad(false)
          setLastFilter({ ...filter })
        }, 1000)
      }, 500),
    [
      // isLoading,
      filter,
      lastFilter,
      _context.currency,
      _context.exchange_rates,
    ],
  )

  useEffect(() => {
    const _filter = { ...qsFilter }
    _setFilter(_filter)
  }, [qsFilter])

  useEffect(() => {
    if (!isAutoSearch) return
    // if (isLoading) return
    setIsLastPage(false)
    const fetchList = createFetchList(1)
    fetchList()
    setPage(1)

    return () => {
      fetchList.cancel()
    }
  }, [createFetchList, isAutoSearch])

  useEffect(() => {
    setIsReady(true)
  }, [])

  const handleSearch = async () => {
    setIsLastPage(false)
    let _filter = { ...filter }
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
    setPage(1)
    replace(
      {
        pathname: asPath.split('?')[0],
        query: _filter,
      },
      undefined,
      { locale: _context.locale },
    )
  }

  const handleNextPage = useCallback(async () => {
    if (isLastPage || isLoading) return
    setPage((p) => Number(p) + 1)
  }, [isLoading, isLastPage])

  useEffect(() => {
    if (page <= 1) return
    const fetchList = createFetchList(page)
    fetchList()

    return () => {
      fetchList.cancel()
    }
  }, [page, createFetchList])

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
    isFirstLoad,
    docs,
    totalDocs,
    filter,
    setIsAutoSearch,
    handleSearch,
    handleNextPage,
    setFilter,
    getLocale,
  }
}

export default function Providers({
  children,
  context: _context,
}: Readonly<{ children: React.ReactNode; context?: IContext }>) {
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
