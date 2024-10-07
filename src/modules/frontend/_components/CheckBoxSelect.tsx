import { useState } from 'react'
import Image from './Image'
import Popover from '@mui/material/Popover'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import ExpandMore from '@mui/icons-material/ExpandMore'

const CheckBoxSelect: React.FC<any> = ({
  icon,
  label,
  placeholder,
  options,
  values = [],
  onChange,
  disabled,
  onOpen,
  onClose,
  darkBg = false,
}) => {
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

  return (
    <>
      <Box
        onClick={handleClick}
        sx={{ pointerEvents: disabled ? 'none' : 'auto', opacity: disabled ? 0.25 : 1 }}
      >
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
              <Typography sx={{ fontSize: '12px', fontWeight: '400', textTransform: 'uppercase' }}>
                {label}
              </Typography>
              {values.length > 0 && (
                <Chip
                  size="small"
                  label={values.length}
                  sx={{ backgroundColor: 'red', color: 'white' }}
                />
              )}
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
                borderColor: darkBg ? 'rgba(255,255,255,0.25) !important' : 'rgba(0,0,0,0.25) !important',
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
            value={values.length ? '' : placeholder}
          />
          {values.length > 0 && (
            <Box
              sx={{
                display: 'flex',
                position: 'absolute',
                left: 0,
                bottom: '8px',
                width: '85%',
                overflowX: 'auto',
                gap: '8px',
                '&::-webkit-scrollbar': {
                  display: 'none',
                },
                '-ms-overflow-style': 'none',
                'scrollbar-width': 'none',
              }}
            >
              {values.map((item: any, i: number) => (
                <Box component="span" key={i}>
                  <Chip
                    size="small"
                    sx={{ backgroundColor: (theme) => theme.palette.primary.main, color: 'white' }}
                    label={item}
                    onDelete={(e) => {
                      e.stopPropagation()
                      onChange(values.filter((s: any) => s !== item))
                    }}
                  />
                </Box>
              ))}
            </Box>
          )}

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
          '& .MuiPaper-root': {
            backgroundColor: (theme) => theme.palette.background.default,
            color: 'white',
            minWidth: "200px"
          },
        }}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
      >
        <Stack
          sx={{
            p: '18px',
            mt: 1,
            maxHeight: '250px',
            overflowY: 'auto',
            gap: '18px',
            flexDirection: 'column',
          }}
        >
          {options.map((option: any, i: number) => (
            <FormControlLabel
              key={i}
              control={
                <Checkbox
                  sx={{ color: 'white' }}
                  checked={values.includes(option)}
                  onChange={() => {
                    const currValues = [...values]
                    if (currValues.includes(option)) {
                      onChange(currValues.filter((item) => item !== option))
                    } else {
                      onChange([...currValues, option])
                    }
                  }}
                />
              }
              label={<Typography fontSize="12px">{option}</Typography>}
            />
          ))}
        </Stack>
        <Divider sx={{ borderColor: 'white', opacity: 0.3 }} />
        <Button
          fullWidth
          sx={{
            p: '18px',
            fontSize: '12px',
            gap: '4px',
          }}
          onClick={() => {
            onChange([])
            handleClose()
          }}
        >
          <Image src="/icons/cancel.png" alt="Clear" width={20} height={20} />
          <Typography sx={{ color: 'white' }}>Clear</Typography>
        </Button>
      </Popover>
    </>
  )
}

export default CheckBoxSelect
