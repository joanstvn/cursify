# Cursify — plataforma de aprendizaje

Cursify es una aplicación web académica para explorar cursos, consultar lecciones y hacer seguimiento al aprendizaje. Incluye áreas separadas para estudiantes y administradores, y un backend que gestiona autenticación y usuarios con PostgreSQL.

## Enlaces

- **Aplicación web:** [curs1fy.vercel.app](https://curs1fy.vercel.app/)
- **Repositorio GitHub:** [github.com/joanstvn/cursify](https://github.com/joanstvn/cursify)

## Características principales

- Catálogo de cursos por categorías, con búsqueda, filtros por nivel y ordenamiento.
- Fichas de curso con instructor, duración, nivel y contenido de aprendizaje.
- Vistas de lecciones para recorrer el contenido de los cursos.
- Registro, inicio de sesión y recuperación de contraseña de demostración.
- Panel de estudiante con resumen de avance, cursos y certificados.
- Panel de administración con resumen y gestión demostrativa de usuarios, cursos, categorías y configuración.
- Interfaz adaptable a móvil y escritorio, construida con React y Material UI.
- Backend REST con Express para autenticación y persistencia en PostgreSQL (Neon).

## Acceso de demostración

Puedes ingresar con estas cuentas incluidas para probar los roles de la plataforma:

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administrador | `admin@cursify.com` | `admin123` |
| Estudiante | `estudiante@cursify.com` | `estudiante123` |

Son cuentas públicas de demostración; no uses datos personales ni reutilices esas contraseñas en otros servicios.

## Interfaz gráfica

La página de inicio presenta la propuesta de aprendizaje, categorías y cursos recomendados. Desde el catálogo se puede buscar por nombre, tema o instructor, filtrar por categoría y nivel, y ordenar por precio, calificación o nombre. Cada curso conduce a su ficha y a las lecciones de demostración.

Al iniciar sesión, la navegación abre un panel según el rol:

- **Estudiante:** resumen, cursos inscritos y certificados.
- **Administrador:** resumen, usuarios, cursos, categorías y configuración.

La interfaz usa componentes de Material UI y un diseño responsive para pantallas pequeñas y grandes.

## Arquitectura del proyecto

```text
t3_react/
├── README.md
├── .gitignore
├── render.yaml                 # Blueprint para desplegar el backend en Render
├── backend/
│   ├── .env.example            # Variables de entorno de ejemplo; no contiene secretos
│   ├── package.json
│   ├── db/
│   │   └── dbprojects.sql      # Esquema y cuentas iniciales de demostración
│   └── src/
│       ├── index.js            # Servidor Express y endpoints de salud
│       ├── config/db.js        # Conexión PostgreSQL
│       ├── controllers/        # Login y registro
│       └── routes/             # Rutas de autenticación
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── public/                 # Iconos y recursos PWA
    └── src/
        ├── App.jsx             # Navegación principal
        ├── features/
        │   ├── auth/           # Inicio de sesión, registro y recuperación
        │   ├── catalog/        # Catálogo, detalle y lecciones
        │   ├── dashboard/      # Paneles de estudiante y administrador
        │   └── landing/         # Página de inicio
        └── shared/             # Componentes, contexto, servicios, tema y datos
```

El frontend es una SPA de React/Vite. El backend es una API REST de Node.js/Express; guarda usuarios y roles en PostgreSQL y verifica contraseñas con `bcryptjs`. La conexión entre ambos se configura mediante `VITE_API_URL`.

## Ejecución local

Requisitos: Node.js y npm.

### 1. Preparar la base de datos

Crea una base PostgreSQL (por ejemplo, en Neon) y ejecuta [`backend/db/dbprojects.sql`](backend/db/dbprojects.sql) para crear las tablas e insertar las cuentas de demostración. Copia el archivo de ejemplo y configura la URL de conexión:

```bash
cd backend
cp .env.example .env
```

Define `DATABASE_URL` dentro de `backend/.env`. No subas ese archivo a GitHub.

### 2. Iniciar el backend

En una terminal, desde `t3_react/`:

```bash
cd backend
npm install
npm run dev
```

El backend queda en `http://localhost:4000`. Endpoints principales:

- `GET /` — estado y rutas disponibles.
- `GET /api/health` — prueba conexión a la base de datos.
- `POST /api/auth/login` — inicio de sesión.
- `POST /api/auth/register` — registro de estudiante.

### 3. Iniciar el frontend

En otra terminal, desde `t3_react/`:

```bash
cd frontend
npm install
npm run dev
```

Vite muestra la URL local; por defecto es `http://localhost:5173`. Si el backend está en otra dirección, crea `frontend/.env.local` con:

```env
VITE_API_URL=http://localhost:4000/api/auth
```

## Despliegue

El frontend se despliega en **Vercel** usando `frontend/` como directorio raíz, comando de build `npm run build` y directorio de salida `dist`. Configura `VITE_API_URL` con la URL pública del backend seguida de `/api/auth`.

El backend se despliega en **Render** mediante [`render.yaml`](render.yaml), con `backend/` como directorio raíz. Configura la variable secreta `DATABASE_URL` en el servicio Render. Render proporciona `PORT` automáticamente. El endpoint `/` sirve como comprobación de salud.

## Datos importantes del autor

- **Nombre completo:** Joan Stiven Rios Valderrama
- **Programa:** Análisis y Desarrollo de Software (ADSO)
- **Institución:** Servicio Nacional de Aprendizaje (SENA)
- **Número de ficha:** 3494620
