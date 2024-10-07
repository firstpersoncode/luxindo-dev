import Link from 'next/link'
import { cormorant, inter } from '@/modules/frontend/globals/fonts'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

const NavItem: React.FC<any> = ({ title, value }) => {
  return (
    <Link href={value}>
      <Button sx={{ minWidth: 0 }} component="nav" variant="text" color="inherit">
        <Typography
          textTransform="uppercase"
          fontFamily={{ xs: cormorant.style.fontFamily, lg: inter.style.fontFamily }}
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
