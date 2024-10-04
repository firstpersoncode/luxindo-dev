import { Avatar, Box, Container, IconButton, Text, VStack } from '@chakra-ui/react'
import Slider from 'react-slick'
import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons'

const SectionSlider: React.FC<any> = ({ title, items }) => {
  return (
    <Box py="48px" bg="brand.surface">
      <Container px={{ base: '24px', md: '48px' }} maxW="container.lg">
        <Text
          className="aerotis"
          py={{ base: '32px', lg: '48px' }}
          textAlign="center"
          fontSize={{ base: '36px', md: '48px', lg: '64px' }}
        >
          {title}
        </Text>

        {items?.length > 0 && (
          <Slider
            {...{
              arrows: true,
              dots: false,
              infinite: true,
              speed: 5000,
              slidesToShow: 1,
              slidesToScroll: 1,
              nextArrow: <NextArrow />,
              prevArrow: <PrevArrow />,
              autoplay: true,
              autoplaySpeed: 10000,
              pauseOnHover: true,
            }}
          >
            {items.map((item: any, index: number) => (
              <VStack key={index}>
                <Text
                  mb="32px"
                  textTransform="uppercase"
                  fontSize={{ base: '24px', lg: '32px' }}
                  className="cormorant"
                  textAlign="center"
                >
                  {item.content}
                </Text>
                <VStack>
                  <Avatar size="2xl" name={item.name} src={item.image.url} />
                  <Text
                    textTransform="uppercase"
                    textAlign="center"
                    className="cormorant"
                    fontSize="30px"
                    color="brand.primary"
                  >
                    {item.name}
                  </Text>
                  <Text textTransform="uppercase" textAlign="center">
                    {item.title}
                  </Text>
                </VStack>
              </VStack>
            ))}
          </Slider>
        )}
      </Container>
    </Box>
  )
}

export default SectionSlider

function NextArrow(props: any) {
  return (
    <IconButton
      aria-label="next"
      onClick={props.onClick}
      position="absolute"
      right={{ base: '-48px', lg: '-64px' }}
      variant="link"
      top={0}
      bottom={0}
      my="auto"
      w={30}
      h={30}
      icon={<ChevronRightIcon w={30} h={30} />}
    />
  )
}

function PrevArrow(props: any) {
  return (
    <IconButton
      aria-label="next"
      onClick={props.onClick}
      position="absolute"
      left={{ base: '-48px', lg: '-64px' }}
      variant="link"
      top={0}
      bottom={0}
      my="auto"
      w={30}
      h={30}
      icon={<ChevronLeftIcon w={30} h={30} />}
    />
  )
}
