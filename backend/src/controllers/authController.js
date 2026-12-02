const pool = require('../config/db');
const bcrypt = require('bcryptjs');

const normalizeEmail = (email) => (email ? email.trim().toLowerCase() : '');

const authController = {
  // Inicio de sesión (Login)
  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'Por favor, ingresa correo y contraseña.' });
      }

      const normalizedEmail = normalizeEmail(email);

      // Consulta del usuario con su rol asociado desde Neon
      const query = `
        SELECT
          u.id_user,
          u.name_user,
          u.email,
          u.password,
          COALESCE(r.name_rol, 'student') AS role
        FROM "user" u
        LEFT JOIN "assignment" a ON u.id_user = a.id_user
        LEFT JOIN "rol" r ON a.id_role = r.id_role
        WHERE LOWER(u.email) = LOWER($1)
        LIMIT 1;
      `;

      const result = await pool.query(query, [normalizedEmail]);

      if (result.rows.length === 0) {
        return res.status(401).json({ message: 'Correo o contraseña incorrectos.' });
      }

      const user = result.rows[0];

      // Verificación de contraseña:
      // Soporta tanto contraseñas encriptadas con bcrypt como texto plano (cuentas de demostración)
      let passwordMatch = false;
      if (user.password === password) {
        passwordMatch = true;
      } else {
        try {
          passwordMatch = await bcrypt.compare(password, user.password);
        } catch {
          passwordMatch = false;
        }
      }

      if (!passwordMatch) {
        return res.status(401).json({ message: 'Correo o contraseña incorrectos.' });
      }

      const isAdmin = user.role === 'admin';

      // Estructura de usuario enviada al frontend de React
      const userData = {
        id: `user-${user.id_user}`,
        name: user.name_user,
        email: user.email,
        role: isAdmin ? 'admin' : 'student',
        headline: isAdmin ? 'Administradora de plataforma' : 'Estudiante de Cursify',
        avatarColor: isAdmin ? '#4F46E5' : '#0284C7',
      };

      return res.json({
        message: 'Inicio de sesión exitoso.',
        user: userData,
      });
    } catch (error) {
      console.error('Error en login:', error);
      return res.status(500).json({
        message: 'Error interno del servidor al procesar el inicio de sesión.',
        error: error.message,
      });
    }
  },

  // Registro de nuevo usuario (Register)
  async register(req, res) {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ message: 'Todos los campos son obligatorios.' });
      }

      if (password.length < 8) {
        return res.status(400).json({ message: 'La contraseña debe tener al menos 8 caracteres.' });
      }

      const normalizedEmail = normalizeEmail(email);

      // Verificar si el correo ya existe
      const checkQuery = 'SELECT id_user FROM "user" WHERE LOWER(email) = LOWER($1);';
      const existing = await pool.query(checkQuery, [normalizedEmail]);

      if (existing.rows.length > 0) {
        return res.status(409).json({ message: 'Ese correo ya tiene una cuenta registrada en la plataforma.' });
      }

      // Encriptar la contraseña
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insertar el usuario en la tabla "user"
      const insertQuery = `
        INSERT INTO "user" (name_user, email, password)
        VALUES ($1, $2, $3)
        RETURNING id_user, name_user, email;
      `;
      const insertResult = await pool.query(insertQuery, [name.trim(), normalizedEmail, hashedPassword]);
      const newUser = insertResult.rows[0];

      // Asignar rol por defecto (student = id_role 2) en assignment vinculado al proyecto P30
      try {
        await pool.query(
          'INSERT INTO "assignment" (id_user, id_project, id_role) VALUES ($1, $2, $3);',
          [newUser.id_user, 'P30', 2]
        );
      } catch (err) {
        console.warn('Nota de asignación automática de rol:', err.message);
      }

      const userData = {
        id: `user-${newUser.id_user}`,
        name: newUser.name_user,
        email: newUser.email,
        role: 'student',
        headline: 'Nuevo estudiante de Cursify',
        avatarColor: '#7C3AED',
      };

      return res.status(201).json({
        message: 'Cuenta creada con éxito.',
        user: userData,
      });
    } catch (error) {
      console.error('Error en register:', error);
      return res.status(500).json({
        message: 'Error interno del servidor al registrar el usuario.',
        error: error.message,
      });
    }
  },
};

module.exports = authController;
