
const express = require("express");
const router = express.Router();
const {
    listarVehiculos,
    obtenerVehiculoPorId,
    crearVehiculo,
    actualizarVehiculo,
    eliminarVehiculo
} = require("../controllers/vehiculoController");

router.get("/", listarVehiculos);
router.get("/:id", obtenerVehiculoPorId);
router.post("/", crearVehiculo);
router.put("/:id", actualizarVehiculo);
router.delete("/:id", eliminarVehiculo);

module.exports = router;
