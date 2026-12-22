const pool = require("../db");
const crud = require("../utils/crud");
const { texto, numero, esId, esValor, fecha } = require("../utils/validaciones");

const preparar = async (d, idActual) => {
    const estado = texto(d.estado, 100);
    const fecha_inicio = fecha(d.fecha_inicio);
    const fecha_fin = fecha(d.fecha_fin);
    const total = numero(d.total);
    const id_cliente = numero(d.id_cliente);
    const id_vehiculo = numero(d.id_vehiculo);
    const sinEmpleado = d.id_empleado === undefined || d.id_empleado === null || d.id_empleado === "";
    const id_empleado = sinEmpleado ? null : numero(d.id_empleado);

    if (estado === undefined) return { error: "estado no es válido" };
    if (!esId(id_cliente) || !esId(id_vehiculo)) return { error: "id_cliente e id_vehiculo son obligatorios" };
    if (id_empleado !== null && !esId(id_empleado)) return { error: "id_empleado no es válido" };
    if (!fecha_inicio || !fecha_fin) return { error: "Las fechas deben tener el formato AAAA-MM-DD HH:MM:SS" };
    if (fecha_fin <= fecha_inicio) return { error: "fecha_fin debe ser posterior a fecha_inicio" };
    if (!esValor(total, true)) return { error: "total debe ser un número mayor o igual a 0" };

    const datos = {
        estado: estado || "activo",
        fecha_inicio,
        fecha_fin,
        total,
        id_empleado,
        id_cliente,
        id_vehiculo
    };

    // Un vehículo no puede tener dos alquileres activos en el mismo horario
    if (datos.estado === "activo") {
        const [cruces] = await pool.query(
            `SELECT 1 FROM alquiler
             WHERE id_vehiculo = ? AND id_alquiler <> ? AND estado = 'activo'
             AND fecha_inicio < ? AND fecha_fin > ?`,
            [id_vehiculo, idActual, fecha_fin, fecha_inicio]
        );
        if (cruces.length > 0) return { error: "El vehículo ya está alquilado en esas fechas" };
    }
    return { datos };
};

const c = crud({
    tabla: "alquiler",
    id: "id_alquiler",
    nombre: "Alquiler",
    preparar
});

module.exports = {
    listarAlquileres: c.listar,
    obtenerAlquilerPorId: c.obtener,
    crearAlquiler: c.crear,
    actualizarAlquiler: c.actualizar,
    eliminarAlquiler: c.eliminar
};
