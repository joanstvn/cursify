const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/auth'

const wait = (milliseconds) =>
  new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds)
  })

const DEMO_ACCOUNTS = [
  {
    email: 'admin@cursify.com',
    password: 'admin123',
    user: {
      id: 'user-admin',
      name: 'Camila Torres',
      email: 'admin@cursify.com',
      role: 'admin',
      headline: 'Administradora de plataforma',
      avatarColor: '#4F46E5',
    },
  },
  {
    email: 'estudiante@cursify.com',
    password: 'estudiante123',
    user: {
      id: 'user-student',
      name: 'María González',
      email: 'estudiante@cursify.com',
      role: 'student',
      headline: 'Estudiante de Desarrollo Web',
      avatarColor: '#0284C7',
    },
  },
]

const normalizeEmail = (email) => email.trim().toLowerCase()

export const DEMO_CREDENTIALS = DEMO_ACCOUNTS.map(({ user, password }) => ({
  label: user.role === 'admin' ? 'Admin' : 'Estudiante',
  email: user.email,
  password,
}))

export const authService = {
  async login({ email, password }) {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Correo o contraseña incorrectos.')
      }

      return data.user
    } catch (networkOrApiError) {
      // Si la API devolvió un mensaje de error específico (401, 400, etc.), mostrarlo directamente
      if (
        networkOrApiError.message &&
        !networkOrApiError.message.toLowerCase().includes('failed to fetch') &&
        !networkOrApiError.message.toLowerCase().includes('networkerror')
      ) {
        throw networkOrApiError
      }

      // Modo de respaldo local si el servidor backend aún no está encendido
      await wait(650)

      const account = DEMO_ACCOUNTS.find(
        (item) =>
          item.email === normalizeEmail(email) && item.password === password,
      )

      if (!account) {
        throw new Error(
          'Correo o contraseña incorrectos. Inicia tu backend o usa una de las cuentas de demostración.',
        )
      }

      return account.user
    }
  },

  async register({ name, email, password }) {
    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Error al registrar usuario.')
      }

      return data.user
    } catch (networkOrApiError) {
      if (
        networkOrApiError.message &&
        !networkOrApiError.message.toLowerCase().includes('failed to fetch') &&
        !networkOrApiError.message.toLowerCase().includes('networkerror')
      ) {
        throw networkOrApiError
      }

      await wait(850)

      const normalizedEmail = normalizeEmail(email)
      const alreadyExists = DEMO_ACCOUNTS.some(
        (item) => item.email === normalizedEmail,
      )

      if (alreadyExists) {
        throw new Error('Ese correo ya tiene una cuenta en Cursify.')
      }

      return {
        id: `user-${Date.now()}`,
        name: name.trim(),
        email: normalizedEmail,
        role: 'student',
        headline: 'Nuevo estudiante de Cursify',
        avatarColor: '#7C3AED',
      }
    }
  },

  async requestPasswordReset(email) {
    await wait(750)

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      throw new Error('Escribe un correo electrónico válido.')
    }

    return {
      email: normalizeEmail(email),
      expiresIn: '15 minutos',
    }
  },
}
