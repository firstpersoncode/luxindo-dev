/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ['en', 'id', 'fr'],
    defaultLocale: 'en',
  },
  // images: {
  //   remotePatterns: [
  //     {
  //       protocol: 'http',
  //       hostname: 'localhost',
  //       port: '3001',
  //       pathname: '/**',
  //     },
  //     {
  //       protocol: 'https',
  //       hostname: '**',
  //       port: '',
  //       pathname: '/**',
  //     },
  //   ],
  // },
  reactStrictMode: false,
  productionBrowserSourceMaps: false,
  experimental: {
    esmExternals: false,
    serverSourceMaps: false,
    optimizePackageImports: [
      '@chakra-ui/icons',
      '@chakra-ui/react',
      '@emotion/react',
      '@emotion/styled',
      'framer-motion',
      '@payloadcms/db-postgres',
      '@payloadcms/next',
      '@payloadcms/storage-vercel-blob',
      '@payloadcms/ui',
      '@vercel/blob',
      'payload',
    ],
  },
};

export default nextConfig;
