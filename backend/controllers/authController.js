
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

async function registrarUsuario(req, res) {
    try {
        const { nombre, email, password } = req.body;

        if (
            typeof nombre !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !nombre.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                error: "Todos los campos son obligatorios"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                error: "La contraseña debe tener al menos 8 caracteres"
            });
        }

        const usuario = await authService.registrarUsuario(
            nombre.trim(),
            email.trim().toLowerCase(),
            password
        );

        return res.status(201).json({
            mensaje: "Cuenta creada correctamente",
            usuario
        });

    } catch (error) {
        if (error.code === "EMAIL_EXISTS") {
            return res.status(409).json({
                error: error.message
            });
        }

        console.error("Error al registrar usuario:", error);

        return res.status(500).json({
            error: "Error interno al registrar el usuario"
        });
    }
}

module.exports = {
    iniciarSesion,
    registrarUsuario
};
