import { Box, Button, Container, HStack, Text } from '@chakra-ui/react'
import Image from '@/modules/frontend/_components/Image'
import Link from 'next/link'

const SectionCTA: React.FC<any> = ({ title, description, cta, cta_icon, cta_page_slug, image }) => {
  return (
    <Box py="48px" bg="white">
      <Container px={{ base: '24px', md: '48px' }} maxW="container.xl">
        <HStack flexDir={{ base: 'column', lg: 'row' }} gap="32px">
          <Box w={{ base: '100%', lg: '50%' }}>
            <Text className="aerotis" textAlign="left" fontSize={{ base: '36px', md: '60px' }}>
              {title}
            </Text>
            <Text my="32px" className="cormorant" fontSize={{ base: '24px', lg: '36px' }}>
              {description}
            </Text>
            <Link href={cta_page_slug}>
              <Button
                leftIcon={
                  cta_icon?.url ? (
                    <Image src={cta_icon.url} alt={cta_icon.alt || ''} width={20} height={20} />
                  ) : undefined
                }
                borderRadius={0}
                bg="brand.primary"
                color="white"
                className="cormorant"
                textTransform="uppercase"
                fontSize="24px"
              >
                {cta}
              </Button>
            </Link>
          </Box>

          {image?.url && (
            <Box
              position="relative"
              w={{ base: '100%', lg: '50%' }}
              pb={{ base: '100%', md: '50%', lg: '30%' }}
            >
              <Image src={image.url} alt={image.alt || ''} fill style={{ objectFit: 'cover' }} />
            </Box>
          )}
        </HStack>
      </Container>
    </Box>
  )
}

export default SectionCTA
