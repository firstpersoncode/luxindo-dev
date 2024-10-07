import { useMemo, useState } from 'react'
import BannerSlider from './BannerSlider'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import Button from '@/modules/frontend/_components/Button'

interface HeroProps {
  title: string
  type: string
  price: number
  currency: string
  images: any[]
  // exchangeRateIDR_USD: number
  // exchangeRateUSD_IDR: number
  exchange_rates: any
}

const Hero: React.FC<HeroProps> = ({
  title,
  type,
  price,
  currency: _currency,
  images,
  // exchangeRateIDR_USD,
  // exchangeRateUSD_IDR,
  exchange_rates,
}) => {
  const [open, setOpen] = useState(false)
  const onOpen = () => setOpen(true)
  const onClose = () => setOpen(false)

  const { currency, getLocale } = useContextProvider()

  const convertedPrice = useMemo(() => {
    // if (_currency === 'IDR' && currency === 'USD') return Number(price) * exchangeRateIDR_USD
    // if (_currency === 'USD' && currency === 'IDR') return Number(price) * exchangeRateUSD_IDR

    if (_currency && _currency !== currency)
      return Number(price) * exchange_rates[_currency.toLowerCase()][currency.toLowerCase()]

    return Number(price)
  }, [price, currency, _currency, exchange_rates])

  return (
    <Stack
      width="100%"
      flexDirection="column"
      color="white"
      position="relative"
      height="100vh"
      justifyContent="center"
      sx={{
        backgroundColor: (theme) => theme.palette.background.default,
      }}
    >
      <BannerSlider images={images} />

      <Box
        position="absolute"
        top={0}
        left={0}
        width="100%"
        height="100%"
        sx={{
          background: 'rgba(0, 0, 0, 0.75)',
        }}
      />

      <Container
        sx={{
          px: { xs: '24px', md: '48px' },
        }}
        maxWidth="lg"
      >
        <Stack spacing="12px" position="relative" alignItems="center">
          <Typography fontSize={{ xs: '48px', lg: '60px' }} className="aerotis" textAlign="center">
            {type}
          </Typography>
          <Stack spacing="12px" alignItems="center">
            <Typography
              fontSize={{ xs: '24px', md: '36px', lg: '48px' }}
              fontWeight="500"
              className="cormorant"
              textAlign="center"
            >
              {title}
            </Typography>
            <Tooltip
              open={open}
              onClose={onClose}
              PopperProps={{
                sx: {
                  '& .MuiTooltip-tooltip': {
                    backgroundColor: (theme) => theme.palette.background.default,
                    color: 'white',
                    fontSize: '14px',
                    padding: '16px',
                    minWidth: '350px',
                    boxShadow: '0 0 10px rgba(0,0,0,0.5)',
                  },
                },
              }}
              title={
                <Box padding="12px 16px">
                  {!!_currency && (
                    <Typography fontSize="14px" fontWeight="500">
                      Original listing currency is in {_currency}
                    </Typography>
                  )}
                  {!!price && !!_currency && _currency !== currency && (
                    <Typography fontSize="14px" marginTop="16px">
                      Listed at {_currency} <strong>{price.toLocaleString()}</strong>
                      <br />
                      Converted using {currency} conversion rate at{' '}
                      <strong>
                        {exchange_rates[_currency.toLowerCase()][currency.toLowerCase()]}
                      </strong>
                    </Typography>
                  )}
                </Box>
              }
            >
              <Button
                onClick={onOpen}
                endIcon={
                  <Stack flexDirection="row" gap="8px">
                    <Divider
                      orientation="vertical"
                      sx={{
                        height: '24px',
                        borderColor: 'white',
                      }}
                    />

                    <InfoOutlinedIcon width={'20px'} height="20px" />
                  </Stack>
                }
              >
                {!!convertedPrice
                  ? `${currency} ${Math.round(convertedPrice).toLocaleString()}`
                  : getLocale('Contact Us for pricing')}
              </Button>
            </Tooltip>
          </Stack>
        </Stack>
      </Container>
    </Stack>
  )
}

export default Hero
