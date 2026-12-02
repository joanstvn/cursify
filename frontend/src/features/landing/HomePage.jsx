import { Suspense, lazy } from 'react'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AccessTime from '@mui/icons-material/AccessTime'
import WorkspacePremium from '@mui/icons-material/WorkspacePremium'

import PageContainer from '../../shared/components/PageContainer'
import SectionTitle from '../../shared/components/SectionTitle'
import { categories, courses } from '../../shared/data/catalog'

const HomeLowerSections = lazy(() => import('./HomeLowerSections'))

export function HomePage({ setView, setCategory, openCourse }) {
  const HeroIcon = courses[0].cover.icon

  return (
    <>
      <PageContainer sx={{ pt: { xs: 2.5, md: 4 } }}>
        {/* Hero Section */}
        <Paper
          elevation={0}
          sx={{
            overflow: 'hidden',
            position: 'relative',
            minHeight: { xs: 430, md: 500 },
            borderRadius: 4,
            px: { xs: 3, sm: 5, lg: 8, xl: 11 },
            py: { xs: 4, md: 6 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.05fr .95fr' },
            alignItems: 'center',
            gap: { md: 5 },
            background: 'linear-gradient(118deg,#F0EEFF 0%,#F7F6FF 52%,#E0F2FE 100%)',
          }}
        >
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              width: 500,
              height: 500,
              border: '1px solid #5746E817',
              borderRadius: '50%',
              right: '-12%',
              top: '-38%',
            }}
          />
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography
              variant="h1"
              sx={{
                maxWidth: 760,
                fontSize: { xs: '2.8rem', sm: '3.5rem', lg: '4.2rem', xl: '4.8rem' },
              }}
            >
              Tu próxima habilidad empieza aquí.
            </Typography>
            <Typography
              color="text.secondary"
              sx={{ maxWidth: 600, mt: 2, fontSize: { md: 18 }, lineHeight: 1.75 }}
            >
              Encuentra cursos prácticos en desarrollo, diseño, datos y más. Aprende, crea y avanza a tu propio ritmo.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.2} sx={{ mt: 3.2 }}>
              <Button size="large" variant="contained" onClick={() => setView('courses')}>
                Explorar cursos
              </Button>
              <Button
                size="large"
                variant="outlined"
                onClick={() => document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })}
                sx={{ bgcolor: '#ffffff90' }}
              >
                Cómo funciona
              </Button>
            </Stack>
          </Box>
          <Box
            sx={{
              position: 'relative',
              display: { xs: 'none', md: 'grid' },
              placeItems: 'center',
              minHeight: 340,
            }}
          >
            <Paper
              sx={{
                width: '78%',
                height: 295,
                borderRadius: 4,
                background: courses[0].cover.gradient,
                position: 'relative',
                display: 'grid',
                placeItems: 'center',
                overflow: 'hidden',
                transform: 'rotate(2deg)',
                boxShadow: '0 24px 55px #4338ca35',
              }}
            >
              {courses[0].cover.image ? (
                <Box
                  component="img"
                  src={courses[0].cover.image}
                  alt={courses[0].title}
                  decoding="async"
                  fetchPriority="high"
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              ) : (
                <Box
                  sx={{
                    width: 210,
                    height: 210,
                    border: '1px solid #ffffff70',
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <HeroIcon sx={{ fontSize: 96, color: 'white' }} />
                </Box>
              )}
              <Chip label="CURSO DESTACADO" sx={{ position: 'absolute', left: 18, top: 18, bgcolor: '#ffffffeb', fontWeight: 700 }} />
            </Paper>
            <Card
              sx={{
                position: 'absolute',
                left: 0,
                bottom: 0,
                width: { md: 260, xl: 310 },
                borderRadius: 3,
                boxShadow: '0 15px 40px #20243A22',
              }}
            >
              <CardContent sx={{ p: 2.2 }}>
                <Typography variant="overline" color="primary.main" fontWeight={700}>
                  RUTA RECOMENDADA
                </Typography>
                <Typography variant="h6" component="p" sx={{ mt: 0.5, fontWeight: 700 }}>
                  Desarrollo Web Full Stack
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Chip size="small" label="Intermedio" />
                  <Chip size="small" icon={<AccessTime />} label="42 horas" />
                </Stack>
              </CardContent>
            </Card>
            <Paper
              sx={{
                position: 'absolute',
                right: 0,
                top: 0,
                px: 2,
                py: 1.4,
                borderRadius: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                boxShadow: '0 12px 30px #20243A18',
              }}
            >
              <WorkspacePremium color="primary" />
              <Typography variant="body2" fontWeight={700}>
                Aprende. Aplica. Avanza.
              </Typography>
            </Paper>
          </Box>
        </Paper>

        {/* Categorías */}
        <Box sx={{ py: { xs: 5, md: 7 } }}>
          <SectionTitle
            eyebrow="ENCUENTRA TU CAMINO"
            title="Explora por categoría"
            subtitle="Elige un tema y encuentra un curso para empezar."
          />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2,1fr)',
                sm: 'repeat(3,1fr)',
                lg: 'repeat(6,1fr)',
              },
              gap: 1.5,
              mt: 3,
            }}
          >
            {categories.slice(1).map(({ label, value, icon: Icon }) => (
              <Card
                key={value}
                variant="outlined"
                sx={{
                  borderRadius: 3,
                  boxShadow: 'none',
                  transition: 'border-color .18s, transform .18s',
                  '&:hover': { borderColor: 'primary.main', transform: 'translateY(-3px)' },
                }}
              >
                <CardActionArea
                  onClick={() => {
                    setCategory(value)
                    setView('courses')
                  }}
                  sx={{ p: 2.2, minHeight: 134 }}
                >
                  <Avatar
                    variant="rounded"
                    sx={{ bgcolor: 'primary.light', color: 'primary.main', width: 42, height: 42 }}
                  >
                    <Icon />
                  </Avatar>
                  <Typography fontWeight={700} sx={{ mt: 1.5 }}>
                    {label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Ver cursos
                  </Typography>
                </CardActionArea>
              </Card>
            ))}
          </Box>
        </Box>

      </PageContainer>

      <Suspense fallback={null}>
        <HomeLowerSections setView={setView} openCourse={openCourse} />
      </Suspense>
    </>
  )
}

export default HomePage
