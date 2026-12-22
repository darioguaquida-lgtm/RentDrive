-- SOLO si ya tienes las tablas creadas con el script anterior. Ejecutar una vez.
-- Falla si hay placas o documentos de empleado repetidos: corrígelos primero.
USE RentDrive;

ALTER TABLE vehiculo DROP INDEX marca, ADD UNIQUE (placa);

ALTER TABLE empleados
    DROP INDEX nombre_empleado,
    ADD UNIQUE (documento_empleado),
    ADD COLUMN correo_empleado VARCHAR(100) NULL,
    MODIFY telefono_empleado VARCHAR(50) NULL,
    MODIFY direccion_empleado VARCHAR(100) NULL,
    MODIFY cargo VARCHAR(100) NULL;

ALTER TABLE clientes
    MODIFY telefono VARCHAR(50) NULL,
    MODIFY correo VARCHAR(100) NULL,
    MODIFY direccion VARCHAR(100) NULL;
