import { useEffect, useMemo, useState } from 'react'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import NavItem from './NavItem'

import dynamic from 'next/dynamic'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import MenuIcon from '@mui/icons-material/Menu'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'

const Modal = dynamic(() => import('./Modal'), { ssr: false })
const LanguageSelector = dynamic(() => import('./LanguageSelector'), {
  ssr: false,
})
const CurrencySelector = dynamic(() => import('./CurrencySelector'), {
  ssr: false,
})

export default function MobileDrawer() {
  const [isOpen, setIsOpen] = useState(false)
  const onOpen = () => setIsOpen(true)
  const onClose = () => setIsOpen(false)

  const { data, isRouteChanging } = useContextProvider()
  const header = useMemo(() => data?.header, [data?.header])

  useEffect(() => {
    if (isRouteChanging) {
      onClose()
    }
  }, [isRouteChanging])

  return (
    <>
      <Button
        onClick={onOpen}
        variant="text"
        sx={{
          display: { xs: 'flex', md: 'flex', lg: 'none' },
          alignItems: 'center',
          gap: '8px',
          minWidth: 0,
          color: 'white',
          fontSize: '12px',
        }}
        endIcon={<MenuIcon width={'20px'} height={'20px'} />}
      >
        <Typography fontSize="12px">MENU</Typography>
      </Button>

      <Modal isOpen={isOpen} onClose={onClose} size="full">
        <Stack
          sx={{
            minHeight: '100vh',
            pt: '200px',
            pb: '64px',
            px: { xs: '18px', md: '64px' },
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
        >
          <Stack alignItems="flex-start" gap={{ xs: '18px', md: '32px' }} color="white">
            {header?.navigations?.map((item: any, index: number) => (
              <NavItem key={index} {...item} />
            ))}
          </Stack>
          <Stack flexDirection="row" alignItems="center" color="white">
            <LanguageSelector />
            <Box mx="8px">•</Box>
            <CurrencySelector />
          </Stack>
        </Stack>
      </Modal>
    </>
  )
}
