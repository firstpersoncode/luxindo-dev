import { Box, CircularProgress, Portal } from '@chakra-ui/react'

export default function LoadingLayout() {
  return (
    <Portal>
      <Box
        position="fixed"
        top={0}
        left={0}
        bottom={0}
        right={0}
        backgroundColor="rgba(255,255,255,0.3)"
        display="flex"
        justifyContent="center"
        alignItems="center"
        zIndex={9999}
      >
        <CircularProgress isIndeterminate color="brand.primary" />
      </Box>
    </Portal>
  )
}
