// Crea las cinco operaciones CRUD de una tabla
const pool = require("../db");
const { manejarError } = require("./validaciones");

const crud = ({ tabla, id, nombre, orden = "", duplicado, preparar, filtro }) => {
    const buscar = async (valor) => {
        const [filas] = await pool.query(`SELECT * FROM ${tabla} WHERE ${id} = ?`, [valor]);
        return filas[0];
    };
    const noExiste = (res) => res.status(404).json({ error: `${nombre} no encontrado` });

    const listar = async (req, res) => {
        try {
            const campo = filtro && req.query[filtro];
            const where = campo ? ` WHERE ${filtro} = ?` : "";
            const [filas] = await pool.query(
                `SELECT * FROM ${tabla}${where}${orden}`,
                campo ? [String(campo)] : []
            );
            res.json(filas);
        } catch (error) {
            manejarError(res, error, `Error al listar: ${tabla}`);
        }
    };

    const obtener = async (req, res) => {
        try {
            const fila = await buscar(req.params.id);
            if (!fila) return noExiste(res);
            res.json(fila);
        } catch (error) {
            manejarError(res, error, `Error al consultar: ${tabla}`);
        }
    };

    const crear = async (req, res) => {
        try {
            const { error, datos } = await preparar(req.body || {}, 0);
            if (error) return res.status(400).json({ error });

            const columnas = Object.keys(datos);
            const [resultado] = await pool.query(
                `INSERT INTO ${tabla} (${columnas.join(", ")})
                 VALUES (${columnas.map(() => "?").join(", ")})`,
                Object.values(datos)
            );
            res.status(201).json({
                mensaje: `${nombre} registrado correctamente`,
                [id]: resultado.insertId
            });
        } catch (error) {
            manejarError(res, error, `Error al registrar: ${tabla}`, duplicado);
        }
    };

    // Los campos que no se envían conservan su valor actual
    const actualizar = async (req, res) => {
        try {
            const actual = await buscar(req.params.id);
            if (!actual) return noExiste(res);

            const { error, datos } = await preparar({ ...actual, ...(req.body || {}) }, actual[id]);
            if (error) return res.status(400).json({ error });

            const cambios = Object.keys(datos).map((c) => `${c} = ?`).join(", ");
            await pool.query(
                `UPDATE ${tabla} SET ${cambios} WHERE ${id} = ?`,
                [...Object.values(datos), actual[id]]
            );
            res.json({ mensaje: `${nombre} actualizado correctamente` });
        } catch (error) {
            manejarError(res, error, `Error al actualizar: ${tabla}`, duplicado);
        }
    };

    const eliminar = async (req, res) => {
        try {
            const [resultado] = await pool.query(
                `DELETE FROM ${tabla} WHERE ${id} = ?`,
                [req.params.id]
            );
            if (resultado.affectedRows === 0) return noExiste(res);
            res.json({ mensaje: `${nombre} eliminado correctamente` });
        } catch (error) {
            manejarError(res, error, `Error al eliminar: ${tabla}`);
        }
    };

    return { listar, obtener, crear, actualizar, eliminar };
};

module.exports = crud;
