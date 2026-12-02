import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

export function DonutRing({ value, color, size = 72, thickness = 9 }) {
  const r = (size - thickness) / 2
  const circ = 2 * Math.PI * r
  const dash = (value / 100) * circ

  return (
    <Box sx={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E8EAF2" strokeWidth={thickness} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={thickness}
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeLinecap="round"
        />
      </svg>
      <Typography
        variant="caption"
        fontWeight={800}
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
          color,
          fontSize: '0.75rem',
        }}
      >
        {value}%
      </Typography>
    </Box>
  )
}

export default DonutRing
