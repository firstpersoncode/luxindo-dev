import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useContextProvider } from './providers'
import Divider from '@mui/material/Divider'
import CircularProgress from '@mui/material/CircularProgress'
import LinearProgress from '@mui/material/LinearProgress'
import SortForm from './SortForm'
import Form from './Form'
import Actions from './Actions'

const SearchForm: React.FC = () => {
  const { totalDocs, filter, getLocale, isLoading } = useContextProvider()
  return (
    <Box position="relative" zIndex={2}>
      <Stack
        sx={{
          background: 'white',
          transition: 'all .3s',
          opacity: isLoading ? 0 : 1,
          position: isLoading ? 'absolute' : 'relative',
        }}
        component="form"
        flexDirection="column"
        width="100%"
      >
        <Box padding="36px" display={{ xs: 'none', lg: 'block' }}>
          <Form shouldToggleAutoSearch />
        </Box>
        <Actions />

        <Divider />

        <Stack
          padding={{ xs: '18px', lg: '36px' }}
          alignItems={{ xs: 'flex-start', lg: 'center' }}
          flexDirection={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          gap="18px"
        >
          {!filter.sku && <SortForm />}
          <Typography
            flex={1}
            textAlign="right"
            textTransform="uppercase"
            sx={{
              color: (theme) => theme.palette.secondary.main,
            }}
            fontSize="12px"
          >
            {getLocale('Showing')} {totalDocs} {getLocale('Results')}
          </Typography>
        </Stack>
      </Stack>

      <Box
        sx={{
          opacity: isLoading ? 1 : 0,
          transition: 'all .3s',
          position: isLoading ? 'relative' : 'absolute',
        }}
      >
        <Stack
          flexDirection="row"
          alignItems="center"
          justifyContent="center"
          gap="18px"
          padding="18px"
          minHeight="150px"
          sx={{ background: 'white' }}
        >
          <CircularProgress size="30px" />
          <Typography
            textTransform="uppercase"
            className="cormorant"
            color="brand.secondary"
            fontSize={{ xs: '18px', lg: '24px' }}
          >
            {getLocale('Loading Results')}
          </Typography>
        </Stack>
        <LinearProgress />
      </Box>
    </Box>
  )
}

export default SearchForm
