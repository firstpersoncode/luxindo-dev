import Link from 'next/link'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'

const NavItem: React.FC<any> = ({ title, value }) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  return (
    <Link href={value}>
      <Button sx={{ minWidth: 0 }} component="nav" variant="text" color="inherit">
        <Typography
          textTransform="uppercase"
          className={isMobile ? 'cormorant' : undefined}
          fontSize={{ xs: '30px', md: '48px', lg: '12px' }}
          fontWeight={{xs: 400, lg: 600}}
        >
          {title}
        </Typography>
      </Button>
    </Link>
  )
}

export default NavItem
