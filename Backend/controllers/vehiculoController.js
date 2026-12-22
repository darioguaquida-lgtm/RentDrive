const crud = require("../utils/crud");
const { texto, numero, esValor } = require("../utils/validaciones");

const preparar = async (d) => {
    const marca = texto(d.marca, 50);
    const placa = texto(d.placa, 50);
    const modelo = texto(d.modelo, 100);
    const estado = texto(d.estado, 30);
    const precio_hora = numero(d.precio_hora);
    const precio_dia = numero(d.precio_dia);

    if (!marca || !placa || !modelo) return { error: "marca, placa y modelo son obligatorios" };
    if (estado === undefined) return { error: "estado no es válido" };
    if (!esValor(precio_hora) || !esValor(precio_dia)) {
        return { error: "precio_hora y precio_dia deben ser números mayores que 0" };
    }
    return {
        datos: {
            marca,
            placa: placa.toUpperCase(),
            modelo,
            precio_hora,
            precio_dia,
            estado: estado || "disponible"
        }
    };
};

const c = crud({
    tabla: "vehiculo",
    id: "id_vehiculo",
    nombre: "Vehículo",
    orden: " ORDER BY id_vehiculo DESC",
    filtro: "estado",
    duplicado: "Ya existe un vehículo con esa placa",
    preparar
});

module.exports = {
    listarVehiculos: c.listar,
    obtenerVehiculoPorId: c.obtener,
    crearVehiculo: c.crear,
    actualizarVehiculo: c.actualizar,
    eliminarVehiculo: c.eliminar
};
