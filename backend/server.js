
const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config({
    path: path.resolve(__dirname, "../.env")
});

const productosRouter = require("./routes/productos");
const authRouter = require("./routes/auth");
const pedidosRouter = require("./routes/pedidosRoutes");

const app = express();
const PORT = 3001;

// Middlewares generales
app.use(cors());
app.use(express.json());

// Rutas de autenticación
app.use("/api/auth", authRouter);

// Rutas de productos
app.use("/api/productos", productosRouter);

// Rutas de pedidos
app.use("/api/pedidos", pedidosRouter);

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        mensaje: "Bienvenido a la API de Sneakers",
        estado: "Funcionando correctamente"
    });
});

// Ruta de prueba
app.get("/api/health", (req, res) => {
    res.json({
        estado: "ok",
        servicio: "Sneakers API"
    });
});

// Iniciar servidor
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor iniciado en el puerto ${PORT}`);
});
