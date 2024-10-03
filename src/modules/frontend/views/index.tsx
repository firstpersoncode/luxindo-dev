import { useMemo } from 'react'
import Providers, { useContextProvider } from './providers'
import { BLOCKS } from '@/modules/frontend/blocks'
import { Text, VStack } from '@chakra-ui/react'
import Head from 'next/head'
import { motion } from 'framer-motion'

export default function Page({ ...props }: any) {
  return (
    <Providers context={{ ...props.context }}>
      <Layout />
    </Providers>
  )
}

function Layout() {
  const { data } = useContextProvider()
  return (
    <>
      <MetaData />
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ease: 'easeInOut', duration: 0.75 }}
      >
        <VStack gap={0} minH="100vh" alignItems="stretch">
          {data.sections.map((block: any) => (
            <MapBlock key={block.id} {...block} />
          ))}
        </VStack>
      </motion.div>
    </>
  )
}

function MapBlock({ ...block }: any) {
  return useMemo(() => {
    const Block = BLOCKS[block.blockType]
    if (!Block) return <Text>Block {block.blockType} Not found</Text>
    return <Block {...block} />
  }, [block])
}

function MetaData() {
  const { data, locale } = useContextProvider()

  return (
    <Head>
      <title>{data?.title}</title>
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
      />
      <meta name="description" content={data?.description} />
      {data?.image?.url && (
        <meta property="image" content={`${process.env.NEXT_PUBLIC_APP_URL}${data.image.url}`} />
      )}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <meta name="google" content="notranslate" />
      <meta name="referrer" content="no-referrer-when-downgrade" />

      <link
        rel="canonical"
        href={`${process.env.NEXT_PUBLIC_APP_URL}/${data?.slug === 'index' ? '' : data?.slug}`}
      />
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />
      <meta name="theme-color" content="#181818" />
      <meta name="msapplication-TileColor" content="#181818" />

      <meta property="og:locale" content={locale} />
      <meta property="og:locale:alternate" content={locale === 'en' ? 'id' : 'en'} />

      <meta property="og:title" content={data?.title} />
      <meta property="og:description" content={data?.description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={data?.title} />
      <meta
        property="og:url"
        content={`${process.env.NEXT_PUBLIC_APP_URL}/${data?.slug === 'index' ? '' : data?.slug}`}
      />
      {data?.image?.url && (
        <meta property="og:image" content={`${process.env.NEXT_PUBLIC_APP_URL}${data.image.url}`} />
      )}
      {data?.image?.url && (
        <meta
          property="og:image:secure_url"
          content={`${process.env.NEXT_PUBLIC_APP_URL}${data.image.url}`}
        />
      )}
      {data?.image?.url && <meta property="og:image:type" content="image/jpeg" />}
      {data?.image?.url && <meta property="og:image:width" content="1200" />}
      {data?.image?.url && <meta property="og:image:height" content="630" />}

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:site" content={data?.title} />
      <meta name="twitter:title" content={data?.title} />
      <meta name="twitter:description" content={data?.description} />
    </Head>
  )
}
