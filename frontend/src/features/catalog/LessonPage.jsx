import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowBack from '@mui/icons-material/ArrowBack'
import ArrowForward from '@mui/icons-material/ArrowForward'
import DownloadOutlined from '@mui/icons-material/DownloadOutlined'
import PlayArrow from '@mui/icons-material/PlayArrow'

import PageContainer from '../../shared/components/PageContainer'
import { courseModules } from './data/courseModules'

export function LessonPage({ course, setView }) {
  const [lessonIndex, setLessonIndex] = useState(0)
  const lessons = courseModules.flatMap((module) =>
    module.lessons.map((title) => ({ title, module: module.title })),
  )
  const progress = Math.round(((lessonIndex + 1) / lessons.length) * 100)

  return (
    <PageContainer sx={{ py: { xs: 2, md: 4 } }}>
      <Button startIcon={<ArrowBack />} onClick={() => setView('detail')}>
        Volver al curso
      </Button>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,1.7fr) minmax(340px,.8fr)' },
          gap: 2.5,
          mt: 1.5,
        }}
      >
        <Box>
          <Paper
            sx={{
              aspectRatio: '16 / 9',
              bgcolor: '#20243A',
              color: 'white',
              borderRadius: 3,
              display: 'grid',
              placeItems: 'center',
              backgroundImage: 'radial-gradient(circle at 50% 45%,#5746E866,transparent 45%)',
            }}
          >
            <Stack spacing={1} sx={{ alignItems: 'center' }}>
              <IconButton
                aria-label="Reproductor de lección"
                sx={{
                  width: 96,
                  height: 64,
                  bgcolor: 'primary.main',
                  color: 'white',
                  borderRadius: 2,
                  '&:hover': { bgcolor: 'primary.dark' },
                }}
              >
                <PlayArrow sx={{ fontSize: 40 }} />
              </IconButton>
              <Typography variant="body2" sx={{ color: '#D2D5E0' }}>
                Reproduciendo lección de demostración
              </Typography>
            </Stack>
          </Paper>

          <Typography variant="h4" component="h1" sx={{ mt: 2, fontWeight: 800 }}>
            {lessons[lessonIndex]?.title}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            {course.title} · {lessons[lessonIndex]?.module}
          </Typography>

          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="h6" component="h2" fontWeight={700}>
                    Material de la lección
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Guía de práctica y recursos descargables
                  </Typography>
                </Box>
                <Button
                  startIcon={<DownloadOutlined />}
                  onClick={() => window.alert('Material de práctica disponible.')}
                >
                  Descargar
                </Button>
              </Stack>
            </CardContent>
          </Card>

          <Stack direction="row" sx={{ mt: 2, justifyContent: 'space-between' }}>
            <Button
              startIcon={<ArrowBack />}
              disabled={lessonIndex === 0}
              onClick={() => setLessonIndex((index) => Math.max(0, index - 1))}
            >
              Anterior
            </Button>
            <Button
              endIcon={<ArrowForward />}
              disabled={lessonIndex === lessons.length - 1}
              onClick={() => setLessonIndex((index) => Math.min(lessons.length - 1, index + 1))}
            >
              Siguiente
            </Button>
          </Stack>
        </Box>

        <Card sx={{ alignSelf: 'start', borderRadius: 3 }}>
          <CardContent sx={{ pb: 1 }}>
            <Typography variant="h6" component="h2" fontWeight={700}>
              Contenido del curso
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {lessonIndex + 1} de {lessons.length} lecciones
            </Typography>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{ mt: 1.5, height: 7, borderRadius: 4 }}
            />
          </CardContent>
          <List sx={{ pt: 0 }}>
            {lessons.map((lesson, index) => (
              <ListItemButton
                key={lesson.title}
                selected={index === lessonIndex}
                onClick={() => setLessonIndex(index)}
                sx={{ px: 2.5 }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <PlayArrow fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={lesson.title}
                  secondary={lesson.module}
                  slotProps={{
                    primary: {
                      variant: 'body2',
                      fontWeight: index === lessonIndex ? 700 : 500,
                    },
                  }}
                />
              </ListItemButton>
            ))}
          </List>
        </Card>
      </Box>
    </PageContainer>
  )
}

export default LessonPage
