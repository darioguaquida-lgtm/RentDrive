# RentDrive - Backend

API REST para el alquiler de vehículos. Node.js, Express 5 y MySQL.

## Instalación

1. Crear la base de datos:
   - Desde cero: ejecutar `sql/RentDrive.sql`.
   - Si ya existía: ejecutar una sola vez `sql/migracion.sql`.
2. Instalar dependencias: `npm install`
3. Iniciar el servidor: `npm start`
4. Comprobar la conexión: `GET http://localhost:3000/api/prueba`

La conexión usa por defecto `localhost`, usuario `root` sin contraseña y base `rentdrive`.
Se puede cambiar con las variables `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` y `PORT`.

## Relaciones

- Un cliente, un empleado y un vehículo pueden tener muchos alquileres.
- Un alquiler puede tener muchos pagos.

## Endpoints

Recursos: `vehiculos`, `clientes`, `empleados`, `alquileres` y `pagos`.

| Método | Ruta | Acción | Códigos |
|---|---|---|---|
| GET | `/api/{recurso}` | Listar | 200, 500 |
| GET | `/api/{recurso}/:id` | Consultar uno | 200, 404, 500 |
| POST | `/api/{recurso}` | Crear | 201, 400, 409, 500 |
| PUT | `/api/{recurso}/:id` | Actualizar (solo los campos enviados) | 200, 400, 404, 409, 500 |
| DELETE | `/api/{recurso}/:id` | Eliminar | 200, 404, 409, 500 |

`GET /api/vehiculos?estado=disponible` filtra por estado.
`/api/alquiler` sigue funcionando igual que `/api/alquileres`.

Los errores se devuelven como `{ "error": "mensaje" }`. El código 409 indica un dato
duplicado o un registro que no se puede eliminar porque tiene otros asociados.

## Cuerpo de las peticiones

Los campos marcados con * son obligatorios al crear.

### Vehículos
Campos: `marca`*, `placa`*, `modelo`*, `precio_hora`*, `precio_dia`*, `estado`

```json
{ "marca": "Mazda", "placa": "ABC123", "modelo": "3", "precio_hora": 15000, "precio_dia": 150000 }
```

### Clientes
Campos: `nombre`*, `documento`*, `telefono`, `correo`, `direccion`

```json
{ "nombre": "Ana Ruiz", "documento": "CLI-001", "correo": "ana@example.com" }
```

### Empleados
Campos: `nombre_empleado`*, `documento_empleado`*, `telefono_empleado`, `correo_empleado`, `direccion_empleado`, `cargo`

```json
{ "nombre_empleado": "Luis Gil", "documento_empleado": "EMP-001", "cargo": "Asesor" }
```

### Alquileres
Campos: `id_cliente`*, `id_vehiculo`*, `fecha_inicio`*, `fecha_fin`*, `total`*, `id_empleado`, `estado`

```json
{ "id_cliente": 1, "id_vehiculo": 1, "fecha_inicio": "2026-12-23 10:00:00", "fecha_fin": "2026-12-24 10:00:00", "total": 150000 }
```

No se permiten dos alquileres activos del mismo vehículo en horarios que se crucen.

### Pagos
Campos: `id_alquiler`*, `valor`*, `metodo_pago`*, `estado_pago`

```json
{ "id_alquiler": 1, "valor": 150000, "metodo_pago": "efectivo" }
```

## Limitación

La API no tiene autenticación: cualquiera con acceso al servidor puede usarla.

