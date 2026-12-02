-- -----------------------------------------------------------------------------
-- Tabla: user (Autenticación: Login y Registro)
-- -----------------------------------------------------------------------------
CREATE TABLE "user" (
  "id_user" SERIAL PRIMARY KEY,
  "name_user" varchar(100) NOT NULL,
  "email" varchar(120) UNIQUE NOT NULL,
  "password" varchar(255) NOT NULL
);

-- -----------------------------------------------------------------------------
-- Tabla: project
-- -----------------------------------------------------------------------------
CREATE TABLE "project" (
  "id_project" varchar(20) PRIMARY KEY,
  "name_project" varchar(100) NOT NULL
);

-- -----------------------------------------------------------------------------
-- Tabla: rol
-- -----------------------------------------------------------------------------
CREATE TABLE "rol" (
  "id_role" SERIAL PRIMARY KEY,
  "name_rol" varchar(50) UNIQUE NOT NULL,
  "description_rol" varchar(200) NOT NULL
);

-- -----------------------------------------------------------------------------
-- Tabla: assignment
-- -----------------------------------------------------------------------------
CREATE TABLE "assignment" (
  "id_assignment" SERIAL PRIMARY KEY,
  "id_user" int NOT NULL,
  "id_project" varchar(20) NOT NULL,
  "id_role" int NOT NULL
);

-- -----------------------------------------------------------------------------
-- Llaves foráneas con estilo dbdiagram.io (DEFERRABLE INITIALLY IMMEDIATE)
-- -----------------------------------------------------------------------------
ALTER TABLE "assignment" ADD FOREIGN KEY ("id_user") REFERENCES "user" ("id_user") DEFERRABLE INITIALLY IMMEDIATE;

ALTER TABLE "assignment" ADD FOREIGN KEY ("id_project") REFERENCES "project" ("id_project") DEFERRABLE INITIALLY IMMEDIATE;

ALTER TABLE "assignment" ADD FOREIGN KEY ("id_role") REFERENCES "rol" ("id_role") DEFERRABLE INITIALLY IMMEDIATE;

-- -----------------------------------------------------------------------------
-- Inserción de usuarios (Ejemplos de clase + credenciales del proyecto Cursify)
-- -----------------------------------------------------------------------------
INSERT INTO "user" (id_user, name_user, email, password) VALUES
(1, 'Ana Pérez', 'ana@empresa.com', 'hash_ejemplo_1'),
(2, 'Luis Gómez', 'luis@empresa.com', 'hash_ejemplo_2'),
(3, 'Carla Ruiz', 'carla@empresa.com', 'hash_ejemplo_3'),
(4, 'Camila Torres', 'admin@cursify.com', 'admin123'),
(5, 'María González', 'estudiante@cursify.com', 'estudiante123');

SELECT setval(pg_get_serial_sequence('user', 'id_user'), COALESCE((SELECT MAX(id_user) FROM "user"), 1));

-- -----------------------------------------------------------------------------
-- Inserción de proyectos
-- -----------------------------------------------------------------------------
INSERT INTO project (id_project, name_project) VALUES
('P10', 'Portal Web'),
('P20', 'App Móvil'),
('P30', 'Plataforma Cursify');

-- -----------------------------------------------------------------------------
-- Inserción de roles
-- -----------------------------------------------------------------------------
INSERT INTO rol (id_role, name_rol, description_rol) VALUES
(1, 'admin', 'Administrador con acceso a paneles de gestión'),
(2, 'student', 'Estudiante de la plataforma'),
(3, 'desarrollador', 'Desarrollador de software');

SELECT setval(pg_get_serial_sequence('rol', 'id_role'), COALESCE((SELECT MAX(id_role) FROM "rol"), 1));

-- -----------------------------------------------------------------------------
-- Inserción de asignaciones iniciales
-- -----------------------------------------------------------------------------
INSERT INTO assignment (id_user, id_project, id_role) VALUES
(1, 'P10', 3),
(2, 'P10', 3),
(3, 'P10', 1),
(4, 'P30', 1),
(5, 'P30', 2);

SELECT setval(pg_get_serial_sequence('assignment', 'id_assignment'), COALESCE((SELECT MAX(id_assignment) FROM "assignment"), 1));
