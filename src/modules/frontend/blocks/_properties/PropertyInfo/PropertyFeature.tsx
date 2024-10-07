import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Image from '@/modules/frontend/_components/Image'

interface PropertyFeatureProps {
  title: string
  value: string
  icon: any
}

const PropertyFeature: React.FC<PropertyFeatureProps> = ({ title, value, icon }) => (
  <Stack alignItems="flex-end" flexDirection="row" gap="18px">
    {icon?.url && <Image src={icon.url} alt={icon.alt || ''} boxSize="20px" />}
    <Stack>
      {value && (
        <Typography fontSize="9px" textTransform="uppercase">
          {title}
        </Typography>
      )}
      <Typography fontSize="12px" textTransform="uppercase">
        {value || title}
      </Typography>
    </Stack>
  </Stack>
)

export default PropertyFeature
