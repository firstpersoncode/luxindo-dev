import type { AppProps } from 'next/app'
import { useRouter } from 'next/router'
import Views from './views'
import AppLayout from './globals'
import NotFoundPage from './views/404'
import { inter, cormorant, aerotis } from './fonts'
import InternalErrorPage from './views/500'

export const Frontend_Body_Classname = `${inter.variable} ${cormorant.variable} ${aerotis.variable}`

export const Frontend_App = ({ Component, pageProps }: AppProps) => {
  const { asPath, locale } = useRouter()
  return (
    <AppLayout key={locale} context={{ ...pageProps.appContext }}>
      <Component key={asPath} {...pageProps} />
    </AppLayout>
  )
}

export const Frontend_View = (props: any) => {
  return <Views {...props} />
}

export const Frontend_404_View = () => {
  return <NotFoundPage />
}

export const Frontend_500_View = () => {
  // return <InternalErrorPage />
  return <NotFoundPage />
}