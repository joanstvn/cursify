import AccessTime from '@mui/icons-material/AccessTime'
import AttachMoney from '@mui/icons-material/AttachMoney'
import Bolt from '@mui/icons-material/Bolt'
import BusinessCenter from '@mui/icons-material/BusinessCenter'
import Campaign from '@mui/icons-material/Campaign'
import Code from '@mui/icons-material/Code'
import Groups from '@mui/icons-material/Groups'
import Language from '@mui/icons-material/Language'
import LocalFireDepartment from '@mui/icons-material/LocalFireDepartment'
import MenuBook from '@mui/icons-material/MenuBook'
import Palette from '@mui/icons-material/Palette'
import QueryStats from '@mui/icons-material/QueryStats'
import Storage from '@mui/icons-material/Storage'
import WorkspacePremium from '@mui/icons-material/WorkspacePremium'

export const userStats = [
  {
    label: 'Cursos activos',
    value: '4',
    helper: 'de 6 cursos inscritos',
    trend: '+1 este mes',
    icon: MenuBook,
    color: 'primary',
  },
  {
    label: 'Horas aprendidas',
    value: '38h',
    helper: '12 horas esta semana',
    trend: '+18%',
    icon: AccessTime,
    color: 'secondary',
  },
  {
    label: 'Racha de estudio',
    value: '12 días',
    helper: 'Tu mejor racha: 21 días',
    trend: 'Activa',
    icon: LocalFireDepartment,
    color: 'warning',
  },
  {
    label: 'Certificados',
    value: '3',
    helper: '2 rutas completadas',
    trend: '+1',
    icon: WorkspacePremium,
    color: 'success',
  },
]

export const enrolledCourses = [
  {
    id: 'react-advanced',
    title: 'React Avanzado: Arquitectura',
    category: 'Desarrollo',
    instructor: 'Andrés Ramírez',
    progress: 72,
    completedLessons: 62,
    totalLessons: 86,
    nextLesson: 'Patrones de composición',
    status: 'En progreso',
    cover: {
      icon: Bolt,
      gradient: 'linear-gradient(135deg, #1D4ED8 0%, #06B6D4 100%)',
    },
  },
  {
    id: 'data-science',
    title: 'Data Science con Python',
    category: 'Datos',
    instructor: 'Santiago Pérez',
    progress: 45,
    completedLessons: 50,
    totalLessons: 112,
    nextLesson: 'Visualización con Seaborn',
    status: 'En progreso',
    cover: {
      icon: QueryStats,
      gradient: 'linear-gradient(135deg, #0284C7 0%, #0EA5E9 100%)',
    },
  },
  {
    id: 'product-design',
    title: 'UX/UI Design de Producto',
    category: 'Diseño',
    instructor: 'Laura Medina',
    progress: 88,
    completedLessons: 83,
    totalLessons: 94,
    nextLesson: 'Pruebas de usabilidad',
    status: 'En progreso',
    cover: {
      icon: Palette,
      gradient: 'linear-gradient(135deg, #DB2777 0%, #F97316 100%)',
    },
  },
  {
    id: 'english-tech',
    title: 'Inglés para Tecnología',
    category: 'Idiomas',
    instructor: 'Emily Carter',
    progress: 30,
    completedLessons: 29,
    totalLessons: 96,
    nextLesson: 'Technical interviews',
    status: 'En progreso',
    cover: {
      icon: Language,
      gradient: 'linear-gradient(135deg, #B45309 0%, #F59E0B 100%)',
    },
  },
  {
    id: 'sql-databases',
    title: 'SQL y Bases de Datos',
    category: 'Datos',
    instructor: 'Santiago Pérez',
    progress: 100,
    completedLessons: 64,
    totalLessons: 64,
    nextLesson: 'Curso completado',
    status: 'Completado',
    cover: {
      icon: Storage,
      gradient: 'linear-gradient(135deg, #334155 0%, #3B82F6 100%)',
    },
  },
  {
    id: 'digital-marketing',
    title: 'Marketing Digital 360',
    category: 'Marketing',
    instructor: 'Valentina Cruz',
    progress: 100,
    completedLessons: 78,
    totalLessons: 78,
    nextLesson: 'Curso completado',
    status: 'Completado',
    cover: {
      icon: Campaign,
      gradient: 'linear-gradient(135deg, #EA580C 0%, #F59E0B 100%)',
    },
  },
]

export const weeklyActivity = [
  { label: 'Lun', value: 42 },
  { label: 'Mar', value: 65 },
  { label: 'Mié', value: 38 },
  { label: 'Jue', value: 80 },
  { label: 'Vie', value: 55 },
  { label: 'Sáb', value: 28 },
  { label: 'Dom', value: 15 },
]

export const upcomingClasses = [
  {
    id: 'class-hooks',
    day: '24',
    month: 'NOV',
    title: 'Hooks avanzados y composición',
    course: 'React Avanzado',
    instructor: 'Andrés Ramírez',
    time: '18:00 - 19:30',
    mode: 'En vivo',
    color: 'error',
  },
  {
    id: 'class-seaborn',
    day: '26',
    month: 'NOV',
    title: 'Visualización de datos con Seaborn',
    course: 'Data Science con Python',
    instructor: 'Santiago Pérez',
    time: '19:00 - 20:30',
    mode: 'En vivo',
    color: 'error',
  },
  {
    id: 'class-ux',
    day: '28',
    month: 'NOV',
    title: 'Testing de usabilidad moderado',
    course: 'UX/UI Design de Producto',
    instructor: 'Laura Medina',
    time: '10:00 - 11:30',
    mode: 'Grabación',
    color: 'info',
  },
  {
    id: 'class-english',
    day: '30',
    month: 'NOV',
    title: 'Mock interview: technical English',
    course: 'Inglés para Tecnología',
    instructor: 'Emily Carter',
    time: '17:00 - 18:00',
    mode: 'En vivo',
    color: 'error',
  },
]

export const calendarWeek = [
  {
    day: 'Lunes',
    date: '23',
    sessions: [
      {
        title: 'Repaso de arquitectura',
        time: '18:00',
        type: 'En vivo',
        color: 'error',
        instructor: 'Andrés Ramírez',
      },
    ],
  },
  {
    day: 'Martes',
    date: '24',
    sessions: [
      {
        title: 'Hooks avanzados',
        time: '18:00',
        type: 'En vivo',
        color: 'error',
        instructor: 'Andrés Ramírez',
      },
      {
        title: 'Práctica de SQL',
        time: '20:00',
        type: 'Grabación',
        color: 'info',
        instructor: 'Santiago Pérez',
      },
    ],
  },
  {
    day: 'Miércoles',
    date: '25',
    sessions: [
      {
        title: 'Mentoría 1:1',
        time: '16:00',
        type: 'Mentoría',
        color: 'secondary',
        instructor: 'Laura Medina',
      },
    ],
  },
  {
    day: 'Jueves',
    date: '26',
    sessions: [
      {
        title: 'Visualización con Seaborn',
        time: '19:00',
        type: 'En vivo',
        color: 'error',
        instructor: 'Santiago Pérez',
      },
    ],
  },
  {
    day: 'Viernes',
    date: '27',
    sessions: [
      {
        title: 'Entrega de proyecto',
        time: '23:59',
        type: 'Entrega',
        color: 'warning',
        instructor: 'React Avanzado',
      },
    ],
  },
  {
    day: 'Sábado',
    date: '28',
    sessions: [
      {
        title: 'Testing de usabilidad',
        time: '10:00',
        type: 'Grabación',
        color: 'info',
        instructor: 'Laura Medina',
      },
    ],
  },
  {
    day: 'Domingo',
    date: '29',
    sessions: [],
  },
]

export const recommendedCourses = [
  {
    id: 'brand-design',
    title: 'Diseño de Marca Personal',
    category: 'Diseño',
    rating: 4.6,
    duration: '18 horas',
    cover: {
      icon: Palette,
      gradient: 'linear-gradient(135deg, #9333EA 0%, #EC4899 100%)',
    },
  },
  {
    id: 'finance-founders',
    title: 'Finanzas para Emprendedores',
    category: 'Negocios',
    rating: 4.7,
    duration: '16 horas',
    cover: {
      icon: BusinessCenter,
      gradient: 'linear-gradient(135deg, #1D4ED8 0%, #38BDF8 100%)',
    },
  },
  {
    id: 'full-stack',
    title: 'Desarrollo Web Full Stack',
    category: 'Desarrollo',
    rating: 4.9,
    duration: '42 horas',
    cover: {
      icon: Code,
      gradient: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
    },
  },
]

export const certificates = [
  {
    id: 'CUR-SQL-2026-0184',
    course: 'SQL y Bases de Datos',
    date: '12 de septiembre de 2026',
    hours: 20,
    grade: 96,
    color: '#3B82F6',
  },
  {
    id: 'CUR-MKT-2026-0107',
    course: 'Marketing Digital 360',
    date: '28 de julio de 2026',
    hours: 24,
    grade: 94,
    color: '#F59E0B',
  },
  {
    id: 'CUR-FND-2026-0042',
    course: 'Fundamentos de Producto',
    date: '05 de mayo de 2026',
    hours: 12,
    grade: 91,
    color: '#10B981',
  },
]

export const adminStats = [
  {
    label: 'Ingresos del mes',
    value: '$58.420',
    helper: 'vs. $51.930 el mes anterior',
    trend: '+12.5%',
    icon: AttachMoney,
    color: 'success',
  },
  {
    label: 'Estudiantes activos',
    value: '3.842',
    helper: '412 nuevos esta semana',
    trend: '+8.2%',
    icon: Groups,
    color: 'primary',
  },
  {
    label: 'Cursos publicados',
    value: '64',
    helper: '6 en borrador',
    trend: '+4',
    icon: MenuBook,
    color: 'secondary',
  },
  {
    label: 'Tasa de finalización',
    value: '78%',
    helper: 'Objetivo trimestral: 80%',
    trend: '+3.1%',
    icon: WorkspacePremium,
    color: 'warning',
  },
]

export const revenueData = [
  { label: 'Ene', value: 28.5 },
  { label: 'Feb', value: 32.1 },
  { label: 'Mar', value: 30.8 },
  { label: 'Abr', value: 38.4 },
  { label: 'May', value: 41.2 },
  { label: 'Jun', value: 39.6 },
  { label: 'Jul', value: 46.3 },
  { label: 'Ago', value: 48.9 },
  { label: 'Sep', value: 52.4 },
  { label: 'Oct', value: 49.1 },
  { label: 'Nov', value: 58.42, highlight: true },
  { label: 'Dic', value: 54.7 },
]

export const topAdminCourses = [
  {
    id: 'full-stack',
    title: 'Desarrollo Web Full Stack',
    students: 845,
    rating: 4.9,
    revenue: '$12.480',
    cover: {
      icon: Code,
      gradient: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
    },
  },
  {
    id: 'data-science',
    title: 'Data Science con Python',
    students: 712,
    rating: 4.9,
    revenue: '$10.260',
    cover: {
      icon: QueryStats,
      gradient: 'linear-gradient(135deg, #0284C7 0%, #0EA5E9 100%)',
    },
  },
  {
    id: 'product-design',
    title: 'UX/UI Design de Producto',
    students: 634,
    rating: 4.8,
    revenue: '$8.940',
    cover: {
      icon: Palette,
      gradient: 'linear-gradient(135deg, #DB2777 0%, #F97316 100%)',
    },
  },
  {
    id: 'marketing',
    title: 'Marketing Digital 360',
    students: 521,
    rating: 4.7,
    revenue: '$7.180',
    cover: {
      icon: Campaign,
      gradient: 'linear-gradient(135deg, #EA580C 0%, #F59E0B 100%)',
    },
  },
]

export const recentEnrollments = [
  {
    id: 'enr-1',
    student: 'Sofía Mendoza',
    email: 'sofia.mendoza@mail.com',
    initials: 'SM',
    color: '#DB2777',
    course: 'Desarrollo Web Full Stack',
    date: 'Hoy, 09:42',
    amount: '$89.99',
    status: 'Pagado',
  },
  {
    id: 'enr-2',
    student: 'Juan Esteban Ríos',
    email: 'juan.rios@mail.com',
    initials: 'JR',
    color: '#4F46E5',
    course: 'Data Science con Python',
    date: 'Hoy, 08:15',
    amount: '$79.99',
    status: 'Pagado',
  },
  {
    id: 'enr-3',
    student: 'Paula Cárdenas',
    email: 'paula.cardenas@mail.com',
    initials: 'PC',
    color: '#0284C7',
    course: 'UX/UI Design de Producto',
    date: 'Ayer, 18:20',
    amount: '$69.99',
    status: 'Pagado',
  },
  {
    id: 'enr-4',
    student: 'Miguel Ángel Torres',
    email: 'miguel.torres@mail.com',
    initials: 'MT',
    color: '#F59E0B',
    course: 'React Avanzado: Arquitectura',
    date: 'Ayer, 16:04',
    amount: '$74.99',
    status: 'Pendiente',
  },
  {
    id: 'enr-5',
    student: 'Isabella Gómez',
    email: 'isabella.gomez@mail.com',
    initials: 'IG',
    color: '#7C3AED',
    course: 'Marketing Digital 360',
    date: 'Ayer, 11:32',
    amount: '$59.99',
    status: 'Pagado',
  },
  {
    id: 'enr-6',
    student: 'Tomás Herrera',
    email: 'tomas.herrera@mail.com',
    initials: 'TH',
    color: '#0EA5E9',
    course: 'Inglés para Tecnología',
    date: '22 nov, 15:48',
    amount: '$64.99',
    status: 'Reembolsado',
  },
]

export const adminCourses = [
  {
    id: 'full-stack',
    title: 'Desarrollo Web Full Stack',
    category: 'Desarrollo',
    status: 'Publicado',
    students: 845,
    rating: 4.9,
    price: 89.99,
    revenue: 12480,
    cover: {
      icon: Code,
      gradient: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
    },
  },
  {
    id: 'data-science',
    title: 'Data Science con Python',
    category: 'Datos',
    status: 'Publicado',
    students: 712,
    rating: 4.9,
    price: 79.99,
    revenue: 10260,
    cover: {
      icon: QueryStats,
      gradient: 'linear-gradient(135deg, #0284C7 0%, #0EA5E9 100%)',
    },
  },
  {
    id: 'product-design',
    title: 'UX/UI Design de Producto',
    category: 'Diseño',
    status: 'Publicado',
    students: 634,
    rating: 4.8,
    price: 69.99,
    revenue: 8940,
    cover: {
      icon: Palette,
      gradient: 'linear-gradient(135deg, #DB2777 0%, #F97316 100%)',
    },
  },
  {
    id: 'advanced-react',
    title: 'React Avanzado: Arquitectura',
    category: 'Desarrollo',
    status: 'En revisión',
    students: 312,
    rating: 4.9,
    price: 74.99,
    revenue: 5480,
    cover: {
      icon: Bolt,
      gradient: 'linear-gradient(135deg, #1D4ED8 0%, #06B6D4 100%)',
    },
  },
  {
    id: 'digital-marketing',
    title: 'Marketing Digital 360',
    category: 'Marketing',
    status: 'Publicado',
    students: 521,
    rating: 4.7,
    price: 59.99,
    revenue: 7180,
    cover: {
      icon: Campaign,
      gradient: 'linear-gradient(135deg, #EA580C 0%, #F59E0B 100%)',
    },
  },
  {
    id: 'finance-founders',
    title: 'Finanzas para Emprendedores',
    category: 'Negocios',
    status: 'Borrador',
    students: 0,
    rating: 0,
    price: 54.99,
    revenue: 0,
    cover: {
      icon: BusinessCenter,
      gradient: 'linear-gradient(135deg, #1D4ED8 0%, #38BDF8 100%)',
    },
  },
  {
    id: 'sql-databases',
    title: 'SQL y Bases de Datos',
    category: 'Datos',
    status: 'Publicado',
    students: 486,
    rating: 4.8,
    price: 49.99,
    revenue: 6320,
    cover: {
      icon: Storage,
      gradient: 'linear-gradient(135deg, #334155 0%, #3B82F6 100%)',
    },
  },
  {
    id: 'english-tech',
    title: 'Inglés para Tecnología',
    category: 'Idiomas',
    status: 'Borrador',
    students: 0,
    rating: 0,
    price: 64.99,
    revenue: 0,
    cover: {
      icon: Language,
      gradient: 'linear-gradient(135deg, #B45309 0%, #F59E0B 100%)',
    },
  },
]

export const students = [
  {
    id: 'stu-1',
    name: 'María González',
    email: 'estudiante@cursify.com',
    initials: 'MG',
    color: '#0284C7',
    course: 'React Avanzado',
    progress: 72,
    status: 'Activo',
    joined: '12 ago 2026',
    plan: 'Pro',
  },
  {
    id: 'stu-2',
    name: 'Sofía Mendoza',
    email: 'sofia.mendoza@mail.com',
    initials: 'SM',
    color: '#DB2777',
    course: 'Desarrollo Web Full Stack',
    progress: 38,
    status: 'Activo',
    joined: 'Hoy',
    plan: 'Pro',
  },
  {
    id: 'stu-3',
    name: 'Juan Esteban Ríos',
    email: 'juan.rios@mail.com',
    initials: 'JR',
    color: '#4F46E5',
    course: 'Data Science con Python',
    progress: 54,
    status: 'Activo',
    joined: 'Hoy',
    plan: 'Pro',
  },
  {
    id: 'stu-4',
    name: 'Paula Cárdenas',
    email: 'paula.cardenas@mail.com',
    initials: 'PC',
    color: '#F59E0B',
    course: 'UX/UI Design de Producto',
    progress: 91,
    status: 'Activo',
    joined: 'Ayer',
    plan: 'Premium',
  },
  {
    id: 'stu-5',
    name: 'Miguel Ángel Torres',
    email: 'miguel.torres@mail.com',
    initials: 'MT',
    color: '#7C3AED',
    course: 'React Avanzado',
    progress: 12,
    status: 'Inactivo',
    joined: 'Ayer',
    plan: 'Básico',
  },
  {
    id: 'stu-6',
    name: 'Isabella Gómez',
    email: 'isabella.gomez@mail.com',
    initials: 'IG',
    color: '#0EA5E9',
    course: 'Marketing Digital 360',
    progress: 100,
    status: 'Graduado',
    joined: '05 sep 2026',
    plan: 'Premium',
  },
  {
    id: 'stu-7',
    name: 'Tomás Herrera',
    email: 'tomas.herrera@mail.com',
    initials: 'TH',
    color: '#2563EB',
    course: 'Inglés para Tecnología',
    progress: 28,
    status: 'Inactivo',
    joined: '22 nov 2026',
    plan: 'Básico',
  },
  {
    id: 'stu-8',
    name: 'Valentina López',
    email: 'valentina.lopez@mail.com',
    initials: 'VL',
    color: '#EA580C',
    course: 'Data Science con Python',
    progress: 66,
    status: 'Activo',
    joined: '18 nov 2026',
    plan: 'Pro',
  },
]

export const categoryCompletion = [
  { label: 'Desarrollo', value: 84, color: 'primary' },
  { label: 'Datos', value: 79, color: 'info' },
  { label: 'Diseño', value: 74, color: 'secondary' },
  { label: 'Marketing', value: 69, color: 'warning' },
  { label: 'Negocios', value: 62, color: 'success' },
]

export const activityFeed = [
  {
    id: 'act-1',
    title: 'Nueva inscripción en Full Stack',
    description: 'Sofía Mendoza compró el curso hace 8 minutos.',
    time: 'Hace 8 min',
    color: 'success',
  },
  {
    id: 'act-2',
    title: 'Curso enviado a revisión',
    description: 'React Avanzado está pendiente de aprobación.',
    time: 'Hace 46 min',
    color: 'warning',
  },
  {
    id: 'act-3',
    title: 'Nueva reseña de 5 estrellas',
    description: 'Paula Cárdenas valoró UX/UI Design.',
    time: 'Hace 2 h',
    color: 'primary',
  },
  {
    id: 'act-4',
    title: 'Pago confirmado',
    description: 'Se recibió un pago de $79.99 vía tarjeta.',
    time: 'Hace 3 h',
    color: 'info',
  },
]
