import {
  Flex,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  Text,
  Button,
  useDisclosure,
} from '@chakra-ui/react'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import { CURRENCIES } from '@/modules/options'

const CurrencySelector: React.FC = () => {
  const { setCurrency, currency } = useContextProvider()
  const { isOpen, onToggle, onClose } = useDisclosure()

  return (
    <Popover returnFocusOnClose={false} isOpen={isOpen} onClose={onClose} placement="right">
      <PopoverTrigger>
        <Button onClick={onToggle} variant="link" color="inherit" minW={0}>
          <Text textTransform="uppercase" fontSize="12px">
            {currency}
          </Text>
        </Button>
      </PopoverTrigger>
      <PopoverContent width="auto">
        <PopoverArrow />
        <PopoverBody>
          <Flex direction="column" gap="2">
            {CURRENCIES.map((l) => (
              <Button
                key={l.value}
                width="100%"
                variant={currency === l.value ? 'solid' : 'outline'}
                onClick={() => {
                  setCurrency(l.value)
                  onClose()
                }}
              >
                <Text textTransform="uppercase" color="brand.secondary">
                  {l.label}
                </Text>
              </Button>
            ))}
          </Flex>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  )
}

export default CurrencySelector
