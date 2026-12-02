import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import LinearProgress from '@mui/material/LinearProgress'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import PlayArrow from '@mui/icons-material/PlayArrow'
import { courses } from '../../../../shared/data/catalog'

export function StudentCourses({ setView, openCourse }) {
  const studentCourses = [
    {
      ...courses[0],
      progress: 62,
      completedLessons: 79,
      totalLessons: 128,
      nextLesson: 'Componentes y hooks avanzados en React',
      status: 'En progreso',
    },
    {
      ...courses[1],
      progress: 35,
      completedLessons: 33,
      totalLessons: 94,
      nextLesson: 'Prototipado interactivo y sistemas de diseño',
      status: 'En progreso',
    },
    {
      ...courses[2],
      progress: 80,
      completedLessons: 90,
      totalLessons: 112,
      nextLesson: 'Visualización avanzada y modelos con Seaborn',
      status: 'En progreso',
    },
    {
      ...(courses[3] || courses[0]),
      progress: 25,
      completedLessons: 20,
      totalLessons: 78,
      nextLesson: 'Estrategias de embudos y analítica de conversión',
      status: 'En progreso',
    },
  ]

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={800}>
          Mis cursos en progreso
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          Continúa tu aprendizaje y retoma cualquier lección pendiente.
        </Typography>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' }, gap: 2.5 }}>
        {studentCourses.map((c) => (
          <Card
            key={c.id}
            sx={{
              borderRadius: 3,
              boxShadow: 'none',
              border: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              flexDirection: 'column',
              '&:hover': { borderColor: 'primary.main' },
              transition: 'all .15s',
            }}
          >
            <CardContent sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column' }}>
              <Stack direction="row" spacing={1.8} sx={{ alignItems: 'flex-start' }}>
                <Avatar
                  variant="rounded"
                  src={c.cover?.image}
                  alt={c.title}
                  sx={{ width: 52, height: 52, bgcolor: '#F0EEFF', color: 'primary.main', flexShrink: 0 }}
                >
                  <c.cover.icon sx={{ fontSize: 28 }} />
                </Avatar>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Stack direction="row" spacing={1} sx={{ mb: 0.5 }}>
                    <Chip
                      size="small"
                      label={c.category}
                      sx={{ height: 20, fontSize: '0.69rem', bgcolor: '#F0EEFF', color: 'primary.dark', fontWeight: 650 }}
                    />
                    <Chip size="small" label={c.level} variant="outlined" sx={{ height: 20, fontSize: '0.69rem' }} />
                  </Stack>
                  <Typography variant="h6" sx={{ lineHeight: 1.3, fontWeight: 700 }}>
                    {c.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Instructor: {c.instructor.name} · {c.duration}
                  </Typography>
                </Box>
              </Stack>

              <Box sx={{ bgcolor: '#F8F9FC', p: 1.5, borderRadius: 2, mt: 2 }}>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 600 }}>
                  Siguiente lección:
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 650, mt: 0.3 }} noWrap>
                  {c.nextLesson}
                </Typography>
              </Box>

              <Box sx={{ mt: 2 }}>
                <Stack direction="row" sx={{ mb: 0.8, justifyContent: 'space-between' }}>
                  <Typography variant="body2" fontWeight={700} color="primary.main">
                    {c.progress}% completado
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {c.completedLessons} de {c.totalLessons} lecciones
                  </Typography>
                </Stack>
                <LinearProgress variant="determinate" value={c.progress} sx={{ height: 8, borderRadius: 4 }} />
              </Box>

              <Divider sx={{ my: 2 }} />

              <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                <Button
                  size="small"
                  color="inherit"
                  onClick={() => {
                    if (openCourse) openCourse(c)
                    setView('detail')
                  }}
                >
                  Detalles
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<PlayArrow />}
                  onClick={() => {
                    if (openCourse) openCourse(c)
                    setView('lesson')
                  }}
                >
                  Continuar
                </Button>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Paper
        sx={{
          mt: 3,
          p: 3,
          borderRadius: 3,
          bgcolor: '#20243A',
          color: 'white',
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { sm: 'center' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h6" fontWeight={700}>
            ¿Buscas aprender una nueva habilidad?
          </Typography>
          <Typography variant="body2" sx={{ color: '#D2D5E0', mt: 0.5 }}>
            Explora los cursos disponibles y agrega nuevas metas a tu ruta.
          </Typography>
        </Box>
        <Button
          variant="contained"
          onClick={() => setView('courses')}
          sx={{
            bgcolor: '#60A5FA',
            color: '#1E293B',
            fontWeight: 700,
            '&:hover': { bgcolor: '#93C5FD' },
            flexShrink: 0,
          }}
        >
          Explorar catálogo
        </Button>
      </Paper>
    </Box>
  )
}

export default StudentCourses
