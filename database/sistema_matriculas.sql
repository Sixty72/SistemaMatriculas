-- Sistema de Matrículas Académicas
-- Importar este archivo desde phpMyAdmin (pestaña Importar).

CREATE DATABASE IF NOT EXISTS sistema_matriculas
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE sistema_matriculas;

CREATE TABLE IF NOT EXISTS estudiantes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombres VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  correo VARCHAR(120) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS cursos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  creditos INT NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS matriculas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  estudiante_id INT NOT NULL,
  curso_id INT NOT NULL,
  semestre VARCHAR(20) NOT NULL,
  fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  estado VARCHAR(30) NOT NULL DEFAULT 'Matriculado',
  CONSTRAINT fk_matricula_estudiante
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_matricula_curso
    FOREIGN KEY (curso_id) REFERENCES cursos(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT matricula_unica
    UNIQUE (estudiante_id, curso_id, semestre)
) ENGINE=InnoDB;

-- Datos iniciales de demostración. INSERT IGNORE evita duplicados al importar otra vez.
INSERT IGNORE INTO estudiantes (nombres, apellidos, codigo, correo) VALUES
('Ana', 'Quispe', 'EST001', 'ana@gmail.com'),
('Luis', 'Mamani', 'EST002', 'luis@gmail.com'),
('Carlos', 'Flores', 'EST003', 'carlos@gmail.com');

INSERT IGNORE INTO cursos (nombre, codigo, creditos) VALUES
('Base de Datos', 'BD101', 4),
('Programación Orientada a Objetos', 'POO201', 4),
('Cálculo Vectorial', 'CV301', 3);
