import { generateSiteMap } from './utils/generateSiteMap';
import { NextRequest, NextResponse } from 'next/server';
import { ROUTES } from './api';
import { GetStaticPropsContext } from 'next';
import { appProps } from './props/app.props';
import { generateRobots } from './utils/generateRobots';
import { GET_PATHS, GET_PROPS } from './props';

export const Backend_generateSiteMap = generateSiteMap;
export const Backend_generateRobots = generateRobots;

export const Backend_apiHandler =
  (method: string) =>
  async (req: NextRequest, { params, ...rest }: { params: any }) => {
    const slugs = params.slugs;
    if (!slugs || slugs.length === 0) {
      if (method !== 'GET')
        return NextResponse.json({ error: 'Not found' }, { status: 404 });
      else {
        const requestHeaders = new Headers(req.headers);
        const ipAddress = requestHeaders.get('x-forwarded-for');
        return Response.json({ ipAddress });
      }
    }

    const route = ROUTES[slugs.join('/')];
    if (!route || route.method !== method)
      return NextResponse.json({ error: 'Not found' }, { status: 404 });

    return route.handler(req, { params, ...rest });
  };

export const Backend_getStaticPaths = async () => {
  const paths = [];

  for (const collection in GET_PATHS) {
    const _paths = await GET_PATHS[collection]();
    paths.push(..._paths);
  }

  return {
    paths,
    fallback: 'blocking',
  };
};

const getCollectionName = (ctx: GetStaticPropsContext) => {
  const slugs = ctx.params?.slugs ?? ([] as string[]);
  const mapSlugs: any = {
    properties: 'Properties',
    agents: 'Agents',
  };

  const collectionName =
    slugs.length > 1 && slugs[0] ? mapSlugs[slugs[0]] ?? 'Pages' : 'Pages';
  return collectionName;
};

export const Backend_getStaticProps = async (ctx: GetStaticPropsContext) => {
  const res = await appProps(ctx);
  const collectionName = getCollectionName(ctx);
  const handler = GET_PROPS[collectionName];
  return handler(res, ctx);
};

export const Backend_404_getStaticProps = async (
  ctx: GetStaticPropsContext
) => {
  const res = await appProps(ctx);
  return res;
};

export const Backend_500_getStaticProps = async (
  ctx: GetStaticPropsContext
) => {
  const res = await appProps(ctx);
  return res;
};
