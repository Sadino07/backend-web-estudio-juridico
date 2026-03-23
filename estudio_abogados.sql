CREATE DATABASE estudio_abogados;
USE estudio_abogados;
-- 1. Tabla de Usuarios (Abogados/Admins)
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    rol VARCHAR(20) DEFAULT 'admin',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabla de Áreas de Práctica
CREATE TABLE areas_practica (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion_corta VARCHAR(255)
);

-- 3. Tabla de Categorías para el Blog
CREATE TABLE categorias_blog (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL
);

-- 4. Tabla de Artículos del Blog
CREATE TABLE articulos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    contenido TEXT NOT NULL,
    estado VARCHAR(20) DEFAULT 'borrador',
    autor_id INT,
    categoria_id INT,
    fecha_publicacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (autor_id) REFERENCES usuarios(id),
    FOREIGN KEY (categoria_id) REFERENCES categorias_blog(id)
);

-- 5. Tabla de Consultas (Leads del formulario)
CREATE TABLE consultas_leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    area_interes_id INT,
    mensaje TEXT NOT NULL,
    estado_lead VARCHAR(20) DEFAULT 'no_leido',
    fecha_recepcion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (area_interes_id) REFERENCES areas_practica(id)
);
CREATE USER 'app_abogados'@'localhost' IDENTIFIED BY 'admin1234';
GRANT ALL PRIVILEGES ON estudio_abogados.* TO 'app_abogados'@'localhost';
FLUSH PRIVILEGES;