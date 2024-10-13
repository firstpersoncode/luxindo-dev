import { NextRequest } from 'next/server'
import { DEFAULT_CURRENCY, LOCATIONS, MAX_PRICES } from '@/modules/options'
import supabaseClient from '@/modules/backend/utils/supabaseClient'
import { normalize } from '@/modules/backend/utils/normalizeProperties'

export const search = async (req: NextRequest) => {
  const { searchParams } = req.nextUrl
  const query = Object.fromEntries(searchParams.entries())

  try {
    let propertiesQuery = supabaseClient.from('properties').select(
      `
      id,
      slug,
      sku,
      type,
      ownership,
      price,
      currency,
      area_1,
      area_2,
      created_at,
      images: properties_images (
        file: media (
          filename
        )
      ),
      properties_locales (
        title
      ),
      properties_spaces (
        properties_spaces_locales (
          title,
          value
        )
      ),
      properties_plans (
        properties_plans_locales (
          title,
          value
        )
      )
      `,
    )

    if (query.sku) {
      let { data: properties, error: _error } = await propertiesQuery.eq('sku', query.sku)
      if (_error) throw _error
      if (properties?.length) {
        properties.forEach(normalize)
      }

      return Response.json({ docs: properties })
    }

    if (query.type) {
      const types = query.type.split('|')
      propertiesQuery = propertiesQuery.in('type', types)
    }

    if (query.ownership) {
      const ownerships = query.ownership.split('|')
      propertiesQuery = propertiesQuery.in('ownership', ownerships)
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
        areas.forEach((area) => {
          const options = LOCATIONS
          const parent = options.find((o) => o.children?.find((c) => c.value === area))
          mainAreas = mainAreas.filter((a: any) => a !== parent?.value)
          subAreas.push(area)
        })
      }

      if (mainAreas.length > 0) {
        propertiesQuery = propertiesQuery.in('area_1', mainAreas)
      }

      if (subAreas.length > 0) {
        propertiesQuery = propertiesQuery.in('area_2', subAreas)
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

        propertiesQuery = propertiesQuery.or(
          `price.eq.0,and(price.gte.${priceStartIDR},currency.eq.IDR),and(price.gte.${priceStartUSD},currency.eq.USD)`,
        )
      }

      if (query.price_end && Number(query.price_end) !== MAX_PRICES[currency.toLowerCase()]) {
        let priceEndIDR =
          currency === 'IDR' ? Number(query.price_end) : Number(query.price_end) * usdToIdr
        let priceEndUSD =
          currency === 'USD' ? Number(query.price_end) : Number(query.price_end) * idrToUsd
        propertiesQuery = propertiesQuery.or(
          `price.eq.0,and(price.lte.${priceEndIDR},currency.eq.IDR),and(price.lte.${priceEndUSD},currency.eq.USD)`,
        )
      }
    }

    if (query.agent_id) {
      propertiesQuery = propertiesQuery.eq('agent_id', Number(query.agent_id))
    }

    if (query.sort) {
      const camelCaseToDashCase = query.sort.replace(/([A-Z])/g, (g) => `_${g[0].toLowerCase()}`)
      const isDesc = camelCaseToDashCase.startsWith('-')
      const sort = isDesc ? camelCaseToDashCase.slice(1) : camelCaseToDashCase
      propertiesQuery = propertiesQuery.order(sort, {
        ascending: !isDesc,
      })
    }

    const limit = 9
    const rangeFrom = (Number(query.page ?? 1) - 1) * limit
    const rangeTo = rangeFrom + limit

    let { data: properties, error: _error } = await propertiesQuery.range(rangeFrom, rangeTo)

    if (_error) throw _error

    if (properties?.length) {
      properties.forEach(normalize)
    }

    return Response.json({ docs: properties })
  } catch (err: any) {
    console.error(err)
    return Response.json({ docs: [], error: err.message })
  }
}
