
const pool = require("../db");

// 1. Listar todos los vehículos
const listarVehiculos = async (req, res) => {
    try {
        const { estado } = req.query;

        if (estado) {
            const [filas] = await pool.query(
                "SELECT * FROM vehiculo WHERE estado = ? ORDER BY id_vehiculo DESC",
                [estado]
            );
            return res.json(filas);
        }

        const [filas] = await pool.query(
            "SELECT * FROM vehiculo ORDER BY id_vehiculo DESC"
        );
        res.json(filas);
    } catch (error) {
        console.error("Error al listar vehículos:", error);
        res.status(500).json({ error: "Error al obtener los vehículos" });
    }
};

// 2. Obtener un vehículo por ID
const obtenerVehiculoPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const [filas] = await pool.query(
            "SELECT * FROM vehiculo WHERE id_vehiculo = ?",
            [id]
        );

        if (filas.length === 0) {
            return res.status(404).json({ error: "Vehículo no encontrado" });
        }

        res.json(filas[0]);
    } catch (error) {
        console.error("Error al obtener vehículo:", error);
        res.status(500).json({ error: "Error al consultar el vehículo" });
    }
};

// 3. Crear un vehículo nuevo
const crearVehiculo = async (req, res) => {
    try {
        const { marca, placa, modelo, precio_hora, precio_dia, estado } = req.body;

        if (!marca || !placa || !modelo || precio_hora == null || precio_dia == null) {
            return res.status(400).json({
                error: "Faltan campos obligatorios (marca, placa, modelo, precio_hora, precio_dia)"
            });
        }

        const estadoFinal = estado || "disponible";

        const [resultado] = await pool.query(
            `INSERT INTO vehiculo (marca, placa, modelo, precio_hora, precio_dia, estado)
        VALUES (?, ?, ?, ?, ?, ?)`,
            [marca.trim(), placa.trim().toUpperCase(), modelo, precio_hora, precio_dia, estadoFinal]
        );

        res.status(201).json({
            mensaje: "Vehículo registrado correctamente",
            id_vehiculo: resultado.insertId
        });
    } catch (error) {
        console.error("Error al crear vehículo:", error);
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ error: "Ya existe un vehículo con esa placa" });
        }
        res.status(500).json({ error: "Error al registrar el vehículo" });
    }
};

// 4. Actualizar un vehículo por ID
const actualizarVehiculo = async (req, res) => {
    try {
        const { id } = req.params;
        const { marca, placa, modelo, precio_hora, precio_dia, estado } = req.body;

        const [actual] = await pool.query(
            "SELECT * FROM vehiculo WHERE id_vehiculo = ?",
            [id]
        );

        if (actual.length === 0) {
            return res.status(404).json({ error: "Vehículo no encontrado" });
        }

        const v = actual[0];
        const nuevaMarca = marca !== undefined ? marca.trim() : v.marca;
        const nuevaPlaca = placa !== undefined ? placa.trim().toUpperCase() : v.placa;
        const nuevoModelo = modelo !== undefined ? modelo : v.modelo;
        const nuevoPrecioHora = precio_hora !== undefined ? precio_hora : v.precio_hora;
        const nuevoPrecioDia = precio_dia !== undefined ? precio_dia : v.precio_dia;
        const nuevoEstado = estado !== undefined ? estado : v.estado;

        await pool.query(
            `UPDATE vehiculo
        SET marca = ?, placa = ?, modelo = ?, precio_hora = ?, precio_dia = ?, estado = ?
        WHERE id_vehiculo = ?`,
            [nuevaMarca, nuevaPlaca, nuevoModelo, nuevoPrecioHora, nuevoPrecioDia, nuevoEstado, id]
        );

        res.json({ mensaje: "Vehículo actualizado correctamente" });
    } catch (error) {
        console.error("Error al actualizar vehículo:", error);
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ error: "Esa placa ya está registrada en otro vehículo" });
        }
        res.status(500).json({ error: "Error al actualizar el vehículo" });
    }
};

// 5. Eliminar un vehículo por ID
const eliminarVehiculo = async (req, res) => {
    try {
        const { id } = req.params;
        const [resultado] = await pool.query(
            "DELETE FROM vehiculo WHERE id_vehiculo = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ error: "Vehículo no encontrado" });
        }

        res.json({ mensaje: "Vehículo eliminado correctamente" });
    } catch (error) {
        console.error("Error al eliminar vehículo:", error);
        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(409).json({
                error: "No se puede eliminar el vehículo porque tiene alquileres asociados"
            });
        }
        res.status(500).json({ error: "Error al eliminar el vehículo" });
    }
};

module.exports = {
    listarVehiculos,
    obtenerVehiculoPorId,
    crearVehiculo,
    actualizarVehiculo,
    eliminarVehiculo
};
