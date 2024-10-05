import React, { useState } from 'react'
import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  IconButton,
  Skeleton,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react'
import Image from '@/modules/frontend/_components/Image'
import Modal from '@/modules/frontend/_components/Modal'
import Slider from 'react-slick'
import { ChevronLeftIcon, ChevronRightIcon, RepeatIcon } from '@chakra-ui/icons'
import { useContextProvider } from '@/modules/frontend/globals/providers'

interface GalleryComponentProps {
  images: any[]
}

const GalleryComponent: React.FC<GalleryComponentProps> = ({ images }) => {
  const { isOpen, onToggle, onClose } = useDisclosure()
  const [initialSlide, setInitialSlide] = useState(0)
  const { getLocale } = useContextProvider()
  return (
    <>
      <Container maxW="container.xl" mt="64px" px={{ base: '24px', md: '48px' }}>
        {images.length > 0 && (
          <Grid templateColumns="repeat(2, 1fr)" templateRows="auto" gap="18px">
            {images.slice(0, 5).map((image, index) => (
              <Thumbnail
                key={index}
                image={image}
                onClick={() => {
                  setInitialSlide(index)
                  onToggle()
                }}
                isFullwidth={index > 0 && (index + 1) % 3 === 0}
              />
            ))}
          </Grid>
        )}

        <Box textAlign="center">
          <Button
            backgroundColor="brand.primary"
            color="#FFF"
            fontSize="24px"
            fontWeight="600"
            marginTop="48px"
            borderRadius={0}
            gap="12px"
            alignItems="center"
            onClick={onToggle}
            py="25px"
          >
            <Text className="cormorant" lineHeight={1}>
              {getLocale('LOAD MORE')}
            </Text>
            <RepeatIcon color="white" />
          </Button>
        </Box>
      </Container>

      <Modal isOpen={isOpen} onClose={onClose} size="full">
        {images.length > 0 && (
          <Slider
            {...{
              initialSlide,
              arrows: true,
              dots: false,
              infinite: true,
              // speed: 5000,
              slidesToShow: 1,
              slidesToScroll: 1,
              nextArrow: <NextArrow />,
              prevArrow: <PrevArrow />,
              // autoplay: true,
              // autoplaySpeed: 10000,
              // pauseOnHover: true,
            }}
          >
            {images.map((item: any, index: number) => (
              <Box position="relative" w="100%" h="100vh" overflow="hidden" key={index}>
                <Image
                  src={item.file?.url}
                  alt={item.file.alt || ''}
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </Box>
            ))}
          </Slider>
        )}
      </Modal>
    </>
  )
}

export default GalleryComponent

function Thumbnail({ image, onClick, isFullwidth }: any) {
  const [imageLoaded, setImageLoaded] = useState(false)
  return (
    <>
      {!imageLoaded && (
        <Box
          position="relative"
          w="full"
          gridColumn={isFullwidth ? 'span 2' : 'auto'}
          pb="56%"
          onClick={onClick}
          role="button"
        >
          <Skeleton position="absolute" w="full" h="full" />
        </Box>
      )}

      <Box
        position={imageLoaded ? 'relative' : 'absolute'}
        visibility={imageLoaded ? 'visible' : 'hidden'}
        w="full"
        gridColumn={isFullwidth ? 'span 2' : 'auto'}
        pb="56%"
        onClick={onClick}
        role="button"
      >
        <Image
          onLoad={() => setImageLoaded(true)}
          src={image.file?.url}
          alt={image.file.alt || ''}
          fill
          style={{ objectFit: 'cover' }}
        />
      </Box>
    </>
  )
}

function NextArrow(props: any) {
  return (
    <IconButton
      aria-label="next"
      onClick={props.onClick}
      position="absolute"
      right={'18px'}
      bg="rgba(0,0,0,0.25)"
      top={0}
      bottom={0}
      my="auto"
      w={30}
      h={30}
      zIndex={3}
      icon={<ChevronRightIcon color="white" w={30} h={30} />}
    />
  )
}

function PrevArrow(props: any) {
  return (
    <IconButton
      aria-label="next"
      onClick={props.onClick}
      position="absolute"
      left={'18px'}
      bg="rgba(0,0,0,0.25)"
      top={0}
      bottom={0}
      my="auto"
      w={30}
      h={30}
      zIndex={3}
      icon={<ChevronLeftIcon color="white" w={30} h={30} />}
    />
  )
}
