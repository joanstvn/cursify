import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import AccessTime from '@mui/icons-material/AccessTime'
import Star from '@mui/icons-material/Star'
import { formatPrice } from '../../../shared/utils/formatters'

export function CourseCard({ course, onOpen, headingComponent = 'h3' }) {
  const CoverIcon = course.cover.icon

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'transform .18s ease, box-shadow .18s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 16px 36px rgba(32,36,58,.12)',
        },
      }}
    >
      <CardActionArea
        onClick={() => onOpen(course)}
        sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <Box
          sx={{
            position: 'relative',
            height: { xs: 170, md: 185 },
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
            background: course.cover.gradient,
          }}
        >
          {course.cover.image ? (
            <Box
              component="img"
              src={course.cover.image}
              alt={course.title}
              loading="lazy"
              decoding="async"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          ) : (
            <>
              <Box
                sx={{
                  position: 'absolute',
                  width: 170,
                  height: 170,
                  border: '1px solid #ffffff55',
                  borderRadius: '50%',
                }}
              />
              <CoverIcon sx={{ fontSize: 66, color: 'white', filter: 'drop-shadow(0 5px 12px #0003)' }} />
            </>
          )}
          <Chip
            size="small"
            label={course.category}
            sx={{ position: 'absolute', top: 12, left: 12, bgcolor: '#ffffffed', fontWeight: 600 }}
          />
          {course.badge && (
            <Chip
              size="small"
              label={course.badge}
              sx={{ position: 'absolute', right: 12, bottom: 12, bgcolor: '#ffffffed', fontWeight: 600 }}
            />
          )}
        </Box>
        <CardContent sx={{ p: 2.2, flex: 1, width: '100%' }}>
          <Typography variant="h6" component={headingComponent} sx={{ minHeight: 48, fontWeight: 700 }}>
            {course.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {course.instructor.name}
          </Typography>
          <Stack direction="row" spacing={0.8} sx={{ mt: 1.5, alignItems: 'center', flexWrap: 'wrap' }}>
            <Chip size="small" variant="outlined" label={course.level} />
            <Chip size="small" variant="outlined" icon={<AccessTime />} label={course.duration} />
          </Stack>
          <Divider sx={{ my: 1.5 }} />
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
              <Star sx={{ fontSize: 17, color: '#E4A72C' }} />
              <Typography variant="body2" fontWeight={700}>
                {course.rating}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                ({course.reviews})
              </Typography>
            </Stack>
            <Typography variant="h6" component="span" color="primary.main" fontWeight={750}>
              {formatPrice(course.price)}
            </Typography>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

export default CourseCard
