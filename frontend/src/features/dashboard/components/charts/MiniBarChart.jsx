import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'

export function MiniBarChart({ data, color }) {
  const max = Math.max(...data)
  return (
    <Stack direction="row" spacing={0.5} sx={{ height: 48, alignItems: 'flex-end' }}>
      {data.map((v, i) => (
        <Box
          key={i}
          sx={{
            width: 8,
            borderRadius: '3px 3px 0 0',
            bgcolor: i === data.length - 1 ? color : color + '55',
            height: `${(v / max) * 100}%`,
            transition: 'height .3s',
          }}
        />
      ))}
    </Stack>
  )
}

export default MiniBarChart
