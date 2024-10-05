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
import { AddIcon, ChevronLeftIcon, ChevronRightIcon, MinusIcon, RepeatIcon } from '@chakra-ui/icons'
import { useContextProvider } from '@/modules/frontend/globals/providers'

interface GalleryComponentProps {
  images: any[]
}

const GalleryComponent: React.FC<GalleryComponentProps> = ({ images }) => {
  const { isOpen, onToggle, onClose } = useDisclosure()
  const [scale, setScale] = useState(1)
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
        <Box position="relative">
          {images.length > 0 && (
            <Slider
              {...{
                initialSlide,
                arrows: scale === 1,
                dots: false,
                infinite: true,
                // speed: 5000,
                slidesToShow: 1,
                slidesToScroll: 1,
                nextArrow: <NextArrow />,
                prevArrow: <PrevArrow />,
                touchMove: scale === 1,
                swipe: scale === 1,
                // autoplay: true,
                // autoplaySpeed: 10000,
                // pauseOnHover: true,
              }}
            >
              {images.map((item: any, index: number) => (
                <Box position="relative" w="100%" h="100vh" overflow="auto" key={index}>
                  <Box
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    bottom={0}
                    transform={`scale(${scale})`}
                    transformOrigin={'center left'}
                  >
                    <Image
                      src={item.file?.url}
                      alt={item.file.alt || ''}
                      fill
                      style={{ objectFit: 'contain' }}
                    />
                  </Box>
                </Box>
              ))}
            </Slider>
          )}

          <VStack
            display={{ base: 'flex', xl: 'none' }}
            alignItems={'flex-end'}
            position="fixed"
            bottom={'32px'}
            right={'32px'}
          >
            <Button
              bg="brand.primary"
              color="white"
              onClick={() => setScale((v) => (v += 0.5))}
              leftIcon={<AddIcon />}
            >
              Zoom In
            </Button>
            <Button
              bg="brand.primary"
              color="white"
              onClick={() => setScale((v) => (v > 1 ? (v -= 0.5) : v))}
              leftIcon={<MinusIcon />}
            >
              Zoom Out
            </Button>
          </VStack>
        </Box>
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
