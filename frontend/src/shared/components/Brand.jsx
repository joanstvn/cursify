import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import AutoStories from '@mui/icons-material/AutoStories'

export function Brand({ onClick, light = false }) {
  return (
    <Button
      aria-label="Cursify, inicio"
      onClick={onClick}
      color="inherit"
      sx={{
        minWidth: 0,
        p: 0,
        gap: 1.1,
        color: light ? 'white' : 'text.primary',
        textTransform: 'none',
      }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          display: 'grid',
          placeItems: 'center',
          bgcolor: light ? '#ffffff20' : 'primary.main',
          color: '#fff',
          borderRadius: 2,
        }}
      >
        <AutoStories sx={{ fontSize: 21 }} />
      </Box>
      <Typography variant="h6" component="span" sx={{ fontWeight: 800, letterSpacing: '-.045em' }}>
        Cursify
      </Typography>
    </Button>
  )
}

export default Brand
