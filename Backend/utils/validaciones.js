// Funciones compartidas de validación y manejo de errores

// Devuelve el texto limpio, null si viene vacío, o undefined si no es válido
const texto = (v, max) => {
    if (v === undefined || v === null) return null;
    if (typeof v !== "string" && typeof v !== "number") return undefined;
    const t = String(v).trim();
    if (t.length > max) return undefined;
    return t === "" ? null : t;
};

// Acepta números y textos numéricos (como los que envían los formularios)
const numero = (v) => {
    if (typeof v === "number") return v;
    if (typeof v === "string" && v.trim() !== "") return Number(v);
    return NaN;
};

const esId = (n) => Number.isInteger(n) && n > 0;

// Mayor que min (o igual, si se permite) y dentro de DECIMAL(10,2)
const esValor = (n, permiteCero = false) =>
    Number.isFinite(n) && (permiteCero ? n >= 0 : n >= 0.01) && n <= 99999999.99;

// Acepta "AAAA-MM-DD", "AAAA-MM-DD HH:MM[:SS]" o el formato de datetime-local
const fecha = (v) => {
    if (typeof v !== "string") return null;
    const m = v.match(/^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2})(:\d{2})?)?$/);
    if (!m) return null;
    const iso = `${m[1]}T${m[2] || "00:00"}${m[3] || ":00"}`;
    const d = new Date(`${iso}Z`);
    if (isNaN(d.getTime()) || d.toISOString().slice(0, 19) !== iso) return null;
    return iso.replace("T", " ");
};

// Traduce los errores de MySQL a códigos HTTP
const manejarError = (res, error, mensaje, duplicado = "Ya existe un registro con esos datos") => {
    if (error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ error: duplicado });
    }
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
        return res.status(409).json({ error: "No se puede eliminar porque tiene registros asociados" });
    }
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({ error: "Un registro relacionado no existe" });
    }
    const datosInvalidos = [
        "ER_BAD_NULL_ERROR",
        "ER_DATA_TOO_LONG",
        "ER_WARN_DATA_OUT_OF_RANGE",
        "ER_TRUNCATED_WRONG_VALUE",
        "ER_CHECK_CONSTRAINT_VIOLATED",
        "ER_CONSTRAINT_FAILED"
    ];
    if (datosInvalidos.includes(error.code)) {
        return res.status(400).json({ error: "Datos inválidos" });
    }
    console.error(mensaje, error);
    return res.status(500).json({ error: mensaje });
};

module.exports = { texto, numero, esId, esValor, fecha, manejarError };
