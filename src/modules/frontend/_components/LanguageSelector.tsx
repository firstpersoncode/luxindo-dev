import { useState } from 'react'
import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Box from '@mui/material/Box'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import { locales } from '@/modules/locales'
import { useRouter } from 'next/router'
import Link from 'next/link'
import Image from './Image'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'

const LanguageSelector: React.FC = () => {
  const { setLocale, locale } = useContextProvider()
  const { asPath } = useRouter()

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
        startIcon={
          <Box
            position="relative"
            width={'16px'}
            height={'16px'}
            borderRadius="50%"
            overflow="hidden"
          >
            <Image
              src={`/icons/flag_${locale}.png`}
              alt="Language Icon"
              fill
              style={{ objectFit: 'cover' }}
            />
          </Box>
        }
      >
        {locale}
      </Button>

      <Menu
        sx={{
          '& .MuiPaper-root': {
            minWidth: '120px',
            backgroundColor: (theme) => theme.palette.background.default,
            color: 'white',
          },
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        {locales.map((l, i) => (
          <Link key={i} href={asPath} locale={l}>
            <MenuItem
              selected={locale === l}
              onClick={() => {
                setLocale(l)
                handleClose()
              }}
              sx={{ textTransform: 'uppercase' }}
            >
              <ListItemIcon>
                <Box
                  position="relative"
                  width={'16px'}
                  height={'16px'}
                  borderRadius="50%"
                  overflow="hidden"
                >
                  <Image
                    src={`/icons/flag_${l}.png`}
                    alt="Language Icon"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </Box>
              </ListItemIcon>
              <ListItemText>{l}</ListItemText>
            </MenuItem>
          </Link>
        ))}
      </Menu>
    </>
  )
}

export default LanguageSelector
