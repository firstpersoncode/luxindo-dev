import { NextRequest } from 'next/server'
import { LOCATIONS, MAX_PRICE } from '@/modules/options'
import { payload } from '@/app/payload.config'

export const search = async (req: NextRequest) => {
  const { searchParams } = req.nextUrl
  const query = Object.fromEntries(searchParams.entries())
  let where: any = {}
  // where.and = [{ type: { exists: true } }]
  where.and = []
  if (query.type) {
    const types = query.type.split('|')
    where.and.push({ type: { in: types } })
  }

  if (query.ownership) {
    const ownerships = query.ownership.split('|')
    where.and.push({ ownership: { in: ownerships } })
  }

  let or: any[] = []

  if (query.area_1) {
    const areas = query.area_1.split('|')
    areas.forEach((area) => {
      or.push({ area_1: { equals: area } })
    })
  }

  if (query.area_2) {
    const areas = query.area_2.split('|')
    areas.forEach((area) => {
      const options = LOCATIONS
      const parent = options.find((o) => o.children?.find((c) => c.value === area))
      or = or.filter((a: any) => a.area_1?.equals !== parent?.value)
      or.push({ area_2: { equals: area } })
    })
  }

  if (or.length > 0) where.and.push({ or })

  if (query.sku) where.and.push({ sku: { equals: query.sku } })

  // if (query.price_start) where.and.push({ price: { greater_than_equal: query.price_start } })
  // if (query.price_end) where.and.push({ price: { less_than_equal: query.price_end } })

  const currency = query.currency || 'IDR'
  const idrToUsd = Number(query.idr_usd)
  const usdToIdr = Number(query.usd_idr)

  if (query.price_start) {
    let priceStartIDR =
      currency === 'IDR' ? Number(query.price_start) : Number(query.price_start) * usdToIdr
    let priceStartUSD =
      currency === 'USD' ? Number(query.price_start) : Number(query.price_start) * idrToUsd
    where.and.push({
      or: [
        // {
        //   and: [{ price: { greater_than_equal: priceStartIDR } }, { currency: { equals: 'IDR' } }],
        // },
        // {
        //   and: [{ price: { greater_than_equal: priceStartUSD } }, { currency: { equals: 'USD' } }],
        // },

        {
          or: [
            { price: { exists: false } },
            { currency: { exists: false } },
            { price: { equals: 0 } },
            {
              and: [
                { price: { greater_than_equal: priceStartIDR } },
                { currency: { equals: 'IDR' } },
              ],
            },
          ],
        },
        {
          or: [
            { price: { exists: false } },
            { currency: { exists: false } },
            { price: { equals: 0 } },
            {
              and: [
                { price: { greater_than_equal: priceStartUSD } },
                { currency: { equals: 'USD' } },
              ],
            },
          ],
        },
      ],
    })
  }

  if (query.price_end && Number(query.price_end) !== MAX_PRICE) {
    let priceEndIDR =
      currency === 'IDR' ? Number(query.price_end) : Number(query.price_end) * usdToIdr
    let priceEndUSD =
      currency === 'USD' ? Number(query.price_end) : Number(query.price_end) * idrToUsd
    where.and.push({
      or: [
        // {
        //   and: [{ price: { less_than_equal: priceEndIDR } }, { currency: { equals: 'IDR' } }],
        // },
        // {
        //   and: [{ price: { less_than_equal: priceEndUSD } }, { currency: { equals: 'USD' } }],
        // },

        {
          or: [
            { price: { exists: false } },
            { currency: { exists: false } },
            { price: { equals: 0 } },
            {
              and: [{ price: { less_than_equal: priceEndIDR } }, { currency: { equals: 'IDR' } }],
            },
          ],
        },
        {
          or: [
            { price: { exists: false } },
            { currency: { exists: false } },
            { price: { equals: 0 } },
            {
              and: [{ price: { less_than_equal: priceEndUSD } }, { currency: { equals: 'USD' } }],
            },
          ],
        },
      ],
    })
  }

  if (query.agent_id) {
    where.and.push({ 'agent.id': { equals: Number(query.agent_id) } })
  }

  const properties = await payload.find({
    collection: 'properties',
    sort: query.sort || 'price',
    page: Number(query.page ?? 1),
    limit: 10,
    ...(where.and?.length ? { where } : {}),
    locale: 'en',
    fallbackLocale: 'en',
  })

  return Response.json({ docs: properties.docs, totalDocs: properties.totalDocs })
}
