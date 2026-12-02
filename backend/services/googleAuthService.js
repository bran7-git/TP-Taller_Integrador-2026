const { OAuth2Client } = require("google-auth-library");
const pool = require("../db/database");
const jwt = require("jsonwebtoken");

const clienteGoogle = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
);

async function iniciarSesionGoogle(credential) {
    if (!process.env.GOOGLE_CLIENT_ID || !process.env.JWT_SECRET) {
        throw new Error("Faltan variables de configuración");
    }

    // Verificar que la credencial sea válida y pertenezca a nuestra app
    const ticket = await clienteGoogle.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID
    });

    const datosGoogle = ticket.getPayload();

    if (!datosGoogle || !datosGoogle.email || !datosGoogle.email_verified) {
        throw new Error("La cuenta de Google no pudo ser verificada");
    }

    const proveedor = "google";
    const identificador = datosGoogle.sub;
    const email = datosGoogle.email.toLowerCase();

    const conexion = await pool.connect();

    try {
        await conexion.query("BEGIN");

        // Buscar si la cuenta de Google ya está vinculada
        const cuentaExistente = await conexion.query(
            `SELECT u.id, u.nombre, u.email, r.nombre AS rol
             FROM cuentas_sociales cs
             INNER JOIN usuarios u ON cs.usuario_id = u.id
             INNER JOIN roles r ON u.rol_id = r.id
             WHERE cs.proveedor = $1
               AND cs.identificador_proveedor = $2
               AND u.activo = TRUE`,
            [proveedor, identificador]
        );

        let usuario;

        if (cuentaExistente.rows.length > 0) {
            usuario = cuentaExistente.rows[0];
        } else {
            // Buscar si ya existe un usuario con ese email
            const usuarioExistente = await conexion.query(
                `SELECT u.id, u.nombre, u.email, r.nombre AS rol
                 FROM usuarios u
                 INNER JOIN roles r ON u.rol_id = r.id
                 WHERE LOWER(u.email) = $1
                   AND u.activo = TRUE`,
                [email]
            );

            if (usuarioExistente.rows.length > 0) {
                usuario = usuarioExistente.rows[0];

                // Vincular la cuenta de Google al usuario existente
                await conexion.query(
                    `INSERT INTO cuentas_sociales
                     (usuario_id, proveedor, identificador_proveedor)
                     VALUES ($1, $2, $3)`,
                    [usuario.id, proveedor, identificador]
                );
            } else {
                // Crear un usuario nuevo con rol cliente
                const nuevoUsuario = await conexion.query(
                    `INSERT INTO usuarios (nombre, email, rol_id)
                     VALUES (
                         $1,
                         $2,
                         (SELECT id FROM roles WHERE nombre = 'cliente')
                     )
                     RETURNING id, nombre, email`,
                    [datosGoogle.name || email, email]
                );

                usuario = {
                    ...nuevoUsuario.rows[0],
                    rol: "cliente"
                };

                await conexion.query(
                    `INSERT INTO cuentas_sociales
                     (usuario_id, proveedor, identificador_proveedor)
                     VALUES ($1, $2, $3)`,
                    [usuario.id, proveedor, identificador]
                );
            }
        }

        await conexion.query("COMMIT");

        // Generar el token de Sneakers
        const token = jwt.sign(
            {
                id: usuario.id,
                rol: usuario.rol
            },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        return {
            usuario,
            token
        };

    } catch (error) {
        await conexion.query("ROLLBACK");
        throw error;
    } finally {
        conexion.release();
    }
}

module.exports = {
    iniciarSesionGoogle
};