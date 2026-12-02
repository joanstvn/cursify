import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

export function SectionTitle({ eyebrow, title, subtitle, action, light = false, component = 'h2' }) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={1.5}
      sx={{ alignItems: { sm: 'flex-end' }, justifyContent: 'space-between' }}
    >
      <Box>
        {eyebrow && (
          <Typography
            variant="overline"
            sx={{ color: light ? '#60A5FA' : 'primary.main', display: 'block' }}
          >
            {eyebrow}
          </Typography>
        )}
        <Typography
          variant="h3"
          component={component}
          sx={{ mt: eyebrow ? 0.5 : 0, color: light ? 'white' : 'text.primary' }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ mt: 0.7, color: light ? '#D2D5E0' : 'text.secondary' }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {action}
    </Stack>
  )
}

export default SectionTitle
