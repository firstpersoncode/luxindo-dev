import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import Slider from 'react-slick'

const SectionSlider: React.FC<any> = ({ title, items }) => {
  return (
    <Box
      sx={{
        py: '48px',
        backgroundColor: (theme) => theme.palette.background.paper,
      }}
    >
      <Container
        sx={{
          px: { xs: '24px', md: '48px' },
        }}
        maxWidth="md"
      >
        <Typography
          className="aerotis"
          py={{ xs: '32px', lg: '48px' }}
          textAlign="center"
          fontSize={{ xs: '36px', md: '48px', lg: '64px' }}
        >
          {title}
        </Typography>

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
              <Stack key={index} alignItems="center">
                <Typography
                  mb="32px"
                  textTransform="uppercase"
                  fontSize={{ xs: '24px', lg: '32px' }}
                  className="cormorant"
                  textAlign="center"
                >
                  {item.content}
                </Typography>
                <Stack alignItems="center">
                  <Avatar sx={{ width: 100, height: 100 }} src={item.image.url} />
                  <Typography
                    textTransform="uppercase"
                    textAlign="center"
                    className="cormorant"
                    fontSize="30px"
                    sx={{ color: (theme) => theme.palette.primary.main }}
                  >
                    {item.name}
                  </Typography>
                  <Typography textTransform="uppercase" textAlign="center">
                    {item.title}
                  </Typography>
                </Stack>
              </Stack>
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
      onClick={props.onClick}
      sx={{
        position: 'absolute',
        right: { xs: '-48px', lg: '-64px' },
        top: 0,
        bottom: 0,
        my: 'auto',
        width: 30,
        height: 30,
      }}
    >
      <ChevronRightIcon width={30} height={30} />
    </IconButton>
  )
}

function PrevArrow(props: any) {
  return (
    <IconButton
      onClick={props.onClick}
      sx={{
        position: 'absolute',
        left: { xs: '-48px', lg: '-64px' },
        top: 0,
        bottom: 0,
        my: 'auto',
        width: 30,
        height: 30,
      }}
    >
      <ChevronLeftIcon width={30} height={30} />
    </IconButton>
  )
}
