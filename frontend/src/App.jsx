import { Suspense, lazy, useState } from 'react'
import Box from '@mui/material/Box'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

import { theme } from './shared/theme/theme'
import { useAuth } from './shared/hooks/useAuth'
import { courses } from './shared/data/catalog'

import Navbar from './shared/components/Navbar'
import HomePage from './features/landing/HomePage'

const CoursesPage = lazy(() => import('./features/catalog/CoursesPage'))
const CourseDetail = lazy(() => import('./features/catalog/CourseDetail'))
const LessonPage = lazy(() => import('./features/catalog/LessonPage'))
const AuthScreen = lazy(() => import('./features/auth/AuthScreen'))
const DashboardPage = lazy(() => import('./features/dashboard/DashboardPage'))

export function App() {
  const [view, setView] = useState('home')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('todos')
  const [selectedCourse, setSelectedCourse] = useState(courses[0])
  const { user, isAdmin } = useAuth()

  const openCourse = (course) => {
    setSelectedCourse(course)
    setView('detail')
  }

  const enroll = () => {
    if (!user) {
      setView('login')
      return
    }
    setView('lesson')
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Suspense fallback={null}>
        {['login', 'register', 'recover'].includes(view) ? (
          <AuthScreen key={view} mode={view} setView={setView} />
        ) : (
          <>
            <Navbar view={view} setView={setView} />
            <Box component="main">
              {view === 'home' && (
                <HomePage setView={setView} setCategory={setCategory} openCourse={openCourse} />
              )}
              {view === 'courses' && (
                <CoursesPage
                  query={query}
                  setQuery={setQuery}
                  category={category}
                  setCategory={setCategory}
                  openCourse={openCourse}
                  setView={setView}
                />
              )}
              {view === 'detail' && (
                <CourseDetail course={selectedCourse} setView={setView} enroll={enroll} />
              )}
              {view === 'lesson' && <LessonPage course={selectedCourse} setView={setView} />}
              {(view === 'student' || view === 'admin') && (
                <DashboardPage
                  role={isAdmin ? 'admin' : 'student'}
                  setView={setView}
                  openCourse={openCourse}
                />
              )}
            </Box>
          </>
        )}
      </Suspense>
    </ThemeProvider>
  )
}

export default App
