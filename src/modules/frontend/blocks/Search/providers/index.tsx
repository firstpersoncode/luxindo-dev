import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { LOCALES } from '@/modules/locales'
import { useContextProvider as useGlobalContextProvider } from '@/modules/frontend/globals/providers'
import { useRouter } from 'next/router'
import { DEFAULT_CURRENCY, MAX_PRICES, MIN_PRICE } from '@/modules/options'
import { search } from './search.service'
import debounce from 'lodash.debounce'
import { count } from './count.service'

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
  exchange_rates: any
  handleNextPage: () => void
  setFilter: (params: any) => void
  getLocale: (key: string) => string
  setIsAutoSearch: (value: boolean) => void
  setCurrency: (currency: string) => void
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
    currency: DEFAULT_CURRENCY,
  },
  locale: 'en',
  locales: {},
  cta: '',
  currency: DEFAULT_CURRENCY,
  exchange_rates: {},
  handleNextPage: () => {},
  setFilter: () => {},
  getLocale: () => '',
  setIsAutoSearch: () => {},
  setCurrency: () => {},
}

const Context = createContext(context)

const useController = (_context: IContext) => {
  const { push, asPath } = useRouter()

  const [isReady, setIsReady] = useState(_context.isReady)
  const [isLoading, setIsLoading] = useState(_context.isLoading)
  const [isFirstLoad, setIsFirstLoad] = useState(_context.isFirstLoad)
  const [docs, setDocs] = useState(_context.docs)
  const [totalDocs, setTotalDocs] = useState(_context.totalDocs)
  const [filter, _setFilter] = useState(_context.filter)
  const [lastFilter, setLastFilter] = useState(null)
  const [isAutoSearch, setIsAutoSearch] = useState(true)

  const [page, setPage] = useState(0)
  const [isSearching, setIsSearching] = useState(false)

  const searchParams = useMemo(() => new URLSearchParams(asPath.split('?')[1]), [asPath])

  const qsFilter = useMemo(() => {
    if (!searchParams) return { ..._context.filter }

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
      currency: searchParams.get('currency'),
    }

    Object.keys(_filter).forEach((key) => {
      if (!_filter[key] || _filter[key] === '0' || _filter[key] === 'any' || _filter[key] === 'all')
        _filter[key] = _context.filter[key] || context.filter[key]
      else if (
        !['sort', 'sku', 'currency', 'agent_id', 'page'].includes(key) &&
        isNaN(_filter[key])
      )
        _filter[key] = _filter[key].includes('|') ? _filter[key].split('|') : [_filter[key]]
    })

    return _filter
  }, [_context.filter, searchParams])

  const isDirty = useMemo(() => {
    if (!lastFilter) return false
    if (Object.keys(lastFilter).length !== Object.keys(filter).length) return true
    const sortFields = Object.keys(filter)
    let _lastFilter: any = {}
    Object.keys(filter).forEach((key) => {
      if (sortFields.includes(key)) _lastFilter[key] = lastFilter[key]
    })

    return JSON.stringify(_lastFilter) !== JSON.stringify(filter)
  }, [filter, lastFilter])

  const isLastPage = useMemo(() => {
    return docs.length === totalDocs
  }, [totalDocs, docs])

  const createFetchCount = useCallback(
    (filter: any) =>
      debounce(async () => {
        const res = await count({
          ...filter,
          idr_usd: _context.exchange_rates.idr.usd,
          usd_idr: _context.exchange_rates.usd.idr,
        })
        setTotalDocs(res.totalDocs)
      }, 500),
    [_context.exchange_rates],
  )

  const createFetchList = useCallback(
    (filter: any, page: number) =>
      debounce(async () => {
        setIsLoading(true)

        const res = await search({
          ...filter,
          page,
          idr_usd: _context.exchange_rates.idr.usd,
          usd_idr: _context.exchange_rates.usd.idr,
        })
        if (res?.docs) {
          setDocs((arr) => {
            const currDocs = page > 0 ? [...arr, ...res.docs] : res.docs
            return currDocs
          })
        }
        setIsLoading(false)
        setIsFirstLoad(false)
        setLastFilter(filter)
        setIsSearching(false)
      }, 500),
    [_context.exchange_rates],
  )

  const handleNextPage = useCallback(() => {
    if (isLastPage || isLoading) return
    setPage((p) => Number(p) + 1)
    setIsSearching(true)
  }, [isLastPage, isLoading])

  const setFilter = (newFilter: any) => {
    _setFilter((v: any) => ({ ...v, ...newFilter }))
  }

  const getLocale = useMemo(() => {
    return (key: string) =>
      _context.locales[key]?.[_context.locale as string] || _context.locales[key]?.['en'] || key
  }, [_context.locales, _context.locale])

  useEffect(() => {
    setIsReady(true)
  }, [])

  useEffect(() => {
    if (!isReady) return
    if (!isFirstLoad) return

    const searchResults = document.getElementById('search-results')
    if (searchResults) {
      window.scrollTo({ top: searchResults.offsetTop, behavior: 'smooth' })
    }

    let fetchCount: any
    let fetchList: any

    _setFilter((v: any) => {
      let currFilter = { ...v, ...qsFilter }
      fetchCount = createFetchCount(currFilter)
      fetchList = createFetchList(currFilter, 0)
      fetchCount()
      fetchList()

      return currFilter
    })

    return () => {
      if (fetchCount) fetchCount.cancel()
      if (fetchList) fetchList.cancel()
    }
  }, [isReady, isFirstLoad, qsFilter, createFetchCount, createFetchList])

  useEffect(() => {
    if (qsFilter.currency) _context.setCurrency(qsFilter.currency)
  }, [qsFilter.currency, _context.setCurrency])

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
  }, [_context.currency, _context.exchange_rates])

  useEffect(() => {
    if (!isAutoSearch) return
    if (!isDirty) return

    setPage(0)
    setIsSearching(true)
  }, [isDirty, isAutoSearch])

  useEffect(() => {
    if (!isAutoSearch) return
    if (!isDirty) return
    if (isFirstLoad) return
    if (!isSearching) return
    if (page !== 0) return

    let params = { ...filter }
    Object.keys(params).forEach((key) => {
      if (
        !params[key] ||
        (Array.isArray(params[key]) && !params[key].length) ||
        params[key] === '0' ||
        params[key] === 'any' ||
        params[key] === 'all'
      )
        delete params[key]
      else if (Array.isArray(params[key])) params[key] = params[key].join('|')
    })

    const qs =
      '?' +
      Object.keys(params)
        .map((key) => key + '=' + encodeURIComponent(params[key]))
        .join('&')

    // setIsSearching(false)

    push(
      {
        pathname: window.location.pathname,
        search: qs ? qs : '',
      },
      undefined,
      { shallow: true, scroll: false },
    )

    // window.history.pushState(null, '', qs ? qs : '')
  }, [isAutoSearch, isDirty, isFirstLoad, page, isSearching, filter, push])

  useEffect(() => {
    if (!isSearching) return
    // if (page === 1) return
    const fetchCount = createFetchCount(filter)
    const fetchList = createFetchList(filter, page)
    fetchCount()
    fetchList()

    return () => {
      fetchCount.cancel()
      fetchList.cancel()
      setIsSearching(false)
    }
  }, [isSearching, page, filter, createFetchCount, createFetchList])

  return {
    ..._context,
    isReady,
    isLoading,
    isFirstLoad,
    docs,
    totalDocs,
    filter,
    setIsAutoSearch,
    handleNextPage,
    setFilter,
    getLocale,
  }
}

export default function Providers({
  children,
  context: _context,
}: Readonly<{ children: React.ReactNode; context: IContext }>) {
  const { locale, currency, exchange_rates, setCurrency } = useGlobalContextProvider()
  const value = useController({
    ...context,
    ..._context,
    locale,
    locales: LOCALES,
    currency,
    exchange_rates,
    setCurrency,
  })

  return <Context.Provider value={value}>{children}</Context.Provider>
}

export const useContextProvider = () => useContext(Context)
