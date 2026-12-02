import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import Alert from '@mui/material/Alert'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AccessTime from '@mui/icons-material/AccessTime'
import ArrowBack from '@mui/icons-material/ArrowBack'
import CheckCircle from '@mui/icons-material/CheckCircle'
import ExpandMore from '@mui/icons-material/ExpandMore'
import MenuBook from '@mui/icons-material/MenuBook'
import PlayArrow from '@mui/icons-material/PlayArrow'
import School from '@mui/icons-material/School'

import PageContainer from '../../shared/components/PageContainer'
import { formatPrice } from '../../shared/utils/formatters'
import { courseModules } from './data/courseModules'

export function CourseDetail({ course, setView, enroll }) {
  const Icon = course.cover.icon

  return (
    <PageContainer sx={{ py: { xs: 3, md: 5 } }}>
      <Button startIcon={<ArrowBack />} onClick={() => setView('courses')}>
        Volver al catálogo
      </Button>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,1.6fr) minmax(330px,.75fr)' },
          gap: { xs: 3, lg: 5 },
          mt: 2,
        }}
      >
        <Box>
          <Paper
            sx={{
              height: { xs: 220, md: 330 },
              borderRadius: 4,
              background: course.cover.gradient,
              display: 'grid',
              placeItems: 'center',
              overflow: 'hidden',
              color: 'white',
            }}
          >
            {course.cover.image ? (
              <Box
                component="img"
                src={course.cover.image}
                alt={course.title}
                sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            ) : (
              <Icon sx={{ fontSize: { xs: 80, md: 130 } }} />
            )}
          </Paper>
          <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
            <Chip label={course.category} color="primary" />
            <Chip label={course.level} variant="outlined" />
            <Chip icon={<AccessTime />} label={course.duration} variant="outlined" />
          </Stack>
          <Typography variant="h2" component="h1" sx={{ mt: 2 }}>
            {course.title}
          </Typography>
          <Typography variant="h6" component="p" color="text.secondary" sx={{ mt: 0.7, fontWeight: 500 }}>
            Una ruta práctica para aprender haciendo.
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.8 }}>
            Desarrolla habilidades aplicables con lecciones guiadas, ejercicios y recursos para avanzar paso a paso. Este curso forma parte del contenido de formación de Cursify.
          </Typography>

          <Typography variant="h5" component="h2" sx={{ mt: 4, mb: 1.5, fontWeight: 700 }}>
            Lo que aprenderás
          </Typography>
          <Stack spacing={1.2}>
            {[
              'Comprender los conceptos clave de la disciplina',
              'Aplicar métodos y herramientas en un proyecto real',
              'Evaluar y mejorar tu proceso de trabajo profesional',
            ].map((item) => (
              <Stack key={item} direction="row" spacing={1.2} sx={{ alignItems: 'center' }}>
                <CheckCircle color="secondary" fontSize="small" />
                <Typography>{item}</Typography>
              </Stack>
            ))}
          </Stack>

          <Typography variant="h5" component="h2" sx={{ mt: 4, mb: 1, fontWeight: 700 }}>
            Temario del curso
          </Typography>
          {courseModules.map((module, index) => (
            <Accordion key={module.title} defaultExpanded={index === 0} sx={{ mb: 1 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography fontWeight={700}>{module.title}</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto', mr: 2 }}>
                  {module.lessons.length} lecciones
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                {module.lessons.map((lesson) => (
                  <Stack key={lesson} direction="row" spacing={1} sx={{ py: 0.8, alignItems: 'center' }}>
                    <PlayArrow fontSize="small" color="action" />
                    <Typography variant="body2">{lesson}</Typography>
                  </Stack>
                ))}
              </AccordionDetails>
            </Accordion>
          ))}

          <Typography variant="h5" component="h2" sx={{ mt: 4, fontWeight: 700 }}>
            Requisitos
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.8 }}>
            Curiosidad y disposición para practicar. Revisa el nivel recomendado antes de empezar.
          </Typography>
        </Box>

        <Box>
          <Card sx={{ position: { lg: 'sticky' }, top: 95, overflow: 'hidden' }}>
            <Box sx={{ height: 10, background: course.cover.gradient }} />
            <CardContent sx={{ p: 3 }}>
              <Typography variant="overline" color="text.secondary">
                PRECIO DEL CURSO
              </Typography>
              <Typography variant="h3" component="p" color="primary.main" sx={{ mt: 0.5, fontWeight: 800 }}>
                {formatPrice(course.price)}
              </Typography>
              <Button
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 2, minHeight: 46 }}
                onClick={enroll}
              >
                Inscribirme en el curso
              </Button>
              <Divider sx={{ my: 2.5 }} />
              <Stack spacing={1.5}>
                <Typography variant="body2">
                  <AccessTime fontSize="small" sx={{ mr: 1, verticalAlign: 'middle' }} />
                  {course.duration} de contenido
                </Typography>
                <Typography variant="body2">
                  <MenuBook fontSize="small" sx={{ mr: 1, verticalAlign: 'middle' }} />
                  {course.lessons} lecciones
                </Typography>
                <Typography variant="body2">
                  <School fontSize="small" sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Nivel {course.level.toLowerCase()}
                </Typography>
              </Stack>
              <Divider sx={{ my: 2.5 }} />
              <Typography variant="overline" color="text.secondary">
                TU INSTRUCTOR
              </Typography>
              <Stack direction="row" spacing={1.5} sx={{ mt: 1, alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: course.instructor.color }}>{course.instructor.initials}</Avatar>
                <Box>
                  <Typography fontWeight={700}>{course.instructor.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {course.instructor.role}
                  </Typography>
                </Box>
              </Stack>
              <Alert severity="info" sx={{ mt: 2 }}>
                Acceso completo de por vida y certificado de finalización incluido.
              </Alert>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </PageContainer>
  )
}

export default CourseDetail
