
const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const vehiculoRoutes = require("./routes/vehiculoRoutes");
app.use("/api/vehiculos", vehiculoRoutes);

const clienteRoutes = require("./routes/clienteRoutes");
app.use("/api/clientes", clienteRoutes);

const empleadoRoutes = require("./routes/empleadoRoutes");
app.use("/api/empleados", empleadoRoutes);

const alquilerRoutes = require("./routes/alquilerRoutes");
app.use("/api/alquiler", alquilerRoutes);

const pagoRoutes = require("./routes/pagoRoutes");
app.use("/api/pagos", pagoRoutes);



app.get("/api/prueba", async (req, res) =>{
    try{
        const [tablas] = await pool.query("SHOW TABLES");
        res.json({
            proyecto: "RentDrive",
            estado: "conectado",
            total_tablas: tablas.length,
            tablas
        });
    }catch (error){
        console.error("Error al consultar RentDrive:", error.message);
        res.status(500).json({
            error: "No se pudo conectar a la base de datos rentdrive",
            detalle: error.message
        });
    }
});

app.listen(PORT, () =>{
    console.log(`Servidor Corriendo en http://localhost:${PORT}`);
});