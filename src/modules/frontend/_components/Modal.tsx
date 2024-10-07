import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import CloseIcon from '@mui/icons-material/Close'
import Stack from '@mui/material/Stack'
interface ModalProps {
  isOpen: boolean
  onClose: () => void
  size: string
  children: React.ReactNode
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
  return (
    <Dialog
      onClose={onClose}
      sx={{
        background: 'transparent',
        '& .MuiDialog-paper': {
          background: 'transparent',
        },
        '& .MuiModal-backdrop': {
          backdropFilter: 'blur(5px)',
        },
      }}
      fullScreen
      open={isOpen}
    >
      <DialogContent sx={{ padding: 0 }}>
        {children}
        <Stack
          onClick={onClose}
          sx={{
            zIndex: 2000,
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            padding: '18px',
            background: 'rgba(0,0,0,0.25)',
            alignItems: 'center',
            justifyContent: 'flex-end',
            flexDirection: 'row',
          }}
        >
          <Typography sx={{ color: 'white', textTransform: 'uppercase' }}>Close</Typography>
          <IconButton>
            <CloseIcon sx={{ color: 'white' }} />
          </IconButton>
        </Stack>
      </DialogContent>
    </Dialog>
  )
}
