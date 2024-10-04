import { locales } from '@/modules/locales';
import { GetStaticPropsContext } from 'next';

import { getProps as getSearchBlockProps } from './block.search.props';
import { payload } from '../utils/payload';
// import { NextResponse } from 'next/server'

export const getPaths = async () => {
  if (process.env.PRERENDER === 'skip') return [];

  const data = await payload.find({
    collection: 'properties',
    page: 1,
    limit: 10,
    locale: 'en',
    fallbackLocale: 'en',
  });

  return data.docs
    .filter((d) => d.slug !== 'index')
    .map((d: any) => {
      return locales.map((locale) => ({
        params: { slugs: d.slug.split('/') },
        locale,
      }));
    })
    .flat();
};

const BLOCKS_HANDLERS = [getSearchBlockProps];

export const getProps = async (resp: any, ctx: GetStaticPropsContext) => {
  const slug = (ctx.params?.slugs as string[])?.join?.('/');

  const res = await payload.find({
    collection: 'properties', // required
    where: { slug: { equals: !!slug && slug !== '/' ? slug : 'index' } },
    // depth: 2,
    locale: (ctx.locale || '') as 'en' | 'id' | 'fr' | 'all' | undefined,
    fallbackLocale: 'en',
    // user: dummyUser,
    // overrideAccess: false,
    // showHiddenFields: true,
  });

  let data = res.docs[0];

  if (!data) {
    // new NextResponse("An error occurred.", {
    //   status: 404,
    // });

    return {
      ...resp,
      notFound: true,
    };
  }

  mapSections(resp, data);

  for (const getBlockProps of BLOCKS_HANDLERS) {
    await getBlockProps(resp, ctx, data, payload);
  }

  resp.props.context = JSON.parse(JSON.stringify({ data }));
  resp.props.collectionName = 'Properties';
  // resp.props.revalidate = 60

  return resp;
};

function mapSections(resp: any, data: any) {
  const sections = [];
  sections.push({
    blockType: 'Hero',
    title: data.title,
    type: data.type,
    price: data.price,
    currency: data.currency,
    conversion_rate:
      data.currency === 'IDR'
        ? resp.props.appContext.exchangeRateIDR_USD
        : resp.props.appContext.exchangeRateUSD_IDR,
    exchangeRateIDR_USD: resp.props.appContext.exchangeRateIDR_USD,
    exchangeRateUSD_IDR: resp.props.appContext.exchangeRateUSD_IDR,
    images: data.images,
  });

  sections.push({
    blockType: 'Info',
    amenities: data.amenities,
    spaces: data.spaces,
    plans: data.plans,
    sku: data.sku,
    socmeds:
      resp.props.appContext.data.footer?.navigation_groups?.find(
        (group: any) => group.label === 'Social'
      )?.navigations || [],
    ownership: data.ownership,
    valid_until: data.spaces?.find(
      (space: any) => space.title?.toLowerCase() === 'leasehold valid until'
    )?.value,
    descriptions: data.descriptions,
  });

  sections.push({
    blockType: 'Gallery',
    images: data.images?.filter((image: any) => !!image.file?.url) || [],
    video: data.video,
    socmeds:
      resp.props.appContext.data.footer?.navigation_groups?.find(
        (group: any) => group.label?.toLowerCase() === 'social'
      )?.navigations || [],
  });

  sections.push({
    blockType: 'Related',
    properties: data.related_properties,
  });

  sections.push({
    blockType: 'Map',
    lat: data.lat,
    lng: data.lng,
    address: data.address,
  });

  const footer_contact =
    resp.props.appContext.data.footer?.navigation_groups
      ?.find((group: any) => group.label?.toLowerCase() === 'contact')
      ?.navigations.find((nav: any) => nav.title?.toLowerCase() === 'contact')
      ?.value || '';

  sections.push({
    blockType: 'Contact',
    agentName: data.agent?.name,
    agentTitle: data.agent?.title,
    image: data.agent?.image,
    agent: data.agent,
    email_addresses: [
      footer_contact,
      ...(data.agent.contacts?.filter((contact: any) =>
        contact.title?.toLowerCase?.()?.includes?.('email')
      ) || []),
    ],
  });

 

  data.sections = [...sections, ...(data.sections || [])];
}
