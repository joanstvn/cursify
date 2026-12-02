import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AccessTime from '@mui/icons-material/AccessTime'
import ArrowForward from '@mui/icons-material/ArrowForward'
import AutoAwesome from '@mui/icons-material/AutoAwesome'
import ExpandMore from '@mui/icons-material/ExpandMore'
import TrendingUp from '@mui/icons-material/TrendingUp'

import PageContainer from '../../shared/components/PageContainer'
import SectionTitle from '../../shared/components/SectionTitle'
import Footer from '../../shared/components/Footer'
import CourseCard from '../catalog/components/CourseCard'
import { courses } from '../../shared/data/catalog'

const benefits = [
  [AccessTime, 'A tu propio ritmo', 'Lecciones disponibles cuando tengas tiempo para aprender.'],
  [AutoAwesome, 'Aprendizaje práctico', 'Rutas construidas alrededor de habilidades que puedes aplicar.'],
  [TrendingUp, 'Progreso visible', 'Retoma tus cursos y revisa lo que has avanzado.'],
]

const faqs = [
  ['¿Necesito experiencia previa?', 'Cada curso muestra su nivel y los conocimientos recomendados antes de inscribirte.'],
  ['¿Puedo avanzar a mi ritmo?', 'Sí. Las lecciones de esta demostración están disponibles para revisarlas cuando quieras.'],
  ['¿Recibo un certificado?', 'El panel muestra certificados de ejemplo. La emisión real se valida al culminar todas las lecciones.'],
]

export function HomeLowerSections({ setView, openCourse }) {
  const featured = courses.slice(0, 4)

  return (
    <>
      <PageContainer>
        {/* Cursos Destacados */}
        <Box sx={{ py: { xs: 2, md: 3 } }}>
          <SectionTitle
            eyebrow="SELECCIÓN CURSIFY"
            title="Cursos para dar el siguiente paso"
            subtitle="Cursos, instructores, precios y valoraciones para tu formación profesional."
            action={
              <Button onClick={() => setView('courses')} endIcon={<ArrowForward />}>
                Ver catálogo
              </Button>
            }
          />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2,1fr)',
                lg: 'repeat(3,1fr)',
                xl: 'repeat(4,1fr)',
              },
              gap: 2,
              mt: 3,
            }}
          >
            {featured.map((course) => (
              <CourseCard key={course.id} course={course} onOpen={openCourse} />
            ))}
          </Box>
        </Box>

        {/* Beneficios */}
        <Box sx={{ py: { xs: 5, md: 8 } }}>
          <SectionTitle
            eyebrow="DISEÑADO PARA APRENDER"
            title="Avanza a tu manera"
            subtitle="Una experiencia que acompaña tu proceso, paso a paso."
          />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3,1fr)' },
              gap: 2,
              mt: 3,
            }}
          >
            {benefits.map(([Icon, title, description], index) => (
              <Card
                key={title}
                sx={{
                  borderRadius: 3,
                  bgcolor: index === 1 ? '#F0EEFF' : 'white',
                  boxShadow: 'none',
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Avatar
                    variant="rounded"
                    sx={{
                      bgcolor: index === 1 ? 'white' : 'secondary.light',
                      color: index === 1 ? 'primary.main' : 'secondary.main',
                      width: 48,
                      height: 48,
                    }}
                  >
                    <Icon />
                  </Avatar>
                  <Typography variant="h6" component="h3" sx={{ mt: 2, fontWeight: 700 }}>
                    {title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mt: 0.7, lineHeight: 1.7 }}>
                    {description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>

        {/* Cómo funciona */}
        <Paper
          id="como-funciona"
          sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 4, bgcolor: '#20243A', color: 'white' }}
        >
          <SectionTitle
            light
            eyebrow="PASO A PASO"
            title="Aprender puede ser así de simple"
            subtitle="Desde tu primera lección hasta un nuevo proyecto."
          />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3,1fr)' },
              gap: 3,
              mt: 3,
            }}
          >
            {[
              ['01', 'Elige un curso', 'Encuentra un tema y revisa el nivel recomendado.'],
              ['02', 'Aprende haciendo', 'Avanza por lecciones y recursos en tu propio tiempo.'],
              ['03', 'Aplica lo aprendido', 'Pon en práctica tus habilidades y revisa tu progreso.'],
            ].map(([number, title, description]) => (
              <Stack key={number} direction="row" spacing={1.5}>
                <Typography variant="h4" component="span" sx={{ color: '#60A5FA', fontWeight: 800 }}>
                  {number}
                </Typography>
                <Box>
                  <Typography variant="h6" component="h3" fontWeight={700}>
                    {title}
                  </Typography>
                  <Typography sx={{ mt: 0.5, color: '#D2D5E0' }}>
                    {description}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Box>
        </Paper>

        {/* FAQs */}
        <Box id="preguntas-frecuentes" sx={{ py: { xs: 5, md: 7 }, scrollMarginTop: 96 }}>
          <SectionTitle eyebrow="¿TIENES DUDAS?" title="Preguntas frecuentes" />
          <Box sx={{ mt: 2 }}>
            {faqs.map(([question, answer]) => (
              <Accordion key={question} sx={{ mb: 1, overflow: 'hidden' }}>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography fontWeight={650}>{question}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography color="text.secondary">{answer}</Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Box>
      </PageContainer>

      <Footer setView={setView} />
    </>
  )
}

export default HomeLowerSections
