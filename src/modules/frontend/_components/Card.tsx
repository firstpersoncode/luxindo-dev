import { useMemo, useState } from 'react'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Image from './Image'
import Stack from '@mui/material/Stack'
import Skeleton from '@mui/material/Skeleton'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'

const PropertyCard: React.FC<any> = ({
  images,
  ownership,
  area_1,
  area_2,
  title,
  price,
  currency: _currency,
  plans,
  spaces,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const { getLocale, currency, exchange_rates } = useContextProvider()
  const convertedPrice = useMemo(() => {
    if (_currency !== currency)
      return Number(price) * exchange_rates[_currency.toLowerCase()][currency.toLowerCase()]

    return Number(price)
  }, [price, currency, _currency, exchange_rates])

  const infos = useMemo(() => {
    if (!plans?.length) return spaces || []

    const landSize = spaces?.find((space: any) => space.title === 'Land Size')
    if (landSize) plans = [landSize, ...plans]
    return plans
  }, [plans, spaces])

  return (
    <Stack
      sx={{
        background: 'white',
        overflow: 'hidden',
        transition: 'all 0.3s',
        '&:hover': {
          '& .img .info': {
            opacity: 1,
          },
          boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.09)',
          transform: 'scale(1.01)',
        },
      }}
    >
      {!imageLoaded && <Skeleton sx={{ transform: 'unset', width: '100%', pb: '52%' }} />}

      <Box
        className="img"
        sx={{
          position: imageLoaded ? 'relative' : 'absolute',
          visibility: imageLoaded ? 'visible' : 'hidden',
          width: '100%',
          pb: '56%',
        }}
      >
        {images?.[0]?.file?.url && (
          <Image
            src={images[0].file.url}
            alt={images[0].file.alt || title || ''}
            fill
            style={{ objectFit: 'cover' }}
            onLoad={() => setImageLoaded(true)}
          />
        )}

        {infos.length > 0 && (
          <Box
            className="info"
            sx={{
              opacity: 0,
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(to top, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0))',
              px: '18px',
              pt: '48px',
              pb: '18px',
              transition: 'all 0.3s',
              display: { xs: 'none', md: 'block' },
            }}
          >
            <Stack flexDirection="row" gap="48px">
              {infos.map((info: any, index: number) => (
                <Stack key={index} gap="8px" alignItems="flex-start">
                  <Typography fontSize="12px" color="white">
                    {info.title}
                  </Typography>
                  <Typography fontSize="16px" color="white">
                    {info.value}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        )}
      </Box>
      <Stack
        flex={1}
        p={{ xs: '18px', lg: '32px' }}
        alignItems="stretch"
        justifyContent="space-between"
      >
        <Typography
          className="cormorant"
          fontSize="24px"
          fontWeight="500"
          textTransform="uppercase"
        >
          {[area_2, area_1].filter(Boolean).join(', ')}, {title}
        </Typography>

        <Stack mt="18px" gap="18px">
          <Divider />

          <Stack flexDirection="row" justifyContent="space-between" justifySelf="flex-end">
            <Typography fontSize="16px" color="#257BDF">
              {ownership}
            </Typography>
            {!!convertedPrice ? (
              <Box textAlign="right">
                <Typography
                  fontWeight="600"
                  fontSize="18px"
                  sx={{ color: (theme) => theme.palette.primary.main }}
                >
                  {currency} {Math.round(convertedPrice).toLocaleString()}
                </Typography>
                {_currency !== currency && (
                  <Typography
                    fontSize="12px"
                    sx={{ color: (theme) => theme.palette.secondary.main, opacity: 0.5 }}
                  >
                    {_currency} {Math.round(price).toLocaleString()}
                  </Typography>
                )}
              </Box>
            ) : (
              <Typography
                sx={{ color: (theme) => theme.palette.primary.main }}
                fontWeight="semibold"
              >
                {getLocale('Contact Us for pricing')}
              </Typography>
            )}
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  )
}

export default PropertyCard
