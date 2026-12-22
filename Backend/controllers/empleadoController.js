const crud = require("../utils/crud");
const { texto } = require("../utils/validaciones");

const preparar = async (d) => {
    const datos = {
        nombre_empleado: texto(d.nombre_empleado, 100),
        documento_empleado: texto(d.documento_empleado, 100),
        telefono_empleado: texto(d.telefono_empleado, 50),
        correo_empleado: texto(d.correo_empleado, 100),
        direccion_empleado: texto(d.direccion_empleado, 100),
        cargo: texto(d.cargo, 100)
    };
    if (Object.values(datos).includes(undefined)) return { error: "Hay campos con formato o longitud inválidos" };
    if (!datos.nombre_empleado || !datos.documento_empleado) {
        return { error: "nombre_empleado y documento_empleado son obligatorios" };
    }
    if (datos.correo_empleado && !/^\S+@\S+\.\S+$/.test(datos.correo_empleado)) {
        return { error: "El correo no es válido" };
    }
    return { datos };
};

const c = crud({
    tabla: "empleados",
    id: "id_empleado",
    nombre: "Empleado",
    orden: " ORDER BY id_empleado DESC",
    duplicado: "Ya existe un empleado con ese documento",
    preparar
});

module.exports = {
    listarEmpleados: c.listar,
    obtenerEmpleadoPorId: c.obtener,
    crearEmpleado: c.crear,
    actualizarEmpleado: c.actualizar,
    eliminarEmpleado: c.eliminar
};
