import { useState } from 'react'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import AddCircleOutlined from '@mui/icons-material/AddCircleOutlined'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import EditOutlined from '@mui/icons-material/EditOutlined'
import Groups from '@mui/icons-material/Groups'
import MenuBook from '@mui/icons-material/MenuBook'
import Search from '@mui/icons-material/Search'
import Star from '@mui/icons-material/Star'

import { ADMIN_COURSES, statusColor } from '../../data/adminData'

export function AdminCourses() {
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('todos')

  const filtered = ADMIN_COURSES.filter(
    (c) =>
      (filterStatus === 'todos' || c.status === filterStatus) &&
      c.title.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ mb: 3, justifyContent: 'space-between', alignItems: { sm: 'center' } }}
      >
        <Box>
          <Typography variant="h4" fontWeight={800}>
            Cursos
          </Typography>
          <Typography color="text.secondary">
            Administra el catálogo de cursos de la plataforma.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddCircleOutlined />}
          sx={{ flexShrink: 0 }}
          onClick={() => window.alert('Modal de creación de curso')}
        >
          Nuevo curso
        </Button>
      </Stack>

      {/* Stats rápidas */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4,1fr)' },
          gap: 1.5,
          mb: 3,
        }}
      >
        {[
          { label: 'Total cursos', value: ADMIN_COURSES.length, color: '#4F46E5' },
          { label: 'Publicados', value: ADMIN_COURSES.filter((c) => c.status === 'Publicado').length, color: '#10B981' },
          { label: 'En revisión', value: ADMIN_COURSES.filter((c) => c.status === 'En revisión').length, color: '#F59E0B' },
          { label: 'Borradores', value: ADMIN_COURSES.filter((c) => c.status === 'Borrador').length, color: '#94A3B8' },
        ].map((s) => (
          <Paper
            key={s.label}
            variant="outlined"
            sx={{ p: 2, borderRadius: 2.5, display: 'flex', alignItems: 'center', gap: 1.5 }}
          >
            <Box sx={{ width: 10, height: 36, borderRadius: 1, bgcolor: s.color, flexShrink: 0 }} />
            <Box>
              <Typography variant="h5" fontWeight={800} sx={{ color: s.color, lineHeight: 1 }}>
                {s.value}
              </Typography>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {s.label}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>

      <Card sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
        <CardContent sx={{ p: 3 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 2.5 }}>
            <TextField
              size="small"
              placeholder="Buscar curso por nombre..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ flex: 1 }}
            />
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
              {['todos', 'Publicado', 'En revisión', 'Borrador'].map((s) => (
                <Button
                  key={s}
                  size="small"
                  variant={filterStatus === s ? 'contained' : 'outlined'}
                  onClick={() => setFilterStatus(s)}
                >
                  {s === 'todos' ? 'Todos' : s}
                </Button>
              ))}
            </Stack>
          </Stack>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2,1fr)', xl: 'repeat(3,1fr)' },
              gap: 2,
            }}
          >
            {filtered.map((c) => (
              <Paper
                key={c.id}
                variant="outlined"
                sx={{
                  borderRadius: 2.5,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    borderColor: c.color,
                    boxShadow: `0 6px 20px ${c.color}18`,
                  },
                  transition: 'all .18s',
                }}
              >
                {/* Color header */}
                <Box sx={{ height: 6, bgcolor: c.color }} />
                <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5, flex: 1 }}>
                  <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
                    <Avatar
                      variant="rounded"
                      src={c.image}
                      alt={c.title}
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: 2,
                        bgcolor: c.color + '18',
                        flexShrink: 0,
                      }}
                    >
                      <c.icon sx={{ color: c.color, fontSize: 24 }} />
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography fontWeight={700} sx={{ lineHeight: 1.3 }}>
                        {c.title}
                      </Typography>
                      <Stack direction="row" spacing={0.6} sx={{ mt: 0.5 }}>
                        <Chip
                          size="small"
                          label={c.category}
                          sx={{ height: 20, fontSize: '0.69rem', bgcolor: '#F0EEFF', color: 'primary.dark' }}
                        />
                        <Chip
                          size="small"
                          label={c.status}
                          color={statusColor(c.status)}
                          variant="outlined"
                          sx={{ height: 20, fontSize: '0.69rem' }}
                        />
                      </Stack>
                    </Box>
                  </Stack>
                  <Divider />
                  <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 1 }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>
                        Estudiantes
                      </Typography>
                      <Stack direction="row" spacing={0.4} sx={{ alignItems: 'center' }}>
                        <Groups sx={{ fontSize: 14, color: c.color }} />
                        <Typography variant="body2" fontWeight={700}>
                          {c.students.toLocaleString()}
                        </Typography>
                      </Stack>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>
                        Precio
                      </Typography>
                      <Typography variant="body2" fontWeight={700}>
                        {c.price}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>
                        Rating
                      </Typography>
                      <Stack direction="row" spacing={0.3} sx={{ alignItems: 'center', justifyContent: 'flex-end' }}>
                        <Star sx={{ fontSize: 13, color: '#F59E0B' }} />
                        <Typography variant="body2" fontWeight={700}>
                          {c.rating > 0 ? c.rating : '—'}
                        </Typography>
                      </Stack>
                    </Box>
                  </Box>
                  {c.revenue && c.revenue !== '$0' && (
                    <Paper
                      sx={{
                        p: 1.2,
                        borderRadius: 1.5,
                        bgcolor: '#F0FDF4',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        Ingresos totales
                      </Typography>
                      <Typography variant="body2" fontWeight={800} color="success.main">
                        {c.revenue}
                      </Typography>
                    </Paper>
                  )}
                  <Stack direction="row" spacing={1}>
                    <Button
                      fullWidth
                      size="small"
                      variant="outlined"
                      startIcon={<EditOutlined />}
                      onClick={() => window.alert(`Editar curso ${c.title}`)}
                    >
                      Editar
                    </Button>
                    <IconButton
                      size="small"
                      sx={{
                        color: 'error.main',
                        border: '1px solid',
                        borderColor: 'error.light',
                        borderRadius: 1.5,
                      }}
                      onClick={() => window.alert(`Eliminar curso ${c.title}`)}
                    >
                      <DeleteOutlined fontSize="small" />
                    </IconButton>
                  </Stack>
                </Box>
              </Paper>
            ))}
          </Box>

          {filtered.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 5 }}>
              <MenuBook sx={{ fontSize: 48, color: 'text.disabled' }} />
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                No se encontraron cursos.
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  )
}

export default AdminCourses
