import { GetStaticPropsContext } from 'next'
import axios from 'axios'
import { payload } from '@/app/payload.config'

export const appProps = async (ctx: GetStaticPropsContext) => {
  const header = await payload.findGlobal({
    slug: 'header', // required
    locale: (ctx.locale || 'en') as 'en' | 'id' | 'fr' | 'all' | undefined,
    fallbackLocale: 'en',
    // user: dummyUser,
    // overrideAccess: false,
    // showHiddenFields: true,
  })

  const footer = await payload.findGlobal({
    slug: 'footer', // required
    locale: (ctx.locale || 'en') as 'en' | 'id' | 'fr' | 'all' | undefined,
    fallbackLocale: 'en',
    // user: dummyUser,
    // overrideAccess: false,
    // showHiddenFields: true,
  })

  const { data: exchangeDataIDR } = await axios.get(
    'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/idr.json',
  )

  const { data: exchangeDataUSD } = await axios.get(
    'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json',
  )

  return {
    props: {
      appContext: JSON.parse(
        JSON.stringify({
          data: {
            header,
            footer,
          },
          appUrl: process.env.NEXT_PUBLIC_APP_URL,
          locale: ctx.locale || 'en',
          currency: 'IDR',
          exchangeRateIDR_USD: exchangeDataIDR.idr.usd,
          exchangeRateUSD_IDR: exchangeDataUSD.usd.idr,
        }),
      ),
    },
  }
}
