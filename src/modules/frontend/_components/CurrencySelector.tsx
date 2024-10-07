import { useState } from 'react'
import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import { CURRENCIES } from '@/modules/options'

const CurrencySelector: React.FC = () => {
  const { setCurrency, currency } = useContextProvider()

  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)

  return (
    <>
      <Button
        onClick={handleClick}
        variant="text"
        sx={{ color: 'inherit', fontSize: '12px', minWidth: 0 }}
      >
        {currency}
      </Button>

      <Menu
        sx={{
          '& .MuiPaper-root': {
            backgroundColor: (theme) => theme.palette.background.default,
            color: 'white',
          },
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        {CURRENCIES.map((l, i) => (
          <MenuItem
            key={i}
            selected={currency === l.value}
            onClick={() => {
              setCurrency(l.value)
              handleClose()
            }}
          >
            {l.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}

export default CurrencySelector
