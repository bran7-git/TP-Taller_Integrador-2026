const googleAuthService = require("../services/googleAuthService");

async function iniciarSesionGoogle(req, res) {
    try {
        const { credential } = req.body;

        if (
            typeof credential !== "string" ||
            !credential.trim()
        ) {
            return res.status(400).json({
                error: "No se recibió la credencial de Google"
            });
        }

        const resultado = await googleAuthService.iniciarSesionGoogle(
            credential
        );

        return res.status(200).json({
            mensaje: "Inicio de sesión con Google exitoso",
            ...resultado
        });

    } catch (error) {
        console.error("Error en autenticación con Google:", error.message);

        return res.status(401).json({
            error: "No se pudo verificar la cuenta de Google"
        });
    }
}

module.exports = {
    iniciarSesionGoogle
};