import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import { adminSettingsSections } from '../../data/adminData'

export function AdminSettings() {
  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={800}>
          Configuración
        </Typography>
        <Typography color="text.secondary">
          Parámetros generales, seguridad y apariencia de la plataforma.
        </Typography>
      </Box>

      {/* Barra de estado rápida */}
      <Paper
        sx={{
          p: 2.5,
          mb: 3,
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
          alignItems: { sm: 'center' },
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle2" fontWeight={700}>
            Estado del sistema
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Última verificación: hace 2 minutos
          </Typography>
        </Box>
        {[
          { label: 'API Rest', ok: true },
          { label: 'PostgreSQL (Neon)', ok: true },
          { label: 'Almacenamiento CDN', ok: true },
          { label: 'Servicio de Email', ok: true },
        ].map((item) => (
          <Stack key={item.label} direction="row" spacing={0.6} sx={{ alignItems: 'center' }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: item.ok ? '#10B981' : '#EF4444',
              }}
            />
            <Typography
              variant="caption"
              fontWeight={600}
              color={item.ok ? 'success.main' : 'error.main'}
            >
              {item.label}
            </Typography>
          </Stack>
        ))}
      </Paper>

      {/* Secciones de configuración */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'repeat(2,1fr)' },
          gap: 2.5,
        }}
      >
        {adminSettingsSections.map((s) => (
          <Card
            key={s.title}
            sx={{
              borderRadius: 3,
              boxShadow: 'none',
              border: '1px solid',
              borderColor: 'divider',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ height: 4, bgcolor: s.color }} />
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" spacing={1.5} sx={{ mb: 2, alignItems: 'center' }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: s.color + '18',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <s.icon sx={{ color: s.color, fontSize: 24 }} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography fontWeight={800}>{s.title}</Typography>
                    <Chip
                      size="small"
                      label={s.status}
                      sx={{
                        bgcolor: s.color + '15',
                        color: s.color,
                        fontWeight: 700,
                        fontSize: '0.68rem',
                        height: 22,
                      }}
                    />
                  </Stack>
                  <Typography variant="caption" color="text.secondary">
                    {s.desc}
                  </Typography>
                </Box>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <Stack spacing={1.5}>
                {s.fields.map((f) => (
                  <TextField
                    key={f.label}
                    label={f.label}
                    defaultValue={f.value}
                    type={f.type}
                    size="small"
                    fullWidth
                  />
                ))}
              </Stack>
              <Button
                variant="outlined"
                size="small"
                sx={{ mt: 2 }}
                onClick={() => window.alert(`Configuración de ${s.title} guardada`)}
              >
                Guardar cambios
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Zona de peligro */}
      <Paper
        sx={{
          mt: 3,
          p: 3,
          borderRadius: 3,
          bgcolor: '#FFF1F2',
          border: '1px solid',
          borderColor: '#FECDD3',
        }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' } }}
        >
          <Box>
            <Typography variant="h6" fontWeight={700} color="error.main">
              Zona de mantenimiento avanzado
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.4 }}>
              Acciones operativas del sistema. Procede solo bajo autorización.
            </Typography>
          </Box>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={() => window.alert('Caché limpiado')}
            >
              Limpiar caché
            </Button>
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={() => window.alert('Exportando base de datos')}
            >
              Exportar BD
            </Button>
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={() => window.alert('Acción de restablecimiento')}
            >
              Restablecer plataforma
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  )
}

export default AdminSettings
