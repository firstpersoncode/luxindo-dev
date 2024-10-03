import { Box, Container, Divider, HStack, Text } from '@chakra-ui/react'
import Image from '@/modules/frontend/_components/Image'

const SectionShowCase: React.FC<any> = ({ title, items }) => {
  return (
    <Box py="48px" bg="brand.surface">
      <Container px={{ base: '24px', md: '48px' }} maxW="container.xl">
        <Divider borderWidth="1.5px" mb="32px" />
        <Text
          className="cormorant"
          py={{ base: '32px', lg: '48px' }}
          textAlign="center"
          fontSize="24px"
          textTransform="uppercase"
          fontWeight="semibold"
        >
          {title}
        </Text>

        {items?.length > 0 && (
          <HStack
            justifyContent="space-between"
            alignItems="center"
            gap="32px"
            flexDir={{ base: 'column', lg: 'row' }}
          >
            {items.map((item: any, index: number) => (
              <Box flex={1} key={index} position="relative" w="100%" pb="10%" opacity={0.3}>
                {item.image?.url && (
                  <Image
                    src={item.image.url}
                    alt={item.image.alt || ''}
                    fill
                    style={{ objectFit: 'contain' }}
                  />
                )}
              </Box>
            ))}
          </HStack>
        )}
      </Container>
    </Box>
  )
}

export default SectionShowCase
