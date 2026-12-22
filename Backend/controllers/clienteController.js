const crud = require("../utils/crud");
const { texto } = require("../utils/validaciones");

const preparar = async (d) => {
    const datos = {
        nombre: texto(d.nombre, 100),
        documento: texto(d.documento, 50),
        telefono: texto(d.telefono, 50),
        correo: texto(d.correo, 100),
        direccion: texto(d.direccion, 100)
    };
    if (Object.values(datos).includes(undefined)) return { error: "Hay campos con formato o longitud inválidos" };
    if (!datos.nombre || !datos.documento) return { error: "nombre y documento son obligatorios" };
    if (datos.correo && !/^\S+@\S+\.\S+$/.test(datos.correo)) return { error: "El correo no es válido" };
    return { datos };
};

const c = crud({
    tabla: "clientes",
    id: "id_cliente",
    nombre: "Cliente",
    orden: " ORDER BY id_cliente DESC",
    duplicado: "Ya existe un cliente con ese documento o correo",
    preparar
});

module.exports = {
    listarClientes: c.listar,
    obtenerClientePorId: c.obtener,
    crearCliente: c.crear,
    actualizarCliente: c.actualizar,
    eliminarCliente: c.eliminar
};
