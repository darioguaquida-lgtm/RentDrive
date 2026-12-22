const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api/vehiculos", require("./routes/vehiculoRoutes"));
app.use("/api/clientes", require("./routes/clienteRoutes"));
app.use("/api/empleados", require("./routes/empleadoRoutes"));
// Se conserva /api/alquiler para no romper peticiones existentes
app.use(["/api/alquileres", "/api/alquiler"], require("./routes/alquilerRoutes"));
app.use("/api/pagos", require("./routes/pagoRoutes"));

// Comprobación de conexión, sin mostrar detalles internos
app.get("/api/prueba", async (req, res) => {
    try {
        await pool.query("SELECT 1");
        res.json({ proyecto: "RentDrive", estado: "conectado" });
    } catch (error) {
        console.error("Error al consultar RentDrive:", error.message);
        res.status(500).json({ error: "No se pudo conectar a la base de datos" });
    }
});

app.use((req, res) => res.status(404).json({ error: "Ruta no encontrada" }));

app.use((error, req, res, next) => {
    if (error.status >= 400 && error.status < 500) {
        return res.status(error.status).json({ error: "Petición mal formada" });
    }
    console.error(error);
    res.status(500).json({ error: "Error interno del servidor" });
});

app.listen(PORT, () => {
    console.log(`Servidor Corriendo en http://localhost:${PORT}`);
});
