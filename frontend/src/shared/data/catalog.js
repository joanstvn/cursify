import AutoStories from '@mui/icons-material/AutoStories'
import Bolt from '@mui/icons-material/Bolt'
import BusinessCenter from '@mui/icons-material/BusinessCenter'
import Campaign from '@mui/icons-material/Campaign'
import Code from '@mui/icons-material/Code'
import Devices from '@mui/icons-material/Devices'
import Language from '@mui/icons-material/Language'
import Palette from '@mui/icons-material/Palette'
import QueryStats from '@mui/icons-material/QueryStats'
import RocketLaunch from '@mui/icons-material/RocketLaunch'
import Storage from '@mui/icons-material/Storage'
import SupportAgent from '@mui/icons-material/SupportAgent'
import Verified from '@mui/icons-material/Verified'

import fullStackImg from '../../assets/DesarrolloWebFullStack.webp'
import productDesignImg from '../../assets/ModernUIDesignWorkspace.webp'
import dataScienceImg from '../../assets/3DPythondataScienceDashboard.webp'
import digitalMarketingImg from '../../assets/DigitalMarketingGrowthDashboard.webp'
import advancedReactImg from '../../assets/ReactArchitectureBlueprint.webp'
import sqlDatabasesImg from '../../assets/Glossy3DSQLDatabaseIllustration.webp'
import financeFoundersImg from '../../assets/3DFinanceGrowthDashboard.webp'
import englishTechImg from '../../assets/LearnEnglishforTech.webp'

export const platformStats = [
  { value: '+12.000', label: 'estudiantes activos' },
  { value: '4.9/5', label: 'valoración promedio' },
  { value: '120+', label: 'cursos especializados' },
  { value: '92%', label: 'termina y aplica lo aprendido' },
]

export const categories = [
  { label: 'Todos', value: 'todos', icon: AutoStories },
  { label: 'Desarrollo', value: 'desarrollo', icon: Code },
  { label: 'Diseño', value: 'diseno', icon: Palette },
  { label: 'Datos', value: 'datos', icon: QueryStats },
  { label: 'Marketing', value: 'marketing', icon: Campaign },
  { label: 'Negocios', value: 'negocios', icon: BusinessCenter },
  { label: 'Idiomas', value: 'idiomas', icon: Language },
]

export const courses = [
  {
    id: 'full-stack',
    title: 'Desarrollo Web Full Stack',
    category: 'Desarrollo',
    categoryValue: 'desarrollo',
    level: 'Intermedio',
    duration: '42 horas',
    lessons: 128,
    rating: 4.9,
    reviews: 1240,
    students: 8450,
    price: 89.99,
    oldPrice: 129.99,
    badge: 'Más vendido',
    badgeColor: 'warning',
    instructor: {
      name: 'Andrés Ramírez',
      role: 'Senior Software Engineer',
      initials: 'AR',
      color: '#4F46E5',
    },
    cover: {
      icon: Code,
      image: fullStackImg,
      solidColor: '#4338CA',
      gradient: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
    },
  },
  {
    id: 'product-design',
    title: 'UX/UI Design de Producto',
    category: 'Diseño',
    categoryValue: 'diseno',
    level: 'Principiante',
    duration: '28 horas',
    lessons: 94,
    rating: 4.8,
    reviews: 890,
    students: 6210,
    price: 69.99,
    oldPrice: 99.99,
    badge: 'Nuevo',
    badgeColor: 'secondary',
    instructor: {
      name: 'Laura Medina',
      role: 'Product Designer',
      initials: 'LM',
      color: '#DB2777',
    },
    cover: {
      icon: Palette,
      image: productDesignImg,
      solidColor: '#BE185D',
      gradient: 'linear-gradient(135deg, #DB2777 0%, #F97316 100%)',
    },
  },
  {
    id: 'data-science',
    title: 'Data Science con Python',
    category: 'Datos',
    categoryValue: 'datos',
    level: 'Intermedio',
    duration: '36 horas',
    lessons: 112,
    rating: 4.9,
    reviews: 1040,
    students: 7320,
    price: 79.99,
    oldPrice: 119.99,
    badge: 'Top rated',
    badgeColor: 'success',
    instructor: {
      name: 'Santiago Pérez',
      role: 'Data Scientist',
      initials: 'SP',
      color: '#0284C7',
    },
    cover: {
      icon: QueryStats,
      image: dataScienceImg,
      solidColor: '#0369A1',
      gradient: 'linear-gradient(135deg, #0284C7 0%, #38BDF8 100%)',
    },
  },
  {
    id: 'digital-marketing',
    title: 'Marketing Digital 360',
    category: 'Marketing',
    categoryValue: 'marketing',
    level: 'Principiante',
    duration: '24 horas',
    lessons: 78,
    rating: 4.7,
    reviews: 650,
    students: 4890,
    price: 59.99,
    oldPrice: 84.99,
    badge: null,
    instructor: {
      name: 'Valentina Cruz',
      role: 'Growth Strategist',
      initials: 'VC',
      color: '#EA580C',
    },
    cover: {
      icon: Campaign,
      image: digitalMarketingImg,
      solidColor: '#C2410C',
      gradient: 'linear-gradient(135deg, #EA580C 0%, #F59E0B 100%)',
    },
  },
  {
    id: 'advanced-react',
    title: 'React Avanzado: Arquitectura',
    category: 'Desarrollo',
    categoryValue: 'desarrollo',
    level: 'Avanzado',
    duration: '30 horas',
    lessons: 86,
    rating: 4.9,
    reviews: 510,
    students: 3120,
    price: 74.99,
    oldPrice: 109.99,
    badge: 'Premium',
    badgeColor: 'primary',
    instructor: {
      name: 'Andrés Ramírez',
      role: 'Senior Software Engineer',
      initials: 'AR',
      color: '#4F46E5',
    },
    cover: {
      icon: Bolt,
      image: advancedReactImg,
      solidColor: '#1D4ED8',
      gradient: 'linear-gradient(135deg, #1D4ED8 0%, #06B6D4 100%)',
    },
  },
  {
    id: 'sql-databases',
    title: 'SQL y Bases de Datos',
    category: 'Datos',
    categoryValue: 'datos',
    level: 'Principiante',
    duration: '20 horas',
    lessons: 64,
    rating: 4.8,
    reviews: 720,
    students: 5410,
    price: 49.99,
    oldPrice: 74.99,
    badge: null,
    instructor: {
      name: 'Santiago Pérez',
      role: 'Data Scientist',
      initials: 'SP',
      color: '#0284C7',
    },
    cover: {
      icon: Storage,
      image: sqlDatabasesImg,
      solidColor: '#334155',
      gradient: 'linear-gradient(135deg, #334155 0%, #3B82F6 100%)',
    },
  },
  {
    id: 'finance-founders',
    title: 'Finanzas para Emprendedores',
    category: 'Negocios',
    categoryValue: 'negocios',
    level: 'Intermedio',
    duration: '16 horas',
    lessons: 48,
    rating: 4.7,
    reviews: 380,
    students: 2640,
    price: 54.99,
    oldPrice: 79.99,
    badge: null,
    instructor: {
      name: 'Julián Ospina',
      role: 'CFO & Mentor',
      initials: 'JO',
      color: '#2563EB',
    },
    cover: {
      icon: BusinessCenter,
      image: financeFoundersImg,
      solidColor: '#1D4ED8',
      gradient: 'linear-gradient(135deg, #1D4ED8 0%, #38BDF8 100%)',
    },
  },
  {
    id: 'english-tech',
    title: 'Inglés para Tecnología',
    category: 'Idiomas',
    categoryValue: 'idiomas',
    level: 'Intermedio',
    duration: '40 horas',
    lessons: 96,
    rating: 4.8,
    reviews: 560,
    students: 4010,
    price: 64.99,
    oldPrice: 94.99,
    badge: 'Recomendado',
    badgeColor: 'info',
    instructor: {
      name: 'Emily Carter',
      role: 'Language Coach',
      initials: 'EC',
      color: '#B45309',
    },
    cover: {
      icon: Language,
      image: englishTechImg,
      solidColor: '#B45309',
      gradient: 'linear-gradient(135deg, #B45309 0%, #F59E0B 100%)',
    },
  },
]

export const benefits = [
  {
    title: 'Aprende haciendo',
    description:
      'Cada módulo termina con un proyecto real, feedback accionable y una rúbrica clara para medir tu avance.',
    icon: RocketLaunch,
    color: 'primary',
  },
  {
    title: 'Mentores de industria',
    description:
      'Clases en vivo, sesiones 1:1 y comunidad activa con profesionales que trabajan en las mejores empresas.',
    icon: SupportAgent,
    color: 'secondary',
  },
  {
    title: 'Certificados verificables',
    description:
      'Comparte tus logros en LinkedIn con certificados digitales validados y respaldados por cada programa.',
    icon: Verified,
    color: 'warning',
  },
  {
    title: 'Aprende a tu ritmo',
    description:
      'Contenido disponible 24/7 desde cualquier dispositivo, con rutas adaptadas a tu nivel y objetivos.',
    icon: Devices,
    color: 'info',
  },
]

export const testimonials = [
  {
    name: 'Daniela Restrepo',
    role: 'Frontend Developer en Nimbus',
    initials: 'DR',
    color: '#4F46E5',
    quote:
      'Pasé de no saber maquetar a entregar mi primer proyecto profesional en cuatro meses. El acompañamiento de los mentores fue clave.',
    rating: 5,
  },
  {
    name: 'Camilo Herrera',
    role: 'Product Designer en Startly',
    initials: 'CH',
    color: '#0284C7',
    quote:
      'Los proyectos del curso se convirtieron en mi portafolio. Tres semanas después de terminar, conseguí mi primera oportunidad.',
    rating: 5,
  },
  {
    name: 'Sara Acosta',
    role: 'Data Analyst en Bitcode',
    initials: 'SA',
    color: '#DB2777',
    quote:
      'La ruta de datos es supremamente práctica. Aprendí Python, SQL y visualización con casos reales de negocio.',
    rating: 5,
  },
]

export const howItWorks = [
  {
    step: '01',
    title: 'Elige tu ruta',
    description: 'Cuéntanos tus objetivos y te recomendamos el programa ideal.',
  },
  {
    step: '02',
    title: 'Aprende con expertos',
    description: 'Clases en vivo, proyectos y feedback personalizado.',
  },
  {
    step: '03',
    title: 'Certifícate y avanza',
    description: 'Construye tu portafolio y comparte tus certificados.',
  },
]
