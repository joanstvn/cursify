import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import AddCircleOutlined from '@mui/icons-material/AddCircleOutlined'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import EditOutlined from '@mui/icons-material/EditOutlined'
import TrendingUp from '@mui/icons-material/TrendingUp'

import { ADMIN_CATEGORIES } from '../../data/adminData'

export function AdminCategories() {
  const totalStudents = ADMIN_CATEGORIES.reduce((acc, c) => acc + c.students, 0)
  const totalCourses = ADMIN_CATEGORIES.reduce((a, c) => a + c.courses, 0)

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ mb: 3, justifyContent: 'space-between', alignItems: { sm: 'center' } }}
      >
        <Box>
          <Typography variant="h4" fontWeight={800}>
            Categorías
          </Typography>
          <Typography color="text.secondary">
            Organización temática del catálogo de Cursify.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddCircleOutlined />}
          onClick={() => window.alert('Modal de creación de categoría')}
        >
          Nueva categoría
        </Button>
      </Stack>

      {/* Resumen visual */}
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 3,
          background: 'linear-gradient(118deg, #F0EEFF, #E0F2FE)',
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ alignItems: { sm: 'center' } }}>
          <Box>
            <Typography variant="overline" color="primary.main" fontWeight={700}>
              DISTRIBUCIÓN GENERAL
            </Typography>
            <Typography variant="h4" fontWeight={800}>
              {ADMIN_CATEGORIES.length} categorías activas
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.4 }}>
              {totalCourses} cursos especializados · {totalStudents.toLocaleString()} estudiantes en total
            </Typography>
          </Box>
          <Box sx={{ flex: 1, display: { xs: 'none', md: 'flex' }, gap: 1.5, justifyContent: 'flex-end' }}>
            {ADMIN_CATEGORIES.map((cat) => (
              <Stack key={cat.id} spacing={0.5} sx={{ alignItems: 'center' }}>
                <Box
                  sx={{
                    width: 36,
                    bgcolor: cat.color,
                    borderRadius: '4px 4px 0 0',
                    height: `${Math.round((cat.students / totalStudents) * 80) + 20}px`,
                    transition: 'height .4s',
                  }}
                />
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  {cat.name.substring(0, 3)}
                </Typography>
              </Stack>
            ))}
          </Box>
        </Stack>
      </Paper>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,1fr)', lg: 'repeat(3,1fr)' },
          gap: 2.5,
        }}
      >
        {ADMIN_CATEGORIES.map((cat) => (
          <Card
            key={cat.id}
            sx={{
              borderRadius: 3,
              boxShadow: 'none',
              border: '1px solid',
              borderColor: 'divider',
              '&:hover': {
                borderColor: cat.color,
                transform: 'translateY(-3px)',
                boxShadow: `0 12px 30px ${cat.color}18`,
              },
              transition: 'all .2s',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ height: 5, bgcolor: cat.color }} />
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: 2.5,
                    bgcolor: cat.color + '18',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <cat.icon sx={{ color: cat.color, fontSize: 28 }} />
                </Box>
                <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                  <Chip
                    size="small"
                    label={cat.growth}
                    icon={<TrendingUp sx={{ fontSize: '12px !important', color: '#065F46 !important' }} />}
                    sx={{
                      bgcolor: '#D1FAE5',
                      color: '#065F46',
                      fontWeight: 700,
                      fontSize: '0.68rem',
                      height: 22,
                    }}
                  />
                  <Stack direction="row" spacing={0.3}>
                    <IconButton
                      size="small"
                      onClick={() => window.alert(`Editar categoría ${cat.name}`)}
                    >
                      <EditOutlined fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      sx={{ color: 'error.main' }}
                      onClick={() => window.alert(`Eliminar categoría ${cat.name}`)}
                    >
                      <DeleteOutlined fontSize="small" />
                    </IconButton>
                  </Stack>
                </Stack>
              </Stack>

              <Typography variant="h6" fontWeight={800} sx={{ mt: 2 }}>
                {cat.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.4, mb: 2 }}>
                {cat.desc}
              </Typography>

              <Divider sx={{ mb: 2 }} />

              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, mb: 2 }}>
                <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, textAlign: 'center' }}>
                  <Typography variant="h6" fontWeight={800} sx={{ color: cat.color }}>
                    {cat.courses}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Cursos
                  </Typography>
                </Paper>
                <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, textAlign: 'center' }}>
                  <Typography variant="h6" fontWeight={800} sx={{ color: cat.color }}>
                    {cat.students.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Estudiantes
                  </Typography>
                </Paper>
              </Box>

              <Stack spacing={0.6}>
                <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                  <Typography variant="caption" color="text.secondary">
                    Participación del catálogo
                  </Typography>
                  <Typography variant="caption" fontWeight={700} sx={{ color: cat.color }}>
                    {Math.round((cat.courses / totalCourses) * 100)}%
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={Math.round((cat.courses / totalCourses) * 100)}
                  sx={{
                    height: 7,
                    borderRadius: 4,
                    bgcolor: cat.color + '22',
                    '& .MuiLinearProgress-bar': { bgcolor: cat.color, borderRadius: 4 },
                  }}
                />
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  )
}

export default AdminCategories
