const express = require("express");
const router = express.Router();

const productosController = require("../controllers/productosController");
const {
    verificarToken,
    verificarAdmin
} = require("../middlewares/authMiddleware");

// Consultas públicas del catálogo
router.get("/", productosController.listarProductos);
router.get("/:id/stock", productosController.consultarStock);
router.get("/:id", productosController.detalleProducto);

// Operaciones exclusivas del administrador
router.post(
    "/",
    verificarToken,
    verificarAdmin,
    productosController.crearProducto
);

router.put(
    "/:id/stock",
    verificarToken,
    verificarAdmin,
    productosController.modificarStock
);

router.put(
    "/:id",
    verificarToken,
    verificarAdmin,
    productosController.editarProducto
);

router.patch(
    "/:id",
    verificarToken,
    verificarAdmin,
    productosController.desactivarProducto
);

module.exports = router;