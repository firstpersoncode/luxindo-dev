import Box from '@mui/material/Box'

const Margin: React.FC<{
  background_color: string
  margin_desktop: number
  margin_mobile: number
}> = ({ background_color, margin_desktop, margin_mobile }) => {
  return (
    <Box
      sx={{
        backgroundColor: background_color || 'transparent',
        height: { xs: `${margin_mobile || 0}px`, lg: `${margin_desktop || 0}px` },
      }}
    />
  )
}

export default Margin
