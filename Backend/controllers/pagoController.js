const crud = require("../utils/crud");
const { texto, numero, esId, esValor } = require("../utils/validaciones");

const preparar = async (d) => {
    const id_alquiler = numero(d.id_alquiler);
    const valor = numero(d.valor);
    const metodo_pago = texto(d.metodo_pago, 50);
    const estado_pago = texto(d.estado_pago, 50);

    if (!esId(id_alquiler)) return { error: "id_alquiler es obligatorio" };
    if (!esValor(valor)) return { error: "valor debe ser un número mayor que 0" };
    if (!metodo_pago) return { error: "metodo_pago es obligatorio" };
    if (estado_pago === undefined) return { error: "estado_pago no es válido" };

    return { datos: { id_alquiler, valor, metodo_pago, estado_pago: estado_pago || "completado" } };
};

const c = crud({
    tabla: "pago",
    id: "id_pago",
    nombre: "Pago",
    preparar
});

module.exports = {
    listarPagos: c.listar,
    obtenerPagoPorId: c.obtener,
    crearPago: c.crear,
    actualizarPago: c.actualizar,
    eliminarPago: c.eliminar
};
