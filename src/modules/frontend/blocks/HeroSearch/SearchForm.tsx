import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import { useContextProvider } from './providers'
import {
  LOCATIONS,
  MAX_PRICES,
  PRICING_STEPS,
  PROPERTY_OWNERSHIP,
  PROPERTY_TYPES,
} from '@/modules/options'
import PriceRange from '@/modules/frontend/_components/PriceRange'
import CheckBoxSelect from '@/modules/frontend/_components/CheckBoxSelect'
import CheckBoxTreeSelect from '@/modules/frontend/_components/CheckBoxTreeSelect'
import dynamic from 'next/dynamic'
import TextInput from '@/modules/frontend/_components/TextInput'
import SearchIcon from '@mui/icons-material/Search'
import Button from '@/modules/frontend/_components/Button'
const Modal = dynamic(() => import('@/modules/frontend/_components/Modal'), { ssr: false })

const SearchField: React.FC<any> = ({
  icon,
  label,
  placeholder,
  isSelect,
  isTreeSelect,
  options,
  value,
  subValues,
  onChange,
}) =>
  isSelect ? (
    <CheckBoxSelect
      icon={icon}
      label={label}
      placeholder={placeholder}
      options={options || []}
      values={value as string[]}
      onChange={onChange}
      darkBg
    />
  ) : isTreeSelect ? (
    <CheckBoxTreeSelect
      icon={icon}
      label={label}
      placeholder={placeholder}
      options={options || []}
      values={value as string[]}
      subValues={subValues as string[]}
      onChange={onChange}
      darkBg
    />
  ) : (
    <TextInput
      icon={icon}
      label={label}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      darkBg
    />
  )

const Form: React.FC = () => {
  const { getLocale, filter, setFilter, currency } = useContextProvider()

  return (
    <Stack
      sx={{
        width: '100%',
        gap: '24px',
        color: 'white',
        flexDirection: { xs: 'column', lg: 'row' },
        alignItems: { xs: 'flex-start', lg: 'center' },
      }}
    >
      <Box minWidth={{ xs: '100%', lg: 'auto' }}>
        <SearchField
          icon="/icons/quick_reference_all.png"
          label={getLocale('REF. NO')}
          placeholder={getLocale('e.g. RV392')}
          value={filter.sku}
          onChange={(e: any) => setFilter({ sku: e.target.value })}
        />
      </Box>

      <Box minWidth={{ xs: '100%', lg: 'auto' }}>
        <SearchField
          icon="/icons/location_on.png"
          label={getLocale('Location')}
          placeholder={getLocale('Any')}
          isTreeSelect
          value={filter.area_1}
          subValues={filter.area_2}
          options={LOCATIONS}
          onChange={({ values, subValues }: any) =>
            setFilter({ area_1: values, area_2: subValues })
          }
        />
      </Box>

      <Box minWidth={{ xs: '100%', lg: 'auto' }}>
        <SearchField
          icon="/icons/home_work.png"
          label={getLocale('Type')}
          placeholder={getLocale('Any')}
          isSelect
          value={filter.type}
          options={PROPERTY_TYPES.map((t) => t.value)}
          onChange={(items: any) => setFilter({ type: items })}
        />
      </Box>

      <Box minWidth={{ xs: '100%', lg: 'auto' }}>
        <SearchField
          icon="/icons/key.png"
          label={getLocale('Ownership')}
          placeholder={getLocale('Any')}
          isSelect
          value={filter.ownership}
          options={PROPERTY_OWNERSHIP.map((o) => o.value)}
          onChange={(items: any) => setFilter({ ownership: items })}
        />
      </Box>

      <Box minWidth={{ xs: '100%', lg: '400px' }}>
        <PriceRange
          icon="/icons/sell.png"
          label={getLocale('Price Range')}
          placeholder={getLocale('Any')}
          start={filter.price_start as number}
          end={filter.price_end || (MAX_PRICES[currency.toLowerCase()] as number)}
          step={PRICING_STEPS[currency.toLowerCase()]}
          onChange={([start, end]: any) =>
            setFilter({ price_start: Number(start), price_end: Number(end) })
          }
          currency={currency}
          darkBg
        />
      </Box>
    </Stack>
  )
}

const Actions: React.FC = () => {
  const { cta, getLocale, handleSearch } = useContextProvider()
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button
        onClick={handleSearch}
        sx={{
          alignSelf: { xs: 'flex-start', md: 'flex-end' },
          marginTop: { xs: '18px', md: '32px' },
          display: { xs: 'none', lg: 'flex' },
        }}
        startIcon={<SearchIcon width={'24px'} height={'24px'} />}
      >
        {cta || getLocale('Search')}
      </Button>

      <Button
        onClick={() => setOpen(true)}
        sx={{
          alignSelf: { xs: 'flex-start' },
          marginTop: { xs: '18px', md: '32px' },
          display: { xs: 'flex', lg: 'none' },
        }}
        startIcon={<SearchIcon width={'24px'} height={'24px'} />}
      >
        {cta || getLocale('Search Property')}
      </Button>

      <Modal isOpen={open} onClose={() => setOpen(false)} size="full">
        <Stack
          minHeight="100vh"
          pt={{ xs: '100px', md: '200px' }}
          pb={{ xs: '32px', md: '64px' }}
          px={{ xs: '32px', md: '64px' }}
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <Form />
          <Button
            onClick={() => {
              setOpen(false)
              handleSearch()
            }}
            startIcon={<SearchIcon width={'24px'} height={'24px'} />}
          >
            {cta || getLocale('Search Property')}
          </Button>
        </Stack>
      </Modal>
    </>
  )
}

const SearchForm: React.FC = () => {
  return (
    <Stack
      component="form"
      flexDirection="column"
      marginTop={{ xs: '18px', md: '64px' }}
      width="100%"
    >
      <Box display={{ xs: 'none', md: 'none', lg: 'block' }}>
        <Form />
      </Box>
      <Actions />
    </Stack>
  )
}

export default SearchForm
