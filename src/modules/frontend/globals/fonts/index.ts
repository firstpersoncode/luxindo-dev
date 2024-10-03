import { Inter, Cormorant_Infant } from 'next/font/google'
import localFont from 'next/font/local'

export const inter = Inter({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-inter', //css variables name
})

export const cormorant = Cormorant_Infant({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant', //css variables name
})

export const aerotis = localFont({ src: './Aerotis/Aerotis.ttf', variable: '--font-aerotis' })
