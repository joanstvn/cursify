import { useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Checkbox from '@mui/material/Checkbox'
import CircularProgress from '@mui/material/CircularProgress'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import LinearProgress from '@mui/material/LinearProgress'
import Stack from '@mui/material/Stack'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import ArrowBack from '@mui/icons-material/ArrowBack'
import Email from '@mui/icons-material/Email'
import Lock from '@mui/icons-material/Lock'
import Person from '@mui/icons-material/Person'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'

import Brand from '../../shared/components/Brand'
import { useAuth } from '../../shared/hooks/useAuth'

export function AuthScreen({ mode, setView }) {
  const { login, register, requestPasswordReset } = useAuth()
  const tab = mode === 'register' ? 1 : 0
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', terms: false })

  const update = (key) => (event) =>
    setForm((previous) => ({
      ...previous,
      [key]: key === 'terms' ? event.target.checked : event.target.value,
    }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Escribe un correo electrónico válido.')
      return
    }

    if (mode === 'recover') {
      setLoading(true)
      try {
        await requestPasswordReset(form.email)
        setSuccess('Si existe una cuenta asociada, recibirás instrucciones para recuperar el acceso.')
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setLoading(false)
      }
      return
    }

    if (form.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.')
      return
    }

    if (tab === 1 && !form.name.trim()) {
      setError('Escribe tu nombre completo.')
      return
    }

    if (tab === 1 && form.password !== form.confirm) {
      setError('Las contraseñas no coinciden.')
      return
    }

    if (tab === 1 && !form.terms) {
      setError('Acepta los términos para crear tu cuenta.')
      return
    }

    setLoading(true)
    try {
      const authenticatedUser =
        tab === 1
          ? await register({ name: form.name, email: form.email, password: form.password })
          : await login({ email: form.email, password: form.password })

      setView(authenticatedUser.role === 'admin' ? 'admin' : 'student')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        p: { xs: 1, md: 1.5 },
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        gap: 1.5,
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', px: { xs: 2, sm: 5, lg: 8 }, py: 2.5 }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Brand onClick={() => setView('home')} />
          <Button startIcon={<ArrowBack />} onClick={() => setView('home')}>
            Volver
          </Button>
        </Stack>

        <Box sx={{ width: '100%', maxWidth: 460, mx: 'auto', my: 'auto', py: 4 }}>
          <Typography variant="h3" component="h1" align="center" fontWeight={800}>
            {mode === 'recover'
              ? 'Recupera tu acceso'
              : tab === 0
              ? 'Qué bueno verte'
              : 'Únete a Cursify'}
          </Typography>
          <Typography align="center" color="text.secondary" sx={{ mt: 1, mb: 3 }}>
            {mode === 'recover'
              ? 'Te ayudaremos a volver a tu espacio de aprendizaje.'
              : 'Un buen momento para aprender algo nuevo.'}
          </Typography>

          {mode !== 'recover' && (
            <Tabs
              value={tab}
              onChange={(_event, value) => setView(value === 0 ? 'login' : 'register')}
              variant="fullWidth"
              sx={{
                mb: 2.5,
                bgcolor: '#ECEAFF',
                p: 0.5,
                borderRadius: 2,
                minHeight: 48,
                '& .MuiTabs-indicator': { height: '100%', borderRadius: 1.5, zIndex: 0 },
                '& .MuiTab-root': { zIndex: 1, minHeight: 44, fontWeight: 700 },
                '& .MuiTab-root.Mui-selected': { color: '#fff' },
              }}
            >
              <Tab label="Iniciar sesión" />
              <Tab label="Registrarse" />
            </Tabs>
          )}

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {success}
            </Alert>
          )}

          <Stack component="form" spacing={1.7} onSubmit={submit} noValidate>
            {mode !== 'recover' && tab === 1 && (
              <TextField
                label="Nombre completo"
                autoComplete="name"
                value={form.name}
                onChange={update('name')}
                required
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
            <TextField
              label="Correo electrónico"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={update('email')}
              required
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
            />
            {mode !== 'recover' && (
              <>
                <TextField
                  label="Contraseña"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={tab === 0 ? 'current-password' : 'new-password'}
                  value={form.password}
                  onChange={update('password')}
                  required
                  slotProps={{
                    htmlInput: { minLength: 8 },
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock fontSize="small" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
                {tab === 1 && (
                  <>
                    <TextField
                      label="Confirmar contraseña"
                      type={showPassword ? 'text' : 'password'}
                      value={form.confirm}
                      onChange={update('confirm')}
                      required
                    />
                    <FormControlLabel
                      control={<Checkbox checked={form.terms} onChange={update('terms')} />}
                      label={
                        <Typography variant="body2">
                          Acepto los términos y la política de privacidad
                        </Typography>
                      }
                    />
                  </>
                )}
              </>
            )}
            {mode === 'login' && tab === 0 && (
              <Button size="small" sx={{ alignSelf: 'end', minHeight: 30 }} onClick={() => setView('recover')}>
                ¿Olvidaste tu contraseña?
              </Button>
            )}
            <Button
              variant="contained"
              type="submit"
              size="large"
              disabled={loading}
              sx={{ minHeight: 48, fontWeight: 700 }}
            >
              {loading ? (
                <CircularProgress size={23} color="inherit" />
              ) : mode === 'recover' ? (
                'Enviar instrucciones'
              ) : tab === 0 ? (
                'Iniciar sesión'
              ) : (
                'Crear cuenta'
              )}
            </Button>
          </Stack>

          {mode === 'recover' && (
            <Button fullWidth sx={{ mt: 1.5 }} onClick={() => setView('login')}>
              Volver a iniciar sesión
            </Button>
          )}
        </Box>
        <Typography variant="caption" align="center" color="text.secondary">
          Al continuar aceptas los términos de servicio y la política de privacidad.
        </Typography>
      </Box>

      <Box
        sx={{
          display: { xs: 'none', md: 'grid' },
          placeItems: 'center',
          borderRadius: 4,
          bgcolor: '#20243A',
          p: 5,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            width: 650,
            height: 650,
            borderRadius: '50%',
            border: '1px solid #ffffff20',
            right: '-20%',
            top: '-25%',
          }}
        />
        <Box sx={{ position: 'relative', maxWidth: 600, color: 'white' }}>
          <Typography variant="h2" sx={{ fontSize: { md: '3rem', lg: '4rem' } }}>
            Una idea nueva puede cambiar tu camino.
          </Typography>
          <Typography sx={{ mt: 2, color: '#D2D5E0', lineHeight: 1.8 }}>
            Encuentra herramientas, práctica y conocimiento en una comunidad que aprende todos los días.
          </Typography>
          <Card sx={{ mt: 4, maxWidth: 360, borderRadius: 3, transform: 'rotate(-2deg)' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="overline" color="primary.main" fontWeight={700}>
                CURSIFY RECOMIENDA
              </Typography>
              <Typography variant="h5" component="h3" sx={{ mt: 0.7, fontWeight: 700 }}>
                Desarrollo Web Full Stack
              </Typography>
              <LinearProgress variant="determinate" value={68} sx={{ mt: 2, height: 7, borderRadius: 5 }} />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.8, display: 'block' }}>
                Un paso a la vez hacia tu meta profesional.
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  )
}

export default AuthScreen
