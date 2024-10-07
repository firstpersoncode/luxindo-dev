import { useMemo } from 'react'
import NavItem from './NavItem'
import { useContextProvider } from '@/modules/frontend/globals/providers'

import dynamic from 'next/dynamic'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'

const LanguageSelector = dynamic(() => import('./LanguageSelector'), {
  ssr: false,
})
const CurrencySelector = dynamic(() => import('./CurrencySelector'), {
  ssr: false,
})

const DesktopNavigation: React.FC = () => {
  const { data } = useContextProvider()
  const header = useMemo(() => data?.header, [data?.header])

  return (
    <Stack
      flexDirection="row"
      alignSelf="stretch"
      alignItems="center"
      gap={{ base: '16px', md: '32px' }}
      justifyContent="flex-start"
      flexWrap="wrap"
      minWidth="240px"
      display={{ xs: 'none', md: 'none', lg: 'flex' }}
    >
      <Stack
        alignSelf="stretch"
        alignItems="center"
        gap={{ xs: '20px', md: '40px' }}
        justifyContent="flex-start"
        flexWrap="wrap"
        minWidth="240px"
        color="white"
        flexDirection="row"
      >
        {header?.navigations?.map((item: any, index: number) => (
          <NavItem key={index} {...item} />
        ))}
      </Stack>
      <Divider
        orientation="vertical"
        sx={{ borderColor: 'rgba(255,255,255,0.5)', alignSelf: 'stretch' }}
      />
      <Stack flexDirection="row" alignItems="center">
        <LanguageSelector />
        <Box mx="4px">•</Box>
        <CurrencySelector />
      </Stack>
    </Stack>
  )
}

export default DesktopNavigation
