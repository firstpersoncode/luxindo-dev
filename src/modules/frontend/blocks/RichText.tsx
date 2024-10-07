import Box from '@mui/material/Box'
import Container from '@mui/material/Container'

const RichText: React.FC<{ content_html: string }> = ({ content_html }) => {
  return (
    <Box sx={{ background: 'white' }}>
      <Container
        maxWidth="xl"
        sx={{
          px: { xs: '24px', md: '48px' },
        }}
      >
        <div dangerouslySetInnerHTML={{ __html: content_html }} />
      </Container>
    </Box>
  )
}

export default RichText
