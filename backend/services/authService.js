const pool = require("../db/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function iniciarSesion(email, password) {
    const consulta = `
        SELECT
            u.id,
            u.nombre,
            u.email,
            u.password_hash,
            r.nombre AS rol
        FROM usuarios u
        INNER JOIN roles r ON u.rol_id = r.id
        WHERE u.email = $1
          AND u.activo = TRUE
    `;

    const resultado = await pool.query(consulta, [email]);

    if (resultado.rows.length === 0) {
        return null;
    }

    const usuario = resultado.rows[0];

    if (!usuario.password_hash) {
        return null;
    }

    const contrasenaValida = await bcrypt.compare(
        password,
        usuario.password_hash
    );

    if (!contrasenaValida) {
        return null;
    }

    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET no está configurado");
    }

    const token = jwt.sign(
        {
            id: usuario.id,
            rol: usuario.rol
        },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
    );

    return {
        usuario: {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            rol: usuario.rol
        },
        token
    };
}

module.exports = {
    iniciarSesion
};