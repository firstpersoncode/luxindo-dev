import { locales } from '@/modules/locales'
import { GetStaticPropsContext } from 'next'

import { getProps as getSearchBlockProps } from './blocks/block.search.props'
import { payload } from '@/app/payload.config'
// import { NextResponse } from 'next/server'

export const getPaths = async () => {
  if (process.env.PRERENDER === 'skip') return []

  const data = await payload.find({
    collection: 'properties',
    page: 1,
    limit: 10,
    locale: 'en',
    fallbackLocale: 'en',
  })

  return (
    data.docs
      // .filter((d) => d.slug !== 'index')
      .map((d: any) => {
        // return locales.map((locale) => ({
        //   params: { slugs: d.slug.split('/') },
        //   locale,
        // }));

        return {
          params: {
            slugs: d.slug.split('/').filter((s: string) => s !== 'index'),
          },
          locale: 'en',
        }
      })
      .flat()
  )
}

const BLOCKS_HANDLERS = [getSearchBlockProps]

export const getProps = async (resp: any, ctx: GetStaticPropsContext) => {
  const slug = (ctx.params?.slugs as string[])?.join?.('/')

  const res = await payload.find({
    collection: 'properties', // required
    where: { slug: { equals: !!slug && slug !== '/' ? slug : 'index' } },
    // depth: 2,
    locale: (ctx.locale || '') as 'en' | 'id' | 'fr' | 'all' | undefined,
    fallbackLocale: 'en',
    // user: dummyUser,
    // overrideAccess: false,
    // showHiddenFields: true,
  })

  let data = res.docs[0]

  if (!data) {
    // new NextResponse("An error occurred.", {
    //   status: 404,
    // });

    return {
      ...resp,
      notFound: true,
    }
  }

  if (data.currency) resp.props.appContext.currency = data.currency

  await getBlocks(resp, data)

  for (const getBlockProps of BLOCKS_HANDLERS) {
    await getBlockProps(resp, ctx, data, payload)
  }

  resp.props.context = JSON.parse(JSON.stringify({ data }))
  resp.props.collectionName = 'Properties'
  resp.props.revalidate = 60

  return resp
}

async function getBlocks(resp: any, data: any) {
  const blocks = []
  blocks.push({
    blockType: 'PropertyHero',
    title: data.title,
    type: data.type,
    price: data.price,
    currency: data.currency,
    exchange_rates: resp.props.appContext.exchange_rates,
    // exchangeRateIDR_USD: resp.props.appContext.exchangeRateIDR_USD,
    // exchangeRateUSD_IDR: resp.props.appContext.exchangeRateUSD_IDR,
    images: data.images,
  })

  blocks.push({
    blockType: 'PropertyInfo',
    info: [
      ...data.spaces.filter((s: any) => !['leasehold valid until'].includes(s.title.toLowerCase())),
      ...data.plans.filter((s: any) => !['leasehold valid until'].includes(s.title.toLowerCase())),
    ],
    amenities: data.amenities,
    sku: data.sku,
    socmeds:
      resp.props.appContext.data.footer?.navigation_groups?.find(
        (group: any) => group.label === 'Social',
      )?.navigations || [],
    ownership: data.ownership,
    valid_until: data.spaces?.find(
      (space: any) => space.title?.toLowerCase() === 'leasehold valid until',
    )?.value,
    descriptions: data.descriptions,
    currency: data.currency,
  })

  blocks.push({
    blockType: 'PropertyGallery',
    images: data.images?.filter((image: any) => !!image.file?.url) || [],
    video: data.video,
    socmeds:
      resp.props.appContext.data.footer?.navigation_groups?.find(
        (group: any) => group.label?.toLowerCase() === 'social',
      )?.navigations || [],
  })

  if (!!Number(data.lat) && !!Number(data.lng)) {
    blocks.push({
      blockType: 'PropertyMap',
      lat: data.lat,
      lng: data.lng,
      address: data.address,
    })
  }

  const footer_contact =
    resp.props.appContext.data.footer?.navigation_groups
      ?.find((group: any) => group.label?.toLowerCase() === 'contact')
      ?.navigations.find((nav: any) => nav.title?.toLowerCase() === 'contact')?.value || ''

  blocks.push({
    blockType: 'PropertyContact',
    agentName: data.agent?.name,
    agentTitle: data.agent?.title,
    pageUrl: `/${data.agent?.slug || '#'}`,
    image: data.agent?.image,
    agent: data.agent,
    email_addresses: [
      footer_contact,
      ...(data.agent.contacts?.filter((contact: any) =>
        contact.title?.toLowerCase?.()?.includes?.('email'),
      ) || []),
    ],
  })

  if (!data.related_properties?.length) {
    data.related_properties = await getRelatedProperties(data)
  }

  blocks.push({
    blockType: 'PropertyRelated',
    properties: data.related_properties.slice(0, 2),
    type: data.type,
    area_1: data.area_1,
    area_2: data.area_2,
    ownership: data.ownership,
  })

  data.sections = [...blocks, ...(data.sections || [])]
}

async function getRelatedProperties(data: any, currRelated: any[] = [], scale = 100) {
  const and = []
  if (data.type) {
    and.push({ type: { equals: data.type } })
  }
  if (data.ownership) {
    and.push({ ownership: { equals: data.ownership } })
  }
  if (data.area_1) {
    and.push({ area_1: { equals: data.area_1 } })
  }
  if (data.area_2) {
    and.push({ area_2: { equals: data.area_2 } })
  }
  if (data.price) {
    const minPrice = data.price - scale
    const maxPrice = data.price + scale
    and.push({ price: { greater_than_equal: minPrice } })
    and.push({ price: { less_than_equal: maxPrice } })
  }

  const related = await payload.find({
    collection: 'properties',
    page: 1,
    limit: 3,
    where: {
      ...(and.length ? { and } : {}),
      slug: { not_equals: data.slug },
    },
  })

  currRelated = [...currRelated, ...related.docs]

  if (currRelated.length < 3) {
    return getRelatedProperties(data, currRelated, (scale += scale))
  }

  return currRelated
}
