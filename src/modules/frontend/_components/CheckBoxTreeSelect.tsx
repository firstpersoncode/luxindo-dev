import { useEffect, useState } from 'react'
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
import ExpandLess from '@mui/icons-material/ExpandLess'
import ExpandMore from '@mui/icons-material/ExpandMore'
import IndeterminateCheckBox from '@mui/icons-material/IndeterminateCheckBox'
import CheckBoxIcon from '@mui/icons-material/CheckBox'

const CheckBoxTreeSelect: React.FC<any> = ({
  icon,
  label,
  placeholder,
  options,
  values = [],
  subValues = [],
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
              <Typography
                sx={{ fontSize: '12px', fontWeight: 'semibold', textTransform: 'uppercase' }}
                fontSize="12px"
                fontWeight={500}
                textTransform="uppercase"
              >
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
                borderColor: darkBg
                  ? 'rgba(255,255,255,0.25) !important'
                  : 'rgba(0,0,0,0.25) !important',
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
                      e.stopPropagation()
                      const option = options.find((o: any) => o.value === item)
                      const children = option?.children?.map((child: any) => child.value) ?? []
                      onChange({
                        values: values.filter((s: any) => s !== item),
                        subValues: subValues.filter((s: any) => !children.includes(s)),
                      })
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
            width: { xs: 'auto', md: '450px', lg: '50vw' },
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
            flexDirection: 'row',
            flexWrap: 'wrap',
          }}
        >
          {options.map((option: any, i: number) => (
            <Option
              key={i}
              option={option}
              values={values}
              subValues={subValues}
              onChange={onChange}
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
            onChange({ values: [], subValues: [] })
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

export default CheckBoxTreeSelect

function Option({ option, values = [], subValues = [], onChange }: any) {
  const [isOpen, setIsOpen] = useState(false)
  const isSelected = !!values.length && values.includes(option.value)
  const hasChildren = option.children && option.children.length > 0
  const childrenSelectedAll =
    !hasChildren || option.children?.every((child: any) => subValues.includes(child.value))
  useEffect(() => {
    if (values.length && values.includes(option.value)) {
      setIsOpen(true)
    }
  }, [values, option.value])
  return (
    <Box sx={{ width: { xs: '100%', lg: '200px' } }}>
      <Stack
        sx={{
          ml: !hasChildren ? '28px' : 0,
          flexDirection: 'row',
          gap: '8px',
          alignItems: 'center',
        }}
      >
        {hasChildren && (
          <>
            {isOpen ? (
              <ExpandLess
                onClick={() => setIsOpen(false)}
                sx={{
                  cursor: 'pointer',
                  width: '20px',
                  height: '20px',
                  color: 'white',
                }}
              />
            ) : (
              <ExpandMore
                onClick={() => setIsOpen(true)}
                sx={{
                  cursor: 'pointer',
                  width: '20px',
                  height: '20px',
                  color: 'white',
                }}
              />
            )}
          </>
        )}

        <FormControlLabel
          control={
            <Checkbox
              checkedIcon={
                isSelected ? (
                  childrenSelectedAll ? (
                    <CheckBoxIcon />
                  ) : (
                    <IndeterminateCheckBox />
                  )
                ) : undefined
              }
              sx={{ color: 'white' }}
              checked={!!values.length && values.includes(option.value)}
              onChange={() => {
                let currValues = [...values]
                let currSubValues = [...subValues]
                if (currValues.includes(option.value)) {
                  const children = option.children?.map((child: any) => child.value) ?? []
                  onChange({
                    values: currValues.filter((item) => item !== option.value),
                    subValues: currSubValues.filter((item) => !children.includes(item)),
                  })
                } else {
                  const children = option.children?.map((child: any) => child.value) ?? []
                  onChange({
                    values: [...currValues, option.value],
                    subValues: [...currSubValues, ...children],
                  })
                }
              }}
            />
          }
          label={<Typography fontSize="12px">{option.label}</Typography>}
        />
      </Stack>

      {hasChildren && isOpen && (
        <Stack
          sx={{
            mt: '12px',
            ml: '50px',
            gap: '12px',
          }}
        >
          {option.children?.map((child: any, i: number) => (
            <FormControlLabel
              key={i}
              control={
                <Checkbox
                  sx={{ color: 'white' }}
                  checked={subValues.includes(child.value)}
                  onChange={() => {
                    let currValues = [...values]
                    let currSubValues = [...subValues]
                    if (currSubValues.includes(child.value)) {
                      const siblings =
                        option.children
                          ?.filter((item: any) => item.value !== child.value)
                          .filter((item: any) => currSubValues.includes(item.value))
                          .map((item: any) => item.value) ?? []

                      onChange({
                        values: !siblings.length
                          ? currValues.filter((item) => item !== option.value)
                          : currValues,
                        subValues: currSubValues.filter((item) => item !== child.value),
                      })
                    } else {
                      onChange({
                        values: currValues.includes(option.value)
                          ? currValues
                          : [...currValues, option.value],
                        subValues: [...currSubValues, child.value],
                      })
                    }
                  }}
                />
              }
              label={<Typography fontSize="12px">{child.label}</Typography>}
            />
          ))}
        </Stack>
      )}
    </Box>
  )
}
