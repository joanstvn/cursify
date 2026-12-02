import { useState } from 'react'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import AddCircleOutlined from '@mui/icons-material/AddCircleOutlined'
import CheckCircle from '@mui/icons-material/CheckCircle'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import EditOutlined from '@mui/icons-material/EditOutlined'
import Groups from '@mui/icons-material/Groups'
import MenuBook from '@mui/icons-material/MenuBook'
import School from '@mui/icons-material/School'
import Search from '@mui/icons-material/Search'
import WorkspacePremium from '@mui/icons-material/WorkspacePremium'

import { ADMIN_USERS, statusColor, roleColor } from '../../data/adminData'

export function AdminUsers() {
  const [search, setSearch] = useState('')
  const [filterRole, setFilterRole] = useState('todos')

  const filtered = ADMIN_USERS.filter(
    (u) =>
      (filterRole === 'todos' || u.role === filterRole) &&
      (u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())),
  )

  const totalActive = ADMIN_USERS.filter((u) => u.status === 'Activo').length
  const totalGraduated = ADMIN_USERS.filter((u) => u.status === 'Graduado').length
  const totalInactive = ADMIN_USERS.filter((u) => u.status === 'Inactivo').length

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ mb: 3, justifyContent: 'space-between', alignItems: { sm: 'center' } }}
      >
        <Box>
          <Typography variant="h4" fontWeight={800}>
            Usuarios
          </Typography>
          <Typography color="text.secondary">
            Gestión de estudiantes y administradores de la plataforma.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddCircleOutlined />}
          sx={{ flexShrink: 0 }}
          onClick={() => window.alert('Modal de creación de usuario en demostración')}
        >
          Nuevo usuario
        </Button>
      </Stack>

      {/* Stats rápidas de usuarios */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4,1fr)' },
          gap: 1.5,
          mb: 3,
        }}
      >
        {[
          { label: 'Total usuarios', value: ADMIN_USERS.length, color: '#4F46E5', bg: '#F0EEFF', icon: Groups },
          { label: 'Activos', value: totalActive, color: '#10B981', bg: '#D1FAE5', icon: CheckCircle },
          { label: 'Graduados', value: totalGraduated, color: '#0284C7', bg: '#E0F2FE', icon: WorkspacePremium },
          { label: 'Inactivos', value: totalInactive, color: '#94A3B8', bg: '#F1F5F9', icon: School },
        ].map((s) => (
          <Paper
            key={s.label}
            variant="outlined"
            sx={{ p: 2, borderRadius: 2.5, display: 'flex', alignItems: 'center', gap: 1.5 }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                bgcolor: s.bg,
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <s.icon sx={{ color: s.color, fontSize: 20 }} />
            </Box>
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
              placeholder="Buscar por nombre o correo..."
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
            <Stack direction="row" spacing={1}>
              {['todos', 'admin', 'student'].map((r) => (
                <Button
                  key={r}
                  size="small"
                  variant={filterRole === r ? 'contained' : 'outlined'}
                  onClick={() => setFilterRole(r)}
                >
                  {r === 'todos' ? 'Todos' : r === 'admin' ? 'Admin' : 'Estudiantes'}
                </Button>
              ))}
            </Stack>
          </Stack>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow
                  sx={{
                    '& .MuiTableCell-head': {
                      fontWeight: 700,
                      color: 'text.secondary',
                      bgcolor: '#FAFAFE',
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                    },
                  }}
                >
                  <TableCell>Usuario</TableCell>
                  <TableCell>Correo</TableCell>
                  <TableCell>Rol</TableCell>
                  <TableCell>Estado</TableCell>
                  <TableCell>Cursos</TableCell>
                  <TableCell>Registrado</TableCell>
                  <TableCell align="right">Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((u) => (
                  <TableRow
                    key={u.id}
                    sx={{ '&:hover': { bgcolor: '#FAFAFE' }, '&:last-child td': { border: 0 } }}
                  >
                    <TableCell>
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                        <Avatar sx={{ width: 38, height: 38, bgcolor: u.color, fontSize: 13, fontWeight: 700 }}>
                          {u.initials}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={700}>
                            {u.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {u.lastActive ? `Activo: ${u.lastActive}` : ''}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {u.email}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={u.role === 'admin' ? 'Admin' : 'Estudiante'}
                        sx={{
                          bgcolor: u.role === 'admin' ? '#EEF2FF' : '#E0F2FE',
                          color: roleColor(u.role),
                          fontWeight: 700,
                          fontSize: '0.72rem',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip size="small" label={u.status} color={statusColor(u.status)} variant="outlined" />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                        <MenuBook sx={{ fontSize: 15, color: 'text.disabled' }} />
                        <Typography variant="body2" fontWeight={600}>
                          {u.courses}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" color="text.secondary">
                        {u.joined}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={0.5} sx={{ justifyContent: 'flex-end' }}>
                        <IconButton
                          size="small"
                          title="Editar"
                          onClick={() => window.alert(`Editar usuario ${u.name}`)}
                        >
                          <EditOutlined fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          title="Eliminar"
                          sx={{ color: 'error.main' }}
                          onClick={() => window.alert(`Eliminar usuario ${u.name}`)}
                        >
                          <DeleteOutlined fontSize="small" />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {filtered.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 5 }}>
              <Groups sx={{ fontSize: 48, color: 'text.disabled' }} />
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                No se encontraron usuarios.
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  )
}

export default AdminUsers
