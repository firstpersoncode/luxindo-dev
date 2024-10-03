import { Box, Container, HStack, Text } from '@chakra-ui/react'

const Section: React.FC<any> = ({ title, description, items }) => {
  return (
    <Box pt="48px" pb="100px" bg="brand.background">
      <Container px={{ base: '24px', md: '48px' }} maxW="container.xl">
        <HStack flexDir={{ base: 'column', lg: 'row' }} spacing={4} alignItems="flex-start">
          <Text
            className="aerotis"
            py={{ base: '0', lg: '48px' }}
            textAlign="left"
            fontSize={{ base: '50px', md: '60px', lg: '90px' }}
            color="white"
          >
            {title}
          </Text>

          <Box flex={1}>
            <Text
              mt={{ base: '18px', lg: '100px' }}
              color="white"
              textTransform="uppercase"
              className="cormorant"
              fontSize={{ base: '24px', md: '36px' }}
            >
              {description}
            </Text>

            {items?.length > 0 && (
              <HStack
                alignItems={{ base: 'flex-start', md: 'center' }}
                flexDir={{ base: 'column', md: 'row' }}
                justifyContent="space-between"
              >
                {items.map((item: any, index: number) => (
                  <Box textAlign={{ base: 'left', md: 'center' }} key={index}>
                    <Text className="cormorant" fontSize="72px" color="brand.primary">
                      {item.label}
                    </Text>
                    <Text color="white" fontSize="12px">
                      {item.text}
                    </Text>
                  </Box>
                ))}
              </HStack>
            )}
          </Box>
        </HStack>
      </Container>
    </Box>
  )
}

export default Section
