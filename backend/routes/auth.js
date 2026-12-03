
const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const googleAuthController = require("../controllers/googleAuthController");

// Registro tradicional
router.post("/register", authController.registrarUsuario);

// Login tradicional
router.post("/login", authController.iniciarSesion);

// Login con Google
router.post("/google", googleAuthController.iniciarSesionGoogle);

module.exports = router;
