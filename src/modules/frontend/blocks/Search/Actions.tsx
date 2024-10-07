import { useMemo, useState } from 'react'
import Image from '@/modules/frontend/_components/Image'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { useContextProvider } from './providers'
import { MAX_PRICES, MIN_PRICE } from '@/modules/options'
import dynamic from 'next/dynamic'
import Chip from '@mui/material/Chip'
import Form from './Form'
import ModuleButton from '@/modules/frontend/_components/Button'
import SearchIcon from '@mui/icons-material/Search'

const Modal = dynamic(() => import('@/modules/frontend/_components/Modal'), {
  ssr: false,
})

const Actions: React.FC = () => {
  const { cta, getLocale, setIsAutoSearch, filter, currency } = useContextProvider()
  const [open, setOpen] = useState(false)

  const selectedFilters = useMemo(() => {
    const filteredFields = Object.keys(filter)
      .filter((key) =>
        Array.isArray(filter[key])
          ? filter[key].length > 0
          : filter[key] &&
            ![
              'all',
              'any',
              '0',
              MIN_PRICE,
              MAX_PRICES[currency.toLowerCase()],
              String(MAX_PRICES[currency.toLowerCase()]),
            ].includes(filter[key]),
      )
      .filter((f) => !['sort', 'area_2', 'agent_id', 'currency'].includes(f))

    let total = 0
    filteredFields.forEach((field) => {
      if (Array.isArray(filter[field])) total += filter[field].length
      else total++
    })

    return total
  }, [filter])

  return (
    <>
      <Button
        onClick={() => {
          setOpen(true)
          setIsAutoSearch(false)
        }}
        variant="text"
        fullWidth
        sx={{
          alignSelf: 'flex-start',
          fontSize: '24px',
          fontWeight: 600,
          gap: '12px',
          display: { xs: 'flex', lg: 'none' },
          borderRadius: 0,
          justifyContent: 'space-between',
          padding: '18px',
          color: (theme) => theme.palette.secondary.main,
        }}
      >
        <Stack flexDirection="row" gap="12px">
          <Image src="/icons/search_black.png" alt="Search" width={24} height={24} />
          <Typography className="cormorant" textTransform="uppercase">
            {cta || getLocale('Search Property')}
          </Typography>
        </Stack>
        {selectedFilters > 0 && (
          <Chip
            size="small"
            sx={{
              backgroundColor: 'red',
              borderRadius: '8px',
              color: 'white',
            }}
            label={selectedFilters}
          />
        )}
      </Button>

      <Modal
        isOpen={open}
        onClose={() => {
          setOpen(false)
          setIsAutoSearch(true)
        }}
        size="full"
      >
        <Stack
          minHeight="100vh"
          pt={{ xs: '100px', md: '200px' }}
          pb={{ xs: '32px', md: '64px' }}
          px={{ xs: '32px', md: '64px' }}
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <Form shouldToggleAutoSearch={false} />
          <ModuleButton
            onClick={() => {
              setOpen(false)
              setIsAutoSearch(true)
            }}
            startIcon={<SearchIcon width="24px" height="24px" />}
          >
            {cta || getLocale('Search Property')}
          </ModuleButton>
        </Stack>
      </Modal>
    </>
  )
}
export default Actions
