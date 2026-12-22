-- Instalación desde cero
CREATE DATABASE IF NOT EXISTS rentdrive;

USE rentdrive;

CREATE TABLE clientes(
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    documento VARCHAR(50) NOT NULL UNIQUE,
    telefono VARCHAR(50) NULL,
    correo VARCHAR(100) NULL UNIQUE,
    direccion VARCHAR(100) NULL
);

CREATE TABLE empleados(
    id_empleado INT AUTO_INCREMENT PRIMARY KEY,
    nombre_empleado VARCHAR(100) NOT NULL,
    documento_empleado VARCHAR(100) NOT NULL UNIQUE,
    telefono_empleado VARCHAR(50) NULL,
    correo_empleado VARCHAR(100) NULL,
    direccion_empleado VARCHAR(100) NULL,
    cargo VARCHAR(100) NULL
);

CREATE TABLE vehiculo(
    id_vehiculo INT AUTO_INCREMENT PRIMARY KEY,
    marca VARCHAR(50) NOT NULL,
    placa VARCHAR(50) NOT NULL UNIQUE,
    modelo VARCHAR(100) NOT NULL,
    precio_hora DECIMAL(10,2) NOT NULL CHECK (precio_hora > 0),
    precio_dia DECIMAL(10,2) NOT NULL CHECK (precio_dia > 0),
    estado VARCHAR(30) NOT NULL DEFAULT 'disponible'
);

CREATE TABLE alquiler(
    id_alquiler INT AUTO_INCREMENT PRIMARY KEY,
    estado VARCHAR(100) NOT NULL DEFAULT 'activo',
    fecha_inicio DATETIME NOT NULL,
    fecha_fin DATETIME NOT NULL,
    total DECIMAL(10,2) NOT NULL CHECK (total >= 0),
    id_empleado INT NULL,
    id_cliente INT NOT NULL,
    id_vehiculo INT NOT NULL,

    CONSTRAINT fk_alquiler_empleado FOREIGN KEY (id_empleado) REFERENCES empleados(id_empleado),
    CONSTRAINT fk_alquiler_cliente FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
    CONSTRAINT fk_alquiler_vehiculo FOREIGN KEY (id_vehiculo) REFERENCES vehiculo(id_vehiculo),
    CONSTRAINT chk_fechas_alquiler CHECK (fecha_fin > fecha_inicio)
);

CREATE TABLE pago(
    id_pago INT AUTO_INCREMENT PRIMARY KEY,
    id_alquiler INT NOT NULL,
    valor DECIMAL(10,2) NOT NULL CHECK (valor > 0),
    fecha_pago DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    metodo_pago VARCHAR(50) NOT NULL,
    estado_pago VARCHAR(50) NOT NULL DEFAULT 'completado',

    CONSTRAINT fk_pago_alquiler FOREIGN KEY (id_alquiler) REFERENCES alquiler(id_alquiler)
);
