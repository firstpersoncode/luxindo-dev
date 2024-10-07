import MuiButton from '@mui/material/Button'
import Typography from '@mui/material/Typography'

const Button: React.FC<any> = ({ children, ...props }) => {
  return (
    <MuiButton variant="contained" {...props} sx={{ color: 'white', borderRadius: 0, ...props.sx }}>
      <Typography
        {...props.TypographyProps}
        className="cormorant"
        fontSize="24px"
        fontWeight={600}
        sx={{ fontSize: '24px', fontWeight: 600, ...props.TypographyProps?.sx }}
      >
        {children}
      </Typography>
    </MuiButton>
  )
}

export default Button
