import { Box, Container, HStack, Text, VStack } from '@chakra-ui/react'
import Link from 'next/link'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Image from '@/modules/frontend/_components/Image'

const Links: React.FC<any> = ({ title, items }) => {
  const { getLocale } = useContextProvider()

  return (
    <Box py="48px" bg="brand.background">
      <Container px={{ base: '24px', md: '48px' }} maxW="container.xl">
        <Text
          className="aerotis"
          py={{ base: '32px', lg: '48px' }}
          textAlign="right"
          fontSize={{ base: '36px', md: '48px', lg: '64px' }}
          color="white"
        >
          {title}
        </Text>

        {items?.length > 0 && (
          <VStack
            sx={{
              '& .link': {
                display: 'block',
                width: '100%',
              },
            }}
          >
            {items.map((item: any, index: number) => (
              <Link className="link" key={index} href={item.item_page_slug}>
                <Box
                  position="relative"
                  width="100%"
                  transition="all .3s"
                  pb={{ base: '40%', md: '12%', lg: '8%' }}
                  _hover={{
                    pb: '40%',
                    '& .arrow': { opacity: 1 },
                    '& .image img': { opacity: 1 },
                    '& .content': {
                      bgGradient: 'linear(to-r, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0))',
                    },
                  }}
                  overflow="hidden"
                >
                  {item.image?.url && (
                    <Box
                      className="image"
                      position="absolute"
                      top={0}
                      left={0}
                      right={0}
                      bottom={0}
                      bg="brand.secondary"
                      sx={{ '& img': { transition: 'all .3s', opacity: { base: 1, md: 0 } } }}
                    >
                      <Image
                        src={item.image.url}
                        alt={item.image.alt || item.label}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </Box>
                  )}
                  <VStack
                    className="content"
                    padding="18px"
                    h="100%"
                    position="absolute"
                    left={0}
                    top={0}
                    alignItems="flex-start"
                    justifyContent="space-between"
                    pr="100px"
                    bgGradient={{
                      base: 'linear(to-r, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0))',
                      md: 'none',
                    }}
                  >
                    <Text
                      className="cormorant"
                      textTransform="uppercase"
                      fontSize={{ base: '30px', lg: '36px' }}
                      color="brand.primary"
                      fontWeight="semibold"
                    >
                      {item.label}
                    </Text>
                    <HStack className="arrow" transition="all .3s" opacity={{ base: 1, md: 0 }}>
                      <Text
                        display={{ base: 'none', md: 'block' }}
                        fontSize="12px"
                        color="white"
                        textTransform="uppercase"
                      >
                        {getLocale('See Availabe Property')}
                      </Text>
                      <Image src="/icons/arrow_forward.png" alt="" width={20} height={20} />
                    </HStack>
                  </VStack>
                </Box>
              </Link>
            ))}
          </VStack>
        )}
      </Container>
    </Box>
  )
}

export default Links
