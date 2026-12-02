import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Paper from '@mui/material/Paper'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import Typography from '@mui/material/Typography'

import ArrowBack from '@mui/icons-material/ArrowBack'
import AutoStories from '@mui/icons-material/AutoStories'
import DashboardIcon from '@mui/icons-material/Dashboard'
import Groups from '@mui/icons-material/Groups'
import MenuBook from '@mui/icons-material/MenuBook'
import SettingsOutlined from '@mui/icons-material/SettingsOutlined'
import WorkspacePremium from '@mui/icons-material/WorkspacePremium'

import StudentOverview from './components/student/StudentOverview'
import StudentCourses from './components/student/StudentCourses'
import StudentCertificates from './components/student/StudentCertificates'
import AdminOverview from './components/admin/AdminOverview'
import AdminUsers from './components/admin/AdminUsers'
import AdminCourses from './components/admin/AdminCourses'
import AdminCategories from './components/admin/AdminCategories'
import AdminSettings from './components/admin/AdminSettings'
import { useAuth } from '../../shared/hooks/useAuth'

export function DashboardPage({ role, setView, openCourse }) {
  const { user } = useAuth()
  const admin = role === 'admin'
  const [section, setSection] = useState('Resumen')

  const navItems = admin
    ? [
        ['Resumen', DashboardIcon],
        ['Usuarios', Groups],
        ['Cursos', MenuBook],
        ['Categorías', AutoStories],
        ['Configuración', SettingsOutlined],
      ]
    : [
        ['Resumen', DashboardIcon],
        ['Mis cursos', MenuBook],
        ['Certificados', WorkspacePremium],
      ]

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 72px)',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '260px minmax(0,1fr)' },
      }}
    >
      {/* Sidebar Desktop */}
      <Paper
        square
        elevation={0}
        component="aside"
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          borderRight: '1px solid',
          borderColor: 'divider',
          px: 2,
          py: 3,
          bgcolor: '#fff',
        }}
      >
        <Box sx={{ px: 1.5, mb: 1 }}>
          <Typography variant="overline" color="text.secondary" fontWeight={700}>
            {admin ? 'ADMINISTRACIÓN' : 'MI APRENDIZAJE'}
          </Typography>
        </Box>
        <List sx={{ flex: 1 }}>
          {navItems.map(([item, Icon]) => (
            <ListItemButton
              key={item}
              selected={section === item}
              onClick={() => setSection(item)}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                '&.Mui-selected': { bgcolor: '#F0EEFF', color: 'primary.dark' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item}
                slotProps={{
                  primary: {
                    fontWeight: section === item ? 700 : 550,
                    fontSize: '0.9rem',
                  },
                }}
              />
            </ListItemButton>
          ))}
        </List>
        <Divider sx={{ my: 2 }} />
        {admin && (
          <Box sx={{ px: 1, mb: 1.5 }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              ADMINISTRADOR
            </Typography>
            <Typography variant="body2" fontWeight={700} noWrap>
              {user?.name || 'Camila Torres'}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {user?.email || 'admin@cursify.com'}
            </Typography>
          </Box>
        )}
        <Button fullWidth startIcon={<ArrowBack />} onClick={() => setView('home')}>
          Volver a Cursify
        </Button>
      </Paper>

      {/* Contenido principal */}
      <Box sx={{ minWidth: 0, p: { xs: 2, sm: 3, lg: 4 }, bgcolor: '#F8F9FC', overflowY: 'auto' }}>
        {/* Nav móvil */}
        <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 2 }}>
          <Tabs
            value={Math.max(
              navItems.findIndex(([item]) => item === section),
              0,
            )}
            variant="scrollable"
            scrollButtons="auto"
            onChange={(_e, i) => setSection(navItems[i][0])}
          >
            {navItems.map(([item]) => (
              <Tab key={item} label={item} />
            ))}
          </Tabs>
        </Box>

        {/* Vistas Estudiante */}
        {!admin && section === 'Resumen' && (
          <StudentOverview
            user={user}
            setSection={setSection}
            setView={setView}
            openCourse={openCourse}
          />
        )}
        {!admin && section === 'Mis cursos' && (
          <StudentCourses setView={setView} openCourse={openCourse} />
        )}
        {!admin && section === 'Certificados' && <StudentCertificates />}

        {/* Vistas Administrador */}
        {admin && section === 'Resumen' && (
          <AdminOverview setSection={setSection} setView={setView} />
        )}
        {admin && section === 'Usuarios' && <AdminUsers />}
        {admin && section === 'Cursos' && <AdminCourses />}
        {admin && section === 'Categorías' && <AdminCategories />}
        {admin && section === 'Configuración' && <AdminSettings />}
      </Box>
    </Box>
  )
}

export default DashboardPage
