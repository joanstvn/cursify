import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import DownloadOutlined from '@mui/icons-material/DownloadOutlined'
import WorkspacePremium from '@mui/icons-material/WorkspacePremium'

export function StudentCertificates() {
  const certificates = [
    { title: 'SQL y Bases de Datos', date: 'Emitido en Nov 2026', code: 'CURS-SQL-8492' },
    { title: 'Fundamentos de Programación Web', date: 'Emitido en Oct 2026', code: 'CURS-WEB-3914' },
    { title: 'Diseño UX/UI Inicial', date: 'Emitido en Sep 2026', code: 'CURS-UX-7201' },
  ]

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={800}>
          Mis Certificados
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          Acreditaciones obtenidas al culminar tus rutas de aprendizaje en Cursify.
        </Typography>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2.5 }}>
        {certificates.map((cert) => (
          <Card
            key={cert.title}
            sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Avatar
                variant="rounded"
                sx={{ bgcolor: '#F0EEFF', color: 'primary.main', width: 48, height: 48, mb: 1.5 }}
              >
                <WorkspacePremium />
              </Avatar>
              <Typography variant="h6" fontWeight={700}>
                {cert.title}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                {cert.date}
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: 'primary.main', fontWeight: 650, display: 'block', mt: 0.2 }}
              >
                Código: {cert.code}
              </Typography>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<DownloadOutlined />}
                size="small"
                sx={{ mt: 2 }}
                onClick={() => window.alert(`Descargando certificado ${cert.code}`)}
              >
                Descargar PDF
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  )
}

export default StudentCertificates
