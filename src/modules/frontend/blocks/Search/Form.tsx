import { useMemo } from 'react'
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
import TextInput from '@/modules/frontend/_components/TextInput'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'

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
  disabled,
  onOpen,
  onClose,
  darkBg,
}) => {
  return isSelect ? (
    <CheckBoxSelect
      icon={icon}
      label={label}
      placeholder={placeholder}
      options={options || []}
      values={value as string[]}
      onChange={onChange}
      disabled={disabled}
      onOpen={onOpen}
      onClose={onClose}
      darkBg={darkBg}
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
      disabled={disabled}
      onOpen={onOpen}
      onClose={onClose}
      darkBg={darkBg}
    />
  ) : (
    <TextInput
      icon={icon}
      label={label}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      onClear={() => onChange({ target: { value: '' } })}
      darkBg={darkBg}
    />
  )
}

const Form: React.FC<any> = ({ shouldToggleAutoSearch = true }) => {
  const { getLocale, filter, setFilter, currency, setIsAutoSearch } = useContextProvider()

  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const iconReference = useMemo(
    () => (isMobile ? '/icons/quick_reference_all.png' : '/icons/quick_reference_all_black.png'),
    [isMobile],
  )

  const iconLocation = useMemo(
    () => (isMobile ? '/icons/location_on.png' : '/icons/location_on_black.png'),
    [isMobile],
  )

  const iconKey = useMemo(() => (isMobile ? '/icons/key.png' : '/icons/key_black.png'), [isMobile])

  const iconType = useMemo(
    () => (isMobile ? '/icons/home_work.png' : '/icons/home_work_black.png'),
    [isMobile],
  )

  const iconPrice = useMemo(
    () => (isMobile ? '/icons/sell.png' : '/icons/sell_black.png'),
    [isMobile],
  )

  return (
    <Stack
      width="100%"
      alignItems={{ xs: 'flex-start', lg: 'center' }}
      gap="24px"
      flexDirection={{ xs: 'column', lg: 'row' }}
      flexWrap="wrap"
      color={(theme) => ({ xs: 'white', lg: theme.palette.secondary.main })}
    >
      {filter.sku ? (
        <Box width="100%" flexGrow={1}>
          <Box width={{ xs: '100%', lg: '200px' }}>
            <SearchField
              icon={iconReference}
              label={getLocale('REF. NO')}
              placeholder={getLocale('e.g. RV392')}
              value={filter.sku}
              onChange={(e: any) => setFilter({ sku: e.target.value })}
              darkBg={isMobile}
            />
          </Box>
        </Box>
      ) : (
        <>
          <Box minWidth={{ xs: '100%', lg: '200px' }} flexGrow={1}>
            <SearchField
              icon="/icons/space_dashboard_black.png"
              label={getLocale('Area')}
              placeholder={getLocale('Any')}
              isSelect
              value={[]}
              options={[]}
              onChange={({ values, subValues }: any) => null}
              disabled
              onOpen={shouldToggleAutoSearch ? () => setIsAutoSearch(false) : undefined}
              onClose={shouldToggleAutoSearch ? () => setIsAutoSearch(true) : undefined}
              darkBg={isMobile}
            />
          </Box>

          <Box minWidth={{ xs: '100%', lg: '200px' }} flexGrow={1}>
            <SearchField
              icon="/icons/bed_black.png"
              label={getLocale('Bedroom')}
              placeholder={getLocale('Any')}
              isSelect
              value={[]}
              options={[]}
              onChange={({ values, subValues }: any) => null}
              disabled
              onOpen={shouldToggleAutoSearch ? () => setIsAutoSearch(false) : undefined}
              onClose={shouldToggleAutoSearch ? () => setIsAutoSearch(true) : undefined}
              darkBg={isMobile}
            />
          </Box>

          <Box minWidth={{ xs: '100%', lg: '200px' }} flexGrow={1}>
            <SearchField
              icon={iconLocation}
              label={getLocale('Location')}
              placeholder={getLocale('Any')}
              isTreeSelect
              value={filter.area_1}
              subValues={filter.area_2}
              options={LOCATIONS}
              onChange={({ values, subValues }: any) =>
                setFilter({ area_1: values, area_2: subValues })
              }
              onOpen={shouldToggleAutoSearch ? () => setIsAutoSearch(false) : undefined}
              onClose={shouldToggleAutoSearch ? () => setIsAutoSearch(true) : undefined}
              darkBg={isMobile}
            />
          </Box>

          <Box minWidth={{ xs: '100%', lg: '200px' }} flexGrow={1}>
            <SearchField
              icon={iconKey}
              label={getLocale('Ownership')}
              placeholder={getLocale('Any')}
              isSelect
              value={filter.ownership}
              options={PROPERTY_OWNERSHIP.map((o) => o.value)}
              onChange={(items: any) => setFilter({ ownership: items })}
              onOpen={shouldToggleAutoSearch ? () => setIsAutoSearch(false) : undefined}
              onClose={shouldToggleAutoSearch ? () => setIsAutoSearch(true) : undefined}
              darkBg={isMobile}
            />
          </Box>

          <Box minWidth={{ xs: '100%', lg: '200px' }} flexGrow={1}>
            <SearchField
              icon={iconType}
              label={getLocale('Type')}
              placeholder={getLocale('Any')}
              isSelect
              value={filter.type}
              options={PROPERTY_TYPES.map((t) => t.value)}
              onChange={(items: any) => setFilter({ type: items })}
              onOpen={shouldToggleAutoSearch ? () => setIsAutoSearch(false) : undefined}
              onClose={shouldToggleAutoSearch ? () => setIsAutoSearch(true) : undefined}
              darkBg={isMobile}
            />
          </Box>

          <Box minWidth={{ xs: '100%', lg: '200px' }} flexGrow={1}>
            <SearchField
              icon="/icons/nest_multi_room_black.png"
              label={getLocale('Features')}
              placeholder={getLocale('Any')}
              isSelect
              value={[]}
              options={[]}
              onChange={({ values, subValues }: any) => null}
              disabled
              onOpen={shouldToggleAutoSearch ? () => setIsAutoSearch(false) : undefined}
              onClose={shouldToggleAutoSearch ? () => setIsAutoSearch(true) : undefined}
              darkBg={isMobile}
            />
          </Box>

          <Box minWidth={{ xs: '100%', lg: '505px' }} flexGrow={1}>
            <PriceRange
              icon={iconPrice}
              label={getLocale('Price Range')}
              placeholder={getLocale('Any')}
              start={filter.price_start as number}
              end={filter.price_end || (MAX_PRICES[currency.toLowerCase()] as number)}
              step={PRICING_STEPS[currency.toLowerCase()]}
              onChange={([start, end]: any) =>
                setFilter({ price_start: Number(start), price_end: Number(end) })
              }
              currency={currency}
              onOpen={shouldToggleAutoSearch ? () => setIsAutoSearch(false) : undefined}
              onClose={shouldToggleAutoSearch ? () => setIsAutoSearch(true) : undefined}
              darkBg={isMobile}
            />
          </Box>
        </>
      )}
    </Stack>
  )
}

export default Form
