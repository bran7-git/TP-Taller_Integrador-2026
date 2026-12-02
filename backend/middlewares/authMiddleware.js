
const jwt = require("jsonwebtoken");

// Verificar que el usuario esté autenticado
function verificarToken(req, res, next) {
    const encabezado = req.headers.authorization;

    if (!encabezado || !encabezado.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "No se proporcionó un token de autenticación"
        });
    }

    const token = encabezado.split(" ")[1];

    try {
        const usuario = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.usuario = usuario;
        next();
    } catch (error) {
        return res.status(401).json({
            error: "Token inválido o vencido"
        });
    }
}

// Verificar que el usuario tenga rol administrador
function verificarAdmin(req, res, next) {
    if (!req.usuario || req.usuario.rol !== "admin") {
        return res.status(403).json({
            error: "No tenés permisos para realizar esta operación"
        });
    }

    next();
}

module.exports = {
    verificarToken,
    verificarAdmin
};
