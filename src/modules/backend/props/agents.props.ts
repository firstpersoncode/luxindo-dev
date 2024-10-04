import { locales } from '@/modules/locales';
import { GetStaticPropsContext } from 'next';

import { getProps as getSearchBlockProps } from './blocks/block.search.props';
import { payload } from '../utils/payload';
// import { NextResponse } from 'next/server'

export const getPaths = async () => {
  if (process.env.PRERENDER === 'skip') return [];

  const data = await payload.find({
    collection: 'agents',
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
    collection: 'agents', // required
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

  await getBlocks(resp, data);

  for (const getBlockProps of BLOCKS_HANDLERS) {
    await getBlockProps(resp, ctx, data, payload);
  }

  resp.props.context = JSON.parse(JSON.stringify({ data }));
  resp.props.collectionName = 'agents';
  // resp.props.revalidate = 60

  return resp;
};

async function getBlocks(resp: any, data: any) {
  const blocks: any[] = [];
  blocks.push({
    blockType: 'HeroAgent',
    name: data.name,
    title: data.title,
    image: data.image,
  });

  blocks.push({
    blockType: 'ContactAgent',
    image: data.image,
  });

  const properties = await payload.find({
    collection: 'properties',
    where: { 'agent.id': { equals: data.id } },
    page: 1,
    limit: 10,
    locale: 'en',
    fallbackLocale: 'en',
  })

  blocks.push({
    blockType: 'ListProperties',
    agent_id: data.id,
    properties: properties.docs,
  });

  // blocks.push({
  //   blockType: 'Info',
  //   amenities: data.amenities,
  //   spaces: data.spaces,
  //   plans: data.plans,
  //   sku: data.sku,
  //   socmeds:
  //     resp.props.appContext.data.footer?.navigation_groups?.find(
  //       (group: any) => group.label === 'Social'
  //     )?.navigations || [],
  //   ownership: data.ownership,
  //   valid_until: data.spaces?.find(
  //     (space: any) => space.title?.toLowerCase() === 'leasehold valid until'
  //   )?.value,
  //   descriptions: data.descriptions,
  // });

  // blocks.push({
  //   blockType: 'Gallery',
  //   images: data.images?.filter((image: any) => !!image.file?.url) || [],
  //   video: data.video,
  //   socmeds:
  //     resp.props.appContext.data.footer?.navigation_groups?.find(
  //       (group: any) => group.label?.toLowerCase() === 'social'
  //     )?.navigations || [],
  // });

  // blocks.push({
  //   blockType: 'Related',
  //   agents: data.related_agents,
  // });

  // blocks.push({
  //   blockType: 'Map',
  //   lat: data.lat,
  //   lng: data.lng,
  //   address: data.address,
  // });

  // const footer_contact =
  //   resp.props.appContext.data.footer?.navigation_groups
  //     ?.find((group: any) => group.label?.toLowerCase() === 'contact')
  //     ?.navigations.find((nav: any) => nav.title?.toLowerCase() === 'contact')
  //     ?.value || '';

  // blocks.push({
  //   blockType: 'Contact',
  //   agentName: data.agent?.name,
  //   agentTitle: data.agent?.title,
  //   image: data.agent?.image,
  //   agent: data.agent,
  //   email_addresses: [
  //     footer_contact,
  //     ...(data.agent.contacts?.filter((contact: any) =>
  //       contact.title?.toLowerCase?.()?.includes?.('email')
  //     ) || []),
  //   ],
  // });

 

  data.sections = [...blocks, ...(data.sections || [])];
}
