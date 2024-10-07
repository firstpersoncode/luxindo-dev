import { useState } from 'react'
import { Box, Grid, IconButton, useDisclosure, VStack } from '@chakra-ui/react'
import Image from '@/modules/frontend/_components/Image'
import Modal from '@/modules/frontend/_components/Modal'
import Slider from 'react-slick'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Container from '@mui/material/Container'
import Skeleton from '@mui/material/Skeleton'
import RefreshIcon from '@mui/icons-material/Refresh'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import Button from '@/modules/frontend/_components/Button'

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
      <Container maxWidth="lg" sx={{ mt: '64px', px: { xs: '24px', md: '48px' } }}>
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
            onClick={onToggle}
            sx={{
              gap: '12px',
              mt: '48px',
            }}
            endIcon={<RefreshIcon />}
          >
            {getLocale('LOAD MORE')}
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
              variant="contained"
              onClick={() => setScale((v) => (v += 0.5))}
              startIcon={<AddIcon />}
              TypographyProps={{ sx: { fontSize: '12px' } }}
            >
              Zoom In
            </Button>
            <Button
              variant="contained"
              onClick={() => setScale((v) => (v > 1 ? (v -= 0.5) : v))}
              startIcon={<RemoveIcon />}
              TypographyProps={{ sx: { fontSize: '12px' } }}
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
        <Box position="relative" width="100%" gridColumn={isFullwidth ? 'span 2' : 'auto'} pb="56%">
          <Skeleton
            sx={{
              transform: 'unset',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            }}
          />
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
      icon={<ChevronRightIcon sx={{ color: 'white', height: '30px', width: '30px' }} />}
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
      icon={<ChevronLeftIcon sx={{ color: 'white', height: '30px', width: '30px' }} />}
    />
  )
}
