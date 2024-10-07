import Image from './Image'
import Popover from '@mui/material/Popover'
import Box from '@mui/material/Box'
import Slider, { SliderThumb } from '@mui/material/Slider'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import ExpandMore from '@mui/icons-material/ExpandMore'
import GraphicEqIcon from '@mui/icons-material/GraphicEq'
import { DEFAULT_CURRENCY, MAX_PRICES, MIN_PRICE } from '@/modules/options'
import { useMemo, useState } from 'react'

const PriceRange: React.FC<any> = ({
  icon,
  label,
  placeholder,
  start,
  end,
  step,
  onChange,
  currency,
  onOpen,
  onClose,
  darkBg = false,
}) => {
  const min = MIN_PRICE
  const max = MAX_PRICES[currency ? currency.toLowerCase() : DEFAULT_CURRENCY.toLowerCase()]
  const stepInPercent = useMemo(() => ((step - min) / (max - min)) * 100, [step])
  const startInPercent = useMemo(() => ((start - min) / (max - min)) * 100, [start])
  const endInPercent = useMemo(() => ((end - min) / (max - min)) * 100, [end])

  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget)
    typeof onOpen === 'function' && onOpen()
  }

  const handleClose = () => {
    setAnchorEl(null)
    typeof onClose === 'function' && onClose()
  }

  const open = Boolean(anchorEl)

  const handleChange = (e: any, newValue: any) => {
    if (!Array.isArray(newValue)) {
      return
    }

    const startInValue = (newValue[0] * (max - min)) / 100 + min
    const endInValue = (newValue[1] * (max - min)) / 100 + min

    onChange([startInValue, endInValue])
  }

  return (
    <>
      <Box onClick={handleClick}>
        {icon && (
          <Stack sx={{ flexDirection: 'row', alignItems: 'flex-start', gap: '8px' }}>
            <Image src={icon} alt="" width={16} height={16} />
            <Stack
              sx={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: '8px',
                justifyContent: 'space-between',
              }}
            >
              <Typography
                sx={{ fontSize: '12px', fontWeight: 'semibold', textTransform: 'uppercase' }}
              >
                {label}
              </Typography>
            </Stack>
          </Stack>
        )}
        <Stack
          sx={{
            marginTop: '16px',
            flexDirection: 'column',
            fontSize: '12px',
            fontWeight: 400,
            position: 'relative',
          }}
        >
          <TextField
            variant="standard"
            sx={{
              '& ::before': {
                borderColor: darkBg ? 'rgba(255,255,255,0.25) !important' : 'rgba(0,0,0,0.25)',
              },
            }}
            slotProps={{
              input: {
                readOnly: true,
                sx: {
                  color: darkBg ? 'white' : 'black',
                },
              },
            }}
            value={
              Number(start) > min || Number(end) < max
                ? [start, end].map((p) => Number(p).toLocaleString().replace(/,/g, '.')).join(' - ')
                : placeholder
            }
          />

          <Typography sx={{ position: 'absolute', right: '25px', bottom: '8px' }}>
            {currency}
          </Typography>

          <ExpandMore
            sx={{
              cursor: 'pointer',
              color: darkBg ? 'white' : 'black',
              width: '20px',
              height: '20px',
              position: 'absolute',
              right: 0,
              bottom: '8px',
            }}
          />
        </Stack>
      </Box>

      <Popover
        sx={{
          overflow: 'visible',
          '& .MuiPaper-root': {
            overflow: 'visible',
            backgroundColor: (theme) => theme.palette.background.default,
            color: 'white',
          },
        }}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
      >
        <Box sx={{ padding: '36px', width: { xs: '85vw', md: '450px', lg: '500px' } }}>
          <Slider
            size="medium"
            value={[startInPercent, endInPercent]}
            onChange={handleChange}
            valueLabelDisplay="auto"
            valueLabelFormat={(value) =>
              `${currency} ${((value * (max - min)) / 100 + min).toLocaleString()}`
            }
            step={stepInPercent}
            marks
            slots={{
              thumb: Thumb,
            }}
          />

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2">{`${currency} ${min.toLocaleString()}`}</Typography>
            <Typography variant="body2">{`${currency} ${max.toLocaleString()}`}</Typography>
          </Box>
        </Box>
      </Popover>
    </>
  )
}

export default PriceRange

function Thumb(props: any) {
  const { children, ...other } = props
  return (
    <SliderThumb {...other}>
      {children}
      <GraphicEqIcon sx={{ color: 'white', width: '15px', height: '15px' }} />
    </SliderThumb>
  )
}
