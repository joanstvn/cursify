import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Brand from './Brand'
import PageContainer from './PageContainer'
import { useAuth } from '../hooks/useAuth'

export function Footer({ setView }) {
  const { user } = useAuth()

  const navigate = (view) => {
    setView(view)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const jumpToHomeSection = (id) => {
    if (!document.getElementById(id)) {
      setView('home')
      window.setTimeout(
        () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
        80,
      )
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const footerLinks = [
    {
      heading: 'Explora',
      links: [
        ['Inicio', () => navigate('home')],
        ['Cursos', () => navigate('courses')],
      ],
    },
    {
      heading: 'Aprende',
      links: [
        ['Cómo funciona', () => jumpToHomeSection('como-funciona')],
        ['Preguntas frecuentes', () => jumpToHomeSection('preguntas-frecuentes')],
      ],
    },
  ]

  return (
    <Box
      component="footer"
      sx={{
        mt: { xs: 6, md: 9 },
        pt: { xs: 4, md: 6 },
        pb: 2.5,
        bgcolor: '#20243A',
        color: 'white',
      }}
    >
      <PageContainer>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2,minmax(0,1fr))',
              md: 'minmax(0,1.7fr) repeat(3,minmax(130px,1fr))',
            },
            columnGap: { xs: 2, md: 5 },
            rowGap: { xs: 4, md: 2 },
          }}
        >
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <Brand light onClick={() => navigate('home')} />
            <Typography variant="body2" sx={{ mt: 1.5, maxWidth: 300, color: '#D7D9E4', lineHeight: 1.8 }}>
              Aprende habilidades prácticas y avanza a tu propio ritmo con Cursify.
            </Typography>
          </Box>
          {footerLinks.map(({ heading, links }) => (
            <Stack key={heading} spacing={0.8} sx={{ alignItems: 'flex-start' }}>
              <Typography variant="subtitle2" component="p" sx={{ mb: 0.4, color: '#93C5FD', fontWeight: 750 }}>
                {heading}
              </Typography>
              {links.map(([label, onClick]) => (
                <Button
                  key={label}
                  color="inherit"
                  onClick={onClick}
                  sx={{
                    minHeight: 36,
                    px: 1.4,
                    color: '#D7D9E4',
                    '&:hover': { bgcolor: '#ffffff12', color: 'white' },
                  }}
                >
                  {label}
                </Button>
              ))}
            </Stack>
          ))}
          <Stack spacing={0.8} sx={{ alignItems: 'flex-start' }}>
            <Typography variant="subtitle2" component="p" sx={{ mb: 0.4, color: '#93C5FD', fontWeight: 750 }}>
              Tu cuenta
            </Typography>
            <Typography variant="body2" sx={{ maxWidth: 220, color: '#D7D9E4', lineHeight: 1.7 }}>
              {user
                ? 'Continúa donde dejaste tu aprendizaje.'
                : 'Ingresa para continuar tu experiencia de aprendizaje.'}
            </Typography>
          </Stack>
        </Box>
        <Divider sx={{ my: { xs: 3, md: 4 }, borderColor: '#ffffff25' }} />
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' } }}
        >
          <Typography variant="caption" sx={{ color: '#B8BBCB' }}>
            © 2026 Cursify · Plataforma de aprendizaje
          </Typography>
          <Typography variant="caption" sx={{ color: '#B8BBCB' }}>
            Diseño modular en React y Material UI.
          </Typography>
        </Stack>
      </PageContainer>
    </Box>
  )
}

export default Footer
