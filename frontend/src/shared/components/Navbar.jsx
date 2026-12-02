import { useState } from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import { alpha } from '@mui/material/styles'
import Close from '@mui/icons-material/Close'
import DashboardIcon from '@mui/icons-material/Dashboard'
import Logout from '@mui/icons-material/Logout'
import MenuIcon from '@mui/icons-material/Menu'
import Brand from './Brand'
import { useAuth } from '../hooks/useAuth'

export function Navbar({ view, setView }) {
  const { user, isAdmin, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const go = (next) => {
    setView(next)
    setMobileOpen(false)
  }

  const isNavActive = (item) =>
    (item === 'home' && view === 'home') ||
    (item === 'courses' && ['courses', 'detail', 'lesson'].includes(view))

  return (
    <>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: alpha('#fff', 0.94),
          backdropFilter: 'blur(14px)',
        }}
      >
        <Toolbar
          sx={{
            minHeight: '72px !important',
            px: { xs: 2, sm: 3, lg: 5, xl: 7 },
            position: 'relative',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Box>
            <Brand onClick={() => go('home')} />
          </Box>

          <Stack
            component="nav"
            aria-label="Navegación principal"
            direction="row"
            spacing={0.5}
            sx={{
              position: { sm: 'absolute' },
              left: { sm: '50%' },
              transform: { sm: 'translateX(-50%)' },
              display: { xs: 'none', sm: 'flex' },
            }}
          >
            {['home', 'courses'].map((item) => (
              <Button
                key={item}
                color={isNavActive(item) ? 'primary' : 'inherit'}
                onClick={() => go(item)}
                sx={{
                  px: 2.2,
                  borderRadius: 999,
                  fontWeight: isNavActive(item) ? 750 : 600,
                  bgcolor: isNavActive(item) ? 'primary.light' : 'transparent',
                }}
              >
                {item === 'home' ? 'Inicio' : 'Cursos'}
              </Button>
            ))}
          </Stack>

          <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end', alignItems: 'center' }}>
            {user ? (
              <>
                <Button
                  variant="contained"
                  startIcon={<DashboardIcon />}
                  onClick={() => go(isAdmin ? 'admin' : 'student')}
                >
                  Panel
                </Button>
                <IconButton
                  aria-label="Cerrar sesión"
                  title="Cerrar sesión"
                  onClick={() => {
                    logout()
                    go('home')
                  }}
                  sx={{ display: { xs: 'none', sm: 'inline-flex', md: 'none' } }}
                >
                  <Logout />
                </IconButton>
                <Button
                  color="inherit"
                  startIcon={<Logout />}
                  onClick={() => {
                    logout()
                    go('home')
                  }}
                  sx={{
                    display: { xs: 'none', md: 'inline-flex' },
                    color: 'text.secondary',
                  }}
                >
                  Cerrar sesión
                </Button>
              </>
            ) : (
              <Button
                variant="contained"
                onClick={() => go('login')}
                sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              >
                Iniciar sesión
              </Button>
            )}

            <IconButton
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setMobileOpen(!mobileOpen)}
              sx={{ display: { xs: 'inline-flex', sm: 'none' } }}
            >
              {mobileOpen ? <Close /> : <MenuIcon />}
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="top"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: {
            sx: {
              top: '72px !important',
              p: 2,
              borderRadius: '0 0 16px 16px',
            },
          },
        }}
      >
        <Stack spacing={1}>
          <Button
            fullWidth
            color={isNavActive('home') ? 'primary' : 'inherit'}
            onClick={() => go('home')}
          >
            Inicio
          </Button>
          <Button
            fullWidth
            color={isNavActive('courses') ? 'primary' : 'inherit'}
            onClick={() => go('courses')}
          >
            Cursos
          </Button>
          {user ? (
            <>
              <Button
                fullWidth
                startIcon={<DashboardIcon />}
                onClick={() => go(isAdmin ? 'admin' : 'student')}
              >
                Panel
              </Button>
              <Button
                fullWidth
                startIcon={<Logout />}
                onClick={() => {
                  logout()
                  go('home')
                }}
              >
                Cerrar sesión
              </Button>
            </>
          ) : (
            <Button fullWidth variant="contained" onClick={() => go('login')}>
              Iniciar sesión
            </Button>
          )}
        </Stack>
      </Drawer>
    </>
  )
}

export default Navbar
