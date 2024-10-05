import { useMemo, useState } from 'react'
import {
  Flex,
  Text,
  Input,
  Button,
  Box,
  VStack,
  useBreakpointValue,
  Divider,
  useDisclosure,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverBody,
  Collapse,
  CircularProgress,
  Progress,
  Badge,
  Portal,
  IconButton,
} from '@chakra-ui/react'
import Image from '@/modules/frontend/_components/Image'
import { useContextProvider } from './providers'
import {
  LOCATIONS,
  MAX_PRICES,
  MIN_PRICE,
  PRICING_STEPS,
  PROPERTY_OWNERSHIP,
  PROPERTY_TYPES,
} from '@/modules/options'
import PriceRange from '@/modules/frontend/_components/PriceRange'
import CheckBoxSelect from '@/modules/frontend/_components/CheckBoxSelect'
import CheckBoxTreeSelect from '@/modules/frontend/_components/CheckBoxTreeSelect'
import dynamic from 'next/dynamic'
import { ChevronDownIcon, CloseIcon, DeleteIcon } from '@chakra-ui/icons'
const Modal = dynamic(() => import('@/modules/frontend/_components/Modal'), {
  ssr: false,
})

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
}) => {
  const { setIsAutoSearch } = useContextProvider()
  return isSelect ? (
    <CheckBoxSelect
      icon={icon}
      label={label}
      placeholder={placeholder}
      options={options || []}
      values={value as string[]}
      onChange={onChange}
      disabled={disabled}
      onOpen={() => setIsAutoSearch(false)}
      onClose={() => setIsAutoSearch(true)}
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
      onOpen={() => setIsAutoSearch(false)}
      onClose={() => setIsAutoSearch(true)}
    />
  ) : (
    <>
      {icon && (
        <Flex alignItems="start" gap="8px">
          <Image src={icon} alt="" width={16} height={16} />
          <Text fontSize="12px" fontWeight={500} textTransform="uppercase">
            {label}
          </Text>
        </Flex>
      )}
      <Flex marginTop="16px" fontSize="12px" fontWeight={400} position="relative" overflow="hidden">
        <Input
          variant="flushed"
          value={value as string}
          placeholder={placeholder}
          onChange={onChange}
        />

        <IconButton
          aria-label="Clear"
          variant="link"
          padding={0}
          icon={<CloseIcon w={'10px'} h={'10px'} />}
          onClick={() => onChange({ target: { value: '' } })}
        />
      </Flex>
    </>
  )
}

const Form: React.FC = () => {
  const { getLocale, filter, setFilter, currency, setIsAutoSearch } = useContextProvider()

  const iconReference = useBreakpointValue(
    {
      base: '/icons/quick_reference_all.png',
      lg: '/icons/quick_reference_all_black.png',
    },
    {
      fallback: 'lg',
    },
  )

  const iconLocation = useBreakpointValue(
    {
      base: '/icons/location_on.png',
      lg: '/icons/location_on_black.png',
    },
    {
      fallback: 'lg',
    },
  )

  const iconKey = useBreakpointValue(
    {
      base: '/icons/key.png',
      lg: '/icons/key_black.png',
    },
    {
      fallback: 'lg',
    },
  )

  const iconType = useBreakpointValue(
    {
      base: '/icons/home_work.png',
      lg: '/icons/home_work_black.png',
    },
    {
      fallback: 'lg',
    },
  )

  const iconPrice = useBreakpointValue(
    {
      base: '/icons/sell.png',
      lg: '/icons/sell_black.png',
    },
    {
      fallback: 'lg',
    },
  )

  return (
    <Flex
      w="100%"
      alignItems={{ base: 'flex-start', lg: 'center' }}
      gap="24px"
      flexDir={{ base: 'column', lg: 'row' }}
      flexWrap="wrap"
      color={{ base: 'white', lg: 'brand.secondary' }}
    >
      {filter.sku ? (
        <Box w="100%" flexGrow={1}>
          <Box w={{ base: '100%', lg: '250px' }}>
            <SearchField
              icon={iconReference}
              label={getLocale('REF. NO')}
              placeholder={getLocale('e.g. RV392')}
              value={filter.sku}
              onChange={(e: any) => setFilter({ sku: e.target.value })}
            />
          </Box>
        </Box>
      ) : (
        <>
          <Box minW={{ base: '100%', lg: '250px' }} flexGrow={1}>
            <SearchField
              icon="/icons/space_dashboard_black.png"
              label={getLocale('Area')}
              placeholder={getLocale('Any')}
              isSelect
              value={[]}
              options={[]}
              onChange={({ values, subValues }: any) => null}
              disabled
            />
          </Box>

          <Box minW={{ base: '100%', lg: '250px' }} flexGrow={1}>
            <SearchField
              icon="/icons/bed_black.png"
              label={getLocale('Bedroom')}
              placeholder={getLocale('Any')}
              isSelect
              value={[]}
              options={[]}
              onChange={({ values, subValues }: any) => null}
              disabled
            />
          </Box>

          <Box minW={{ base: '100%', lg: '250px' }} flexGrow={1}>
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
            />
          </Box>

          <Box minW={{ base: '100%', lg: '250px' }} flexGrow={1}>
            <SearchField
              icon={iconKey}
              label={getLocale('Ownership')}
              placeholder={getLocale('Any')}
              isSelect
              value={filter.ownership}
              options={PROPERTY_OWNERSHIP.map((o) => o.value)}
              onChange={(items: any) => setFilter({ ownership: items })}
            />
          </Box>

          <Box minW={{ base: '100%', lg: 'auto' }} flexGrow={1}>
            <SearchField
              icon={iconType}
              label={getLocale('Type')}
              placeholder={getLocale('Any')}
              isSelect
              value={filter.type}
              options={PROPERTY_TYPES.map((t) => t.value)}
              onChange={(items: any) => setFilter({ type: items })}
            />
          </Box>

          <Box minW={{ base: '100%', lg: 'auto' }} flexGrow={1}>
            <SearchField
              icon="/icons/nest_multi_room_black.png"
              label={getLocale('Features')}
              placeholder={getLocale('Any')}
              isSelect
              value={[]}
              options={[]}
              onChange={({ values, subValues }: any) => null}
              disabled
            />
          </Box>

          <Box minW={{ base: '100%', lg: '545px' }} flexGrow={1}>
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
              onOpen={() => setIsAutoSearch(false)}
              onClose={() => setIsAutoSearch(true)}
            />
          </Box>
        </>
      )}
    </Flex>
  )
}

const Actions: React.FC = () => {
  const { cta, getLocale, handleSearch, setIsAutoSearch, filter, currency } = useContextProvider()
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
      .filter((f) => !['sort', 'area_2', 'agent_id'].includes(f))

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
        alignSelf={{ base: 'flex-start' }}
        variant="link"
        fontSize="24px"
        fontWeight={600}
        padding="18px"
        w="100%"
        justifyContent="space-between"
        onClick={() => {
          setOpen(true)
          setIsAutoSearch(false)
        }}
        gap="12px"
        display={{ base: 'flex', md: 'flex', lg: 'none' }}
        borderRadius={0}
      >
        <Flex gap="12px">
          <Image src="/icons/search_black.png" alt="Search" width={24} height={24} />
          <Text className="cormorant" textTransform="uppercase">
            {cta || getLocale('Search Property')}
          </Text>
        </Flex>
        {selectedFilters > 0 && (
          <Badge bg="red" borderRadius="8px" padding="4px 8px">
            <Text fontWeight="semibold" color="white">
              {selectedFilters}
            </Text>
          </Badge>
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
        <VStack
          minH="100vh"
          pt={{ base: '100px', md: '200px' }}
          pb={{ base: '32px', md: '64px' }}
          px={{ base: '32px', md: '64px' }}
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <Form />
          <Button
            backgroundColor="brand.primary"
            color="white"
            fontSize="24px"
            fontWeight={600}
            padding="8px 16px"
            gap="12px"
            onClick={() => {
              setOpen(false)
              // handleSearch()
              setIsAutoSearch(true)
            }}
            borderRadius={0}
          >
            <Image src="/icons/search.png" alt="Search" width={24} height={24} />
            <Text className="cormorant" textTransform="uppercase">
              {cta || getLocale('Search Property')}
            </Text>
          </Button>
        </VStack>
      </Modal>
    </>
  )
}

const SortForm: React.FC = () => {
  const { getLocale, filter, setFilter } = useContextProvider()
  const MENU = [
    { value: 'createdAt', label: getLocale('Newest') },
    { value: '-createdAt', label: getLocale('Oldest') },
    { value: 'price', label: getLocale('Price (Lowest First)') },
    { value: '-price', label: getLocale('Price (Highest First)') },
  ]

  const { isOpen, onToggle, onClose } = useDisclosure()

  return (
    <Popover returnFocusOnClose={false} isOpen={isOpen} onClose={onClose} placement="bottom">
      <PopoverTrigger>
        <Flex onClick={onToggle} alignItems="center" gap="8px">
          <Image src="/icons/swap_vert.png" alt="" width={20} height={20} />
          <Text fontSize="12px" textTransform="uppercase">
            {getLocale('Sort By')}: {MENU.find((m) => m.value === filter.sort)?.label}
          </Text>
          <ChevronDownIcon />
        </Flex>
      </PopoverTrigger>
      <Portal>
        <PopoverContent width="auto" borderRadius={0}>
          <PopoverBody padding={0}>
            <Flex direction="column">
              {MENU.map((item: any, index: number) => (
                <Button
                  borderRadius={0}
                  justifyContent="flex-start"
                  variant="link"
                  padding="18px"
                  bg={item.value === filter.sort ? 'brand.primary' : undefined}
                  color={item.value === filter.sort ? 'white' : undefined}
                  key={index}
                  onClick={() => {
                    setFilter({ sort: item.value })
                    onClose()
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Flex>
          </PopoverBody>
        </PopoverContent>
      </Portal>
    </Popover>
  )
}

const SearchForm: React.FC = () => {
  const { totalDocs, filter, getLocale, isLoading } = useContextProvider()
  return (
    <Box position="relative" zIndex={2}>
      <Collapse in={!isLoading}>
        <Flex bg="white" as="form" flexDirection="column" width="100%">
          <Box padding="36px" display={{ base: 'none', md: 'none', lg: 'block' }}>
            <Form />
          </Box>
          <Actions />

          <Divider />

          <Flex
            padding={{ base: '18px', lg: '36px' }}
            alignItems={{ base: 'flex-start', lg: 'center' }}
            flexDir={{ base: 'column', md: 'row' }}
            justifyContent="space-between"
            gap="18px"
          >
            {!filter.sku && <SortForm />}
            <Text
              flex={1}
              textAlign="right"
              textTransform="uppercase"
              color="brand.secondary"
              fontSize="12px"
            >
              {getLocale('Showing')} {totalDocs} {getLocale('Results')}
            </Text>
          </Flex>
        </Flex>
      </Collapse>

      <Collapse in={isLoading}>
        <Flex
          alignItems="center"
          justifyContent="center"
          bg="white"
          gap="18px"
          padding="18px"
          minH="150px"
        >
          <CircularProgress size="30px" isIndeterminate color="brand.primary" />
          <Text
            textTransform="uppercase"
            className="cormorant"
            color="brand.secondary"
            fontSize={{ base: '18px', lg: '24px' }}
          >
            {getLocale('Loading Results')}
          </Text>
        </Flex>
        <Progress size="xs" isIndeterminate colorScheme="primary" />
      </Collapse>
    </Box>
  )
}

export default SearchForm
