import type { MetadataRoute } from 'next'
import { locales } from '@/modules/locales'
import { payload } from '@/app/payload.config'

const generateSite = (path: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL

  if (path.includes('index')) path = '/'

  let languages = {}
  for (const locale of locales) {
    languages = {
      ...languages,
      [locale]: `${baseUrl}/${locale}${path}`,
    }
  }

  return {
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    alternates: { languages },
  }
}

export async function generateSiteMap(): Promise<MetadataRoute.Sitemap> {
  const pages = await payload.find({
    collection: 'pages',
    page: 1,
    limit: 1000,
    locale: 'en',
    fallbackLocale: 'en',
  })

  const properties = await payload.find({
    collection: 'properties',
    page: 1,
    limit: 1000,
    locale: 'en',
    fallbackLocale: 'en',
  })

  return [
    ...pages.docs.map((property) => generateSite(`/${property.slug}`)),
    ...properties.docs.map((property) => generateSite(`/${property.slug}`)),
  ]
}
