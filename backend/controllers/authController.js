const authService = require("../services/authService");

async function iniciarSesion(req, res) {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                error: "El email y la contraseña son obligatorios"
            });
        }

        const resultado = await authService.iniciarSesion(
            email.trim().toLowerCase(),
            password
        );

        if (!resultado) {
            return res.status(401).json({
                error: "Email o contraseña incorrectos"
            });
        }

        return res.status(200).json({
            mensaje: "Inicio de sesión exitoso",
            ...resultado
        });

    } catch (error) {
        console.error("Error al iniciar sesión:", error);

        return res.status(500).json({
            error: "Error interno al iniciar sesión"
        });
    }
}

module.exports = {
    iniciarSesion
};