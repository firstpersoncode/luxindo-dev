import Link from 'next/link'
import Image from './Image'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

const FooterSection: React.FC<any> = ({ title, items }) => {
  return (
    <Stack alignItems="flex-start" spacing="18px">
      <Typography
        sx={{ color: (theme) => theme.palette.primary.main }}
        textTransform="uppercase"
        fontSize="24px"
      >
        {title}
      </Typography>
      {items.length > 0 && (
        <Stack alignItems="flex-start" spacing="18px" maxWidth="200px">
          {items.map((item: any, index: number) =>
            item.value !== '#' ? (
              <Link key={index} href={item.value}>
                <Button
                  variant="text"
                  sx={{
                    color: 'white',
                    minWidth: 0,
                    gap: '8px',
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    textTransform: 'unset',
                  }}
                >
                  {item.icon?.url && (
                    <Image
                      src={item.icon.url}
                      alt={item.icon.alt ?? item.title}
                      width={20}
                      height={20}
                    />
                  )}
                  <Typography fontSize="14px">{item.title}</Typography>
                </Button>
              </Link>
            ) : (
              <Button
                key={index}
                variant="text"
                sx={{
                  color: 'white',
                  minWidth: 0,
                  gap: '8px',
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  textTransform: 'unset',
                }}
              >
                <Typography color="white" fontSize="14px">
                  {item.title}
                </Typography>
              </Button>
            ),
          )}
        </Stack>
      )}
    </Stack>
  )
}

export default FooterSection
