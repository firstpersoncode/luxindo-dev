import { LOCATIONS, MAX_PRICES } from '@/modules/options'
import { GetStaticPropsContext } from 'next'
import supabaseClient from '@/modules/backend/utils/supabaseClient'
import { normalize } from '@/modules/backend/utils/normalizeProperties'

export const getProps = async (resp: any, ctx: GetStaticPropsContext, data: any, payload: any) => {
  if (!data.sections) return
  const blocks = data.sections.filter((section: any) => section.blockType === 'Search')
  if (!blocks.length) return

  for (const block of blocks) {
    try {
      let propertiesQueryCount = supabaseClient
        .from('properties')
        .select('id', { count: 'exact', head: true })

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

      const filter: any = {
        area_1: block.filter_area?.split(',').length ? block.filter_area.split(',') : undefined,
        area_2: block.filter_sub_area?.split(',').length
          ? block.filter_sub_area.split(',')
          : undefined,
        type: block.filter_types.length ? block.filter_types : undefined,
        ownership: block.filter_ownerships.length ? block.filter_ownerships : undefined,
        price_start: block.filter_price_start,
        price_end: block.filter_price_end,
        sort: block.filter_sort,
      }

      if (filter.type) {
        propertiesQueryCount.in('type', filter.type)
        propertiesQuery.in('type', filter.type)
      }

      if (filter.ownership) {
        propertiesQueryCount.in('ownership', filter.ownership)
        propertiesQuery.in('ownership', filter.ownership)
      }

      if (filter.area_1 || filter.area_2) {
        let mainAreas: any[] = []
        let subAreas: any[] = []

        if (filter.area_1) {
          mainAreas = filter.area_1
        }

        if (filter.area_2) {
          subAreas = filter.area_2
        }

        if (mainAreas.length > 0 && !subAreas.length) {
          propertiesQueryCount.in('area_1', mainAreas)
          propertiesQuery.in('area_1', mainAreas)
        }

        if (subAreas.length > 0) {
          propertiesQueryCount.or(
            `area_1.in.(${mainAreas.join(',')}),area_2.in.(${subAreas.join(',')})`,
          )

          propertiesQuery.or(`area_1.in.(${mainAreas.join(',')}),area_2.in.(${subAreas.join(',')})`)
        }

        if (mainAreas.length > 0 && !subAreas.length) {
          propertiesQueryCount.in('area_1', mainAreas)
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

          if (subAreas.length > 0) {
            propertiesQueryCount.or(
              `area_1.in.(${mainAreas.join(',')}),area_2.in.(${subAreas.join(',')})`,
            )
            propertiesQuery.or(
              `area_1.in.(${mainAreas.join(',')}),area_2.in.(${subAreas.join(',')})`,
            )
          } else {
            propertiesQueryCount.in('area_1', mainAreas)
            propertiesQuery.in('area_1', mainAreas)
          }
        }
      }

      if (filter.price_start || filter.price_end) {
        const appContext = resp.props.appContext
        const currency = appContext.currency
        const idrToUsd = Number(appContext.exchange_rates.idr.usd)
        const usdToIdr = Number(appContext.exchange_rates.usd.idr)

        if (filter.price_start) {
          let priceStartIDR =
            currency === 'IDR' ? Number(filter.price_start) : Number(filter.price_start) * usdToIdr
          let priceStartUSD =
            currency === 'USD' ? Number(filter.price_start) : Number(filter.price_start) * idrToUsd

          propertiesQueryCount.or(
            `and(price.gte.${priceStartIDR},currency.eq.IDR),and(price.gte.${priceStartUSD},currency.eq.USD)`,
          )
          propertiesQuery.or(
            `and(price.gte.${priceStartIDR},currency.eq.IDR),and(price.gte.${priceStartUSD},currency.eq.USD)`,
          )
        }

        if (filter.price_end && Number(filter.price_end) !== MAX_PRICES[currency.toLowerCase()]) {
          let priceEndIDR =
            currency === 'IDR' ? Number(filter.price_end) : Number(filter.price_end) * usdToIdr
          let priceEndUSD =
            currency === 'USD' ? Number(filter.price_end) : Number(filter.price_end) * idrToUsd

          propertiesQueryCount.or(
            `and(price.lte.${priceEndIDR},currency.eq.IDR),and(price.lte.${priceEndUSD},currency.eq.USD)`,
          )
          propertiesQuery.or(
            `and(price.lte.${priceEndIDR},currency.eq.IDR),and(price.lte.${priceEndUSD},currency.eq.USD)`,
          )
        }
      }

      let { count: totalDocs } = await propertiesQueryCount

      if (filter.sort) {
        const camelCaseToDashCase = filter.sort.replace(
          /([A-Z])/g,
          (g: string) => `_${g[0].toLowerCase()}`,
        )
        const isDesc = camelCaseToDashCase.startsWith('-')
        const sort = isDesc ? camelCaseToDashCase.slice(1) : camelCaseToDashCase
        propertiesQuery.order(sort, {
          ascending: !isDesc,
        })
      }

      const rangeFrom = 0
      const rangeTo = 9

      let { data: properties, error: _error } = await propertiesQuery.range(rangeFrom, rangeTo)
      if (_error) throw _error

      if (properties?.length) {
        properties.forEach(normalize)
      }

      block.docs = properties
      block.totalDocs = totalDocs
      block.filter = filter
      const blockIndex = data.sections.findIndex((s: any) => s.id === block.id)
      data.sections[blockIndex] = block
    } catch (err) {
      console.error(err)
      continue
    }
  }
}
