import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Link from 'next/link'
import { useContextProvider } from '@/modules/frontend/globals/providers'
import Image from '@/modules/frontend/_components/Image'

const Links: React.FC<any> = ({ title, items }) => {
  const { getLocale } = useContextProvider()

  return (
    <Box
      sx={{
        py: '48px',
        backgroundColor: (theme) => theme.palette.background.default,
      }}
    >
      <Container
        sx={{
          px: { xs: '24px', md: '48px' },
        }}
        maxWidth="lg"
      >
        <Typography
          className="aerotis"
          py={{ xs: '32px', lg: '48px' }}
          textAlign="right"
          fontSize={{ xs: '36px', md: '48px', lg: '64px' }}
          color="white"
        >
          {title}
        </Typography>

        {items?.length > 0 && (
          <Stack
            gap="8px"
            sx={{
              '& .link': {
                display: 'block',
                width: '100%',
              },
            }}
          >
            {items.map((item: any, index: number) => (
              <Link className="link" key={index} href={item.item_page_slug}>
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    transition: 'all .3s',
                    pb: { xs: '40%', md: '12%', lg: '8%' },
                    '&:hover': {
                      pb: '40%',
                      '& .arrow': { opacity: 1 },
                      '& .image img': { opacity: 1 },
                      '& .content': {
                        background:
                          'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0))',
                      },
                    },
                    overflow: 'hidden',
                  }}
                >
                  {item.image?.url && (
                    <Box
                      className="image"
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: (theme) => theme.palette.secondary.main,
                        '& img': { transition: 'all .3s', opacity: { xs: 1, md: 0 } },
                      }}
                    >
                      <Image
                        src={item.image.url}
                        alt={item.image.alt || item.label}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </Box>
                  )}
                  <Stack
                    className="content"
                    sx={{
                      padding: '18px',
                      height: '100%',
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      pr: '100px',
                      background: {
                        xs: 'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0))',
                        md: 'none',
                      },
                    }}
                  >
                    <Typography
                      className="cormorant"
                      textTransform="uppercase"
                      fontSize={{ xs: '30px', lg: '36px' }}
                      sx={{ color: (theme) => theme.palette.primary.main }}
                      fontWeight="500"
                    >
                      {item.label}
                    </Typography>
                    <Stack
                      flexDirection="row"
                      className="arrow"
                      sx={{
                        transition: 'all .3s',
                        opacity: { xs: 1, md: 0 },
                      }}
                    >
                      <Typography
                        display={{ xs: 'none', md: 'block' }}
                        fontSize="12px"
                        color="white"
                        textTransform="uppercase"
                      >
                        {getLocale('See Availabe Property')}
                      </Typography>
                      <Image src="/icons/arrow_forward.png" alt="" width={20} height={20} />
                    </Stack>
                  </Stack>
                </Box>
              </Link>
            ))}
          </Stack>
        )}
      </Container>
    </Box>
  )
}

export default Links
