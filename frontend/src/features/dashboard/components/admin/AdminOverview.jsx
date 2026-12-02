import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import LinearProgress from '@mui/material/LinearProgress'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Typography from '@mui/material/Typography'

import AttachMoney from '@mui/icons-material/AttachMoney'
import AutoStories from '@mui/icons-material/AutoStories'
import FiberManualRecord from '@mui/icons-material/FiberManualRecord'
import Groups from '@mui/icons-material/Groups'
import MenuBook from '@mui/icons-material/MenuBook'
import SettingsOutlined from '@mui/icons-material/SettingsOutlined'
import TrendingUp from '@mui/icons-material/TrendingUp'

import MiniBarChart from '../charts/MiniBarChart'
import DonutRing from '../charts/DonutRing'
import {
  recentEnrollments,
  topCourses,
  monthlyActivity,
} from '../../data/adminData'

export function AdminOverview({ setSection }) {
  const adminStats = [
    {
      label: 'Usuarios registrados',
      value: '128',
      icon: Groups,
      color: '#4F46E5',
      bg: '#F0EEFF',
      helper: '+12 esta semana',
      trend: '+10.3%',
      bars: [60, 72, 65, 80, 90, 85, 100],
    },
    {
      label: 'Cursos activos',
      value: '64',
      icon: MenuBook,
      color: '#0284C7',
      bg: '#E0F2FE',
      helper: '6 en borrador',
      trend: '+4.2%',
      bars: [40, 50, 48, 55, 58, 60, 64],
    },
    {
      label: 'Inscripciones totales',
      value: '3.842',
      icon: TrendingUp,
      color: '#10B981',
      bg: '#D1FAE5',
      helper: '+8.2% este mes',
      trend: '+8.2%',
      bars: [55, 62, 70, 68, 80, 88, 95],
    },
    {
      label: 'Ingresos del mes',
      value: '$58.420',
      icon: AttachMoney,
      color: '#F59E0B',
      bg: '#FEF3C7',
      helper: 'vs $51.930 anterior',
      trend: '+12.5%',
      bars: [45, 55, 60, 50, 70, 80, 90],
    },
  ]

  const maxInscriptions = Math.max(...monthlyActivity.map((m) => m.inscriptions))

  return (
    <Box>
      {/* Header */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        sx={{ mb: 3, justifyContent: 'space-between', alignItems: { sm: 'flex-end' } }}
      >
        <Box>
          <Typography variant="h4" fontWeight={800}>
            Resumen de la plataforma
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Vista general de actividad, ingresos y métricas globales · Noviembre 2026.
          </Typography>
        </Box>
        <Chip
          label="● En vivo"
          size="small"
          sx={{
            bgcolor: '#D1FAE5',
            color: '#065F46',
            fontWeight: 700,
            '& .MuiChip-label': { px: 1.4 },
          }}
        />
      </Stack>

      {/* KPI Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(4,1fr)' },
          gap: 2,
          mb: 3,
        }}
      >
        {adminStats.map((s) => (
          <Card
            key={s.label}
            sx={{
              borderRadius: 3,
              boxShadow: 'none',
              border: '1px solid',
              borderColor: 'divider',
              overflow: 'hidden',
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: s.bg,
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <s.icon sx={{ color: s.color, fontSize: 24 }} />
                </Box>
                <Chip
                  size="small"
                  label={s.trend}
                  icon={<TrendingUp sx={{ fontSize: '13px !important', color: '#065F46 !important' }} />}
                  sx={{
                    bgcolor: '#D1FAE5',
                    color: '#065F46',
                    fontWeight: 700,
                    fontSize: '0.69rem',
                    height: 22,
                  }}
                />
              </Stack>
              <Typography variant="h4" fontWeight={800} sx={{ mt: 1.5 }}>
                {s.value}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                {s.label}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {s.helper}
              </Typography>
              <Box sx={{ mt: 1.5 }}>
                <MiniBarChart data={s.bars} color={s.color} />
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Gráfico y Top Cursos */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,1.5fr) minmax(0,1fr)' },
          gap: 2.5,
          mb: 2.5,
        }}
      >
        <Card sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ p: 3 }}>
            <Stack direction="row" sx={{ mb: 3, justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  Actividad mensual
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Inscripciones e ingresos mensuales · 2026
                </Typography>
              </Box>
              <Stack direction="row" spacing={1.5}>
                <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: 1, bgcolor: '#4F46E5' }} />
                  <Typography variant="caption" color="text.secondary">
                    Inscripciones
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: 1, bgcolor: '#10B981' }} />
                  <Typography variant="caption" color="text.secondary">
                    Ingresos (k$)
                  </Typography>
                </Stack>
              </Stack>
            </Stack>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, height: 150, px: 1 }}>
              {monthlyActivity.map((m, i) => (
                <Box
                  key={m.month}
                  sx={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 0.5,
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ width: '100%', height: 120, justifyContent: 'center', alignItems: 'flex-end' }}
                  >
                    <Box
                      sx={{
                        width: '44%',
                        bgcolor: '#4F46E5',
                        borderRadius: '4px 4px 0 0',
                        height: `${(m.inscriptions / maxInscriptions) * 100}%`,
                        transition: 'height .4s',
                        '&:hover': { bgcolor: '#4338CA', cursor: 'pointer' },
                      }}
                      title={`${m.inscriptions} inscripciones`}
                    />
                    <Box
                      sx={{
                        width: '44%',
                        bgcolor: '#10B981',
                        borderRadius: '4px 4px 0 0',
                        height: `${(m.revenue / 70) * 100}%`,
                        transition: 'height .4s',
                        '&:hover': { bgcolor: '#059669', cursor: 'pointer' },
                      }}
                      title={`$${m.revenue}k ingresos`}
                    />
                  </Stack>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    fontWeight={i === monthlyActivity.length - 1 ? 700 : 500}
                  >
                    {m.month}
                  </Typography>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Top cursos */}
        <Card sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ p: 3 }}>
            <Stack direction="row" sx={{ mb: 2.5, justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" fontWeight={700}>
                Top cursos
              </Typography>
              <Button size="small" onClick={() => setSection('Cursos')}>
                Ver todos
              </Button>
            </Stack>
            <Stack spacing={2.2}>
              {topCourses.map((c, i) => (
                <Box key={c.title}>
                  <Stack direction="row" sx={{ mb: 0.7, justifyContent: 'space-between', alignItems: 'center' }}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Box
                        sx={{
                          width: 20,
                          height: 20,
                          borderRadius: 0.8,
                          bgcolor: c.color + '20',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <Typography variant="caption" sx={{ fontWeight: 800, color: c.color, fontSize: '0.65rem' }}>
                          {i + 1}
                        </Typography>
                      </Box>
                      <Typography variant="body2" fontWeight={650} noWrap sx={{ maxWidth: 150 }}>
                        {c.title}
                      </Typography>
                    </Stack>
                    <Typography variant="caption" fontWeight={700} color="success.main">
                      {c.revenue}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <LinearProgress
                      variant="determinate"
                      value={c.pct}
                      sx={{
                        flex: 1,
                        height: 7,
                        borderRadius: 4,
                        bgcolor: c.color + '18',
                        '& .MuiLinearProgress-bar': { bgcolor: c.color, borderRadius: 4 },
                      }}
                    />
                    <Typography variant="caption" color="text.secondary" sx={{ minWidth: 50 }}>
                      {c.students.toLocaleString()} est.
                    </Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Box>

      {/* Inscripciones recientes y Distribución */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', xl: '1fr 380px' }, gap: 2.5 }}>
        <Card sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ p: 3 }}>
            <Stack direction="row" sx={{ mb: 2, justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  Inscripciones recientes
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Últimas transacciones procesadas
                </Typography>
              </Box>
              <Button size="small" onClick={() => setSection('Usuarios')}>
                Ver usuarios
              </Button>
            </Stack>
            <TableContainer>
              <Table size="small">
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
                    <TableCell>Estudiante</TableCell>
                    <TableCell>Curso</TableCell>
                    <TableCell>Tiempo</TableCell>
                    <TableCell align="right">Monto</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentEnrollments.map((e) => (
                    <TableRow key={e.name} sx={{ '&:last-child td': { border: 0 }, '&:hover': { bgcolor: '#FAFAFE' } }}>
                      <TableCell>
                        <Stack direction="row" spacing={1.2} sx={{ alignItems: 'center' }}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: e.color, fontSize: 12, fontWeight: 700 }}>
                            {e.initials}
                          </Avatar>
                          <Typography variant="body2" fontWeight={600}>
                            {e.name}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 180 }}>
                          {e.course}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="caption" color="text.secondary">
                          {e.time}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Chip
                          size="small"
                          label={e.amount}
                          sx={{ bgcolor: '#D1FAE5', color: '#065F46', fontWeight: 700, fontSize: '0.72rem' }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        {/* Panel derecho */}
        <Stack spacing={2}>
          <Card sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Distribución de usuarios
              </Typography>
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                <DonutRing value={87} color="#4F46E5" size={80} thickness={10} />
                <Stack spacing={1} sx={{ flex: 1 }}>
                  {[
                    { label: 'Estudiantes activos', pct: 87, color: '#4F46E5', count: '111' },
                    { label: 'Graduados', pct: 7, color: '#10B981', count: '9' },
                    { label: 'Inactivos', pct: 6, color: '#94A3B8', count: '8' },
                  ].map((d) => (
                    <Stack key={d.label} direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                      <Stack direction="row" spacing={0.8} sx={{ alignItems: 'center' }}>
                        <FiberManualRecord sx={{ fontSize: 10, color: d.color }} />
                        <Typography variant="caption" color="text.secondary">
                          {d.label}
                        </Typography>
                      </Stack>
                      <Typography variant="caption" fontWeight={700}>
                        {d.count}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Stack>
            </CardContent>
          </Card>

          <Paper sx={{ p: 2.5, borderRadius: 3, bgcolor: '#20243A', color: 'white' }}>
            <Typography variant="subtitle2" sx={{ color: '#93C5FD', fontWeight: 700, mb: 1.5 }}>
              Accesos rápidos
            </Typography>
            <Stack spacing={0.5}>
              <Button
                size="small"
                sx={{ color: 'white', justifyContent: 'flex-start', px: 0, '&:hover': { bgcolor: '#ffffff12' } }}
                startIcon={<Groups sx={{ fontSize: 16 }} />}
                onClick={() => setSection('Usuarios')}
              >
                Gestionar usuarios
              </Button>
              <Button
                size="small"
                sx={{ color: 'white', justifyContent: 'flex-start', px: 0, '&:hover': { bgcolor: '#ffffff12' } }}
                startIcon={<MenuBook sx={{ fontSize: 16 }} />}
                onClick={() => setSection('Cursos')}
              >
                Gestionar cursos
              </Button>
              <Button
                size="small"
                sx={{ color: 'white', justifyContent: 'flex-start', px: 0, '&:hover': { bgcolor: '#ffffff12' } }}
                startIcon={<AutoStories sx={{ fontSize: 16 }} />}
                onClick={() => setSection('Categorías')}
              >
                Ver categorías
              </Button>
              <Button
                size="small"
                sx={{ color: 'white', justifyContent: 'flex-start', px: 0, '&:hover': { bgcolor: '#ffffff12' } }}
                startIcon={<SettingsOutlined sx={{ fontSize: 16 }} />}
                onClick={() => setSection('Configuración')}
              >
                Configuración del sistema
              </Button>
            </Stack>
          </Paper>
        </Stack>
      </Box>
    </Box>
  )
}

export default AdminOverview
