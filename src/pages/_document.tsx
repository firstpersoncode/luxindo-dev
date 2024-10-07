import { Frontend_Body_Classname } from '@/modules/frontend'
import { Html, Head, Main, NextScript } from 'next/document'
 
export default function Document() {
  return (
    <Html>
      <Head />
      <body className={Frontend_Body_Classname}>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}