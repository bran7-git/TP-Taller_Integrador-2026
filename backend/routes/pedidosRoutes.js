
const express = require("express");
const router = express.Router();

const pedidosController = require("../controllers/pedidosController");
const {
    verificarToken,
    verificarAdmin
} = require("../middlewares/authMiddleware");

// Consultar compras del usuario autenticado
router.get(
    "/mis-compras",
    verificarToken,
    pedidosController.listarMisPedidos
);

// Confirmar compra del usuario autenticado
router.post(
    "/",
    verificarToken,
    pedidosController.confirmarCompra
);

// Consultar todos los pedidos (solo administrador)
router.get(
    "/admin",
    verificarToken,
    verificarAdmin,
    pedidosController.listarTodosLosPedidos
);

// Actualizar estado de un pedido (solo administrador)
router.patch(
    "/:id/estado",
    verificarToken,
    verificarAdmin,
    pedidosController.actualizarEstadoPedido
);

module.exports = router;
