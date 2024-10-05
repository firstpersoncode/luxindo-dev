import React, { useState } from 'react'
import { Flex, Text, Input, Button, Box, VStack } from '@chakra-ui/react'
import Image from '@/modules/frontend/_components/Image'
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
      <Flex
        marginTop="16px"
        flexDirection="column"
        fontSize="12px"
        fontWeight={400}
        position="relative"
        overflow="hidden"
      >
        <Input
          variant="flushed"
          value={value as string}
          placeholder={placeholder}
          onChange={onChange}
        />
      </Flex>
    </>
  )

const Form: React.FC = () => {
  const { getLocale, filter, setFilter, currency } = useContextProvider()

  return (
    <Flex
      w="100%"
      alignItems={{ base: 'flex-start', lg: 'center' }}
      gap="24px"
      color="white"
      flexDir={{ base: 'column', lg: 'row' }}
    >
      <Box minW={{ base: '100%', lg: 'auto' }}>
        <SearchField
          icon="/icons/quick_reference_all.png"
          label={getLocale('REF. NO')}
          placeholder={getLocale('e.g. RV392')}
          value={filter.sku}
          onChange={(e: any) => setFilter({ sku: e.target.value })}
        />
      </Box>

      <Box minW={{ base: '100%', lg: 'auto' }}>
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

      <Box minW={{ base: '100%', lg: 'auto' }}>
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

      <Box minW={{ base: '100%', lg: 'auto' }}>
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

      <Box minW={{ base: '100%', lg: '400px' }}>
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
        />
      </Box>
    </Flex>
  )
}

const Actions: React.FC = () => {
  const { cta, getLocale, handleSearch } = useContextProvider()
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button
        alignSelf={{ base: 'flex-start', md: 'flex-end' }}
        marginTop={{ base: '18px', md: '32px' }}
        backgroundColor="brand.primary"
        color="white"
        fontSize="24px"
        fontWeight={600}
        padding="8px 16px"
        gap="12px"
        onClick={handleSearch}
        display={{ base: 'none', md: 'none', lg: 'flex' }}
        borderRadius={0}
      >
        <Image src="/icons/search.png" alt="Search" width={24} height={24} />
        <Text className="cormorant" textTransform="uppercase">
          {cta || getLocale('Search')}
        </Text>
      </Button>

      <Button
        alignSelf={{ base: 'flex-start' }}
        marginTop={{ base: '18px', md: '32px' }}
        backgroundColor="brand.primary"
        color="white"
        fontSize="24px"
        fontWeight={600}
        padding="8px 16px"
        gap="12px"
        onClick={() => setOpen(true)}
        display={{ base: 'flex', md: 'flex', lg: 'none' }}
        borderRadius={0}
      >
        <Image src="/icons/search.png" alt="Search" width={24} height={24} />
        <Text className="cormorant" textTransform="uppercase">
          {cta || getLocale('Search Property')}
        </Text>
      </Button>

      <Modal isOpen={open} onClose={() => setOpen(false)} size="full">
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
              handleSearch()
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

const SearchForm: React.FC = () => {
  return (
    <Flex as="form" flexDirection="column" marginTop={{ base: '18px', md: '64px' }} width="100%">
      <Box display={{ base: 'none', md: 'none', lg: 'block' }}>
        <Form />
      </Box>
      <Actions />
    </Flex>
  )
}

export default SearchForm
