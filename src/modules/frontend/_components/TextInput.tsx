import IconButton from '@mui/material/IconButton'
import Image from './Image'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import CloseIcon from '@mui/icons-material/Close'

const TextInput: React.FC<any> = ({
  icon,
  label,
  value,
  placeholder,
  onChange,
  darkBg = false,
  onClear,
  multi,
}) => {
  return (
    <>
      <Stack flexDirection="row" alignItems="start" gap="8px">
        {icon && <Image src={icon} alt="" width={16} height={16} />}
        <Typography fontSize="12px" fontWeight={500} textTransform="uppercase" color="inherit">
          {label}
        </Typography>
      </Stack>

      <Stack
        marginTop="16px"
        flexDirection="column"
        fontSize="12px"
        fontWeight={400}
        position="relative"
        overflow="hidden"
      >
        <TextField
          multiline={multi}
          minRows={multi ? 4 : 1}
          variant="standard"
          sx={{
            '& ::before': {
              borderColor: darkBg
                ? 'rgba(255,255,255,0.25) !important'
                : 'rgba(0,0,0,0.25) !important',
            },
          }}
          slotProps={{
            input: {
              sx: {
                color: darkBg ? 'white' : 'black',
              },
            },
          }}
          value={value as string}
          placeholder={placeholder}
          onChange={onChange}
        />

        {typeof onClear === 'function' && (
          <IconButton
            size="small"
            sx={{ position: 'absolute', right: 0, bottom: '4px' }}
            onClick={onClear}
          >
            <CloseIcon />
          </IconButton>
        )}
      </Stack>
    </>
  )
}

export default TextInput
