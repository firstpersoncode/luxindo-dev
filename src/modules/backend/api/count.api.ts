import { NextRequest } from 'next/server'
import { DEFAULT_CURRENCY, LOCATIONS, MAX_PRICES } from '@/modules/options'
import supabaseClient from '@/modules/backend/utils/supabaseClient'

export const count = async (req: NextRequest) => {
  const { searchParams } = req.nextUrl
  const query = Object.fromEntries(searchParams.entries())

  try {
    let propertiesQuery = supabaseClient
      .from('properties')
      .select('id', { count: 'exact', head: true })

    if (query.sku) {
      let { count: totalDocs } = await propertiesQuery.eq('sku', query.sku)
      return Response.json({ totalDocs })
    }

    if (query.type) {
      const types = query.type.split('|')
      propertiesQuery.in('type', types)
    }

    if (query.ownership) {
      const ownerships = query.ownership.split('|')
      propertiesQuery.in('ownership', ownerships)
    }

    if (query.area_1 || query.area_2) {
      let mainAreas: any[] = []
      let subAreas: any[] = []

      if (query.area_1) {
        const areas = query.area_1.split('|')
        mainAreas = areas
      }

      if (query.area_2) {
        const areas = query.area_2.split('|')
        subAreas = areas
      }

      if (mainAreas.length > 0 && !subAreas.length) {
        propertiesQuery.in('area_1', mainAreas)
      }

      if (subAreas.length > 0) {
        const selectedParents = LOCATIONS.filter((o) =>
          o.children?.find((c) => subAreas.includes(c.value)),
        )
        selectedParents.forEach((parent) => {
          if (parent.children) {
            const selectedChildren = parent.children.filter((c) => subAreas.includes(c.value))
            if (selectedChildren.length !== parent.children.length)
              mainAreas = mainAreas.filter((a: any) => a !== parent.value)
            else subAreas = subAreas.filter((a: any) => !parent.children.includes(a))
          }
        })

        if (subAreas.length > 0)
          propertiesQuery.or(`area_1.in.(${mainAreas.join(',')}),area_2.in.(${subAreas.join(',')})`)
        else propertiesQuery.in('area_1', mainAreas)
      }
    }

    if (query.price_start || query.price_end) {
      const currency = query.currency || DEFAULT_CURRENCY
      const idrToUsd = Number(query.idr_usd)
      const usdToIdr = Number(query.usd_idr)

      if (query.price_start) {
        let priceStartIDR =
          currency === 'IDR' ? Number(query.price_start) : Number(query.price_start) * usdToIdr
        let priceStartUSD =
          currency === 'USD' ? Number(query.price_start) : Number(query.price_start) * idrToUsd

        propertiesQuery.or(
          `and(price.gte.${priceStartIDR},currency.eq.IDR),and(price.gte.${priceStartUSD},currency.eq.USD)`,
        )
      }

      if (query.price_end && Number(query.price_end) !== MAX_PRICES[currency.toLowerCase()]) {
        let priceEndIDR =
          currency === 'IDR' ? Number(query.price_end) : Number(query.price_end) * usdToIdr
        let priceEndUSD =
          currency === 'USD' ? Number(query.price_end) : Number(query.price_end) * idrToUsd
        propertiesQuery.or(
          `and(price.lte.${priceEndIDR},currency.eq.IDR),and(price.lte.${priceEndUSD},currency.eq.USD)`,
        )
      }
    }

    if (query.agent_id) {
      propertiesQuery.eq('agent_id', Number(query.agent_id))
    }

    let { count: totalDocs } = await propertiesQuery

    return Response.json({ totalDocs })
  } catch (err: any) {
    console.error(err)
    return Response.json({ totalDocs: 0, error: err.message })
  }
}
