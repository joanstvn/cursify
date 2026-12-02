import BusinessCenter from '@mui/icons-material/BusinessCenter'
import Campaign from '@mui/icons-material/Campaign'
import Code from '@mui/icons-material/Code'
import Language from '@mui/icons-material/Language'
import Notifications from '@mui/icons-material/Notifications'
import PaletteOutlined from '@mui/icons-material/PaletteOutlined'
import QueryStats from '@mui/icons-material/QueryStats'
import Shield from '@mui/icons-material/Shield'
import StorageOutlined from '@mui/icons-material/StorageOutlined'
import { courses as catalogCourses } from '../../../shared/data/catalog'

const courseImageByTitle = Object.fromEntries(catalogCourses.map((c) => [c.title, c.cover.image]))

export const ADMIN_USERS = [
  { id: 1, name: 'María González', email: 'estudiante@cursify.com', role: 'student', status: 'Activo', joined: '12 ago 2026', initials: 'MG', color: '#0284C7', courses: 4, lastActive: 'Hoy' },
  { id: 2, name: 'Sofía Mendoza', email: 'sofia.mendoza@mail.com', role: 'student', status: 'Activo', joined: 'Hoy', initials: 'SM', color: '#DB2777', courses: 1, lastActive: 'Hoy' },
  { id: 3, name: 'Juan Esteban Ríos', email: 'juan.rios@mail.com', role: 'student', status: 'Activo', joined: 'Hoy', initials: 'JR', color: '#4F46E5', courses: 2, lastActive: 'Hoy' },
  { id: 4, name: 'Paula Cárdenas', email: 'paula.cardenas@mail.com', role: 'student', status: 'Activo', joined: 'Ayer', initials: 'PC', color: '#F59E0B', courses: 3, lastActive: 'Ayer' },
  { id: 5, name: 'Miguel Torres', email: 'miguel.torres@mail.com', role: 'student', status: 'Inactivo', joined: 'Ayer', initials: 'MT', color: '#7C3AED', courses: 1, lastActive: 'Hace 5 días' },
  { id: 6, name: 'Isabella Gómez', email: 'isabella.gomez@mail.com', role: 'student', status: 'Graduado', joined: '05 sep 2026', initials: 'IG', color: '#0EA5E9', courses: 6, lastActive: '2 nov 2026' },
  { id: 7, name: 'Tomás Herrera', email: 'tomas.herrera@mail.com', role: 'student', status: 'Inactivo', joined: '22 nov 2026', initials: 'TH', color: '#2563EB', courses: 1, lastActive: 'Hace 8 días' },
  { id: 8, name: 'Camila Torres', email: 'admin@cursify.com', role: 'admin', status: 'Activo', joined: '01 ene 2026', initials: 'CT', color: '#4F46E5', courses: 0, lastActive: 'Hoy' },
]

export const ADMIN_COURSES = [
  { id: 'full-stack', title: 'Desarrollo Web Full Stack', category: 'Desarrollo', students: 845, status: 'Publicado', price: '$89.99', rating: 4.9, icon: Code, color: '#4F46E5', revenue: '$12.480', lessons: 128, duration: '42h' },
  { id: 'data-science', title: 'Data Science con Python', category: 'Datos', students: 712, status: 'Publicado', price: '$79.99', rating: 4.9, icon: QueryStats, color: '#0284C7', revenue: '$10.260', lessons: 112, duration: '36h' },
  { id: 'product-design', title: 'UX/UI Design de Producto', category: 'Diseño', students: 634, status: 'Publicado', price: '$69.99', rating: 4.8, icon: PaletteOutlined, color: '#DB2777', revenue: '$8.940', lessons: 94, duration: '28h' },
  { id: 'react-adv', title: 'React Avanzado: Arquitectura', category: 'Desarrollo', students: 312, status: 'En revisión', price: '$74.99', rating: 4.9, icon: Code, color: '#1D4ED8', revenue: '$0', lessons: 86, duration: '30h' },
  { id: 'marketing', title: 'Marketing Digital 360', category: 'Marketing', students: 521, status: 'Publicado', price: '$59.99', rating: 4.7, icon: Campaign, color: '#EA580C', revenue: '$7.180', lessons: 78, duration: '24h' },
  { id: 'finance', title: 'Finanzas para Emprendedores', category: 'Negocios', students: 0, status: 'Borrador', price: '$54.99', rating: 0, icon: BusinessCenter, color: '#1D4ED8', revenue: '$0', lessons: 60, duration: '20h' },
  { id: 'sql', title: 'SQL y Bases de Datos', category: 'Datos', students: 486, status: 'Publicado', price: '$49.99', rating: 4.8, icon: StorageOutlined, color: '#334155', revenue: '$5.820', lessons: 72, duration: '22h' },
  { id: 'english', title: 'Inglés para Tecnología', category: 'Idiomas', students: 0, status: 'Borrador', price: '$64.99', rating: 0, icon: Language, color: '#B45309', revenue: '$0', lessons: 55, duration: '18h' },
].map((course) => ({ ...course, image: courseImageByTitle[course.title] }))

export const ADMIN_CATEGORIES = [
  { id: 1, name: 'Desarrollo', value: 'desarrollo', courses: 28, students: 3240, icon: Code, color: '#4F46E5', desc: 'Programación, frameworks y arquitectura de software.', growth: '+14%' },
  { id: 2, name: 'Diseño', value: 'diseno', courses: 14, students: 1870, icon: PaletteOutlined, color: '#DB2777', desc: 'UX/UI, diseño gráfico y producto digital.', growth: '+9%' },
  { id: 3, name: 'Datos', value: 'datos', courses: 19, students: 2410, icon: QueryStats, color: '#0284C7', desc: 'Ciencia de datos, SQL, Machine Learning y analítica.', growth: '+21%' },
  { id: 4, name: 'Marketing', value: 'marketing', courses: 11, students: 1560, icon: Campaign, color: '#EA580C', desc: 'Marketing digital, SEO, redes sociales y embudos.', growth: '+6%' },
  { id: 5, name: 'Negocios', value: 'negocios', courses: 9, students: 980, icon: BusinessCenter, color: '#1D4ED8', desc: 'Emprendimiento, finanzas y liderazgo.', growth: '+3%' },
  { id: 6, name: 'Idiomas', value: 'idiomas', courses: 7, students: 740, icon: Language, color: '#B45309', desc: 'Inglés técnico, comunicación y escritura profesional.', growth: '+11%' },
]

export const statusColor = (s) =>
  s === 'Publicado' || s === 'Activo' || s === 'Graduado'
    ? 'success'
    : s === 'En revisión'
    ? 'warning'
    : 'default'

export const roleColor = (r) => (r === 'admin' ? '#4F46E5' : '#0284C7')

export const recentEnrollments = [
  { name: 'Sofía Mendoza', course: 'Desarrollo Web Full Stack', time: 'Hace 8 min', amount: '$89.99', initials: 'SM', color: '#DB2777' },
  { name: 'Juan Esteban Ríos', course: 'Data Science con Python', time: 'Hace 1 h', amount: '$79.99', initials: 'JR', color: '#4F46E5' },
  { name: 'Paula Cárdenas', course: 'UX/UI Design de Producto', time: 'Ayer 18:20', amount: '$69.99', initials: 'PC', color: '#0284C7' },
  { name: 'Miguel Torres', course: 'React Avanzado', time: 'Ayer 16:04', amount: '$74.99', initials: 'MT', color: '#F59E0B' },
  { name: 'Isabella Gómez', course: 'Marketing Digital 360', time: 'Ayer 11:32', amount: '$59.99', initials: 'IG', color: '#7C3AED' },
]

export const topCourses = [
  { title: 'Desarrollo Web Full Stack', students: 845, revenue: '$12.480', pct: 92, color: '#4F46E5' },
  { title: 'Data Science con Python', students: 712, revenue: '$10.260', pct: 78, color: '#0284C7' },
  { title: 'UX/UI Design de Producto', students: 634, revenue: '$8.940', pct: 68, color: '#DB2777' },
  { title: 'Marketing Digital 360', students: 521, revenue: '$7.180', pct: 56, color: '#EA580C' },
]

export const monthlyActivity = [
  { month: 'Jun', inscriptions: 280, revenue: 42 },
  { month: 'Jul', inscriptions: 320, revenue: 48 },
  { month: 'Ago', inscriptions: 410, revenue: 51 },
  { month: 'Sep', inscriptions: 380, revenue: 49 },
  { month: 'Oct', inscriptions: 490, revenue: 55 },
  { month: 'Nov', inscriptions: 620, revenue: 58 },
]

export const adminSettingsSections = [
  {
    icon: Shield,
    color: '#4F46E5',
    title: 'Seguridad',
    desc: 'Gestión de contraseñas, autenticación de dos factores y control de accesos.',
    status: 'Configurado',
    fields: [
      { label: 'Nombre de la plataforma', value: 'Cursify', type: 'text' },
      { label: 'Correo de administración', value: 'admin@cursify.com', type: 'email' },
    ],
  },
  {
    icon: Notifications,
    color: '#0284C7',
    title: 'Notificaciones',
    desc: 'Configura los mensajes automáticos enviados a usuarios y administradores.',
    status: 'Activo',
    fields: [
      { label: 'Correo de notificaciones', value: 'notificaciones@cursify.com', type: 'email' },
      { label: 'Frecuencia de reportes', value: 'Semanal', type: 'text' },
    ],
  },
  {
    icon: PaletteOutlined,
    color: '#DB2777',
    title: 'Apariencia',
    desc: 'Color principal, logo y personalización visual de la plataforma.',
    status: 'Personalizado',
    fields: [
      { label: 'Color primario', value: '#5746E8', type: 'text' },
      { label: 'Nombre visible', value: 'Cursify', type: 'text' },
    ],
  },
  {
    icon: StorageOutlined,
    color: '#10B981',
    title: 'Base de datos',
    desc: 'Configuración de la conexión a Neon (PostgreSQL) y respaldos automáticos.',
    status: '● Conectado',
    fields: [
      { label: 'Estado de conexión', value: 'Neon (PostgreSQL)', type: 'text' },
      { label: 'Último respaldo', value: '30 nov 2026, 03:00 AM', type: 'text' },
    ],
  },
]
