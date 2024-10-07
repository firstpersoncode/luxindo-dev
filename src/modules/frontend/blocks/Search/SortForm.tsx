import { useState } from 'react'
import Image from '@/modules/frontend/_components/Image'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { useContextProvider } from './providers'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'

const SortForm: React.FC = () => {
  const { getLocale, filter, setFilter } = useContextProvider()
  const MENU = [
    { value: 'createdAt', label: getLocale('Newest') },
    { value: '-createdAt', label: getLocale('Oldest') },
    { value: 'price', label: getLocale('Price (Lowest First)') },
    { value: '-price', label: getLocale('Price (Highest First)') },
  ]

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
        variant="text"
        onClick={handleClick}
        sx={{ gap: '8px', color: (theme) => theme.palette.secondary.main }}
      >
        <Image src="/icons/swap_vert.png" alt="" width={20} height={20} />
        <Typography fontSize="12px" textTransform="uppercase">
          {getLocale('Sort By')}: {MENU.find((m) => m.value === filter.sort)?.label}
        </Typography>
        <ExpandMoreIcon />
      </Button>

      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        {MENU.map((o, i) => (
          <MenuItem
            key={i}
            selected={filter.sort === o.value}
            onClick={() => {
              setFilter({ sort: o.value })
            }}
          >
            {o.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}

export default SortForm
