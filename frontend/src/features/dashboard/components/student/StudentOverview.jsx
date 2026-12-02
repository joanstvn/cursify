import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import LinearProgress from '@mui/material/LinearProgress'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AccessTime from '@mui/icons-material/AccessTime'
import MenuBook from '@mui/icons-material/MenuBook'
import TrendingUp from '@mui/icons-material/TrendingUp'
import WorkspacePremium from '@mui/icons-material/WorkspacePremium'

import SectionTitle from '../../../../shared/components/SectionTitle'
import { courses } from '../../../../shared/data/catalog'

export function StudentOverview({ user, setSection, setView, openCourse }) {
  const coursesToShow = courses.slice(0, 4)
  const stats = [
    ['Cursos activos', '4', MenuBook, 'de 6 cursos inscritos'],
    ['Horas aprendidas', '38 h', AccessTime, '12 horas esta semana'],
    ['Certificados', '3', WorkspacePremium, 'Rutas completadas'],
  ]

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={800}>
          Hola, {user?.name?.split(' ')[0] || 'estudiante'}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          Tu aprendizaje sigue avanzando. Retoma tus lecciones cuando quieras.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(3,1fr)' }, gap: 2, mb: 3 }}>
        {stats.map(([label, value, Icon, helper], index) => (
          <Card
            key={label}
            sx={{
              borderRadius: 3,
              boxShadow: 'none',
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: '#fff',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Typography color="text.secondary" sx={{ fontWeight: 600, fontSize: '0.85rem' }}>
                {label}
              </Typography>
              <Typography variant="h4" sx={{ mt: 1, fontWeight: 800 }}>
                {value}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {helper}
              </Typography>
            </CardContent>
            <Box
              sx={{
                position: 'absolute',
                right: 8,
                top: 8,
                color: index === 0 ? 'primary.main' : 'secondary.main',
                opacity: 0.1,
              }}
            >
              <Icon sx={{ fontSize: 72 }} />
            </Box>
          </Card>
        ))}
      </Box>

      {/* Main progress & Quick Actions */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', xl: '1.5fr .75fr' }, gap: 2 }}>
        <Card sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ p: 3 }}>
            <SectionTitle
              title="Continúa aprendiendo"
              subtitle="Retoma el curso donde lo dejaste."
              action={<Button onClick={() => setSection('Mis cursos')}>Ver todos</Button>}
            />
            <Stack spacing={1.2} sx={{ mt: 2 }}>
              {coursesToShow.map((course, index) => (
                <Paper
                  key={course.id}
                  variant="outlined"
                  sx={{ p: 1.3, borderRadius: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}
                >
                  <Avatar
                    variant="rounded"
                    src={course.cover.image}
                    alt={course.title}
                    sx={{ width: 48, height: 48, bgcolor: '#F0EEFF', color: 'primary.main' }}
                  >
                    <course.cover.icon />
                  </Avatar>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography fontWeight={700} noWrap>
                      {course.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {course.category} · {course.duration}
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={[62, 35, 80, 25][index]}
                      sx={{ mt: 0.8, height: 6, borderRadius: 4 }}
                    />
                  </Box>
                  <Button
                    size="small"
                    onClick={() => {
                      if (openCourse) openCourse(course)
                      setView('lesson')
                    }}
                  >
                    Continuar
                  </Button>
                </Paper>
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Stack spacing={2}>
          <Card sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>
                Accesos rápidos
              </Typography>
              <Stack sx={{ mt: 1 }}>
                <Button startIcon={<MenuBook />} onClick={() => setView('courses')}>
                  Explorar catálogo
                </Button>
                <Button startIcon={<WorkspacePremium />} onClick={() => setSection('Certificados')}>
                  Ver mis certificados
                </Button>
              </Stack>
            </CardContent>
          </Card>

          <Paper sx={{ p: 2.5, borderRadius: 3, bgcolor: '#20243A', color: 'white' }}>
            <TrendingUp sx={{ color: '#60A5FA' }} />
            <Typography variant="h6" sx={{ mt: 1, fontWeight: 700 }}>
              Tu próximo paso
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.6, color: '#D2D5E0' }}>
              Dedica unos minutos hoy a completar una nueva lección y mantén tu racha de aprendizaje.
            </Typography>
          </Paper>
        </Stack>
      </Box>
    </>
  )
}

export default StudentOverview
