import { useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import Close from '@mui/icons-material/Close'
import Search from '@mui/icons-material/Search'

import PageContainer from '../../shared/components/PageContainer'
import SectionTitle from '../../shared/components/SectionTitle'
import Footer from '../../shared/components/Footer'
import CourseCard from './components/CourseCard'
import { categories, courses } from '../../shared/data/catalog'

export function CoursesPage({ query, setQuery, category, setCategory, openCourse, setView }) {
  const [level, setLevel] = useState('todos')
  const [sort, setSort] = useState('featured')

  const hasActiveFilters = query.trim() !== '' || category !== 'todos' || level !== 'todos'

  const resetFilters = () => {
    setQuery('')
    setCategory('todos')
    setLevel('todos')
    setSort('featured')
  }

  const filtered = useMemo(() => {
    const clean = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    const q = clean(query)

    const result = courses.filter((course) => {
      const matchCategory = category === 'todos' || course.categoryValue === category
      const matchLevel = level === 'todos' || course.level === level
      const matchQuery =
        !q ||
        clean(`${course.title} ${course.category} ${course.level} ${course.instructor.name}`).includes(q)
      return matchCategory && matchLevel && matchQuery
    })

    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price)
    if (sort === 'rating') result.sort((a, b) => b.rating - a.rating)
    if (sort === 'title') result.sort((a, b) => a.title.localeCompare(b.title))

    return result
  }, [category, level, query, sort])

  return (
    <>
      <PageContainer sx={{ py: { xs: 4, md: 6 } }}>
        <SectionTitle
          component="h1"
          eyebrow="CATÁLOGO DE APRENDIZAJE"
          title="Encuentra tu próximo curso"
          subtitle="Explora cursos prácticos para aprender a tu propio ritmo."
        />

        <Paper sx={{ mt: 3, p: { xs: 2, sm: 2.5 }, borderRadius: 3 }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} sx={{ alignItems: 'center' }}>
            <TextField
              fullWidth
              placeholder="Buscar por curso, tema o instructor..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: query ? (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setQuery('')} aria-label="Limpiar búsqueda">
                        <Close fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                },
              }}
            />
            <TextField
              select
              label="Ordenar por"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              sx={{ minWidth: { xs: '100%', md: 210 } }}
            >
              <MenuItem value="featured">Recomendados</MenuItem>
              <MenuItem value="rating">Mejor valorados</MenuItem>
              <MenuItem value="price-asc">Precio: menor a mayor</MenuItem>
              <MenuItem value="price-desc">Precio: mayor a menor</MenuItem>
              <MenuItem value="title">Nombre</MenuItem>
            </TextField>
          </Stack>

          <Box sx={{ mt: 2 }}>
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
              {categories.map(({ label, value, icon: CatIcon }) => {
                const isSelected = category === value
                return (
                  <Chip
                    key={value}
                    icon={<CatIcon sx={{ fontSize: '1.1rem !important' }} />}
                    label={label}
                    clickable
                    onClick={() => setCategory(value)}
                    color={isSelected ? 'primary' : 'default'}
                    variant={isSelected ? 'filled' : 'outlined'}
                    sx={{
                      fontWeight: isSelected ? 700 : 500,
                      px: 0.5,
                      py: 2.2,
                      borderRadius: 999,
                      transition: 'all 0.15s ease',
                      bgcolor: isSelected ? 'primary.main' : '#F7F8FC',
                      borderColor: isSelected ? 'primary.main' : 'divider',
                      '&:hover': {
                        bgcolor: isSelected ? 'primary.dark' : 'primary.light',
                        color: isSelected ? 'white' : 'primary.dark',
                      },
                    }}
                  />
                )
              })}
            </Stack>
          </Box>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            sx={{
              mt: 2.5,
              pt: 2,
              borderTop: '1px solid',
              borderColor: 'divider',
              justifyContent: 'space-between',
              alignItems: { sm: 'center' },
            }}
          >
            <Stack direction="row" spacing={0.8} sx={{ alignItems: 'center', flexWrap: 'wrap', gap: 0.8 }}>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mr: 0.5 }}>
                Nivel:
              </Typography>
              {['todos', 'Principiante', 'Intermedio', 'Avanzado'].map((lvl) => {
                const isSelected = level === lvl
                return (
                  <Chip
                    key={lvl}
                    label={lvl === 'todos' ? 'Todos' : lvl}
                    size="small"
                    clickable
                    onClick={() => setLevel(lvl)}
                    color={isSelected ? 'primary' : 'default'}
                    variant={isSelected ? 'filled' : 'outlined'}
                    sx={{
                      borderRadius: 999,
                      fontWeight: isSelected ? 700 : 500,
                      bgcolor: isSelected ? 'primary.main' : 'transparent',
                    }}
                  />
                )
              })}
            </Stack>

            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary" fontWeight={600}>
                {filtered.length} {filtered.length === 1 ? 'curso encontrado' : 'cursos encontrados'}
              </Typography>
              {hasActiveFilters && (
                <Button size="small" onClick={resetFilters} sx={{ minHeight: 30, py: 0.2 }}>
                  Restablecer
                </Button>
              )}
            </Stack>
          </Stack>
        </Paper>

        {filtered.length ? (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2,1fr)',
                lg: 'repeat(3,1fr)',
                xl: 'repeat(4,1fr)',
              },
              gap: 2,
              mt: 3,
            }}
          >
            {filtered.map((course) => (
              <CourseCard key={course.id} course={course} onOpen={openCourse} />
            ))}
          </Box>
        ) : (
          <Paper sx={{ mt: 3, py: 8, px: 2, textAlign: 'center', borderRadius: 3 }}>
            <Search sx={{ fontSize: 46, color: 'text.secondary' }} />
            <Typography variant="h5" sx={{ mt: 1, fontWeight: 700 }}>
              No encontramos cursos
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              Prueba con otro término de búsqueda o cambia los filtros seleccionados.
            </Typography>
            <Button variant="contained" sx={{ mt: 2 }} onClick={resetFilters}>
              Limpiar filtros
            </Button>
          </Paper>
        )}
      </PageContainer>
      <Footer setView={setView} />
    </>
  )
}

export default CoursesPage
