import { locales } from '@/modules/locales';
import { GetStaticPropsContext } from 'next';

import { getProps as getSearchBlockProps } from './blocks/block.search.props';
import { payload } from '@/app/payload.config';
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
    // .filter((d) => d.slug !== 'index')
    .map((d: any) => {
      // return locales.map((locale) => ({
      //   params: { slugs: d.slug.split('/') },
      //   locale,
      // }))

      return {
        params: { slugs: d.slug.split('/').filter((s: string) => s !== 'index') },
        locale: 'en',
      }
    })
    .flat()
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
  resp.props.revalidate = 60

  return resp;
};

async function getBlocks(resp: any, data: any) {
  const blocks: any[] = [];
  blocks.push({
    blockType: 'AgentHero',
    name: data.name,
    title: data.title,
    image: data.image,
  });

  blocks.push({
    blockType: 'AgentContact',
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
    blockType: 'AgentListProperties',
    agent_id: data.id,
    properties: properties.docs,
  });
 

  data.sections = [...blocks, ...(data.sections || [])];
}
